import fs from "node:fs/promises";
import path from "node:path";
import { DEFAULT_SITE_CONTENT, SiteContent } from "./site-content";

const CONTENT_FILE = path.join(process.cwd(), "data", "site-content.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

export async function readSiteContent(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return {
      ...DEFAULT_SITE_CONTENT,
      ...parsed,
      assets: { ...DEFAULT_SITE_CONTENT.assets, ...(parsed.assets || {}) },
      theme: { ...DEFAULT_SITE_CONTENT.theme, ...(parsed.theme || {}) },
      announcement: {
        ...DEFAULT_SITE_CONTENT.announcement,
        ...(parsed.announcement || {}),
      },
      hero: { ...DEFAULT_SITE_CONTENT.hero, ...(parsed.hero || {}) },
      statement: {
        ...DEFAULT_SITE_CONTENT.statement,
        ...(parsed.statement || {}),
      },
      finalCta: {
        ...DEFAULT_SITE_CONTENT.finalCta,
        ...(parsed.finalCta || {}),
      },
      contact: { ...DEFAULT_SITE_CONTENT.contact, ...(parsed.contact || {}) },
      services: parsed.services?.length
        ? parsed.services
        : DEFAULT_SITE_CONTENT.services,
      jumpTiles: parsed.jumpTiles?.length
        ? parsed.jumpTiles
        : DEFAULT_SITE_CONTENT.jumpTiles,
      projects: parsed.projects?.length
        ? parsed.projects
        : DEFAULT_SITE_CONTENT.projects,
      reviews: parsed.reviews?.length
        ? parsed.reviews
        : DEFAULT_SITE_CONTENT.reviews,
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

export async function writeSiteContent(next: SiteContent): Promise<SiteContent> {
  const payload: SiteContent = {
    ...next,
    updatedAt: new Date().toISOString(),
  };
  await fs.mkdir(path.dirname(CONTENT_FILE), { recursive: true });
  await fs.writeFile(CONTENT_FILE, JSON.stringify(payload, null, 2), "utf-8");
  return payload;
}

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "-").replace(/-+/g, "-");
}

function extensionFromMime(mime: string): string {
  const map: Record<string, string> = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/webp": ".webp",
    "image/svg+xml": ".svg",
    "image/x-icon": ".ico",
    "image/vnd.microsoft.icon": ".ico",
    "image/gif": ".gif",
    "image/avif": ".avif",
  };
  return map[mime.toLowerCase()] || ".png";
}

/**
 * Save a media asset from either:
 * - base64 data URI ("data:image/png;base64,...")
 * - raw base64 string (with filename)
 * - remote https:// URL (fetched server-side)
 * - local file path (when called from local MCP stdio server)
 */
export async function saveMediaAsset(opts: {
  source: string;
  filename?: string;
  targetPublicPath?: string;
}): Promise<{ publicUrl: string; absolutePath: string; bytes: number }> {
  const { source, filename, targetPublicPath } = opts;
  let buffer: Buffer;
  let inferredExt = "";

  if (source.startsWith("data:")) {
    const match = source.match(/^data:([^;]+);base64,(.+)$/);
    if (!match) {
      throw new Error("Invalid data URI format. Expected base64 data URI.");
    }
    inferredExt = extensionFromMime(match[1]);
    buffer = Buffer.from(match[2], "base64");
  } else if (source.startsWith("http://") || source.startsWith("https://")) {
    const res = await fetch(source);
    if (!res.ok) {
      throw new Error(`Failed to fetch remote asset (${res.status}): ${source}`);
    }
    const contentType = res.headers.get("content-type")?.split(";")[0] || "";
    inferredExt = extensionFromMime(contentType);
    buffer = Buffer.from(await res.arrayBuffer());
  } else if (source.startsWith("/") && (await fileExists(source))) {
    buffer = await fs.readFile(source);
    inferredExt = path.extname(source) || ".png";
  } else {
    // Treat as raw base64
    buffer = Buffer.from(source, "base64");
    inferredExt = ".png";
  }

  let destAbs: string;
  let publicUrl: string;

  if (targetPublicPath) {
    const cleanRel = targetPublicPath.replace(/^\/+/, "");
    destAbs = path.join(process.cwd(), "public", cleanRel);
    publicUrl = `/${cleanRel}`;
  } else {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    const base = filename
      ? sanitizeFilename(filename)
      : `asset-${Date.now()}${inferredExt}`;
    const finalName = path.extname(base) ? base : `${base}${inferredExt}`;
    destAbs = path.join(UPLOADS_DIR, finalName);
    publicUrl = `/uploads/${finalName}`;
  }

  await fs.mkdir(path.dirname(destAbs), { recursive: true });
  await fs.writeFile(destAbs, buffer);

  return { publicUrl, absolutePath: destAbs, bytes: buffer.length };
}

async function fileExists(p: string): Promise<boolean> {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

export async function listManagedAssets(): Promise<
  Array<{ path: string; sizeBytes: number; category: string }>
> {
  const results: Array<{ path: string; sizeBytes: number; category: string }> = [];
  const publicDir = path.join(process.cwd(), "public");

  async function scan(dir: string, category: string) {
    try {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          await scan(full, entry.name);
        } else if (/\.(png|jpe?g|webp|svg|ico|gif|avif)$/i.test(entry.name)) {
          const stat = await fs.stat(full);
          results.push({
            path: "/" + path.relative(publicDir, full).replace(/\\/g, "/"),
            sizeBytes: stat.size,
            category,
          });
        }
      }
    } catch {
      // Directory may not exist yet
    }
  }

  await scan(publicDir, "brand");
  return results.sort((a, b) => a.path.localeCompare(b.path));
}
