import { NextResponse } from "next/server";
import { Resend } from "resend";
import { dbStore } from "@/lib/db";

const resendKey = process.env.RESEND_API_KEY;
const resend = resendKey ? new Resend(resendKey) : null;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      leadId, 
      recipientEmail, 
      subject, 
      content, 
      proposalType, 
      proposalPackage, 
      proposalPrice 
    } = body;

    if (!recipientEmail || !content) {
      return NextResponse.json(
        { error: "Recipient email and content are required." },
        { status: 400 }
      );
    }

    // If Resend is configured, dispatch the email
    if (resend) {
      try {
        const formattedHtml = content
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/\n/g, "<br/>");

        await resend.emails.send({
          from: "NOVAERA Strategy Team <director@novaera.sg>",
          to: recipientEmail,
          subject: subject || `[NOVAERA] Strategic Proposal: ${proposalPackage}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 640px; margin: 0 auto; padding: 24px; background: #0A0A0A; color: #EAEAEA;">
              <div style="background: #121212; padding: 32px; border: 1px solid #222222; border-radius: 4px;">
                <div style="border-bottom: 1px solid #222222; padding-bottom: 20px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
                  <div>
                    <span style="background: #F26A55; color: #FFFFFF; font-weight: bold; font-family: monospace; font-size: 14px; padding: 4px 8px; display: inline-block;">N</span>
                    <strong style="color: #FFFFFF; font-size: 16px; margin-left: 8px; letter-spacing: 2px;">NOVAERA</strong>
                  </div>
                  <span style="color: #F26A55; font-family: monospace; font-size: 11px; font-weight: bold; text-transform: uppercase;">
                    ${proposalType || "Strategic Growth Proposal"}
                  </span>
                </div>

                <div style="font-size: 13px; line-height: 1.6; color: #CCCCCC; white-space: pre-wrap; font-family: monospace;">
${formattedHtml}
                </div>

                <div style="border-top: 1px solid #222222; padding-top: 20px; margin-top: 32px; font-size: 10px; color: #666666; font-family: monospace; display: flex; justify-content: space-between;">
                  <span>NOVAERA DIRECT DEPLOYMENT</span>
                  <span>CONFIDENTIAL &amp; PROPRIETARY</span>
                </div>
              </div>
            </div>
          `
        });
      } catch (emailErr: any) {
        console.error("[PROPOSAL SEND] Resend dispatch error:", emailErr);
        return NextResponse.json({ 
          success: false, 
          error: `Email provider error: ${emailErr.message || "Failed to dispatch email."}` 
        }, { status: 502 });
      }
    } else {
      console.log("[PROPOSAL SEND] RESEND_API_KEY not configured. Email logged to console.");
    }

    // Update lead status in dbStore if leadId is provided
    if (leadId) {
      try {
        dbStore.updateLead(leadId, { status: "Proposal Sent" });
      } catch (dbErr) {
        console.warn("[PROPOSAL SEND] Could not update lead status in dbStore:", dbErr);
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: resend ? "Proposal dispatched successfully." : "Proposal logged (configure RESEND_API_KEY for live email delivery)." 
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
