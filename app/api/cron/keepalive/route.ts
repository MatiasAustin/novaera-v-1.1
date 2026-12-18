import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  return handlePing(req);
}

export async function POST(req: Request) {
  return handlePing(req);
}

async function handlePing(req: Request) {
  const startTime = Date.now();

  // Optional: verify CRON_SECRET if set
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const authHeader = req.headers.get("authorization");
    const { searchParams } = new URL(req.url);
    const queryKey = searchParams.get("key");
    const bearer = authHeader ? authHeader.replace(/^Bearer\s+/i, "") : null;

    if (bearer !== cronSecret && queryKey !== cronSecret) {
      return NextResponse.json(
        { error: "Unauthorized. Provide valid Bearer token or ?key= query parameter." },
        { status: 401 }
      );
    }
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.json({
      status: "warning",
      message: "Supabase environment variables (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY) are not set. Running in local fallback mode.",
      timestamp: new Date().toISOString(),
      configured: false
    }, { status: 200 });
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false }
    });

    // 1. Primary Query: lightweight query on leads table
    let queryResult = await supabase.from("leads").select("id").limit(1);

    // 2. Fallback Query: if leads table is not initialized yet, query onboarding_submissions
    if (queryResult.error) {
      const fallbackResult = await supabase.from("onboarding_submissions").select("id").limit(1);
      if (!fallbackResult.error) {
        queryResult = fallbackResult;
      }
    }

    const latencyMs = Date.now() - startTime;
    const now = new Date();
    const nextRecommendedPing = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000); // 3 days

    // Mask the Supabase project domain for security
    const maskedUrl = supabaseUrl.replace(/https:\/\/(.{4}).*(\.supabase\.co)/, "https://$1***$2");

    return NextResponse.json({
      status: "success",
      message: "Supabase keepalive ping executed successfully. Project pause timer reset.",
      targetUrl: maskedUrl,
      latencyMs,
      timestamp: now.toISOString(),
      nextRecommendedPing: nextRecommendedPing.toISOString(),
      databaseActive: true,
      hasError: !!queryResult.error,
      errorDetail: queryResult.error ? queryResult.error.message : null
    }, { status: 200 });

  } catch (err: any) {
    const latencyMs = Date.now() - startTime;
    return NextResponse.json({
      status: "error",
      message: "Failed to ping Supabase instance.",
      error: err?.message || String(err),
      latencyMs,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}
