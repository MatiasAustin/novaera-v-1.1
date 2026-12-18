"use client";

import React, { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useSiteContent } from "@/components/SiteContentContext";

const SAMPLE_CONFIG = `{
  "mcpServers": {
    "novaera-cms": {
      "command": "node",
      "args": ["mcp/novaera-mcp-server.mjs"],
      "env": {
        "NOVAERA_MCP_URL": "http://localhost:3000/api/mcp"
      }
    }
  }
}`;

export default function McpStudioPage() {
  const { content, refresh } = useSiteContent();
  const [assetType, setAssetType] = useState("logoMark");
  const [assetSource, setAssetSource] = useState("");
  const [headline, setHeadline] = useState(content.hero.headline);
  const [accentColor, setAccentColor] = useState(content.theme.accentLight);
  const [output, setOutput] = useState<string>("");
  const [busy, setBusy] = useState(false);

  const callMcp = async (name: string, args: Record<string, unknown>) => {
    setBusy(true);
    try {
      const res = await fetch("/api/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: Date.now(),
          method: "tools/call",
          params: { name, arguments: args },
        }),
      });
      const json = await res.json();
      setOutput(JSON.stringify(json, null, 2));
      await refresh();
    } catch (err) {
      setOutput(String(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation />

      <main className="grow">
        <section
          className="pt-16 pb-12 sm:pt-24 sm:pb-16"
          style={{ borderBottom: "1px solid var(--nv-line)" }}
        >
          <div className="nv-wrap">
            <div className="nv-eyebrow mb-4">Model Context Protocol · Live CMS</div>
            <h1
              className="nv-hero-closing m-0 max-w-[920px]"
              style={{ color: "var(--nv-ink)" }}
            >
              Update logos, favicons, images & copy directly via MCP.
            </h1>
            <p
              className="mt-5 mb-0 text-[16px] max-w-[660px]"
              style={{ color: "var(--nv-muted)" }}
            >
              Endpoint: <code className="font-mono">/api/mcp</code> (JSON-RPC 2.0
              Streamable HTTP) and{" "}
              <code className="font-mono">mcp/novaera-mcp-server.mjs</code>{" "}
              (stdio bridge for Antigravity, Cursor, and Claude Desktop).
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="nv-wrap grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Live MCP Tool Runner */}
            <div className="lg:col-span-7 space-y-8">
              {/* Tool 1: Update Brand Assets (Logo, Favicon, OG Image) */}
              <div
                className="p-7 space-y-5"
                style={{ border: "1px solid var(--nv-line)" }}
              >
                <div className="nv-eyebrow">Tool: update_brand_assets</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <select
                    value={assetType}
                    onChange={(e) => setAssetType(e.target.value)}
                    className="h-[44px] px-3 text-[14px]"
                    style={{
                      backgroundColor: "var(--nv-paper)",
                      border: "1px solid var(--nv-line)",
                      color: "var(--nv-ink)",
                    }}
                  >
                    <option value="logoMark">Logo Mark</option>
                    <option value="favicon">Favicon (.ico / .png)</option>
                    <option value="appleTouchIcon">Apple Touch Icon</option>
                    <option value="ogImage">OG Social Image</option>
                  </select>

                  <input
                    type="text"
                    value={assetSource}
                    onChange={(e) => setAssetSource(e.target.value)}
                    placeholder="https://... or data:image/png;base64,..."
                    className="sm:col-span-2 h-[44px] px-3 text-[14px] bg-transparent"
                    style={{
                      border: "1px solid var(--nv-line)",
                      color: "var(--nv-ink)",
                    }}
                  />
                </div>
                <button
                  type="button"
                  disabled={busy || !assetSource}
                  onClick={() =>
                    callMcp("update_brand_assets", {
                      assetType,
                      source: assetSource,
                    })
                  }
                  className="px-6 h-[44px] text-[14px] font-medium border-0 cursor-pointer bg-[var(--nv-ink)] text-[var(--nv-paper)] hover:bg-[var(--nv-accent)] hover:text-white transition-colors"
                >
                  Run update_brand_assets →
                </button>
              </div>

              {/* Tool 2: Update Hero Headline & Brand Accent */}
              <div
                className="p-7 space-y-5"
                style={{ border: "1px solid var(--nv-line)" }}
              >
                <div className="nv-eyebrow">
                  Tools: update_homepage_content & update_brand_theme
                </div>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full h-[44px] px-3 text-[14px] bg-transparent"
                  style={{
                    border: "1px solid var(--nv-line)",
                    color: "var(--nv-ink)",
                  }}
                />
                <div className="flex flex-wrap items-center gap-4">
                  <label className="text-[13px] flex items-center gap-2">
                    <span style={{ color: "var(--nv-muted)" }}>Accent:</span>
                    <input
                      type="color"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="w-10 h-8 border-0 cursor-pointer bg-transparent"
                    />
                    <span className="font-mono text-[12px]">{accentColor}</span>
                  </label>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      callMcp("update_homepage_content", {
                        hero: { headline },
                      })
                    }
                    className="px-5 h-[42px] text-[13px] font-medium border-0 cursor-pointer bg-[var(--nv-ink)] text-[var(--nv-paper)] hover:bg-[var(--nv-accent)] hover:text-white transition-colors"
                  >
                    Save Hero Copy
                  </button>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                      callMcp("update_brand_theme", {
                        accentLight: accentColor,
                      })
                    }
                    className="px-5 h-[42px] text-[13px] font-medium cursor-pointer bg-transparent hover:bg-[var(--nv-surface)] transition-colors"
                    style={{
                      border: "1px solid var(--nv-line)",
                      color: "var(--nv-ink)",
                    }}
                  >
                    Apply Accent Color
                  </button>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => callMcp("list_assets", {})}
                    className="px-5 h-[42px] text-[13px] font-medium cursor-pointer bg-transparent hover:bg-[var(--nv-surface)] transition-colors"
                    style={{
                      border: "1px solid var(--nv-line)",
                      color: "var(--nv-ink)",
                    }}
                  >
                    List Assets
                  </button>
                </div>
              </div>

              {output && (
                <pre
                  className="p-5 text-[12px] font-mono overflow-x-auto max-h-[320px] m-0"
                  style={{
                    backgroundColor: "var(--nv-surface)",
                    border: "1px solid var(--nv-line)",
                    color: "var(--nv-ink)",
                  }}
                >
                  {output}
                </pre>
              )}
            </div>

            {/* Right: MCP Client Configuration */}
            <div className="lg:col-span-5 space-y-6">
              <div
                className="p-7 space-y-4"
                style={{
                  backgroundColor: "var(--nv-surface)",
                  border: "1px solid var(--nv-line)",
                }}
              >
                <div className="nv-eyebrow">Connect from Antigravity / Cursor</div>
                <p
                  className="m-0 text-[14px] leading-relaxed"
                  style={{ color: "var(--nv-muted)" }}
                >
                  Add this entry to your MCP client config to update Novaera
                  logos, favicons, showcase media, and copy directly from chat:
                </p>
                <pre
                  className="p-4 text-[12px] font-mono overflow-x-auto m-0"
                  style={{
                    backgroundColor: "var(--nv-paper)",
                    border: "1px solid var(--nv-line)",
                    color: "var(--nv-ink)",
                  }}
                >
                  {SAMPLE_CONFIG}
                </pre>
              </div>

              <div
                className="p-7 space-y-3"
                style={{ border: "1px solid var(--nv-line)" }}
              >
                <div className="nv-eyebrow">Available MCP Tools (8)</div>
                <ul
                  className="list-none p-0 m-0 space-y-2 text-[13px] font-mono"
                  style={{ color: "var(--nv-ink)" }}
                >
                  <li>• get_site_content</li>
                  <li>• update_brand_assets</li>
                  <li>• upload_media_asset</li>
                  <li>• update_homepage_content</li>
                  <li>• update_brand_theme</li>
                  <li>• upsert_case_study</li>
                  <li>• delete_case_study</li>
                  <li>• list_assets</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
