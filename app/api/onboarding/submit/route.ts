import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { Resend } from "resend";
import { dbStore, supabase } from "@/lib/db";
import { OnboardingSubmission } from "@/lib/types";

const resendKey = process.env.RESEND_API_KEY;
const resend = resendKey ? new Resend(resendKey) : null;
const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || "novaeracreative@gmail.com";

const DATA_FILE = process.env.VERCEL
  ? path.join("/tmp", "onboarding_submissions.json")
  : path.join(process.cwd(), "data", "onboarding_submissions.json");

let inMemorySubmissions: OnboardingSubmission[] = [];

// Helper: Read submissions from server file or in-memory
async function readSubmissionsFromFile(): Promise<OnboardingSubmission[]> {
  try {
    const content = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {}
  return inMemorySubmissions;
}

// Helper: Write submissions to server file or in-memory
async function writeSubmissionsToFile(list: OnboardingSubmission[]): Promise<void> {
  inMemorySubmissions = list;
  try {
    const dir = path.dirname(DATA_FILE);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(list, null, 2), "utf-8");
  } catch (err) {
    console.warn("[NOVAERA ONBOARDING] Serverless filesystem write fallback to memory:", err);
  }
}

// GET: Fetch all submissions
export async function GET() {
  try {
    const list = await readSubmissionsFromFile();

    // If Supabase is connected, optionally merge from Supabase
    if (supabase) {
      try {
        const { data: supaData } = await supabase.from("onboarding_submissions").select("*");
        if (supaData && supaData.length > 0) {
          const map = new Map<string, OnboardingSubmission>();
          list.forEach(s => map.set(s.id, s));
          supaData.forEach((s: any) => {
            map.set(s.id, {
              id: s.id,
              clientName: s.client_name,
              company: s.company,
              email: s.email,
              phone: s.phone,
              service: s.service,
              status: s.status,
              assignedProject: s.assigned_project,
              resumeToken: s.resume_token,
              declarationAccuracy: s.declaration_accuracy,
              declarationScope: s.declaration_scope,
              answers: s.answers || {},
              uploadedFiles: s.uploaded_files || [],
              notes: s.notes || [],
              statusHistory: s.status_history || [],
              clarificationRequests: s.clarification_requests || [],
              createdAt: s.created_at,
              updatedAt: s.updated_at
            });
          });
          return NextResponse.json({ success: true, submissions: Array.from(map.values()) });
        }
      } catch (supaErr) {
        console.error("[NOVAERA ONBOARDING] Supabase query failed, falling back to local file:", supaErr);
      }
    }

    return NextResponse.json({ success: true, submissions: list });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, submissions: [] }, { status: 500 });
  }
}

