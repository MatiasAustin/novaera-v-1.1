import { NextResponse } from "next/server";
import { Resend } from "resend";
import { dbStore } from "@/lib/db";

const resendKey = process.env.RESEND_API_KEY;
const resend = resendKey ? new Resend(resendKey) : null;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, submissionId, clarificationId, requestedFields = [], message = "" } = body;

    if (!submissionId) {
      return NextResponse.json({ error: "submissionId is required." }, { status: 400 });
    }

    const submission = dbStore.getOnboardingSubmissionById(submissionId);
    if (!submission) {
      return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    }

    if (action === "resolve") {
      dbStore.resolveClarification(submissionId, clarificationId);
      dbStore.updateOnboardingStatus(submissionId, "In Review", "Client", "Client updated requested clarification fields.");
      return NextResponse.json({ success: true, message: "Clarification resolved." });
    }

    // Request clarification
    if (!message || requestedFields.length === 0) {
      return NextResponse.json({ error: "Please provide clarification message and select fields." }, { status: 400 });
    }

    const request = dbStore.requestClarification(submissionId, requestedFields, message);

    // Send email to client
    if (resend && submission.email) {
      try {
        await resend.emails.send({
          from: "NOVAERA Project Team <director@novaera.sg>",
          to: submission.email,
          subject: `Clarification Requested for ${submission.company} Website Brief`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f7f7f7;">
              <div style="background: #ffffff; padding: 28px; border: 1px solid #eaeaea; border-radius: 6px;">
                <h2 style="color: #0A0A0A; margin-top: 0;">Clarification Needed on Your Website Brief</h2>
                <p>Hello ${submission.clientName},</p>
                <p>Our strategy team has reviewed your onboarding brief for <strong>${submission.company}</strong> and needs a few quick details clarified before we proceed:</p>
                
                <div style="background: #FFF5F3; border-left: 3px solid #F26A55; padding: 16px; margin: 20px 0;">
                  <strong style="color: #0A0A0A; display: block; margin-bottom: 8px;">Requested Items:</strong>
                  <ul style="margin: 0; padding-left: 20px; color: #444;">
                    ${requestedFields.map((f: string) => `<li>${f}</li>`).join("")}
                  </ul>
                  <p style="margin: 12px 0 0 0; color: #333; font-style: italic;">"${message}"</p>
                </div>

                <p>You can return to your submission and provide these updates directly:</p>
                <p style="margin-top: 24px;">
                  <a href="${process.env.NEXT_PUBLIC_APP_URL || ""}/onboarding/website?token=${submission.resumeToken}&clarify=true" 
                     style="background: #F26A55; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold; display: inline-block;">
                    Review & Update Details
                  </a>
                </p>
              </div>
            </div>
          `
        });
      } catch (e) {
        console.error("[NOVAERA CLARIFICATION] Error dispatching email:", e);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Clarification request dispatched.",
      request
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
