import { NextResponse } from "next/server";
import { dbStore } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { eventName, step, sessionId, metadata } = body;

    if (!eventName) {
      return NextResponse.json({ error: "eventName is required." }, { status: 400 });
    }

    const event = dbStore.recordOnboardingAnalytics({
      eventName,
      step,
      sessionId: sessionId || "anon",
      metadata
    });

    return NextResponse.json({ success: true, event });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const summary = dbStore.getOnboardingAnalyticsSummary();
    return NextResponse.json({ success: true, summary });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