// POST: Submit a new onboarding brief
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      businessName,
      businessEmail,
      businessPhone,
      clientName,
      service = "Website Development",
      answers,
      uploadedFiles = [],
      declarationAccuracy = true,
      declarationScope = true,
      resumeToken = `tok_${Math.random().toString(36).substring(2, 10)}`
    } = body;

    if (!businessName || !businessEmail) {
      return NextResponse.json(
        { error: "Business Name and Business Email are required." },
        { status: 400 }
      );
    }

    const submissionId = `onb-${Date.now().toString().slice(-6)}`;
    const submissionDate = new Date().toISOString();

    const submission: OnboardingSubmission = {
      id: submissionId,
      clientName: clientName || answers?.primaryContactName || businessName,
      company: businessName,
      email: businessEmail,
      phone: businessPhone || answers?.businessPhone || "",
      service,
      status: "New",
      assignedProject: "",
      createdAt: submissionDate,
      updatedAt: submissionDate,
      resumeToken,
      declarationAccuracy,
      declarationScope,
      answers: {
        businessName,
        industry: answers?.industry || "Other",
        industryOther: answers?.industryOther || "",
        currentWebsiteUrl: answers?.currentWebsiteUrl || "",
        instagramUrl: answers?.instagramUrl || "",
        tiktokUrl: answers?.tiktokUrl || "",
        facebookUrl: answers?.facebookUrl || "",
        googleBusinessUrl: answers?.googleBusinessUrl || "",
        businessEmail,
        businessPhone: businessPhone || answers?.businessPhone || "",
        businessCountry: answers?.businessCountry || "Singapore",
        businessCity: answers?.businessCity || "Singapore",
        additionalLocations: answers?.additionalLocations || "",
        businessDescription: answers?.businessDescription || "",
        primaryGoals: answers?.primaryGoals || [],
        primaryGoalOther: answers?.primaryGoalOther || "",
        primaryAction: answers?.primaryAction || "Book a Call",
        primaryActionOther: answers?.primaryActionOther || "",
        currentProblems: answers?.currentProblems || "",
        successMetrics: answers?.successMetrics || "",
        primaryCustomer: answers?.primaryCustomer || "",
        customerLocations: answers?.customerLocations || [],
        customerLocationOther: answers?.customerLocationOther || "",
        customerType: answers?.customerType || "Both",
        pricePositioning: answers?.pricePositioning || "Premium",
        customerPainPoints: answers?.customerPainPoints || "",
        decisionFactors: answers?.decisionFactors || [],
        decisionFactorOther: answers?.decisionFactorOther || "",
        hasBrandGuidelines: answers?.hasBrandGuidelines || "No",
        brandPersonality: answers?.brandPersonality || [],
        brandPersonalityOther: answers?.brandPersonalityOther || "",
        brandFeelDescription: answers?.brandFeelDescription || "",
        avoidStyles: answers?.avoidStyles || "",
        hasExistingStructure: answers?.hasExistingStructure || "No",
        requiredPages: answers?.requiredPages || [],
        requiredPageOther: answers?.requiredPageOther || "",
        additionalPages: answers?.additionalPages || "",
        navigationPreference: answers?.navigationPreference || "",
        assetAvailability: answers?.assetAvailability || {},
        hasWebsiteCopy: answers?.hasWebsiteCopy || "No",
        features: answers?.features || [],
        featureOther: answers?.featureOther || "",
        ecommerceProductCount: answers?.ecommerceProductCount || "",
        ecommercePaymentProvider: answers?.ecommercePaymentProvider || "",
        ecommerceShippingRequirements: answers?.ecommerceShippingRequirements || "",
        ecommerceInventorySystem: answers?.ecommerceInventorySystem || "",
        ecommerceOtherIntegrations: answers?.ecommerceOtherIntegrations || "",
        bookingPlatform: answers?.bookingPlatform || "",
        bookingCalendar: answers?.bookingCalendar || "",
        bookingDuration: answers?.bookingDuration || "",
        bookingLocation: answers?.bookingLocation || "",
        bookingPaymentRequired: answers?.bookingPaymentRequired || "",
        crmName: answers?.crmName || "",
        crmIntegrationRequirements: answers?.crmIntegrationRequirements || "",
        competitors: answers?.competitors || [],
        designReferences: answers?.designReferences || [],
        benchmarkWebsites: answers?.benchmarkWebsites || "",
        avoidWebsites: answers?.avoidWebsites || "",
        primaryKeywords: answers?.primaryKeywords || [],
        targetLocations: answers?.targetLocations || [],
        targetLocationOther: answers?.targetLocationOther || "",
        seoGoogleBusinessUrl: answers?.seoGoogleBusinessUrl || "",
        currentlyRanksOnGoogle: answers?.currentlyRanksOnGoogle || "Not Sure",
        usesGoogleSearchConsole: answers?.usesGoogleSearchConsole || "Not Sure",
        specificTargetFocus: answers?.specificTargetFocus || "",
        desiredLaunchDate: answers?.desiredLaunchDate || "",
        projectPriority: answers?.projectPriority || "Standard",
        primaryContactName: answers?.primaryContactName || clientName || "",
        primaryContactEmail: answers?.primaryContactEmail || businessEmail,
        primaryContactPhone: answers?.primaryContactPhone || businessPhone || "",
        primaryContactRole: answers?.primaryContactRole || "",
        decisionMakerName: answers?.decisionMakerName || "",
        decisionMakerEmail: answers?.decisionMakerEmail || "",
        decisionMakerRole: answers?.decisionMakerRole || "",
        approverName: answers?.approverName || "",
        approverEmail: answers?.approverEmail || "",
        feedbackProcess: answers?.feedbackProcess || "Single Decision Maker",
        deadlinesOrConstraints: answers?.deadlinesOrConstraints || ""
      },
      uploadedFiles,
      notes: [],
      statusHistory: [
        {
          id: `hist-${Date.now()}`,
          submissionId,
          fromStatus: "New",
          toStatus: "New",
          author: "Client",
          note: "Initial website onboarding brief submitted.",
          timestamp: submissionDate
        }
      ],
      clarificationRequests: []
    };

    // 1. Save to persistent server JSON file
    const list = await readSubmissionsFromFile();
    list.unshift(submission);
    await writeSubmissionsToFile(list);

    // 2. Also register in local dbStore if running with in-memory adapter
    dbStore.saveOnboardingSubmission(submission);

    // 3. Track analytics event
    dbStore.recordOnboardingAnalytics({
      eventName: "onboarding_submitted",
      step: 11,
      sessionId: resumeToken,
      metadata: { submissionId, company: businessName }
    });

    // 4. Save to Supabase if connected
    if (supabase) {
      try {
        await supabase.from("onboarding_submissions").upsert([
          {
            id: submission.id,
            client_name: submission.clientName,
            company: submission.company,
            email: submission.email,
            phone: submission.phone || "",
            service: submission.service,
            status: submission.status,
            assigned_project: submission.assignedProject || "",
            resume_token: submission.resumeToken,
            declaration_accuracy: submission.declarationAccuracy,
            declaration_scope: submission.declarationScope,
            answers: submission.answers,
            uploaded_files: submission.uploadedFiles,
            notes: submission.notes || [],
            status_history: submission.statusHistory || [],
            clarification_requests: submission.clarificationRequests || [],
            created_at: submission.createdAt,
            updated_at: submission.updatedAt
          }
        ]);

        // Automatically sync to Client Hub in Supabase
        const clientName = submission.company || submission.clientName || "Unnamed Client";
        await supabase.from("clients").upsert([
          {
            id: `client-${submission.id}`,
            name: clientName,
            contact_name: submission.clientName || clientName,
            email: submission.email || "",
            phone: submission.phone || "",
            status: "Negotiate",
            package_type: submission.service || "Website Development",
            billing_frequency: "Project Scope",
            retainer_amount: 0,
            start_date: new Date().toISOString().split("T")[0],
            active_projects_count: 0,
            notes: `Service Need: ${submission.service || "Website Development"}. Onboarding Brief ID: ${submission.id}.`,
            current_phase: "Onboarding Intake",
            health_score: 100,
            kpi_progress: `Service: ${submission.service || "Website Development"}`
          }
        ]);
      } catch (supaErr) {
        console.error("[NOVAERA ONBOARDING] Supabase upsert error:", supaErr);
      }
    }

    try {
      dbStore.syncOnboardingClients();
    } catch {}

    // 5. Send confirmation email to client if Resend is configured
    if (resend) {
      try {
        await resend.emails.send({
          from: "NOVAERA Onboarding <director@novaera.sg>",
          to: businessEmail,
          subject: "Your NOVAERA Website Brief Has Been Received",
          html: `
            <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background-color: #F7F7F7; color: #0A0A0A; border-radius: 8px;">
              <div style="margin-bottom: 24px;">
                <span style="font-size: 20px; font-weight: 800; letter-spacing: 2px;">NOVAERA</span>
                <span style="color: #F26A55; font-size: 11px; font-weight: bold; margin-left: 8px; text-transform: uppercase;">Growth Systems</span>
              </div>
              
              <div style="background-color: #FFFFFF; padding: 32px; border-radius: 6px; border: 1px solid #EAEAEA;">
                <h1 style="font-size: 24px; font-weight: 800; margin-top: 0; color: #0A0A0A; line-height: 1.3;">Your Website Brief Is In.</h1>
                <p style="font-size: 15px; line-height: 1.6; color: #444444;">
                  Thank you for completing the strategic onboarding brief for <strong>${businessName}</strong>. We've received your detailed requirements and project parameters.
                </p>

                <div style="background-color: #F7F7F7; border-left: 3px solid #F26A55; padding: 16px; margin: 24px 0;">
                  <div style="font-size: 11px; text-transform: uppercase; color: #888888; letter-spacing: 1px; margin-bottom: 4px;">Project Status</div>
                  <div style="font-size: 16px; font-weight: bold; color: #0A0A0A;">Brief Submitted</div>
                  <div style="font-size: 11px; text-transform: uppercase; color: #888888; letter-spacing: 1px; margin-top: 12px; margin-bottom: 4px;">Next Stage</div>
                  <div style="font-size: 14px; font-weight: 600; color: #F26A55;">Strategy & Production Planning</div>
                </div>

                <h3 style="font-size: 16px; font-weight: 700; margin-top: 24px; margin-bottom: 8px;">What Happens Next</h3>
                <ul style="font-size: 14px; line-height: 1.7; color: #555555; padding-left: 20px;">
                  <li>Our technical director and design lead will review your answers, competitor benchmarks, and uploaded assets.</li>
                  <li>We will prepare your comprehensive website architecture and production roadmap.</li>
                  <li>Our team will schedule your strategic alignment walkthrough within 2 business days.</li>
                </ul>

                <p style="font-size: 14px; line-height: 1.6; color: #666666; margin-top: 24px;">
                  If you need to update any information or send additional assets, you can reply directly to this email.
                </p>
              </div>

              <div style="text-align: center; margin-top: 24px; font-size: 12px; color: #888888;">
                NOVAERA • Singapore • Kuala Lumpur • Global<br/>
                Digital Infrastructure & Growth Systems
              </div>
            </div>
          `
        });
      } catch (emailErr) {
        console.error("[NOVAERA ONBOARDING] Error sending client confirmation email:", emailErr);
      }

      try {
        await resend.emails.send({
          from: "NOVAERA System <system@novaera.sg>",
          to: adminEmail,
          subject: `New Website Onboarding Submitted - ${businessName}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; background-color: #f7f7f7;">
              <h2 style="color: #0a0a0a; margin-top: 0;">New Website Onboarding Submitted</h2>
              <p>A new client onboarding brief has been submitted for <strong>${businessName}</strong>.</p>
              <ul>
                <li><strong>Client:</strong> ${submission.clientName}</li>
                <li><strong>Email:</strong> ${businessEmail}</li>
                <li><strong>Industry:</strong> ${answers?.industry || "Other"}</li>
                <li><strong>Priority:</strong> ${answers?.projectPriority || "Standard"}</li>
                <li><strong>Target Launch:</strong> ${answers?.desiredLaunchDate || "Not Specified"}</li>
              </ul>
              <p><a href="/admin/onboarding?id=${submissionId}" style="display: inline-block; background-color: #0A0A0A; color: #FFFFFF; padding: 10px 18px; text-decoration: none; border-radius: 4px; font-weight: bold;">View in Admin Dashboard</a></p>
            </div>
          `
        });
      } catch (adminEmailErr) {
        console.error("[NOVAERA ONBOARDING] Error sending admin alert email:", adminEmailErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Onboarding brief submitted successfully.",
      submissionId,
      resumeToken,
      submission
    });
  } catch (error: any) {
    console.error("[NOVAERA ONBOARDING API] Submit error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred while processing onboarding.", details: error.message },
      { status: 500 }
    );
  }
}

