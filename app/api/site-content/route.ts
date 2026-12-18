import { NextRequest, NextResponse } from "next/server";
import { readSiteContent, writeSiteContent } from "@/lib/site-content-server";

export const dynamic = "force-dynamic";

export async function GET() {
  const content = await readSiteContent();
  return NextResponse.json(content, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PATCH(req: NextRequest) {
  const apiKey = process.env.NOVAERA_MCP_API_KEY;
  if (apiKey) {
    const auth = req.headers.get("authorization") || "";
    if (auth !== `Bearer ${apiKey}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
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
