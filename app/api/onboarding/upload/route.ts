import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { supabase } from "@/lib/db";
import { OnboardingFile } from "@/lib/types";

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ALLOWED_TYPES = [
  "image/png",
  "image/jpeg",
  "image/svg+xml",
  "image/webp",
  "application/pdf",
  "application/zip",
  "application/x-zip-compressed",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "video/mp4",
  "video/quicktime",
  "audio/webm",
  "audio/mp4",
  "audio/wav",
  "audio/x-wav",
  "audio/mpeg",
  "audio/mp3",
  "audio/ogg",
  "audio/x-m4a",
  "audio/m4a",
  "audio/aac"
];

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];
    const category = (formData.get("category") as string) || "General Asset";

    if (!files || files.length === 0) {
      return NextResponse.json({ error: "No files provided." }, { status: 400 });
    }

    const uploadedRecords: OnboardingFile[] = [];

    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: `File "${file.name}" exceeds the maximum 50MB size limit.` },
          { status: 400 }
        );
      }

      // Check extension fallback and mime type
      const fileNameLower = file.name.toLowerCase();
      const isValidExtension = [
        ".png", ".jpg", ".jpeg", ".svg", ".webp",
        ".pdf", ".zip", ".docx", ".pptx", ".xlsx", ".mp4", ".mov",
        ".webm", ".wav", ".mp3", ".m4a", ".ogg", ".aac"
      ].some(ext => fileNameLower.endsWith(ext));

      if (!isValidExtension && !ALLOWED_TYPES.includes(file.type)) {
        return NextResponse.json(
          { error: `File type "${file.type || file.name}" is not supported. Supported: Images, Documents, Videos, and Voice Audio (WEBM, MP3, WAV, M4A).` },
          { status: 400 }
        );
      }

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const timestamp = Date.now();
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const uniqueFileName = `${timestamp}_${safeName}`;
      let fileUrl = "";

      // 1. Try Supabase Storage if configured
      if (supabase) {
        try {
          const bucketName = "onboarding";
          // Ensure bucket exists and is public
          try {
            const { data: buckets } = await supabase.storage.listBuckets();
            if (!buckets || !buckets.some(b => b.name === bucketName)) {
              await supabase.storage.createBucket(bucketName, { public: true });
            }
          } catch {}

          const { data: uploadData, error: uploadErr } = await supabase.storage
            .from(bucketName)
            .upload(uniqueFileName, buffer, {
              contentType: file.type || "application/octet-stream",
              upsert: true
            });

          if (!uploadErr && uploadData) {
            const { data: publicUrlData } = supabase.storage
              .from(bucketName)
              .getPublicUrl(uniqueFileName);
            if (publicUrlData?.publicUrl) {
              fileUrl = publicUrlData.publicUrl;
            }
          } else if (uploadErr) {
            console.warn("[UPLOAD API] Supabase storage notice:", uploadErr.message);
          }
        } catch (supaErr) {
          console.warn("[UPLOAD API] Supabase storage attempt error:", supaErr);
        }
      }

      // 2. Persist to server disk (both public/uploads and data/uploads for durability)
      let savedToDisk = false;
      try {
        const uploadDir = path.join(process.cwd(), "public", "uploads", "onboarding");
        await fs.mkdir(uploadDir, { recursive: true });
        await fs.writeFile(path.join(uploadDir, uniqueFileName), buffer);
        savedToDisk = true;
      } catch (fsErr) {
        console.warn("[UPLOAD API] public/uploads write notice:", fsErr);
      }

      try {
        const dataDir = path.join(process.cwd(), "data", "uploads");
        await fs.mkdir(dataDir, { recursive: true });
        await fs.writeFile(path.join(dataDir, uniqueFileName), buffer);
        savedToDisk = true;
      } catch (fsErr) {
        console.warn("[UPLOAD API] data/uploads write notice:", fsErr);
      }

      // 3. Set fileUrl to our streaming endpoint if Supabase URL wasn't generated
      if (!fileUrl && savedToDisk) {
        fileUrl = `/api/onboarding/files/${encodeURIComponent(uniqueFileName)}`;
      }

      // 4. Serverless Fallback: Data URL if disk writing not permitted (e.g. read-only lambda)
      if (!fileUrl) {
        if (buffer.length <= 6 * 1024 * 1024) {
          fileUrl = `data:${file.type || "application/octet-stream"};base64,${buffer.toString("base64")}`;
        } else {
          fileUrl = `/api/onboarding/files/${encodeURIComponent(uniqueFileName)}`;
        }
      }

      const fileRecord: OnboardingFile = {
        id: `file-${timestamp}-${Math.random().toString(36).substring(2, 6)}`,
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
        url: fileUrl,
        category,
        uploadedAt: new Date().toISOString()
      };

      uploadedRecords.push(fileRecord);
    }

    return NextResponse.json({
      success: true,
      files: uploadedRecords
    });
  } catch (error: any) {
    console.error("[NOVAERA UPLOAD API] Error handling file upload:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