// PATCH: Update an onboarding submission (status, project, notes, etc.)
export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, updates } = body;

    if (!id || !updates) {
      return NextResponse.json({ error: "id and updates are required." }, { status: 400 });
    }

    const list = await readSubmissionsFromFile();
    const index = list.findIndex(s => s.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    }

    list[index] = {
      ...list[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    await writeSubmissionsToFile(list);
    dbStore.updateOnboardingSubmission(id, updates);

    return NextResponse.json({ success: true, submission: list[index] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE: Delete a submission
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    let id = searchParams.get("id");

    if (!id) {
      try {
        const body = await req.json();
        id = body?.id;
      } catch {}
    }

    if (!id) {
      return NextResponse.json({ error: "id parameter is required." }, { status: 400 });
    }

    const list = await readSubmissionsFromFile();
    const filtered = list.filter(s => s.id !== id);
    await writeSubmissionsToFile(filtered);

    // Delete from Supabase if connected
    if (supabase) {
      try {
        await supabase.from("onboarding_submissions").delete().eq("id", id);
      } catch (supaErr) {
        console.error("[NOVAERA ONBOARDING] Supabase submission delete error:", supaErr);
      }
    }

    // Also remove from local dbStore if running with in-memory adapter
    try {
      dbStore.deleteOnboardingSubmission(id);
    } catch {}

    return NextResponse.json({ success: true, message: "Submission removed." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
