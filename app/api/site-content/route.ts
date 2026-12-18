import { NextRequest, NextResponse } from "next/server";
import { readSiteContent, writeSiteContent } from "@/lib/site-content-server";
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

function isAuthorized(req: NextRequest): boolean {
  const adminToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (verifyAdminSessionToken(adminToken)) return true;

  const apiKey = process.env.NOVAERA_MCP_API_KEY;
  if (apiKey) {
    const auth = req.headers.get("authorization") || "";
    if (auth === `Bearer ${apiKey}`) return true;
  }

  return process.env.NODE_ENV !== "production" && !apiKey;
}

export async function GET() {
  const content = await readSiteContent();
  return NextResponse.json(content, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PATCH(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const patch = await req.json();
    const current = await readSiteContent();
    const merged = {
      ...current,
      ...patch,
      assets: { ...current.assets, ...(patch.assets || {}) },
      theme: { ...current.theme, ...(patch.theme || {}) },
      announcement: { ...current.announcement, ...(patch.announcement || {}) },
      hero: { ...current.hero, ...(patch.hero || {}) },
      statement: { ...current.statement, ...(patch.statement || {}) },
      finalCta: { ...current.finalCta, ...(patch.finalCta || {}) },
      contact: { ...current.contact, ...(patch.contact || {}) },
    };
    const saved = await writeSiteContent(merged);
    return NextResponse.json({ ok: true, content: saved });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update content" },
      { status: 400 }
    );
  }
}
