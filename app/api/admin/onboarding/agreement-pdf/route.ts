import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { execFile } from "child_process";
import { promisify } from "util";
import { OnboardingAgreementConfig } from "@/lib/types";

const execFileAsync = promisify(execFile);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { id, config } = body;

    const tmpDir = path.join(process.cwd(), "scratch", "tmp_pdf");
    await fs.mkdir(tmpDir, { recursive: true });

    const runId = `pdf_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const configFile = path.join(tmpDir, `${runId}_config.json`);
    const outputPdf = path.join(tmpDir, `${runId}_out.pdf`);

    let args = [path.join(process.cwd(), "scripts", "generate_agreement_pdf.py")];

    if (config) {
      await fs.writeFile(configFile, JSON.stringify(config, null, 2), "utf-8");
      args.push("--config-file", configFile);
    }

    if (id) {
      args.push("--submission-id", id);
    }

    args.push("--output", outputPdf);

    // Execute python generator
    await execFileAsync("python", args, {
      cwd: process.cwd(),
      timeout: 30000
    });

    const pdfBuffer = await fs.readFile(outputPdf);

    // Clean up temporary files asynchronously
    fs.unlink(configFile).catch(() => {});
    fs.unlink(outputPdf).catch(() => {});

    const brandName = (config?.clientBrand || "Client").replace(/[^a-zA-Z0-9]/g, "_");
    const filename = `NOVAERA_Client_Onboarding_${brandName}.pdf`;

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": pdfBuffer.length.toString()
      }
    });
  } catch (error: any) {
    console.error("[AGREEMENT PDF API ERROR]:", error);
    return NextResponse.json(
      { error: "Failed to generate agreement PDF", details: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing submission id" }, { status: 400 });
    }

    const tmpDir = path.join(process.cwd(), "scratch", "tmp_pdf");
    await fs.mkdir(tmpDir, { recursive: true });

    const runId = `pdf_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const outputPdf = path.join(tmpDir, `${runId}_out.pdf`);

    const args = [
      path.join(process.cwd(), "scripts", "generate_agreement_pdf.py"),
      "--submission-id", id,
      "--output", outputPdf
    ];

    await execFileAsync("python", args, {
      cwd: process.cwd(),
      timeout: 30000
    });

    const pdfBuffer = await fs.readFile(outputPdf);
    fs.unlink(outputPdf).catch(() => {});

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="NOVAERA_Client_Onboarding_${id}.pdf"`,
        "Content-Length": pdfBuffer.length.toString()
      }
    });
  } catch (error: any) {
    console.error("[AGREEMENT PDF GET ERROR]:", error);
    return NextResponse.json(
      { error: "Failed to generate agreement PDF", details: error.message },
      { status: 500 }
    );
  }
}
