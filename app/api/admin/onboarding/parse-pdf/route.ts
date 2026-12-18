import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { execFile } from "child_process";
import { promisify } from "util";
import { OnboardingSubmission } from "@/lib/types";

const execFileAsync = promisify(execFile);

const DATA_FILE = process.env.VERCEL
  ? path.join("/tmp", "onboarding_submissions.json")
  : path.join(process.cwd(), "data", "onboarding_submissions.json");

export async function POST(req: Request) {
  const tmpDir = path.join(process.cwd(), "scratch", "tmp_pdf");
  let tempPdfPath: string | null = null;

  try {
    await fs.mkdir(tmpDir, { recursive: true });

    const contentType = req.headers.get("content-type") || "";
    let autoSave = true;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file") as File | null;
      const autoSaveParam = formData.get("autoSave");
      if (autoSaveParam === "false") {
        autoSave = false;
      }

      if (!file) {
        return NextResponse.json({ error: "No PDF file provided in form data" }, { status: 400 });
      }

      const fileBuffer = Buffer.from(await file.arrayBuffer());
      const runId = `upload_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      tempPdfPath = path.join(tmpDir, `${runId}.pdf`);
      await fs.writeFile(tempPdfPath, fileBuffer);
    } else {
      const body = await req.json();
      const { pdfPath, autoSave: autoSaveJson } = body;
      if (autoSaveJson === false) {
        autoSave = false;
      }

      if (!pdfPath || !pdfPath.trim()) {
        return NextResponse.json({ error: "Missing pdfPath in request body" }, { status: 400 });
      }

      tempPdfPath = path.isAbsolute(pdfPath) ? pdfPath : path.join(process.cwd(), pdfPath);
    }

    if (!tempPdfPath || !(await fs.stat(tempPdfPath).catch(() => null))) {
      return NextResponse.json({ error: "Could not access PDF file for processing" }, { status: 400 });
    }

    // Run Python parser
    const scriptPath = path.join(process.cwd(), "scripts", "parse_onboarding_pdf.py");
    const { stdout, stderr } = await execFileAsync("python", [scriptPath, "--pdf", tempPdfPath], {
      cwd: process.cwd(),
      timeout: 30000,
      env: { ...process.env, PYTHONIOENCODING: "utf-8" }
    });

    if (stderr && stderr.trim()) {
      console.warn("[PDF PARSER STDERR]:", stderr);
    }

    const parsed = JSON.parse(stdout);

    // Build unique ID for submission
    const cleanPrefix = (parsed.company || "CLIENT").replace(/[^a-zA-Z0-9]/g, "").substring(0, 4).toUpperCase();
    const timestamp = Date.now().toString().slice(-6);
    const submissionId = `sub_${cleanPrefix.toLowerCase()}_${timestamp}`;

    const submission: OnboardingSubmission = {
      id: submissionId,
      clientName: parsed.clientName || parsed.company || "Authorized Signatory",
      company: parsed.company || "Client Company",
      email: parsed.email || "client@example.com",
      phone: parsed.phone || "",
      service: parsed.service || "New E-commerce Website",
      status: "In Review",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      resumeToken: `res_${Math.random().toString(36).substring(2, 10)}`,
      declarationAccuracy: true,
      declarationScope: true,
      answers: parsed.answers || {},
      uploadedFiles: [],
      notes: [
        {
          id: `note_${Date.now()}`,
          submissionId,
          author: "NOVAERA PDF Intake",
          role: "System Intake",
          content: `Imported and structured from client PDF brief (${parsed.meta?.pageCount || 1} pages). Scope and commercial investment terms generated automatically.`,
          createdAt: new Date().toISOString()
        }
      ],
      statusHistory: [
        {
          id: `hist_${Date.now()}`,
          submissionId,
          fromStatus: "New",
          toStatus: "In Review",
          author: "PDF Intake Engine",
          note: "Automated ingestion from Onboarding PDF",
          timestamp: new Date().toISOString()
        }
      ],
      agreementConfig: {
        ...parsed.agreementConfig,
        docRef: parsed.agreementConfig?.docRef || `NE-OB-2026-${cleanPrefix}`
      }
    };

    if (autoSave) {
      let existingList: OnboardingSubmission[] = [];
      try {
        const fileContent = await fs.readFile(DATA_FILE, "utf-8");
        const listParsed = JSON.parse(fileContent);
        if (Array.isArray(listParsed)) {
          existingList = listParsed;
        }
      } catch {
        existingList = [];
      }

      // Check if submission with same company already exists to avoid unnecessary duplicate spam
      const existingIdx = existingList.findIndex(
        s => s.company.toLowerCase() === submission.company.toLowerCase() && s.company.toLowerCase() !== "client brand"
      );

      if (existingIdx >= 0) {
        submission.id = existingList[existingIdx].id;
        existingList[existingIdx] = {
          ...existingList[existingIdx],
          ...submission,
          updatedAt: new Date().toISOString()
        };
      } else {
        existingList.unshift(submission);
      }

      const dataDir = path.dirname(DATA_FILE);
      await fs.mkdir(dataDir, { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(existingList, null, 2), "utf-8");
    }

    return NextResponse.json({
      success: true,
      submission,
      agreementConfig: submission.agreementConfig,
      meta: parsed.meta
    });

  } catch (error: any) {
    console.error("[PARSE PDF API ERROR]:", error);
    return NextResponse.json(
      { error: "Failed to parse onboarding PDF", details: error.message },
      { status: 500 }
    );
  } finally {
    // Clean up temporary uploaded file if in tmpDir
    if (tempPdfPath && tempPdfPath.includes("tmp_pdf")) {
      fs.unlink(tempPdfPath).catch(() => {});
    }
  }
}
