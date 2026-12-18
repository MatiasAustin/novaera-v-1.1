import { NextResponse } from "next/server";
import { dbStore } from "@/lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.json({ error: "Token is required." }, { status: 400 });
    }

    const draft = dbStore.getOnboardingDraft(token);
    if (!draft) {
      return NextResponse.json({ found: false, draft: null }, { status: 404 });
    }

    return NextResponse.json({ found: true, draft });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { token, service, step, answers, uploadedFiles } = body;

    const resumeToken = token || `tok_${Math.random().toString(36).substring(2, 10)}`;
    const saved = dbStore.saveOnboardingDraft(resumeToken, {
      token: resumeToken,
      service: service || "Website Development",
      step: step || 1,
      answers: answers || {},
      uploadedFiles: uploadedFiles || []
    });

    return NextResponse.json({
      success: true,
      token: resumeToken,
      draft: saved,
      savedAt: new Date().toISOString()
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
