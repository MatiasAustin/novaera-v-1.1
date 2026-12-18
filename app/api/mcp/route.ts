import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import {
  readSiteContent,
  writeSiteContent,
  saveMediaAsset,
  listManagedAssets,
} from "@/lib/site-content-server";
import { PortfolioProject } from "@/lib/site-content";
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

const MCP_PROTOCOL_VERSION = "2024-11-05";

const MCP_TOOLS = [
  {
    name: "get_site_content",
    description:
      "Read the complete live NOVAERA site configuration, including brand assets (logo, favicon, OG image), theme colors, hero copy, services, portfolio projects, and contact info.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "update_brand_assets",
    description:
      "Update NOVAERA brand assets (logoMark, logoLight, logoDark, favicon, appleTouchIcon, ogImage) from a URL, base64 data URI, or local path without manual upload. Automatically updates favicon and public asset files.",
    inputSchema: {
      type: "object",
      properties: {
        assetType: {
          type: "string",
          enum: [
            "logoMark",
            "logoLight",
            "logoDark",
            "favicon",
            "appleTouchIcon",
            "ogImage",
          ],
          description: "Which brand asset slot to update.",
        },
        source: {
          type: "string",
          description:
            "Image source: an https:// URL, a base64 data URI (data:image/...;base64,...), or an existing /public relative path.",
        },
        filename: {
          type: "string",
          description: "Optional custom filename (e.g. novaera-logo.svg).",
        },
      },
      required: ["assetType", "source"],
    },
  },
  {
    name: "upload_media_asset",
    description:
      "Save any image or visual asset (project cover, gallery image, editorial photo) into public/uploads/ via URL or base64 data URI and return its public path.",
    inputSchema: {
      type: "object",
      properties: {
        source: {
          type: "string",
          description: "Image URL or base64 data URI.",
        },
        filename: {
          type: "string",
          description: "Target filename (e.g. project-hero.webp).",
        },
      },
      required: ["source", "filename"],
    },
  },
  {
    name: "update_homepage_content",
    description:
      "Update NOVAERA homepage copy and sections: brandName, tagline, announcement bar, hero headline/closing/manifesto/metrics, scroll statement, services, jumpTiles, finalCta, or contact info.",
    inputSchema: {
      type: "object",
      properties: {
        brandName: { type: "string" },
        tagline: { type: "string" },
        description: { type: "string" },
        announcement: {
          type: "object",
          properties: {
            enabled: { type: "boolean" },
            text: { type: "string" },
            linkLabel: { type: "string" },
            href: { type: "string" },
          },
        },
        hero: {
          type: "object",
          properties: {
            headline: { type: "string" },
            closingHeadline: { type: "string" },
            manifestoWords: { type: "array", items: { type: "string" } },
            metrics: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  value: { type: "string" },
                  label: { type: "string" },
                },
              },
            },
          },
        },
        statement: {
          type: "object",
          properties: {
            prefix: { type: "string" },
            suffix: { type: "string" },
          },
        },
        finalCta: {
          type: "object",
          properties: {
            headline: { type: "string" },
            buttonLabel: { type: "string" },
            buttonHref: { type: "string" },
          },
        },
        contact: {
          type: "object",
          properties: {
            email: { type: "string" },
            locations: { type: "string" },
            instagram: { type: "string" },
            linkedin: { type: "string" },
            founderNote: { type: "string" },
          },
        },
      },
    },
  },
  {
    name: "update_brand_theme",
    description:
      "Update NOVAERA brand accent colors (accentLight, accentDark, announcementBg, announcementText).",
    inputSchema: {
      type: "object",
      properties: {
        accentLight: { type: "string", description: "Hex color e.g. #F26A55" },
        accentDark: { type: "string", description: "Hex color e.g. #FF7A66" },
        announcementBg: { type: "string" },
        announcementText: { type: "string" },
      },
    },
  },
  {
    name: "upsert_case_study",
    description:
      "Create or update a NOVAERA portfolio case study by slug. Supports uploading coverImage from a URL or base64 data URI automatically.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string" },
        client: { type: "string" },
        title: { type: "string" },
        sector: { type: "string" },
        tagline: { type: "string" },
        location: { type: "string" },
        year: { type: "string" },
        result: { type: "string" },
        services: { type: "array", items: { type: "string" } },
        brandBg: { type: "string" },
        brandInk: { type: "string" },
        backdropType: {
          type: "string",
          enum: ["crumb", "velapay", "kor", "mono", "alba", "shun"],
        },
        coverImage: {
          type: "string",
          description: "Public path, https:// URL, or base64 data URI.",
        },
        summary: { type: "string" },
        challenge: { type: "string" },
        solution: { type: "string" },
        featured: { type: "boolean" },
      },
      required: ["slug", "client", "title"],
    },
  },
  {
    name: "delete_case_study",
    description: "Remove a portfolio case study by slug.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string" },
      },
      required: ["slug"],
    },
  },
  {
    name: "list_assets",
    description:
      "List all managed brand logos, favicons, OG images, and showcase media files currently stored in public/.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

function checkAuth(req: NextRequest): boolean {
  // 1. Allow authenticated Admin dashboard sessions
  const adminToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (verifyAdminSessionToken(adminToken)) return true;

  // 2. Allow external MCP clients with valid Bearer token
  const apiKey = process.env.NOVAERA_MCP_API_KEY;
  if (apiKey) {
    const auth = req.headers.get("authorization") || "";
    if (auth === `Bearer ${apiKey}`) return true;
  }

  // 3. In local development without an API key configured, allow localhost CLI bridge
  if (process.env.NODE_ENV !== "production" && !apiKey) {
    return true;
  }

  return false;
}

async function executeTool(
  name: string,
  args: Record<string, unknown>
): Promise<{ content: Array<{ type: "text"; text: string }>; isError?: boolean }> {
  try {
    switch (name) {
      case "get_site_content": {
        const content = await readSiteContent();
        return {
          content: [{ type: "text", text: JSON.stringify(content, null, 2) }],
        };
      }

      case "list_assets": {
        const assets = await listManagedAssets();
        return {
          content: [{ type: "text", text: JSON.stringify({ count: assets.length, assets }, null, 2) }],
        };
      }

      case "upload_media_asset": {
        const source = String(args.source || "");
        const filename = String(args.filename || `upload-${Date.now()}.png`);
        const saved = await saveMediaAsset({ source, filename });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  ok: true,
                  publicUrl: saved.publicUrl,
                  bytes: saved.bytes,
                },
                null,
                2
              ),
            },
          ],
        };
      }

      case "update_brand_assets": {
        const assetType = String(args.assetType || "") as keyof Awaited<
          ReturnType<typeof readSiteContent>
        >["assets"];
        const source = String(args.source || "");
        const filename = args.filename ? String(args.filename) : undefined;

        const current = await readSiteContent();
        let finalUrl = source;

        const isExternalOrData =
          source.startsWith("http://") ||
          source.startsWith("https://") ||
          source.startsWith("data:") ||
          (!source.startsWith("/") && source.length > 64);

        if (isExternalOrData) {
          const targetMap: Partial<Record<typeof assetType, string>> = {
            favicon: "favicon.ico",
            appleTouchIcon: "apple-touch-icon.png",
            ogImage: "og-image.jpg",
          };
          const saved = await saveMediaAsset({
            source,
            filename: filename || `${assetType}-${Date.now()}`,
            targetPublicPath: targetMap[assetType],
          });
          finalUrl = saved.publicUrl;

          // Also sync app/favicon.ico when updating favicon
          if (assetType === "favicon") {
            const appFavicon = path.join(process.cwd(), "app", "favicon.ico");
            const buf = await fs.readFile(saved.absolutePath);
            await fs.writeFile(appFavicon, buf);
          }
        }

        current.assets[assetType] = finalUrl;
        const updated = await writeSiteContent(current);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  ok: true,
                  assetType,
                  publicUrl: finalUrl,
                  assets: updated.assets,
                },
                null,
                2
              ),
            },
          ],
        };
      }

      case "update_homepage_content": {
        const current = await readSiteContent();
        const next = {
          ...current,
          ...(args.brandName ? { brandName: String(args.brandName) } : {}),
          ...(args.tagline ? { tagline: String(args.tagline) } : {}),
          ...(args.description ? { description: String(args.description) } : {}),
          announcement: {
            ...current.announcement,
            ...((args.announcement as Record<string, unknown>) || {}),
          },
          hero: {
            ...current.hero,
            ...((args.hero as Record<string, unknown>) || {}),
          },
          statement: {
            ...current.statement,
            ...((args.statement as Record<string, unknown>) || {}),
          },
          finalCta: {
            ...current.finalCta,
            ...((args.finalCta as Record<string, unknown>) || {}),
          },
          contact: {
            ...current.contact,
            ...((args.contact as Record<string, unknown>) || {}),
          },
        };
        const saved = await writeSiteContent(next);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({ ok: true, updatedAt: saved.updatedAt }, null, 2),
            },
          ],
        };
      }

      case "update_brand_theme": {
        const current = await readSiteContent();
        current.theme = {
          ...current.theme,
          ...(args.accentLight ? { accentLight: String(args.accentLight) } : {}),
          ...(args.accentDark ? { accentDark: String(args.accentDark) } : {}),
          ...(args.announcementBg
            ? { announcementBg: String(args.announcementBg) }
            : {}),
          ...(args.announcementText
            ? { announcementText: String(args.announcementText) }
            : {}),
        };
        const saved = await writeSiteContent(current);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({ ok: true, theme: saved.theme }, null, 2),
            },
          ],
        };
      }

      case "upsert_case_study": {
        const current = await readSiteContent();
        const slug = String(args.slug);
        let coverImage = args.coverImage ? String(args.coverImage) : undefined;

        if (
          coverImage &&
          (coverImage.startsWith("http://") ||
            coverImage.startsWith("https://") ||
            coverImage.startsWith("data:"))
        ) {
          const saved = await saveMediaAsset({
            source: coverImage,
            filename: `case-${slug}-${Date.now()}`,
          });
          coverImage = saved.publicUrl;
        }

        const existingIdx = current.projects.findIndex((p) => p.slug === slug);
        const existing = existingIdx >= 0 ? current.projects[existingIdx] : null;

        const nextProject: PortfolioProject = {
          slug,
          client: String(args.client || existing?.client || slug),
          title: String(args.title || existing?.title || ""),
          sector: String(args.sector || existing?.sector || "Consumer"),
          tagline: String(args.tagline || existing?.tagline || ""),
          location: String(args.location || existing?.location || "Singapore"),
          year: String(args.year || existing?.year || "2026"),
          result: String(args.result || existing?.result || ""),
          metrics: existing?.metrics || [],
          services: Array.isArray(args.services)
            ? args.services.map(String)
            : existing?.services || ["Brand Identity", "Web Platform"],
          brandBg: String(args.brandBg || existing?.brandBg || "#18181B"),
          brandInk: String(args.brandInk || existing?.brandInk || "#FFFFFF"),
          backdropType: (args.backdropType as PortfolioProject["backdropType"]) ||
            existing?.backdropType ||
            "alba",
          coverImage:
            coverImage || existing?.coverImage || "/showcase/v5/crumb-brandkit.webp",
          summary: String(args.summary || existing?.summary || ""),
          challenge: String(args.challenge || existing?.challenge || ""),
          solution: String(args.solution || existing?.solution || ""),
          exhibits: existing?.exhibits || [],
          featured:
            typeof args.featured === "boolean"
              ? args.featured
              : existing?.featured ?? true,
        };

        if (existingIdx >= 0) {
          current.projects[existingIdx] = nextProject;
        } else {
          current.projects.unshift(nextProject);
        }

        await writeSiteContent(current);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  ok: true,
                  action: existingIdx >= 0 ? "updated" : "created",
                  project: nextProject,
                },
                null,
                2
              ),
            },
          ],
        };
      }

      case "delete_case_study": {
        const current = await readSiteContent();
        const slug = String(args.slug);
        const before = current.projects.length;
        current.projects = current.projects.filter((p) => p.slug !== slug);
        await writeSiteContent(current);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                ok: true,
                deleted: before - current.projects.length,
                slug,
              }),
            },
          ],
        };
      }

      default:
        return {
          isError: true,
          content: [{ type: "text", text: `Unknown tool: ${name}` }],
        };
    }
  } catch (err) {
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: `Tool error (${name}): ${
            err instanceof Error ? err.message : String(err)
          }`,
        },
      ],
    };
  }
}

