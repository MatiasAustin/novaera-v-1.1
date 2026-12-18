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
      name,
      email,
      phone,
      company,
      industry,
      revenue,
      budget,
      servicesInterested,
      message,
      leadSource,
      utmSource,
      utmMedium,
      utmCampaign,
      referralSource
    } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and Email are required parameters" }, { status: 400 });
    }

    // Build DB payload
    const leadData = {
      name,
      email,
      phone: phone || "",
      company: company || "",
      industry: industry || "Other",
      revenue: revenue || "Not Provided",
      budget: budget || "Not Provided",
      services_interested: servicesInterested || [],
      message: message || "",
      lead_source: leadSource || "Web Form",
      utm_source: utmSource || "",
      utm_medium: utmMedium || "",
      utm_campaign: utmCampaign || "",
      referral_source: referralSource || "",
      created_at: new Date().toISOString(),
      status: "New Lead",
      notes: ""
    };

    console.log("[NOVAERA API] Lead intake trigger payload:", leadData);

    // Save to Supabase
    if (supabase) {
      const { data, error } = await supabase
        .from("leads")
        .insert([leadData])
        .select();

      if (error) {
        console.error("[NOVAERA API] Supabase insertion error:", error);
      } else {
        console.log("[NOVAERA API] Supabase write successful:", data);
      }
    } else {
      console.log("[NOVAERA API] Supabase client offline. Falling back to local routing.");
    }

    // Trigger confirmation email via Resend
    if (resend) {
      try {
        const emailResult = await resend.emails.send({
          from: "NOVAERA Growth <director@novaera.sg>",
          to: email,
          subject: `NOVAERA | System Parameters Catalogued - ${company}`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea;">
              <h2 style="color: #0A0A0A; border-bottom: 2px solid #F26A55; padding-bottom: 10px;">GROWTH BLUEPRINT CATALOGUED</h2>
              <p>Dear ${name},</p>
              <p>We have received your diagnostic inputs and catalogued them within our primary database pipeline for <strong>${company}</strong>.</p>
              <h3>Catalogued Parameters:</h3>
              <ul>
                <li><strong>Segment:</strong> ${industry}</li>
                <li><strong>Revenue Tier:</strong> ${revenue}</li>
                <li><strong>Retainer Tolerance:</strong> ${budget}</li>
                <li><strong>Focus Pillars:</strong> ${servicesInterested.join(", ")}</li>
              </ul>
              <p>Our operational coordinator will review your website metrics and contact you within 4 hours to arrange your custom walkthrough audit.</p>
              <br/>
              <p>Best regards,</p>
              <p><strong>Alex Rivers</strong><br/>Founder, NOVAERA</p>
            </div>
          `
        });
        console.log("[NOVAERA API] Resend email dispatch ID:", emailResult.data?.id);
      } catch (err) {
        console.error("[NOVAERA API] Resend dispatch failure:", err);
      }
    } else {
      console.log("[NOVAERA API] Resend Client Offline. Email simulated successfully to console log.");
    }

    return NextResponse.json({ success: true, message: "Lead captured successfully", data: leadData });
  } catch (err: any) {
    console.error("[NOVAERA API] Endpoint exception error:", err);
    return NextResponse.json({ error: "Internal server error occurred", details: err.message }, { status: 500 });
  }
}
