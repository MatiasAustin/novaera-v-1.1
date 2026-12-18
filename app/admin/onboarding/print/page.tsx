"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { 
  Printer, 
  ArrowLeft, 
  Download, 
  ExternalLink, 
  Building, 
  Mail, 
  Phone, 
  Globe, 
  Calendar, 
  CheckCircle2, 
  FileText, 
  AlertCircle,
  Mic
} from "lucide-react";
import { dbStore } from "@/lib/db";
import { OnboardingSubmission } from "@/lib/types";

function PrintBriefContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const submissionId = searchParams.get("id");
  const autoPrint = searchParams.get("autoprint");

  const [submission, setSubmission] = useState<OnboardingSubmission | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!submissionId) {
      setLoading(false);
      return;
    }

    // 1. Try local dbStore first
    const local = dbStore.getOnboardingSubmissionById(submissionId);
    if (local) {
      setSubmission(local);
      setLoading(false);
    } else {
      // 2. Fetch from server API
      fetch("/api/onboarding/submit")
        .then((res) => res.json())
        .then((data) => {
          if (data.submissions && Array.isArray(data.submissions)) {
            const found = data.submissions.find((s: OnboardingSubmission) => s.id === submissionId);
            if (found) {
              setSubmission(found);
              dbStore.saveOnboardingSubmission(found);
            }
          }
        })
        .catch((err) => console.error("Error fetching submission:", err))
        .finally(() => setLoading(false));
    }
  }, [submissionId]);

  // Autoprint trigger
  useEffect(() => {
    if (submission && (autoPrint === "true" || autoPrint === "1")) {
      const timer = setTimeout(() => {
        window.print();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [submission, autoPrint]);

  const handleDownloadFile = async (file: any) => {
    if (!file.url || file.url.trim() === "" || file.url.startsWith("uploaded://")) {
      alert(`Cannot download "${file.name}": File link is missing or was not persisted during intake.`);
      return;
    }

    try {
      let targetUrl = file.url;
      if (targetUrl.startsWith("/uploads/onboarding/")) {
        const fn = targetUrl.split("/").pop();
        if (fn) targetUrl = `/api/onboarding/files/${encodeURIComponent(fn)}`;
      }

      const res = await fetch(targetUrl);
      if (!res.ok) {
        const retryRes = await fetch(`/api/onboarding/files/${encodeURIComponent(file.name)}`);
        if (retryRes.ok) {
          const blob = await retryRes.blob();
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = blobUrl;
          a.download = file.name || "asset";
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
          return;
        }
        throw new Error(`Server returned HTTP ${res.status}: File was not found.`);
      }

      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("text/html") && !file.name?.toLowerCase().endsWith(".html")) {
        throw new Error(`Server returned an HTML 404 page instead of the real file.`);
      }

      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = file.name || "asset";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (err: any) {
      console.error("Download failed:", err);
      alert(`Download failed for "${file.name}":\n${err.message}`);
    }
  };

  const handleDownloadAllAssets = async () => {
    if (!submission?.uploadedFiles || submission.uploadedFiles.length === 0) {
      alert("No attached assets in this submission.");
      return;
    }

    for (let i = 0; i < submission.uploadedFiles.length; i++) {
      const file = submission.uploadedFiles[i];
      await handleDownloadFile(file);
      await new Promise(r => setTimeout(r, 350));
    }
  };

  const handleExportJSON = () => {
    if (!submission) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(submission, null, 2));
    const a = document.createElement("a");
    a.href = dataStr;
    a.download = `novaera-brief-${submission.company.toLowerCase().replace(/\s+/g, "-")}-${submission.id}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6 text-zinc-500 font-mono text-sm">
        Loading executive brief document...
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle size={40} className="text-coral mb-3" />
        <h2 className="text-xl font-bold font-display text-zinc-900">Brief Not Found</h2>
        <p className="text-zinc-500 text-sm mt-1 max-w-md">
          Unable to locate submission {submissionId ? `with ID "${submissionId}"` : ""}. Please return to the onboarding admin dashboard.
        </p>
        <button
          onClick={() => router.push("/admin/onboarding")}
          className="mt-4 bg-brand-black text-white px-4 py-2 rounded-xl text-xs font-mono font-bold cursor-pointer hover:bg-zinc-800"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const { answers } = submission;

  return (
    <div className="min-h-screen bg-zinc-100/70 py-8 px-4 sm:px-6 print:p-0 print:bg-white text-zinc-900 antialiased selection:bg-coral/20">
      
      {/* SCREEN CONTROLS BAR (Hidden in print) */}
      <div className="no-print max-w-4xl mx-auto mb-6 bg-white/95 backdrop-blur-md border border-zinc-200 shadow-sm rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 sticky top-4 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/admin/onboarding")}
            className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-600 hover:text-black py-2 px-3 rounded-xl hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Dashboard</span>
          </button>
          <span className="text-zinc-300">|</span>
          <span className="font-mono text-xs font-bold text-zinc-800">
            {submission.company} ({submission.id})
          </span>
        </div>

        <div className="flex items-center gap-2">
          {submission.uploadedFiles && submission.uploadedFiles.length > 0 && (
            <button
              onClick={handleDownloadAllAssets}
              className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-700 bg-zinc-100 hover:bg-zinc-200 py-2 px-3 rounded-xl transition-colors cursor-pointer"
              title="Download all attached files"
            >
              <Download size={13} />
              <span>Assets ({submission.uploadedFiles.length})</span>
            </button>
          )}

          <button
            onClick={handleExportJSON}
            className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-700 bg-zinc-100 hover:bg-zinc-200 py-2 px-3 rounded-xl transition-colors cursor-pointer"
            title="Download structured JSON"
          >
            <FileText size={13} />
            <span>JSON</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 text-xs font-mono font-bold text-white bg-coral hover:bg-coral/90 py-2 px-4 rounded-xl transition-all shadow-xs cursor-pointer"
          >
            <Printer size={14} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* PRINTABLE DOCUMENT CONTAINER */}
      <main 
        id="novaera-executive-brief-doc" 
        className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-sm border border-zinc-200/80 print:p-0 print:border-none print:shadow-none print:rounded-none print:max-w-none"
      >
        
        {/* DOCUMENT HEADER / LETTERHEAD */}
        <header className="border-b-2 border-zinc-900 pb-6 mb-8">
          <div className="flex justify-between items-start gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-2xl tracking-tighter text-zinc-950">
                  NOVAERA
                </span>
                <span className="bg-coral text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded tracking-widest uppercase">
                  Digital Infrastructure
                </span>
              </div>
              <p className="text-zinc-500 font-mono text-[11px] mt-1 tracking-wider uppercase">
                Executive Website Client Onboarding Brief
              </p>
            </div>

            <div className="text-right font-mono text-xs space-y-1">
              <div className="flex items-center justify-end gap-2">
                <span className="text-zinc-400 text-[10px] uppercase">SUBMISSION ID:</span>
                <span className="font-bold text-zinc-900">{submission.id}</span>
              </div>
              <div className="flex items-center justify-end gap-2">
                <span className="text-zinc-400 text-[10px] uppercase">STATUS:</span>
                <span className="font-bold px-2 py-0.5 rounded text-[10px] bg-zinc-100 text-zinc-800 border border-zinc-300">
                  {submission.status}
                </span>
              </div>
              <div className="flex items-center justify-end gap-2">
                <span className="text-zinc-400 text-[10px] uppercase">DATE:</span>
                <span className="text-zinc-700">
                  {new Date(submission.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric"
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* METADATA SUMMARY BAR */}
          <div className="mt-6 pt-5 border-t border-zinc-200 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono bg-zinc-50/80 p-4 rounded-xl border">
            <div>
              <span className="text-zinc-400 text-[9px] uppercase tracking-wider block">Company / Brand</span>
              <span className="font-bold text-zinc-900 text-sm">{submission.company}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[9px] uppercase tracking-wider block">Primary Contact</span>
              <span className="font-bold text-zinc-900">{submission.clientName}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[9px] uppercase tracking-wider block">Direct Email</span>
              <span className="text-zinc-800 truncate block">{submission.email}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[9px] uppercase tracking-wider block">Project Priority</span>
              <span className="font-bold text-coral">{answers.projectPriority || "Standard"}</span>
            </div>
          </div>
        </header>

        {/* SECTION 01: BUSINESS INFORMATION */}
        <section className="mb-8 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
            <span className="w-2.5 h-2.5 rounded-full bg-coral inline-block" />
            <h2 className="font-display font-bold text-base text-zinc-950 uppercase tracking-wide">
              01. Business Profile & Operations
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono bg-white p-4 rounded-xl border border-zinc-200">
            <div>
              <span className="text-zinc-400 text-[10px] block">INDUSTRY</span>
              <span className="font-bold text-zinc-900">{answers.industry}{answers.industryOther ? ` (${answers.industryOther})` : ""}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">TELEPHONE</span>
              <span className="text-zinc-800">{answers.businessPhone || "Not provided"}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">LOCATION</span>
              <span className="text-zinc-800">{answers.businessCity}, {answers.businessCountry}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">CURRENT WEBSITE</span>
              <span className="text-zinc-800 break-all">{answers.currentWebsiteUrl || "None (New Project)"}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">INSTAGRAM</span>
              <span className="text-zinc-800">{answers.instagramUrl || "None"}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">GOOGLE BUSINESS</span>
              <span className="text-zinc-800 truncate block">{answers.googleBusinessUrl || "None"}</span>
            </div>
            <div className="col-span-2 sm:col-span-3 pt-2 border-t border-zinc-100">
              <span className="text-zinc-400 text-[10px] block mb-1">BUSINESS DESCRIPTION & VALUE PROPOSITION</span>
              <p className="font-sans text-xs text-zinc-700 leading-relaxed">
                {answers.businessDescription || "No detailed description provided."}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 02: WEBSITE GOALS & OBJECTIVES */}
        <section className="mb-8 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
            <span className="w-2.5 h-2.5 rounded-full bg-coral inline-block" />
            <h2 className="font-display font-bold text-base text-zinc-950 uppercase tracking-wide">
              02. Website Strategic Goals & Conversion
            </h2>
          </div>
          <div className="space-y-3 text-xs font-mono bg-white p-4 rounded-xl border border-zinc-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-coral/5 p-3 rounded-lg border border-coral/20">
              <div>
                <span className="text-zinc-400 text-[10px] block">PRIMARY CONVERSION ACTION (KEY KPI)</span>
                <span className="font-bold text-coral text-sm">{answers.primaryAction}</span>
              </div>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block mb-1">STRATEGIC OBJECTIVES</span>
              <div className="flex flex-wrap gap-1.5">
                {answers.primaryGoals?.map((g, i) => (
                  <span key={i} className="bg-zinc-100 border border-zinc-200 text-zinc-800 px-2 py-0.5 rounded text-[11px] font-medium">
                    {g}
                  </span>
                ))}
              </div>
            </div>
            {answers.currentProblems && (
              <div className="pt-2 border-t border-zinc-100">
                <span className="text-zinc-400 text-[10px] block">PROBLEMS WITH EXISTING SITE / SITUATION</span>
                <p className="font-sans text-xs text-zinc-700 mt-0.5 leading-relaxed">{answers.currentProblems}</p>
              </div>
            )}
            {answers.successMetrics && (
              <div className="pt-2 border-t border-zinc-100">
                <span className="text-zinc-400 text-[10px] block">MEASUREMENT OF SUCCESS</span>
                <p className="font-sans text-xs text-zinc-700 mt-0.5 leading-relaxed">{answers.successMetrics}</p>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 03: TARGET AUDIENCE & POSITIONING */}
        <section className="mb-8 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
            <span className="w-2.5 h-2.5 rounded-full bg-coral inline-block" />
            <h2 className="font-display font-bold text-base text-zinc-950 uppercase tracking-wide">
              03. Target Audience & Market Positioning
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono bg-white p-4 rounded-xl border border-zinc-200">
            <div>
              <span className="text-zinc-400 text-[10px] block">CUSTOMER SEGMENT</span>
              <span className="font-bold text-zinc-900">{answers.customerType}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">PRICE POSITIONING</span>
              <span className="font-bold text-zinc-900">{answers.pricePositioning}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">GEOGRAPHIC REACH</span>
              <span className="text-zinc-800">{answers.customerLocations?.join(", ") || "Global"}</span>
            </div>
            <div className="col-span-2 sm:col-span-3 pt-2 border-t border-zinc-100">
              <span className="text-zinc-400 text-[10px] block">PRIMARY CUSTOMER PROFILE</span>
              <p className="font-sans text-xs text-zinc-700 mt-0.5">{answers.primaryCustomer}</p>
            </div>
            {answers.customerPainPoints && (
              <div className="col-span-2 sm:col-span-3 pt-2 border-t border-zinc-100">
                <span className="text-zinc-400 text-[10px] block">CLIENT PAIN POINTS SOLVED</span>
                <p className="font-sans text-xs text-zinc-700 mt-0.5">{answers.customerPainPoints}</p>
              </div>
            )}
            {answers.decisionFactors && answers.decisionFactors.length > 0 && (
              <div className="col-span-2 sm:col-span-3 pt-2 border-t border-zinc-100">
                <span className="text-zinc-400 text-[10px] block mb-1">KEY PURCHASE DECISION FACTORS</span>
                <div className="flex flex-wrap gap-1.5">
                  {answers.decisionFactors.map((f, i) => (
                    <span key={i} className="bg-zinc-50 border border-zinc-200 px-2 py-0.5 rounded text-[11px] text-zinc-800">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 04: BRAND DIRECTION */}
        <section className="mb-8 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
            <span className="w-2.5 h-2.5 rounded-full bg-coral inline-block" />
            <h2 className="font-display font-bold text-base text-zinc-950 uppercase tracking-wide">
              04. Brand Direction & Visual Identity
            </h2>
          </div>
          <div className="space-y-3 text-xs font-mono bg-white p-4 rounded-xl border border-zinc-200">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-zinc-400 text-[10px] block">GUIDELINES STATUS</span>
                <span className="font-bold text-zinc-900">{answers.hasBrandGuidelines}</span>
              </div>
              <div>
                <span className="text-zinc-400 text-[10px] block">PERSONALITY TRAITS</span>
                <span className="font-bold text-zinc-900">{answers.brandPersonality?.join(", ") || "None selected"}</span>
              </div>
            </div>
            {answers.brandFeelDescription && (
              <div className="pt-2 border-t border-zinc-100">
                <span className="text-zinc-400 text-[10px] block">DESIRED BRAND FEEL & AESTHETIC</span>
                <p className="font-sans text-xs text-zinc-700 mt-0.5 leading-relaxed">{answers.brandFeelDescription}</p>
              </div>
            )}
            {answers.avoidStyles && (
              <div className="pt-2 border-t border-zinc-100">
                <span className="text-zinc-400 text-[10px] block text-red-600">STYLES OR VISUAL PATTERNS TO AVOID</span>
                <p className="font-sans text-xs text-zinc-700 mt-0.5 leading-relaxed">{answers.avoidStyles}</p>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 05: STRUCTURE & SITEMAP */}
        <section className="mb-8 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
            <span className="w-2.5 h-2.5 rounded-full bg-coral inline-block" />
            <h2 className="font-display font-bold text-base text-zinc-950 uppercase tracking-wide">
              05. Website Structure & Sitemap
            </h2>
          </div>
          <div className="space-y-3 text-xs font-mono bg-white p-4 rounded-xl border border-zinc-200">
            <div>
              <span className="text-zinc-400 text-[10px] block mb-1">REQUIRED PAGES</span>
              <div className="flex flex-wrap gap-1.5">
                {answers.requiredPages?.map((p, i) => (
                  <span key={i} className="bg-zinc-100 border border-zinc-300 font-bold px-2.5 py-1 rounded text-zinc-900 text-xs">
                    {p}
                  </span>
                ))}
              </div>
            </div>
            {answers.additionalPages && (
              <div className="pt-2 border-t border-zinc-100">
                <span className="text-zinc-400 text-[10px] block">CUSTOM / ADDITIONAL PAGES</span>
                <p className="font-sans text-xs text-zinc-700 mt-0.5">{answers.additionalPages}</p>
              </div>
            )}
            {answers.navigationPreference && (
              <div className="pt-2 border-t border-zinc-100">
                <span className="text-zinc-400 text-[10px] block">NAVIGATION PREFERENCE</span>
                <p className="font-sans text-xs text-zinc-700 mt-0.5">{answers.navigationPreference}</p>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 06: CONTENT & ATTACHED ASSETS */}
        <section className="mb-8 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
            <span className="w-2.5 h-2.5 rounded-full bg-coral inline-block" />
            <h2 className="font-display font-bold text-base text-zinc-950 uppercase tracking-wide">
              06. Content Readiness & Asset Inventory
            </h2>
          </div>
          <div className="space-y-4 text-xs font-mono bg-white p-4 rounded-xl border border-zinc-200">
            <div>
              <span className="text-zinc-400 text-[10px] block">COPYWRITING STATUS</span>
              <span className="font-bold text-zinc-900">{answers.hasWebsiteCopy}</span>
            </div>

            {/* Asset Availability Matrix */}
            <div>
              <span className="text-zinc-400 text-[10px] block mb-1.5">ASSET AVAILABILITY MATRIX</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.entries(answers.assetAvailability || {}).map(([key, val]) => (
                  <div key={key} className="bg-zinc-50 border border-zinc-200 p-2 rounded flex justify-between text-[11px]">
                    <span className="text-zinc-600 font-medium">{key}:</span>
                    <span className={`font-bold ${val === "Need NOVAERA to create" ? "text-coral" : "text-zinc-900"}`}>
                      {val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Attached Files List */}
            <div className="pt-2 border-t border-zinc-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-zinc-400 text-[10px] block">
                  ATTACHED FILES ({submission.uploadedFiles?.length || 0})
                </span>
                {submission.uploadedFiles && submission.uploadedFiles.length > 0 && (
                  <button
                    onClick={handleDownloadAllAssets}
                    className="no-print text-coral hover:underline font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                  >
                    <Download size={11} />
                    <span>Download All</span>
                  </button>
                )}
              </div>

              {submission.uploadedFiles && submission.uploadedFiles.length > 0 ? (
                <div className="border border-zinc-200 rounded-lg divide-y divide-zinc-200 overflow-hidden">
                  {submission.uploadedFiles.map((f, i) => {
                    const isVoice = f.category?.toLowerCase().includes("voice") || 
                      f.type?.startsWith("audio/") || 
                      f.name.toLowerCase().endsWith(".webm") || 
                      f.name.toLowerCase().endsWith(".mp3") || 
                      f.name.toLowerCase().endsWith(".wav") || 
                      f.name.toLowerCase().endsWith(".m4a");

                    return (
                      <div key={f.id || i} className="p-2.5 flex items-center justify-between text-xs bg-white">
                        <div className="flex items-center gap-2 truncate pr-2">
                          {isVoice ? (
                            <Mic size={14} className="text-coral shrink-0" />
                          ) : (
                            <FileText size={14} className="text-coral shrink-0" />
                          )}
                          <span className="font-bold text-zinc-800 truncate">
                            {isVoice && <span className="text-coral mr-1">[Voice Recording]</span>}
                            {f.category || f.name}
                          </span>
                          <span className="text-zinc-400 text-[10px]">
                            ({Math.round((f.size || 0) / 1024)} KB)
                          </span>
                        </div>
                        <button 
                          type="button"
                          onClick={() => handleDownloadFile(f)} 
                          className="no-print text-coral font-bold text-[11px] hover:underline shrink-0 cursor-pointer border-0 bg-transparent p-0"
                        >
                          Download {isVoice ? "Audio" : "File"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <span className="text-zinc-400 italic text-[11px]">No external files attached.</span>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 07: FEATURES & FUNCTIONALITY */}
        <section className="mb-8 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
            <span className="w-2.5 h-2.5 rounded-full bg-coral inline-block" />
            <h2 className="font-display font-bold text-base text-zinc-950 uppercase tracking-wide">
              07. Functional Scope & Integrations
            </h2>
          </div>
          <div className="space-y-4 text-xs font-mono bg-white p-4 rounded-xl border border-zinc-200">
            <div>
              <span className="text-zinc-400 text-[10px] block mb-1">ACTIVATED FEATURES</span>
              <div className="flex flex-wrap gap-1.5">
                {answers.features?.map((f, i) => (
                  <span key={i} className="bg-zinc-100 border border-zinc-200 text-zinc-800 px-2 py-0.5 rounded text-[11px]">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* E-Commerce Deep Dive if applicable */}
            {answers.features?.some(f => f.toLowerCase().includes("commerce") || f.toLowerCase().includes("store")) && (
              <div className="bg-zinc-50 border border-zinc-200 p-3 rounded-lg space-y-2">
                <span className="text-coral text-[10px] uppercase font-bold block">E-COMMERCE SPECIFICATIONS</span>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div><span className="text-zinc-400">Product Count:</span> <span className="font-bold text-zinc-900">{answers.ecommerceProductCount || "N/A"}</span></div>
                  <div><span className="text-zinc-400">Payment Gateway:</span> <span className="font-bold text-zinc-900">{answers.ecommercePaymentProvider || "N/A"}</span></div>
                  <div><span className="text-zinc-400">Shipping:</span> <span className="font-bold text-zinc-900">{answers.ecommerceShippingRequirements || "N/A"}</span></div>
                  <div><span className="text-zinc-400">Inventory Sync:</span> <span className="font-bold text-zinc-900">{answers.ecommerceInventorySystem || "N/A"}</span></div>
                </div>
              </div>
            )}

            {/* Booking Deep Dive if applicable */}
            {answers.features?.some(f => f.toLowerCase().includes("booking") || f.toLowerCase().includes("appointment")) && (
              <div className="bg-zinc-50 border border-zinc-200 p-3 rounded-lg space-y-2">
                <span className="text-coral text-[10px] uppercase font-bold block">BOOKING SYSTEM SPECIFICATIONS</span>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div><span className="text-zinc-400">Platform:</span> <span className="font-bold text-zinc-900">{answers.bookingPlatform || "N/A"}</span></div>
                  <div><span className="text-zinc-400">Calendar Integration:</span> <span className="font-bold text-zinc-900">{answers.bookingCalendar || "N/A"}</span></div>
                  <div><span className="text-zinc-400">Duration:</span> <span className="font-bold text-zinc-900">{answers.bookingDuration || "N/A"}</span></div>
                  <div><span className="text-zinc-400">Prepayment Required:</span> <span className="font-bold text-zinc-900">{answers.bookingPaymentRequired || "N/A"}</span></div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 08: COMPETITORS & BENCHMARKS */}
        <section className="mb-8 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
            <span className="w-2.5 h-2.5 rounded-full bg-coral inline-block" />
            <h2 className="font-display font-bold text-base text-zinc-950 uppercase tracking-wide">
              08. Market Benchmarks & References
            </h2>
          </div>
          <div className="space-y-3 text-xs font-mono bg-white p-4 rounded-xl border border-zinc-200">
            {answers.competitors && answers.competitors.length > 0 ? (
              <div className="space-y-2">
                <span className="text-zinc-400 text-[10px] block">COMPETITOR ANALYSIS</span>
                {answers.competitors.map((c, i) => (
                  <div key={i} className="bg-zinc-50 p-2.5 rounded border border-zinc-200 text-xs">
                    <div className="font-bold text-zinc-900 mb-1">{c.url}</div>
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div><span className="text-emerald-700 font-bold">Likes:</span> {c.like || "None noted"}</div>
                      <div><span className="text-red-600 font-bold">Dislikes:</span> {c.dislike || "None noted"}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <span className="text-zinc-400 text-[10px] block">COMPETITOR BENCHMARKS</span>
                <span className="text-zinc-400 italic">No competitors submitted</span>
              </div>
            )}

            {answers.designReferences && answers.designReferences.length > 0 && (
              <div className="pt-2 border-t border-zinc-100">
                <span className="text-zinc-400 text-[10px] block mb-1">DESIGN INSPIRATION REFERENCES</span>
                <div className="space-y-1">
                  {answers.designReferences.map((ref, i) => (
                    <div key={i} className="text-zinc-800 break-all">{ref}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 09: SEO & DISCOVERABILITY */}
        <section className="mb-8 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
            <span className="w-2.5 h-2.5 rounded-full bg-coral inline-block" />
            <h2 className="font-display font-bold text-base text-zinc-950 uppercase tracking-wide">
              09. SEO & Search Engine Strategy
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono bg-white p-4 rounded-xl border border-zinc-200">
            <div>
              <span className="text-zinc-400 text-[10px] block">GOOGLE SEARCH CONSOLE</span>
              <span className="font-bold text-zinc-900">{answers.usesGoogleSearchConsole || "No"}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">CURRENTLY RANKS</span>
              <span className="font-bold text-zinc-900">{answers.currentlyRanksOnGoogle || "No"}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">TARGET GEOGRAPHIES</span>
              <span className="text-zinc-800">{answers.targetLocations?.join(", ") || "General"}</span>
            </div>
            <div className="col-span-2 sm:col-span-3 pt-2 border-t border-zinc-100">
              <span className="text-zinc-400 text-[10px] block mb-1">PRIMARY TARGET KEYWORDS</span>
              <div className="flex flex-wrap gap-1.5">
                {answers.primaryKeywords?.map((kw, i) => (
                  <span key={i} className="bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded text-[11px] text-zinc-800">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 10: PROJECT GOVERNANCE & APPROVAL */}
        <section className="mb-8 print-break-inside-avoid">
          <div className="flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
            <span className="w-2.5 h-2.5 rounded-full bg-coral inline-block" />
            <h2 className="font-display font-bold text-base text-zinc-950 uppercase tracking-wide">
              10. Project Milestones & Governance
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono bg-white p-4 rounded-xl border border-zinc-200">
            <div>
              <span className="text-zinc-400 text-[10px] block">DESIRED LAUNCH DATE</span>
              <span className="font-bold text-coral text-sm">{answers.desiredLaunchDate || "Flexible"}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">PROJECT PRIORITY</span>
              <span className="font-bold text-zinc-900">{answers.projectPriority || "Standard"}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">FEEDBACK PROCESS</span>
              <span className="text-zinc-800">{answers.feedbackProcess || "Standard Sprint Reviews"}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">PRIMARY CONTACT</span>
              <span className="font-bold text-zinc-900">{answers.primaryContactName} ({answers.primaryContactEmail})</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">DECISION MAKER</span>
              <span className="font-bold text-zinc-900">{answers.decisionMakerName || answers.primaryContactName}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] block">FINAL SIGN-OFF APPROVER</span>
              <span className="font-bold text-zinc-900">{answers.approverName || answers.decisionMakerName || answers.primaryContactName}</span>
            </div>
            {answers.deadlinesOrConstraints && (
              <div className="col-span-2 sm:col-span-3 pt-2 border-t border-zinc-100">
                <span className="text-zinc-400 text-[10px] block">FIXED DEADLINES OR HARD CONSTRAINTS</span>
                <p className="font-sans text-xs text-zinc-700 mt-0.5 leading-relaxed">{answers.deadlinesOrConstraints}</p>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 11: OPERATIONAL AUDIT & INTERNAL NOTES */}
        {(submission.notes?.length || submission.clarificationRequests?.length || submission.statusHistory?.length) ? (
          <section className="mb-8 print-break-inside-avoid">
            <div className="flex items-center gap-2 mb-3 pb-1 border-b border-zinc-200">
              <span className="w-2.5 h-2.5 rounded-full bg-coral inline-block" />
              <h2 className="font-display font-bold text-base text-zinc-950 uppercase tracking-wide">
                Operational Audit & Production Notes
              </h2>
            </div>
            <div className="space-y-3 text-xs font-mono bg-zinc-50/50 p-4 rounded-xl border border-zinc-200">
              {submission.notes && submission.notes.length > 0 && (
                <div>
                  <span className="text-zinc-400 text-[10px] block mb-1 uppercase">INTERNAL STRATEGY NOTES</span>
                  <div className="space-y-1.5">
                    {submission.notes.map((n) => (
                      <div key={n.id} className="bg-white p-2 rounded border border-zinc-200">
                        <div className="flex justify-between text-[10px] text-zinc-400 mb-0.5">
                          <span className="font-bold text-zinc-700">{n.author} ({n.role})</span>
                          <span>{new Date(n.createdAt).toLocaleString()}</span>
                        </div>
                        <p className="font-sans text-xs text-zinc-800">{n.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {submission.clarificationRequests && submission.clarificationRequests.length > 0 && (
                <div className="pt-2 border-t border-zinc-200">
                  <span className="text-zinc-400 text-[10px] block mb-1 uppercase">CLARIFICATION DISPATCH LOG</span>
                  <div className="space-y-1.5">
                    {submission.clarificationRequests.map((c) => (
                      <div key={c.id} className="bg-white p-2 rounded border border-purple-200">
                        <div className="flex justify-between text-[10px] text-zinc-400 mb-0.5">
                          <span className="font-bold text-purple-700">Dispatched Clarification</span>
                          <span>{new Date(c.createdAt).toLocaleString()}</span>
                        </div>
                        <div className="text-[11px] text-zinc-700 font-bold mb-0.5">
                          Flagged: {c.requestedFields.join(", ")}
                        </div>
                        <p className="font-sans text-xs text-zinc-600 italic">"{c.message}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        ) : null}

        {/* DOCUMENT FOOTER */}
        <footer className="pt-8 border-t border-zinc-200 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-zinc-400">
          <div>
            <span>CONFIDENTIAL & PROPRIETARY — NOVAERA DIGITAL AGENCY</span>
          </div>
          <div>
            <span>Generated: {new Date().toISOString()} • All Rights Reserved</span>
          </div>
        </footer>

      </main>

      {/* PRINT STYLES */}
      <style jsx global>{`
        @media print {
          body {
            background-color: #ffffff !important;
            color: #000000 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
          .print-break-inside-avoid {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          @page {
            size: A4 portrait;
            margin: 12mm;
          }
        }
      `}</style>
    </div>
  );
}

export default function PrintBriefPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white p-8 font-mono text-xs">Loading brief...</div>}>
      <PrintBriefContent />
    </Suspense>
  );
}