export async function GET() {
  return NextResponse.json({
    name: "novaera-cms-mcp",
    version: "1.0.0",
    protocol: "MCP JSON-RPC 2.0 (Streamable HTTP)",
    endpoint: "/api/mcp",
    tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
  });
}

export async function POST(req: NextRequest) {
  if (!checkAuth(req)) {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32001, message: "Unauthorized MCP request" },
      },
      { status: 401 }
    );
  }

  let body: {
    jsonrpc?: string;
    id?: string | number | null;
    method?: string;
    params?: Record<string, unknown>;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      },
      { status: 400 }
    );
  }

  const id = body.id ?? null;
  const method = body.method || "";
  const params = body.params || {};

  if (method === "initialize") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
        },
        serverInfo: {
          name: "novaera-cms-mcp",
          version: "1.0.0",
        },
      },
    });
  }

  if (method === "notifications/initialized") {
    return NextResponse.json({ jsonrpc: "2.0", id, result: {} });
  }

  if (method === "tools/list") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: { tools: MCP_TOOLS },
    });
  }

  if (method === "tools/call") {
    const toolName = String(params.name || "");
    const toolArgs = (params.arguments as Record<string, unknown>) || {};
    const result = await executeTool(toolName, toolArgs);
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result,
    });
  }

  if (method === "resources/list") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: {
        resources: [
          {
            uri: "novaera://site-content",
            name: "NOVAERA Live Site Content",
            mimeType: "application/json",
            description: "Full JSON state of Novaera copy, assets, and projects.",
          },
          {
            uri: "novaera://assets",
            name: "NOVAERA Managed Assets",
            mimeType: "application/json",
            description: "List of logos, favicons, OG images, and showcase media.",
          },
        ],
      },
    });
  }

  if (method === "resources/read") {
    const uri = String(params.uri || "");
    if (uri === "novaera://site-content") {
      const content = await readSiteContent();
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          contents: [
            {
              uri,
              mimeType: "application/json",
              text: JSON.stringify(content, null, 2),
            },
          ],
        },
      });
    }
    if (uri === "novaera://assets") {
      const assets = await listManagedAssets();
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          contents: [
            {
              uri,
              mimeType: "application/json",
              text: JSON.stringify(assets, null, 2),
            },
          ],
        },
      });
    }
  }

  return NextResponse.json(
    {
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    },
    { status: 404 }
  );
}
