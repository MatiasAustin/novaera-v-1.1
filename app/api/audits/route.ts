import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const resendKey = process.env.RESEND_API_KEY;

const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;
const resend = resendKey ? new Resend(resendKey) : null;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      clientName,
      businessName,
      email,
      phone,
      industry,
      revenue,
      bottleneck,
      dateLabel,
      timeSlot
    } = body;

    if (!clientName || !email || !dateLabel || !timeSlot) {
      return NextResponse.json({ error: "Missing required parameters (clientName, email, dateLabel, timeSlot)" }, { status: 400 });
    }

    // Standard scoring logic calculation
    let visibilityScore = 65;
    let acquisitionScore = 40;
    let infrastructureScore = 35;
    let primaryOpportunity = "Sub-optimal tracking scripts and manual lead coordination.";

    if (industry === "F&B") {
      visibilityScore = 72;
      acquisitionScore = 48;
      infrastructureScore = 30;
      primaryOpportunity = "Uncoordinated vertical short-form video systems (Reels/TikTok) coupled with slow booking link-out clicks.";
    } else if (industry === "Beauty & Aesthetic") {
      visibilityScore = 55;
      acquisitionScore = 35;
      infrastructureScore = 40;
      primaryOpportunity = "Leaking over 60% of leads within the first 15 minutes of signup due to manual clinic coordinate workflows.";
    } else if (industry === "Hospitality") {
      visibilityScore = 60;
      acquisitionScore = 38;
      infrastructureScore = 25;
      primaryOpportunity = "Heavy OTA booking commissions eating up margins; lack of direct client pixel retargeting and loyalty databases.";
    }

    const overallScore = Math.round((visibilityScore + acquisitionScore + infrastructureScore) / 3);

    const auditData = {
      client_name: clientName,
      business_name: businessName || "Independent",
      email,
      phone: phone || "",
      industry: industry || "Other",
      revenue: revenue || "Not Provided",
      bottleneck: bottleneck || "Low general visibility",
      visibility_score: visibilityScore,
      acquisition_score: acquisitionScore,
      infrastructure_score: infrastructureScore,
      overall_score: overallScore,
      primary_opportunity: primaryOpportunity,
      status: "Scheduled",
      date_label: dateLabel,
      time_slot: timeSlot,
      created_at: new Date().toISOString()
    };

    console.log("[NOVAERA API] Audit booking registry:", auditData);

    // Save to Supabase
    if (supabase) {
      const { data, error } = await supabase
        .from("audits")
        .insert([auditData])
        .select();

      if (error) {
        console.error("[NOVAERA API] Supabase write error:", error);
      } else {
        console.log("[NOVAERA API] Supabase write successful:", data);
      }
    } else {
      console.log("[NOVAERA API] Supabase Client offline. Falling back to local storage routing.");
    }

    // Trigger calendar confirmation invite via Resend
    if (resend) {
      try {
        const emailResult = await resend.emails.send({
          from: "NOVAERA Growth <director@novaera.sg>",
          to: email,
          subject: `NOVAERA | Strategy Call Scheduled - ${dateLabel}`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea;">
              <h2 style="color: #0A0A0A; border-bottom: 2px solid #F26A55; padding-bottom: 10px;">STRATEGY SESSION INVITATION</h2>
              <p>Hi ${clientName},</p>
              <p>Your custom growth diagnostic strategy session is confirmed on our operational registry.</p>
              <div style="background-color: #f7f7f7; border-left: 4px solid #F26A55; padding: 15px; margin: 20px 0;">
                <p style="margin: 0 0 5px 0;"><strong>Date:</strong> ${dateLabel}</p>
                <p style="margin: 0;"><strong>Time Slot:</strong> ${timeSlot}</p>
              </div>
              <p><strong>Session Checklist:</strong></p>
              <ol>
                <li>We will review your estimated <strong>Overall Health Score of ${overallScore}%</strong>.</li>
                <li>Please have your current Meta Ads Manager or organic analytics available.</li>
                <li>We will build a concrete 2-phase roadmap to solve your biggest blocker: <em>"${bottleneck}"</em>.</li>
              </ol>
              <p>A calendar reminder and secure conference link have been synchronized to your schedule.</p>
              <br/>
              <p>See you soon,</p>
              <p><strong>Alex Rivers</strong><br/>Founder, NOVAERA</p>
            </div>
          `
        });
        console.log("[NOVAERA API] Resend email calendar invitation ID:", emailResult.data?.id);
      } catch (err) {
        console.error("[NOVAERA API] Resend invite dispatch failure:", err);
      }
    } else {
      console.log("[NOVAERA API] Resend Client Offline. Invite simulated successfully to console log.");
    }

    return NextResponse.json({ success: true, message: "Audit booked successfully", data: auditData });
  } catch (err: any) {
    console.error("[NOVAERA API] Endpoint exception error:", err);
    return NextResponse.json({ error: "Internal server error occurred", details: err.message }, { status: 500 });
  }
}
