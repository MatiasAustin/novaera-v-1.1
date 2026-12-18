import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { supabase } from "@/lib/db";

const MIME_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".zip": "application/zip",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "audio/webm",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".m4a": "audio/x-m4a",
  ".ogg": "audio/ogg",
  ".aac": "audio/aac",
};

export async function GET(
  req: Request,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await params;
    if (!filename) {
      return NextResponse.json({ error: "Filename is required" }, { status: 400 });
    }

    const decodedFilename = decodeURIComponent(filename);
    const ext = path.extname(decodedFilename).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    // 1. Check disk in public/uploads/onboarding
    const publicPath = path.join(process.cwd(), "public", "uploads", "onboarding", decodedFilename);
    try {
      const buffer = await fs.readFile(publicPath);
      return new NextResponse(buffer, {
        headers: {
          "Content-Type": contentType,
          "Content-Disposition": `attachment; filename="${decodedFilename}"`,
          "Cache-Control": "public, max-age=31536000, immutable"
        }
      });
    } catch {}

    // 2. Check disk in data/uploads
    const dataPath = path.join(process.cwd(), "data", "uploads", decodedFilename);
    try {
      const buffer = await fs.readFile(dataPath);
      return new NextResponse(buffer, {
        headers: {
          "Content-Type": contentType,
          "Content-Disposition": `attachment; filename="${decodedFilename}"`,
          "Cache-Control": "public, max-age=31536000, immutable"
        }
      });
    } catch {}

    // 3. Check Supabase Storage if configured
    if (supabase) {
      try {
        const { data, error } = await supabase.storage
          .from("onboarding")
          .download(decodedFilename);

        if (!error && data) {
          const arrayBuffer = await data.arrayBuffer();
          return new NextResponse(Buffer.from(arrayBuffer), {
            headers: {
              "Content-Type": contentType,
              "Content-Disposition": `attachment; filename="${decodedFilename}"`,
              "Cache-Control": "public, max-age=31536000, immutable"
            }
          });
        }
      } catch (supaErr) {
        console.warn("[FILES API] Supabase storage download error:", supaErr);
      }
    }

    // File not found - return JSON 404 so browser doesn't interpret HTML as image
    return NextResponse.json(
      { error: `File "${decodedFilename}" was not found on the server.` },
      { status: 404 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}