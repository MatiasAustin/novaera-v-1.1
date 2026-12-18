"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { 
  Printer, 
  ArrowLeft, 
  Download, 
  Settings2, 
  Check, 
  RefreshCw,
  AlertCircle,
  FileText,
  X,
  Sparkles
} from "lucide-react";
import { dbStore } from "@/lib/db";
import { OnboardingSubmission, OnboardingAgreementConfig } from "@/lib/types";
import { 
  resolveAgreementConfig, 
  formatIDR, 
  formatSGD, 
  DEFAULT_EXCHANGE_RATE,
  DEFAULT_DEV_FEE_IDR,
  DEFAULT_MAINT_STANDARD_IDR,
  DEFAULT_MAINT_DISCOUNT_IDR,
  DEFAULT_COMPLIMENTARY_MONTHS
} from "@/lib/agreement-helper";

function AgreementDocumentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const submissionId = searchParams.get("id");
  const autoPrint = searchParams.get("autoprint");

  const [submission, setSubmission] = useState<OnboardingSubmission | null>(null);
  const [config, setConfig] = useState<OnboardingAgreementConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [editDrawerOpen, setEditDrawerOpen] = useState(false);

  // Form edit states
  const [editDocRef, setEditDocRef] = useState("");
  const [editBrand, setEditBrand] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [editProjectType, setEditProjectType] = useState("");
  const [editCurrentSite, setEditCurrentSite] = useState("");
  const [editRefSite, setEditRefSite] = useState("");
  const [editGoal, setEditGoal] = useState("");
  const [editAudience, setEditAudience] = useState("");
  const [editLaunchDate, setEditLaunchDate] = useState("");
  const [editDevFeeIdr, setEditDevFeeIdr] = useState<number>(DEFAULT_DEV_FEE_IDR);
  const [editExchangeRate, setEditExchangeRate] = useState<number>(DEFAULT_EXCHANGE_RATE);
  const [editMaintStandardIdr, setEditMaintStandardIdr] = useState<number>(DEFAULT_MAINT_STANDARD_IDR);
  const [editMaintDiscountIdr, setEditMaintDiscountIdr] = useState<number>(DEFAULT_MAINT_DISCOUNT_IDR);
  const [editCompMonths, setEditCompMonths] = useState<number>(DEFAULT_COMPLIMENTARY_MONTHS);
  const [editNotes, setEditNotes] = useState("");

  const syncEditFields = (cfg: OnboardingAgreementConfig) => {
    setEditDocRef(cfg.docRef || "");
    setEditBrand(cfg.clientBrand || "");
    setEditLocation(cfg.clientLocation || "");
    setEditProjectType(cfg.projectType || "");
    setEditCurrentSite(cfg.currentWebsite || "");
    setEditRefSite(cfg.referenceWebsite || "");
    setEditGoal(cfg.primaryGoal || "");
    setEditAudience(cfg.targetAudience || "");
    setEditLaunchDate(cfg.targetLaunchDate || "");
    setEditDevFeeIdr(cfg.developmentFeeIdr ?? DEFAULT_DEV_FEE_IDR);
    setEditExchangeRate(cfg.exchangeRate ?? DEFAULT_EXCHANGE_RATE);
    setEditMaintStandardIdr(cfg.maintenanceFeeStandardIdr ?? DEFAULT_MAINT_STANDARD_IDR);
    setEditMaintDiscountIdr(cfg.maintenanceFeeDiscountIdr ?? DEFAULT_MAINT_DISCOUNT_IDR);
    setEditCompMonths(cfg.complimentaryMonths ?? DEFAULT_COMPLIMENTARY_MONTHS);
    setEditNotes(cfg.notes || "");
  };

  useEffect(() => {
    if (!submissionId) {
      setLoading(false);
      return;
    }

    const localSub = dbStore.getOnboardingSubmissionById(submissionId);
    if (localSub) {
      setSubmission(localSub);
      // Check for temporary preview config in sessionStorage
      const sessionSaved = sessionStorage.getItem(`novaera_agreement_${submissionId}`);
      const initialCfg = sessionSaved 
        ? resolveAgreementConfig(localSub, JSON.parse(sessionSaved))
        : resolveAgreementConfig(localSub);
      setConfig(initialCfg);
      syncEditFields(initialCfg);
      setLoading(false);
    } else {
      fetch("/api/onboarding/submit")
        .then((res) => res.json())
        .then((data) => {
          if (data.submissions && Array.isArray(data.submissions)) {
            const found = data.submissions.find((s: OnboardingSubmission) => s.id === submissionId);
            if (found) {
              setSubmission(found);
              dbStore.saveOnboardingSubmission(found);
              const sessionSaved = sessionStorage.getItem(`novaera_agreement_${submissionId}`);
              const initialCfg = sessionSaved 
                ? resolveAgreementConfig(found, JSON.parse(sessionSaved))
                : resolveAgreementConfig(found);
              setConfig(initialCfg);
              syncEditFields(initialCfg);
            }
          }
        })
        .catch((err) => console.error("Error fetching submission for agreement:", err))
        .finally(() => setLoading(false));
    }
  }, [submissionId]);

  // Autoprint trigger
  useEffect(() => {
    if (config && (autoPrint === "true" || autoPrint === "1")) {
      const timer = setTimeout(() => {
        window.print();
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [config, autoPrint]);

  const handleApplyEdits = () => {
    if (!submission) return;
    const estDevSgd = Math.round(editDevFeeIdr / (editExchangeRate || DEFAULT_EXCHANGE_RATE));
    const estMaintSgd = Math.round(editMaintDiscountIdr / (editExchangeRate || DEFAULT_EXCHANGE_RATE));

    const updatedConfig: OnboardingAgreementConfig = {
      ...config,
      docRef: editDocRef,
      clientBrand: editBrand,
      clientLocation: editLocation,
      projectType: editProjectType,
      currentWebsite: editCurrentSite,
      referenceWebsite: editRefSite,
      primaryGoal: editGoal,
      targetAudience: editAudience,
      targetLaunchDate: editLaunchDate,
      developmentFeeIdr: editDevFeeIdr,
      exchangeRate: editExchangeRate,
      developmentFeeSgd: estDevSgd,
      maintenanceFeeStandardIdr: editMaintStandardIdr,
      maintenanceFeeDiscountIdr: editMaintDiscountIdr,
      maintenanceFeeDiscountSgd: estMaintSgd,
      complimentaryMonths: editCompMonths,
      notes: editNotes,
      updatedAt: new Date().toISOString()
    };

    setConfig(updatedConfig);
    sessionStorage.setItem(`novaera_agreement_${submission.id}`, JSON.stringify(updatedConfig));

    // Persist to local dbStore & server
    dbStore.updateOnboardingSubmission(submission.id, { agreementConfig: updatedConfig });
    fetch("/api/onboarding/submit", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: submission.id,
        updates: { agreementConfig: updatedConfig }
      })
    }).catch(err => console.warn("Failed to patch agreement config to server:", err));

    setEditDrawerOpen(false);
  };

  const handleDownloadPdf = async () => {
    if (!submission || !config) return;
    setIsDownloadingPdf(true);
    try {
      const res = await fetch("/api/admin/onboarding/agreement-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: submission.id,
          config: config
        })
      });

      if (!res.ok) {
        throw new Error(`PDF Generation failed with status ${res.status}`);
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const cleanBrand = (config.clientBrand || "Client").replace(/[^a-zA-Z0-9]/g, "_");
      a.download = `NOVAERA_Client_Onboarding_${cleanBrand}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error("PDF Download error:", err);
      alert("Failed to download official PDF. Falling back to browser print-to-PDF.");
      window.print();
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-900 text-zinc-300 flex items-center justify-center font-mono text-sm">
        <div className="flex items-center gap-3">
          <RefreshCw className="animate-spin text-coral" size={20} />
          <span>Generating executive client onboarding agreement...</span>
        </div>
      </div>
    );
  }

  if (!submission || !config) {
    return (
      <div className="min-h-screen bg-zinc-900 text-white flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle size={44} className="text-coral mb-3" />
        <h2 className="text-xl font-bold font-display">Client Submission Not Found</h2>
        <p className="text-zinc-400 text-sm mt-1 max-w-md">
          Unable to locate the onboarding record for agreement generation.
        </p>
        <button
          onClick={() => router.push("/admin/onboarding")}
          className="mt-4 bg-coral hover:bg-coral/90 text-white px-5 py-2.5 rounded-xl text-xs font-mono font-bold cursor-pointer transition-colors"
        >
          Return to Onboarding Hub
        </button>
      </div>
    );
  }

  const brandTags = config.brandDirection || ["Effortless", "Timeless", "Premium", "Aesthetic", "Practical"];
  const visualItems = config.visualStandards || [
    "Clean and refined aesthetic",
    "No neon colors — restrained neutral palette",
    "Strong emphasis on product presentation and usability"
  ];
  const featureItems = config.features || [
    "E-commerce Functionality",
    "Product Catalogue",
    "Online Payment Integration",
    "Shipping Configuration",
    "Analytics & Tracking",
    "Social Media Integration",
    "Newsletter / Email Functionality",
    "Customer Account Functionality",
    "Product & Content Management"
  ];

  return (
    <div className="min-h-screen bg-zinc-200/90 py-8 px-4 sm:px-6 print:p-0 print:bg-white text-zinc-900 antialiased selection:bg-coral/20">
      
      {/* SCREEN CONTROLS BAR (Hidden during print) */}
      <div className="no-print max-w-5xl mx-auto mb-6 bg-zinc-950/95 text-white backdrop-blur-md border border-zinc-800 shadow-xl rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 sticky top-4 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/admin/onboarding")}
            className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-400 hover:text-white py-2 px-3 rounded-xl hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Dashboard</span>
          </button>
          <span className="text-zinc-700">|</span>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-white tracking-wide">
              {config.clientBrand}
            </span>
            <span className="bg-coral/20 text-coral border border-coral/30 text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase">
              {config.docRef}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditDrawerOpen(true)}
            className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 py-2 px-3.5 rounded-xl transition-colors cursor-pointer"
            title="Adjust pricing, launch date, or scope parameters"
          >
            <Settings2 size={13} className="text-coral" />
            <span>Edit Terms & Pricing</span>
          </button>

          <button
            onClick={handleDownloadPdf}
            disabled={isDownloadingPdf}
            className="flex items-center gap-2 text-xs font-mono font-bold text-zinc-200 bg-zinc-800 hover:bg-zinc-700 py-2 px-3.5 rounded-xl transition-colors cursor-pointer disabled:opacity-50"
            title="Download crisp PDF using headless Chrome engine"
          >
            {isDownloadingPdf ? <RefreshCw size={13} className="animate-spin text-coral" /> : <Download size={13} />}
            <span>{isDownloadingPdf ? "Generating..." : "Download Official PDF"}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 text-xs font-mono font-bold text-white bg-coral hover:bg-coral/90 py-2 px-4 rounded-xl transition-all shadow-md cursor-pointer"
            title="Print or Save via Browser Dialog"
          >
            <Printer size={14} />
            <span>Print / Save</span>
          </button>
        </div>
      </div>

      {/* EDIT TERMS SLIDEOVER / MODAL */}
      {editDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-end animate-in fade-in">
          <div className="bg-white w-full max-w-xl h-full shadow-2xl overflow-y-auto flex flex-col p-6 border-l border-zinc-200">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-coral" />
                <h3 className="font-display font-bold text-lg text-brand-black">
                  Adjust Agreement Terms & Pricing
                </h3>
              </div>
              <button
                onClick={() => setEditDrawerOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-zinc-800 rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grow py-4 space-y-4 font-mono text-xs">
              <div>
                <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Document Reference</label>
                <input
                  type="text"
                  value={editDocRef}
                  onChange={(e) => setEditDocRef(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 focus:border-coral outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Client / Brand</label>
                  <input
                    type="text"
                    value={editBrand}
                    onChange={(e) => setEditBrand(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 focus:border-coral outline-hidden"
                  />
                </div>
                <div>
                  <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Location</label>
                  <input
                    type="text"
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 focus:border-coral outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Project Type</label>
                  <input
                    type="text"
                    value={editProjectType}
                    onChange={(e) => setEditProjectType(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 focus:border-coral outline-hidden"
                  />
                </div>
                <div>
                  <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Reference Website</label>
                  <input
                    type="text"
                    value={editRefSite}
                    onChange={(e) => setEditRefSite(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 focus:border-coral outline-hidden"
                  />
                </div>
              </div>

              {/* Pricing section with dynamic SGD calculation */}
              <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-zinc-900 text-xs uppercase">Financial Parameters</span>
                  <span className="text-[10px] text-coral font-bold">Auto-Calculates SGD</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-zinc-500 text-[10px] uppercase block mb-1">Development Fee (IDR)</label>
                    <input
                      type="number"
                      value={editDevFeeIdr}
                      onChange={(e) => setEditDevFeeIdr(Number(e.target.value))}
                      className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 font-bold focus:border-coral outline-hidden"
                    />
                    <div className="text-[10px] text-zinc-500 mt-1">
                      ≈ {formatSGD(Math.round(editDevFeeIdr / (editExchangeRate || DEFAULT_EXCHANGE_RATE)))}
                    </div>
                  </div>

                  <div>
                    <label className="text-zinc-500 text-[10px] uppercase block mb-1">Exchange Rate (IDR/SGD)</label>
                    <input
                      type="number"
                      value={editExchangeRate}
                      onChange={(e) => setEditExchangeRate(Number(e.target.value))}
                      className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 focus:border-coral outline-hidden"
                    />
                    <div className="text-[10px] text-zinc-500 mt-1">Default: 13,900</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-200">
                  <div>
                    <label className="text-zinc-500 text-[10px] uppercase block mb-1">Standard Maint. Fee (IDR)</label>
                    <input
                      type="number"
                      value={editMaintStandardIdr}
                      onChange={(e) => setEditMaintStandardIdr(Number(e.target.value))}
                      className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 focus:border-coral outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-zinc-500 text-[10px] uppercase block mb-1">Discounted Maint. Fee (IDR)</label>
                    <input
                      type="number"
                      value={editMaintDiscountIdr}
                      onChange={(e) => setEditMaintDiscountIdr(Number(e.target.value))}
                      className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 font-bold focus:border-coral outline-hidden"
                    />
                    <div className="text-[10px] text-zinc-500 mt-1">
                      ≈ {formatSGD(Math.round(editMaintDiscountIdr / (editExchangeRate || DEFAULT_EXCHANGE_RATE)))}/mo
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-200">
                  <label className="text-zinc-500 text-[10px] uppercase block mb-1">Complimentary Maintenance Months</label>
                  <input
                    type="number"
                    value={editCompMonths}
                    onChange={(e) => setEditCompMonths(Number(e.target.value))}
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 focus:border-coral outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Target Launch Timeline</label>
                <input
                  type="text"
                  value={editLaunchDate}
                  onChange={(e) => setEditLaunchDate(e.target.value)}
                  placeholder="e.g. First week of November"
                  className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 focus:border-coral outline-hidden"
                />
              </div>

              <div>
                <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Primary Strategic Goal</label>
                <textarea
                  value={editGoal}
                  onChange={(e) => setEditGoal(e.target.value)}
                  rows={2}
                  className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 focus:border-coral outline-hidden"
                />
              </div>

              <div>
                <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Target Audience Profile</label>
                <textarea
                  value={editAudience}
                  onChange={(e) => setEditAudience(e.target.value)}
                  rows={2}
                  className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-zinc-900 focus:border-coral outline-hidden"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 flex items-center justify-end gap-2">
              <button
                onClick={() => setEditDrawerOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-mono font-bold text-zinc-600 hover:bg-zinc-100"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyEdits}
                className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-coral hover:bg-coral/90 text-white shadow-xs"
              >
                Apply & Update Document
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4-PAGE PRINTABLE CONTAINER */}
      <main className="agreement-wrapper flex flex-col items-center">
        
        {/* PAGE 1 */}
        <section className="page-sheet" id="page-1">
          <div className="sheet-inner">
            <header className="top-bar">
              <div className="brand-group">
                <img className="logo-img" src="/FAVICON-1.png" alt="NOVAERA" />
                <span className="brand-name font-display">NOVAERA</span>
                <span className="brand-tag font-mono">DIGITAL INFRASTRUCTURE</span>
              </div>
              <div className="doc-meta">
                <div className="doc-ref font-mono">REF: {config.docRef}</div>
                <div className="doc-client-tag font-mono">
                  CLIENT: {config.clientBrand?.toUpperCase()} ({config.clientLocation?.toUpperCase()})
                </div>
              </div>
            </header>

            <div className="intro-block">
              <div className="tag-line font-mono">
                <span className="dot" />
                <span>WEBSITE PROJECT — CLIENT ONBOARDING & TERMS</span>
              </div>
              <h1 className="main-heading font-display">
                Website Project — Client Onboarding & Terms
              </h1>
              <p className="intro-text">
                Thank you for choosing <strong>NOVAERA</strong> for your website project. This document outlines the project scope, pricing, working process, responsibilities, and terms related to your website development.
              </p>
            </div>

            <div className="notice-box">
              <div className="notice-title font-mono">MANDATORY CLIENT CONFIRMATION NOTICE</div>
              Please review the information below carefully. By replying <strong>“AGREE”</strong> in the project chat, you confirm that you understand and accept these terms and that NOVAERA may proceed with the project and payment process.
            </div>

            <div className="section-block">
              <div className="section-header">
                <span className="section-num font-mono">01</span>
                <span className="section-title font-display">Project Information</span>
                <div className="section-line" />
              </div>

              <div className="grid-2 mb-2">
                <div className="card-light">
                  <div className="card-header font-mono">
                    <span>PROJECT PARAMETERS</span>
                    <span className="pill pill-coral">ACTIVE BUILD</span>
                  </div>
                  <div className="grid-info font-mono">
                    <span className="info-label">Client / Brand</span>
                    <span className="info-value font-sans font-bold">{config.clientBrand}</span>

                    <span className="info-label">Location</span>
                    <span className="info-value font-sans">{config.clientLocation}</span>

                    <span className="info-label">Project Type</span>
                    <span className="info-value font-sans">{config.projectType}</span>

                    <span className="info-label">Current Site</span>
                    <span className="info-value font-sans">{config.currentWebsite || "None"}</span>

                    <span className="info-label">Reference Site</span>
                    <span className="info-value text-coral font-bold">{config.referenceWebsite || "ezie.me"}</span>
                  </div>
                </div>

                <div className="card-light">
                  <div className="card-header font-mono">
                    <span>PRIMARY GOAL & TARGET AUDIENCE</span>
                  </div>
                  <div className="mb-2">
                    <span className="info-label font-mono block mb-1">Primary Goal</span>
                    <p className="text-[10px] text-zinc-800 leading-snug">{config.primaryGoal}</p>
                  </div>
                  <div>
                    <span className="info-label font-mono block mb-1">Target Audience</span>
                    <p className="text-[10px] text-zinc-800 leading-snug">{config.targetAudience}</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-header font-mono">
                  <span>BRAND & VISUAL DIRECTION SPECIFICATION</span>
                </div>
                <div className="grid-2">
                  <div>
                    <span className="info-label font-mono block mb-1">Brand Direction Attributes</span>
                    <div className="pill-group">
                      {brandTags.map((tag, idx) => (
                        <span key={idx} className={`pill ${tag.toLowerCase() === "premium" ? "pill-coral" : "pill-dark"} font-mono`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="info-label font-mono block mb-1">Visual Direction Standards</span>
                    <ul className="visual-list">
                      {visualItems.map((item, idx) => (
                        <li key={idx}><span className="check-dot">✓</span> {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="section-block">
              <div className="section-header">
                <span className="section-num font-mono">02</span>
                <span className="section-title font-display">Website Development Fee</span>
                <div className="section-line" />
              </div>

              <div className="fee-card">
                <div className="fee-left w-full">
                  <div className="fee-label font-mono">Agreed Development Investment</div>
                  <div className="fee-amount font-display">{formatIDR(config.developmentFeeIdr)}</div>
                  <div className="fee-desc">
                    Covers the agreed website design & development scope outlined in this document and approved project scope.
                  </div>
                </div>
              </div>

              <div className="fee-footnote">
                The development fee covers the agreed website design and development scope outlined in this document and the approved project scope. The development fee does not include recurring operational costs such as domain, hosting, maintenance, third-party subscriptions, payment gateway fees, or other external services unless explicitly stated otherwise.
              </div>
            </div>
          </div>

          <footer className="page-footer font-mono">
            <span>NOVAERA • PREMIUM REVENUE GROWTH SYSTEMS & DIGITAL INFRASTRUCTURE</span>
            <span>CONFIDENTIAL & PROPRIETARY</span>
            <span className="page-number font-bold text-zinc-950">PAGE 1 OF 4</span>
          </footer>
        </section>

        {/* PAGE 2 */}
        <section className="page-sheet" id="page-2">
          <div className="sheet-inner">
            <header className="top-bar">
              <div className="brand-group">
                <img className="logo-img" src="/FAVICON-1.png" alt="NOVAERA" />
                <span className="brand-name font-display">NOVAERA</span>
                <span className="brand-tag font-mono">DIGITAL INFRASTRUCTURE</span>
              </div>
              <div className="doc-meta">
                <div className="doc-ref font-mono">REF: {config.docRef}</div>
                <div className="doc-client-tag font-mono">
                  CLIENT: {config.clientBrand?.toUpperCase()} ({config.clientLocation?.toUpperCase()})
                </div>
              </div>
            </header>

            <div className="section-block">
              <div className="section-header">
                <span className="section-num font-mono">03</span>
                <span className="section-title font-display">Website Scope & Core Architecture</span>
                <div className="section-line" />
              </div>

              <div className="card-light">
                <p className="text-[9.5px] text-zinc-600 mb-2">
                  The website will be developed based on the agreed project scope and information provided during onboarding. Potential website functionality includes:
                </p>
                <div className="scope-grid">
                  {featureItems.map((feat, idx) => {
                    const isSpan = feat.toLowerCase().includes("management") || feat.toLowerCase().includes("content");
                    return (
                      <div key={idx} className={`scope-item ${isSpan ? "col-span-2" : ""}`}>
                        <span className="check-dot">✓</span>
                        <div><strong>{feat}:</strong> Configured according to approved project specifications.</div>
                      </div>
                    );
                  })}
                </div>
                <div className="scope-note">
                  The exact pages, features, integrations, and functionality will follow the agreed project scope. Any functionality requested after the project scope has been approved may be treated as additional work and quoted separately.
                </div>
              </div>
            </div>

            <div className="section-block">
              <div className="section-header">
                <span className="section-num font-mono">04</span>
                <span className="section-title font-display">Client Responsibilities & Asset Checklist</span>
                <div className="section-line" />
              </div>

              <div className="card">
                <p className="text-[9.5px] text-zinc-600 mb-2">
                  The client is responsible for providing the information and assets required to complete the website, including where applicable:
                </p>
                <div className="grid grid-cols-3 gap-1.5 text-[9px] text-zinc-800">
                  <div>• Brand information</div>
                  <div>• Product details & pricing</div>
                  <div>• Product images & banners</div>
                  <div>• Copywriting & text content</div>
                  <div>• Domain & DNS access</div>
                  <div>• Payment account details</div>
                  <div>• Shipping rates & terms</div>
                  <div>• Legal policies (Privacy/Return)</div>
                  <div>• Integration credentials</div>
                </div>
                <div className="delay-box font-mono">
                  NOTICE ON ASSET PROVISION: Delays in providing required content, credentials, or approvals will directly extend the project timeline.
                </div>
              </div>
            </div>

            <div className="section-block">
              <div className="section-header">
                <span className="section-num font-mono">05</span>
                <span className="section-title font-display">Payment Schedule & Working Policy</span>
                <div className="section-line" />
              </div>

              <div className="grid-2 mb-2">
                <div className="card">
                  <div className="card-header font-mono">PAYMENT SCHEDULE</div>
                  <div className="space-y-2 text-[9.5px]">
                    <div className="p-2 bg-zinc-50 border border-zinc-200 rounded">
                      <div className="font-bold text-coral font-mono">Milestone 1: 50% Deposit</div>
                      <div className="text-zinc-700">Due prior to project commencement to initiate design & technical sprint.</div>
                    </div>
                    <div className="p-2 bg-zinc-50 border border-zinc-200 rounded">
                      <div className="font-bold text-zinc-900 font-mono">Milestone 2: 50% Final Balance</div>
                      <div className="text-zinc-700">Due prior to final deployment, domain handover, and live credentials release.</div>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <div className="card-header font-mono">OPERATIONAL WORKING POLICY</div>
                  <ul className="policy-list">
                    <li><span className="check-dot">✓</span> Work begins only after the initial deposit is confirmed.</li>
                    <li><span className="check-dot">✓</span> The website remains on NOVAERA staging servers during active build.</li>
                    <li><span className="check-dot">✓</span> Full payment is mandatory prior to live deployment and handover.</li>
                    <li><span className="check-dot">✓</span> Deposits and milestone payments are non-refundable once work has commenced.</li>
                  </ul>
                </div>
              </div>

              <div className="card-light">
                <div className="card-header font-mono">COMMUNICATION & OPERATING HOURS</div>
                <div className="grid grid-cols-2 gap-2 text-[9.5px] text-zinc-700">
                  <div><strong>Standard Hours:</strong> Monday – Friday, 10:00 – 18:00 (GMT+7/GMT+8)</div>
                  <div><strong>Primary Channel:</strong> Dedicated WhatsApp Project Chat & Email</div>
                </div>
              </div>
            </div>
          </div>

          <footer className="page-footer font-mono">
            <span>NOVAERA • PREMIUM REVENUE GROWTH SYSTEMS & DIGITAL INFRASTRUCTURE</span>
            <span>CONFIDENTIAL & PROPRIETARY</span>
            <span className="page-number font-bold text-zinc-950">PAGE 2 OF 4</span>
          </footer>
        </section>

        {/* PAGE 3 */}
        <section className="page-sheet" id="page-3">
          <div className="sheet-inner">
            <header className="top-bar">
              <div className="brand-group">
                <img className="logo-img" src="/FAVICON-1.png" alt="NOVAERA" />
                <span className="brand-name font-display">NOVAERA</span>
                <span className="brand-tag font-mono">DIGITAL INFRASTRUCTURE</span>
              </div>
              <div className="doc-meta">
                <div className="doc-ref font-mono">REF: {config.docRef}</div>
                <div className="doc-client-tag font-mono">
                  CLIENT: {config.clientBrand?.toUpperCase()} ({config.clientLocation?.toUpperCase()})
                </div>
              </div>
            </header>

            <div className="section-block">
              <div className="section-header">
                <span className="section-num font-mono">06</span>
                <span className="section-title font-display">Review, Revisions & Feedback Cycles</span>
                <div className="section-line" />
              </div>

              <div className="grid-2 mb-2">
                <div className="card-light">
                  <div className="card-header font-mono">INCLUDED REVISION SCOPE</div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xl font-bold font-display text-coral">2 Rounds</span>
                    <span className="text-[10px] text-zinc-600">of structured revisions included within the project scope.</span>
                  </div>
                  <p className="text-[9px] text-zinc-600 leading-snug">
                    Revisions include adjustments to layout, typography, imagery, spacing, and minor content adjustments based on the approved design direction.
                  </p>
                </div>

                <div className="card-light">
                  <div className="card-header font-mono">SCOPE BOUNDARIES</div>
                  <ul className="visual-list text-[9px]">
                    <li>• Complete redesigns after layout approval are excluded.</li>
                    <li>• New pages or features not in the initial brief require addendums.</li>
                    <li>• Significant structural changes requested late are quoted separately.</li>
                  </ul>
                </div>
              </div>

              <div className="notice-box">
                <div className="notice-title font-mono">CONSOLIDATED FEEDBACK REQUIREMENT</div>
                Feedback must be submitted in a <strong>single consolidated document or message</strong> within 3–5 business days per review cycle to maintain momentum.
              </div>
            </div>

            <div className="section-block">
              <div className="section-header">
                <span className="section-num font-mono">07</span>
                <span className="section-title font-display">Target Launch Timeline</span>
                <div className="section-line" />
              </div>

              <div className="launch-card">
                <div>
                  <div className="fee-label font-mono text-coral">TARGET COMPLETION & LAUNCH WINDOW</div>
                  <div className="launch-date font-display">{config.targetLaunchDate}</div>
                  <div className="text-[9px] text-zinc-300 mt-0.5">
                    Target timeline is subject to timely delivery of client assets, credentials, and review sign-offs.
                  </div>
                </div>
                <div className="pill-target font-mono">HIGH PRIORITY BUILD</div>
              </div>
            </div>

            <div className="section-block">
              <div className="section-header">
                <span className="section-num font-mono">08</span>
                <span className="section-title font-display">Post-Launch Maintenance & Support</span>
                <div className="section-line" />
              </div>

              <div className="grid-2 mb-2">
                <div className="card-coral">
                  <div className="card-header font-mono text-coral">INCLUDED COMPLIMENTARY PERIOD</div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl font-black font-display text-coral">{config.complimentaryMonths || 3} Months</span>
                    <span className="pill pill-coral font-mono">COMPLIMENTARY</span>
                  </div>
                  <p className="text-[9px] text-zinc-700 leading-snug">
                    Standard maintenance is provided free of charge for {config.complimentaryMonths || 3} months following the official website launch date.
                  </p>
                </div>

                <div className="card-light">
                  <div className="card-header font-mono">MAINTENANCE SCOPE COVERS</div>
                  <ul className="visual-list text-[9px]">
                    <li><span className="check-dot">✓</span> Bug fixes related to delivered scope</li>
                    <li><span className="check-dot">✓</span> Security updates & CMS monitoring</li>
                    <li><span className="check-dot">✓</span> Performance & uptime verification</li>
                    <li><span className="check-dot">✓</span> Minor content & banner updates</li>
                    <li><span className="check-dot">✓</span> Routine database backups</li>
                  </ul>
                </div>
              </div>

              <div className="card">
                <div className="card-header font-mono">SPECIAL CLIENT CONTINUITY RATE</div>
                <div className="flex items-center justify-between gap-4 p-2 bg-zinc-50 border border-zinc-200 rounded-lg">
                  <div>
                    <span className="text-[9px] text-zinc-400 font-mono uppercase block">Standard Rate</span>
                    <span className="text-xs font-bold line-through text-zinc-500">{formatIDR(config.maintenanceFeeStandardIdr)} / month</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-coral font-mono font-bold uppercase block">Exclusive Active Client Rate</span>
                    <span className="text-sm font-black font-display text-zinc-950">
                      {formatIDR(config.maintenanceFeeDiscountIdr)} <span className="text-xs font-normal text-zinc-600">/ month</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <footer className="page-footer font-mono">
            <span>NOVAERA • PREMIUM REVENUE GROWTH SYSTEMS & DIGITAL INFRASTRUCTURE</span>
            <span>CONFIDENTIAL & PROPRIETARY</span>
            <span className="page-number font-bold text-zinc-950">PAGE 3 OF 4</span>
          </footer>
        </section>

        {/* PAGE 4 */}
        <section className="page-sheet" id="page-4">
          <div className="sheet-inner">
            <header className="top-bar">
              <div className="brand-group">
                <img className="logo-img" src="/FAVICON-1.png" alt="NOVAERA" />
                <span className="brand-name font-display">NOVAERA</span>
                <span className="brand-tag font-mono">DIGITAL INFRASTRUCTURE</span>
              </div>
              <div className="doc-meta">
                <div className="doc-ref font-mono">REF: {config.docRef}</div>
                <div className="doc-client-tag font-mono">
                  CLIENT: {config.clientBrand?.toUpperCase()} ({config.clientLocation?.toUpperCase()})
                </div>
              </div>
            </header>

            <div className="section-block">
              <div className="section-header">
                <span className="section-num font-mono">09</span>
                <span className="section-title font-display">Project Confirmation & Next Steps</span>
                <div className="section-line" />
              </div>

              <div className="card-dark mb-2">
                <div className="font-mono text-[9px] font-bold text-coral uppercase tracking-wider mb-1">
                  IMMEDIATE ACTION REQUIRED
                </div>
                <div className="text-sm font-display font-bold text-white mb-1">
                  To confirm and initiate this project:
                </div>
                <p className="text-[10px] text-zinc-300 leading-snug">
                  Please reply <strong className="text-coral">“AGREE”</strong> in the project chat. Your reply confirms acceptance of the scope, fees, and terms outlined in this document.
                </p>
              </div>

              <div className="card-light">
                <div className="card-header font-mono">ONBOARDING PROCESS ROADMAP</div>
                <div className="space-y-1.5 text-[9.5px]">
                  <div className="step-item">
                    <span className="step-num font-mono">1</span>
                    <div><strong>Client Confirmation:</strong> Reply “AGREE” in project chat to formalize acceptance.</div>
                  </div>
                  <div className="step-item">
                    <span className="step-num font-mono">2</span>
                    <div><strong>Invoice & Deposit:</strong> Milestone 1 invoice issued; initial 50% deposit processed.</div>
                  </div>
                  <div className="step-item">
                    <span className="step-num font-mono">3</span>
                    <div><strong>Asset Collection:</strong> Client submits brand assets, product catalog, and credentials.</div>
                  </div>
                  <div className="step-item">
                    <span className="step-num font-mono">4</span>
                    <div><strong>Design & Build:</strong> NOVAERA commences sprint delivery toward {config.targetLaunchDate}.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="section-block">
              <div className="section-header">
                <span className="section-num font-mono">10</span>
                <span className="section-title font-display">Formal Acknowledgement & Sign-Off</span>
                <div className="section-line" />
              </div>

              <div className="grid-2 mb-3">
                <div className="sign-box">
                  <div className="sign-header font-mono">PREPARED & ISSUED BY</div>
                  <div className="font-display font-extrabold text-sm text-zinc-950">NOVAERA DIGITAL INFRASTRUCTURE</div>
                  <div className="text-[9.5px] text-zinc-600">Enterprise Digital Engineering & Growth Systems</div>
                  <div className="sign-line font-mono">Alex Rivers / Operational Strategy Lead</div>
                  <div className="sign-meta font-mono">
                    STATUS: AUTHORIZED FOR PRODUCTION<br />
                    DATE: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </div>
                </div>

                <div className="sign-box">
                  <div className="sign-header font-mono">ACCEPTED & CONFIRMED BY</div>
                  <div className="font-display font-extrabold text-sm text-zinc-950">{config.clientBrand?.toUpperCase()}</div>
                  <div className="text-[9.5px] text-zinc-600">Client Authorized Representative</div>
                  <div className="sign-line font-mono">{config.clientContactName || "Authorized Client Signatory"}</div>
                  <div className="sign-meta font-mono">
                    CONFIRMATION: DIGITAL “AGREE” IN CHAT<br />
                    LOCATION: {config.clientLocation?.toUpperCase() || "SINGAPORE"}
                  </div>
                </div>
              </div>

              <div className="bottom-seal font-mono">
                <div className="seal-tag">NOVAERA VERIFIED ONBOARDING</div>
                <div>DOC ID: {config.docRef} • GENERATED FOR {config.clientBrand?.toUpperCase()} • ALL RIGHTS RESERVED</div>
              </div>
            </div>
          </div>

          <footer className="page-footer font-mono">
            <span>NOVAERA • PREMIUM REVENUE GROWTH SYSTEMS & DIGITAL INFRASTRUCTURE</span>
            <span>CONFIDENTIAL & PROPRIETARY</span>
            <span className="page-number font-bold text-zinc-950">PAGE 4 OF 4</span>
          </footer>
        </section>
      </main>

      <style jsx global>{`
        @page {
          size: A4;
          margin: 0;
        }

        * {
          box-sizing: border-box;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }

        .page-sheet {
          width: 210mm;
          height: 297mm;
          max-height: 297mm;
          padding: 15mm 18mm 13mm 18mm;
          margin: 0 auto 24px auto;
          background: #FFFFFF;
          position: relative;
          page-break-after: always;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
          border-radius: 4px;
        }

        @media print {
          body {
            background: transparent !important;
            padding: 0 !important;
          }
          .no-print {
            display: none !important;
          }
          .page-sheet {
            margin: 0 !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            page-break-after: always !important;
            height: 297mm !important;
            max-height: 297mm !important;
          }
        }

        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 10px;
          border-bottom: 1px solid #E2E8F0;
          margin-bottom: 14px;
        }

        .brand-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .logo-img {
          width: 24px;
          height: 24px;
          object-fit: contain;
        }

        .brand-name {
          font-weight: 800;
          font-size: 16.5px;
          letter-spacing: 0.12em;
          color: #0A0A0A;
        }

        .brand-tag {
          font-size: 8.5px;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: #F26A55;
          text-transform: uppercase;
          padding-left: 10px;
          border-left: 1px solid #CBD5E1;
        }

        .doc-meta {
          text-align: right;
        }

        .doc-ref {
          font-size: 8.5px;
          font-weight: 600;
          color: #64748B;
          letter-spacing: 0.05em;
        }

        .doc-client-tag {
          display: inline-block;
          background: #FFF1EE;
          color: #F26A55;
          border: 1px solid rgba(242, 106, 85, 0.25);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 2px 7px;
          border-radius: 4px;
          margin-top: 2px;
          text-transform: uppercase;
        }

        .intro-block {
          margin-bottom: 11px;
        }

        .tag-line {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 8.5px;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: #F26A55;
          text-transform: uppercase;
          margin-bottom: 3px;
        }

        .dot {
          width: 6px;
          height: 6px;
          background: #F26A55;
          border-radius: 50%;
        }

        .main-heading {
          font-size: 20px;
          font-weight: 800;
          color: #0A0A0A;
          letter-spacing: -0.01em;
          line-height: 1.15;
        }

        .intro-text {
          font-size: 9.5px;
          color: #475569;
          margin-top: 3px;
          line-height: 1.4;
        }

        .notice-box {
          border-left: 3px solid #F26A55;
          background: #FFF9F8;
          padding: 8px 12px;
          border-radius: 0 6px 6px 0;
          font-size: 9.5px;
          color: #4A2821;
          line-height: 1.4;
          margin-bottom: 11px;
        }

        .notice-title {
          font-weight: 700;
          font-size: 8.5px;
          letter-spacing: 0.08em;
          color: #F26A55;
          margin-bottom: 2px;
        }

        .section-block {
          margin-bottom: 11px;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 7px;
        }

        .section-num {
          font-size: 9px;
          font-weight: 700;
          color: #F26A55;
          background: #FFF1EE;
          border: 1px solid rgba(242, 106, 85, 0.25);
          padding: 1.5px 6px;
          border-radius: 4px;
        }

        .section-title {
          font-weight: 800;
          font-size: 12px;
          letter-spacing: 0.03em;
          color: #0A0A0A;
          text-transform: uppercase;
        }

        .section-line {
          flex: 1;
          height: 1px;
          background: #E2E8F0;
        }

        .card {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 8px;
          padding: 10px 12px;
        }

        .card-light {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 8px;
          padding: 10px 12px;
        }

        .card-coral {
          background: #FFF9F8;
          border: 1px solid rgba(242, 106, 85, 0.25);
          border-radius: 8px;
          padding: 10px 12px;
        }

        .card-dark {
          background: #0A0A0A;
          color: #FFFFFF;
          border-radius: 8px;
          padding: 11px 14px;
        }

        .card-header {
          font-size: 8px;
          font-weight: 700;
          color: #0A0A0A;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 6px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .grid-info {
          display: grid;
          grid-template-columns: 105px 1fr;
          gap: 4px 10px;
          align-items: baseline;
          font-size: 10px;
        }

        .info-label {
          font-size: 8.5px;
          font-weight: 600;
          color: #64748B;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .info-value {
          color: #0A0A0A;
        }

        .pill-group {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          margin-top: 3px;
        }

        .pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #F1F5F9;
          color: #334155;
          border: 1px solid #CBD5E1;
          font-size: 8px;
          font-weight: 600;
          padding: 2px 7px;
          border-radius: 999px;
          text-transform: uppercase;
        }

        .pill-coral {
          background: #FFF1EE;
          color: #F26A55;
          border-color: rgba(242, 106, 85, 0.3);
        }

        .pill-dark {
          background: #0A0A0A;
          color: #FFFFFF;
          border-color: #0A0A0A;
        }

        .check-dot {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #FFF1EE;
          color: #F26A55;
          font-size: 7.5px;
          font-weight: bold;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .visual-list {
          list-style: none;
          font-size: 9px;
          color: #334155;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .fee-card {
          background: linear-gradient(135deg, #0A0A0A 0%, #171717 100%);
          color: #FFFFFF;
          border-radius: 8px;
          padding: 11px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 6px;
        }

        .fee-left .fee-label {
          font-size: 8.5px;
          font-weight: 600;
          letter-spacing: 0.14em;
          color: #F26A55;
          text-transform: uppercase;
        }

        .fee-left .fee-amount {
          font-size: 21px;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #FFFFFF;
          margin-top: 1px;
        }

        .fee-desc {
          font-size: 8.5px;
          color: #CBD5E1;
          margin-top: 2px;
        }

        .fee-right {
          text-align: right;
          border-left: 1px solid rgba(255,255,255,0.15);
          padding-left: 16px;
        }

        .fee-right .fee-sgd {
          font-size: 15.5px;
          font-weight: 700;
          color: #F26A55;
        }

        .fee-right .fee-rate {
          font-size: 7.5px;
          color: #94A3B8;
          margin-top: 2px;
        }

        .fee-footnote {
          font-size: 8.5px;
          color: #64748B;
          line-height: 1.4;
          background: #F8FAFC;
          padding: 6px 10px;
          border-radius: 6px;
          border: 1px solid #E2E8F0;
        }

        .scope-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px 12px;
        }

        .scope-item {
          display: flex;
          align-items: flex-start;
          gap: 6px;
          font-size: 9.5px;
          color: #1E293B;
        }

        .scope-note {
          font-size: 8px;
          color: #64748B;
          margin-top: 8px;
          border-top: 1px solid #E2E8F0;
          padding-top: 5px;
          line-height: 1.35;
        }

        .delay-box {
          margin-top: 7px;
          background: #FFF1EE;
          border: 1px dashed rgba(242, 106, 85, 0.4);
          border-radius: 6px;
          padding: 6px 9px;
          font-size: 8px;
          color: #F26A55;
          font-weight: 700;
        }

        .policy-list {
          list-style: none;
          font-size: 9px;
          color: #334155;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .policy-list li {
          display: flex;
          align-items: flex-start;
          gap: 5px;
        }

        .launch-card {
          background: linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 100%);
          color: #FFFFFF;
          border-radius: 8px;
          padding: 11px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .launch-date {
          font-size: 19px;
          font-weight: 800;
          color: #FFFFFF;
          margin-top: 2px;
        }

        .pill-target {
          background: rgba(242, 106, 85, 0.15);
          color: #F26A55;
          border: 1px solid rgba(242, 106, 85, 0.35);
          font-size: 8.5px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          letter-spacing: 0.08em;
        }

        .step-item {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #FFFFFF;
          padding: 6px 10px;
          border-radius: 6px;
          border: 1px solid #E2E8F0;
        }

        .step-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 17px;
          height: 17px;
          border-radius: 50%;
          background: #F26A55;
          color: #FFFFFF;
          font-weight: bold;
          font-size: 9px;
          flex-shrink: 0;
        }

        .sign-box {
          border: 1px dashed #CBD5E1;
          background: #FAFBFD;
          border-radius: 8px;
          padding: 10px 12px;
        }

        .sign-header {
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #64748B;
          text-transform: uppercase;
          margin-bottom: 5px;
        }

        .sign-line {
          margin-top: 18px;
          border-bottom: 1px solid #94A3B8;
          padding-bottom: 2px;
          font-size: 9px;
          color: #0A0A0A;
          font-weight: 600;
        }

        .sign-meta {
          font-size: 7.5px;
          color: #64748B;
          margin-top: 3px;
          line-height: 1.35;
        }

        .bottom-seal {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 6px;
          padding: 7px 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 7.5px;
          color: #64748B;
        }

        .seal-tag {
          font-weight: 700;
          color: #F26A55;
          letter-spacing: 0.1em;
        }

        .page-footer {
          padding-top: 8px;
          border-top: 1px solid #E2E8F0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 8px;
          color: #94A3B8;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
      `}</style>
    </div>
  );
}

export default function AdminOnboardingAgreementPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center font-mono text-xs text-zinc-500">Loading agreement document...</div>}>
      <AgreementDocumentContent />
    </Suspense>
  );
}
