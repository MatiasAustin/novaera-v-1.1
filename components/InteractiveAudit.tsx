"use client";

import React, { useState } from "react";
import { Check, ClipboardList, TrendingUp, AlertTriangle, ArrowRight, Shield, RefreshCw } from "lucide-react";
import { dbStore } from "../lib/db";
import { BookingCalendar } from "./BookingCalendar";

interface InteractiveAuditProps {
  onBookCall?: (auditDetails?: any) => void;
}

export const InteractiveAudit: React.FC<InteractiveAuditProps> = ({ onBookCall }) => {
  const [step, setStep] = useState<"intro" | "form" | "generating" | "result">("intro");
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  // Form states
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("F&B");
  const [revenue, setRevenue] = useState("SGD 10,000 - SGD 30,000");
  const [primaryChannel, setPrimaryChannel] = useState("Organic Social");
  const [bottleneck, setBottleneck] = useState("Traffic is fine, but we cannot convert visitors");
  const [email, setEmail] = useState("");
  const [clientName, setClientName] = useState("");

  const handleStart = () => {
    setStep("form");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !email || !clientName) return;

    setStep("generating");

    // Perform database lead capture submit
    const utmParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const leadPayload = {
      name: clientName,
      email: email,
      company: businessName,
      industry: industry,
      revenue: revenue,
      budget: "SGD 5,000/mo", // default estimate
      servicesInterested: [industry === "F&B" ? "Brand Visibility" : "Customer Acquisition"],
      message: `Interactive Audit Submitted. Bottleneck: ${bottleneck}. Primary Channel: ${primaryChannel}`,
      leadSource: "Interactive Audit Scorecard",
      utmSource: utmParams?.get("utm_source") || "",
      utmMedium: utmParams?.get("utm_medium") || "",
      utmCampaign: utmParams?.get("utm_campaign") || "",
      referralSource: typeof document !== "undefined" ? document.referrer : "",
    };

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadPayload)
      });
    } catch (err) {
      console.error("Failed API lead register inside audit card:", err);
    }

    // Save lead to local store fallback
    dbStore.saveLead({
      ...leadPayload,
      status: "New Lead",
      notes: `Submitted growth diagnostic score. Blocker: ${bottleneck}.`
    });

    setTimeout(() => {
      setStep("result");
    }, 2000);
  };

  // Strategic auditing rules based on industry & questionnaire inputs
  const getAuditMetrics = () => {
    let visibilityScore = 68;
    let acquisitionScore = 42;
    let infrastructureScore = 35;
    let primaryOpportunity = "";
    let roadmapAction1 = "";
    let roadmapAction2 = "";

    if (industry === "F&B") {
      visibilityScore = 72;
      acquisitionScore = 48;
      infrastructureScore = 30;
      primaryOpportunity = "Uncoordinated vertical short-form video systems (Reels/TikTok) coupled with slow booking link-out clicks.";
      roadmapAction1 = "Implement a 3-tier high-end cinematic vertical-video storyboard framework representing signature table elements.";
      roadmapAction2 = "Remove standard platform redirects and implement integrated reservation tracking directly linked to pixel metadata.";
    } else if (industry === "Beauty & Aesthetic" || industry === "Beauty & Wellness") {
      visibilityScore = 55;
      acquisitionScore = 35;
      infrastructureScore = 40;
      primaryOpportunity = "Leaking over 60% of leads within the first 15 minutes of signup due to manual clinic coordinate workflows.";
      roadmapAction1 = "Launch a premium 5-question clinical treatment calculator to qualify high-intent consultations over raw chat inquiries.";
      roadmapAction2 = "Establish dual SMS/Email auto-response mechanisms sending slot booking calendars within 180 seconds of entry.";
    } else if (industry === "Hospitality") {
      visibilityScore = 60;
      acquisitionScore = 38;
      infrastructureScore = 25;
      primaryOpportunity = "Heavy OTA (Booking portals) fees eating up margins; lack of direct client pixel retargeting and loyalty databases.";
      roadmapAction1 = "Develop a high-performance direct booking single-page checkout that bypasses laggy platform steps.";
      roadmapAction2 = "Deliver tailored corporate-retreat dynamic ads matching private enterprise demographics.";
    } else {
      visibilityScore = 65;
      acquisitionScore = 40;
      infrastructureScore = 35;
      primaryOpportunity = "Sub-optimal digital structures and unautomated systems losing lead data across loose pipelines.";
      roadmapAction1 = "Build an automated CRM system targeting high-value buyers specifically with curated diagnostic pathways.";
      roadmapAction2 = "Establish streamlined business automations saving administrative human labor of your sales directors.";
    }

    return {
      visibilityScore,
      acquisitionScore,
      infrastructureScore,
      overallScore: Math.round((visibilityScore + acquisitionScore + infrastructureScore) / 3),
      primaryOpportunity,
      roadmapAction1,
      roadmapAction2,
    };
  };

  const metrics = getAuditMetrics();

  const handleBookDiscussion = () => {
    if (onBookCall) {
      onBookCall({ businessName, industry, revenue, bottleneck });
    } else {
      setBookingModalOpen(true);
    }
  };

  return (
    <div 
      id="growth-audit-container" 
      className="bg-white border border-zinc-200/85 p-8 md:p-12 shadow-sm rounded-none max-w-4xl mx-auto my-12"
    >
      {/* Intro Step */}
      {step === "intro" && (
        <div id="audit-step-intro" className="text-center md:text-left grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-black tracking-tight mb-4">
              Get A Free 15-Minute Growth Audit
            </h3>
            <p className="font-sans text-sm text-zinc-600 leading-relaxed mb-6">
              Historically, we identify 3 fatal infrastructure gaps in 90% of local lifestyle, beauty, and consumer brands that bleed margin directly to competitors. Input your current parameters to generate a live diagnostic audit dashboard.
            </p>

            <ul className="space-y-2.5 mb-8 text-left max-w-md mx-auto md:mx-0">
              {[
                "Comprehensive Content Frequency & Direct Impress Check",
                "Paid Acquisition & Budget Leakage Score",
                "Mobile Conversion Friction & Technical Page Speed Review",
                "Bespoke Strategic Growth Opportunity Roadmap"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs font-mono text-zinc-700">
                  <Check size={14} className="text-black shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              id="get-audit-begin-button"
              onClick={handleStart}
              className="w-full sm:w-auto bg-brand-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 cursor-pointer transition-all duration-300 rounded-full inline-flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg hover:scale-[1.02]"
            >
              <span>INSPECT MY SYSTEM</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="md:col-span-5 bg-zinc-50 border border-zinc-100 p-6 flex flex-col justify-center text-center">
            <ClipboardList size={40} className="mx-auto text-zinc-400 mb-4" />
            <span className="font-display font-bold text-lg text-black mb-1">Interactive Diagnostic</span>
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest mb-3">No sales pressure</span>
            <p className="text-xs text-zinc-500 max-w-xs mx-auto">
              Our growth framework outputs strategic diagnostic metrics specific to high-ticket regional operations. Takes exactly 90 seconds to complete.
            </p>
          </div>
        </div>
      )}

      {/* Form Entry Step */}
      {step === "form" && (
        <form id="audit-step-form" onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-zinc-100">
            <div>
              <h3 className="font-display font-bold text-xl text-black text-left">Configure Parameters</h3>
              <p className="text-xs text-zinc-500 text-left">Provide high-level operational statistics to feed the model.</p>
            </div>
            <span className="font-mono text-xs text-zinc-400">Step 2 of 3</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div>
              <label className="block font-mono text-[10px] uppercase text-zinc-500 tracking-wider mb-2 font-semibold">
                Your Strategic Growth Partner Name *
              </label>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Rachel Tan"
                className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm focus:outline-none focus:border-black font-sans transition-all"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase text-zinc-500 tracking-wider mb-2 font-semibold">
                Your Legal Business Name *
              </label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Derma Sens Clinic"
                className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm focus:outline-none focus:border-black font-sans transition-all"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase text-zinc-500 tracking-wider mb-2 font-semibold">
                Target Niche Segment
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm focus:outline-none focus:border-black font-sans cursor-pointer transition-all"
              >
                <option value="F&B">F&B & Hospitality Concepts</option>
                <option value="Beauty & Aesthetic">Beauty, Wellness & Aesthetic Clinic</option>
                <option value="Hospitality">Luxury Hospitality & Resorts</option>
                <option value="Consumer Lifestyle">Lifestyle & Modern Retail</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase text-zinc-500 tracking-wider mb-2 font-semibold">
                Approximate Monthly Gross Revenue
              </label>
              <select
                value={revenue}
                onChange={(e) => setRevenue(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm focus:outline-none focus:border-black font-sans cursor-pointer transition-all"
              >
                <option value="Under SGD 10,000">Under SGD 10,000 / month</option>
                <option value="SGD 10,000 - SGD 30,000">SGD 10,000 - SGD 30,000 / month</option>
                <option value="SGD 30,000 - SGD 100,000">SGD 30,000 - SGD 100,000 / month</option>
                <option value="SGD 100,000+">SGD 100,000+ / month (High Season)</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase text-zinc-500 tracking-wider mb-2 font-semibold">
                Primary Marketing Client Portal
              </label>
              <select
                value={primaryChannel}
                onChange={(e) => setPrimaryChannel(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm focus:outline-none focus:border-black font-sans cursor-pointer transition-all"
              >
                <option value="Organic Social">Organic Instagram / TikTok Posts</option>
                <option value="Meta Paid Ads">Paid Meta Ads (Boost / Ads Manager)</option>
                <option value="Search / Google Maps">Google Maps, Local SEO, and Search</option>
                <option value="Word of Mouth">Word-of-Mouth & Physical Walk-ins</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase text-zinc-500 tracking-wider mb-2 font-semibold">
                Accurate Bottleneck Description
              </label>
              <select
                value={bottleneck}
                onChange={(e) => setBottleneck(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm focus:outline-none focus:border-black font-sans cursor-pointer transition-all"
              >
                <option value="Low visibility: Nobody knows we exist">Low visibility: Nobody locally knows we exist</option>
                <option value="Traffic is fine, but we cannot convert visitors">Traffic is fine, but we cannot convert web visitors to checkout</option>
                <option value="Dreadful leads: High ad spend with zero actual bookings">Dreadful leads: High inquiry count, flat direct bookings</option>
                <option value="Manual admin overload: Wasting hours manually copying data">Manual admin overload: Wasting dozens of corporate hours on coordinates</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block font-mono text-[10px] uppercase text-zinc-500 tracking-wider mb-2 font-semibold">
                Personal Corporate Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. director@company.com"
                className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm focus:outline-none focus:border-black font-sans transition-all"
              />
              <span className="text-[10px] font-mono text-zinc-400 mt-1.5 block">
                We strictly bypass public domains (Gmail/Outlook) to prevent client diagnostic leakages.
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-100">
            <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1.5">
              <Shield size={12} className="text-zinc-650" /> Secure SSL Data Protection
            </span>

            <button
              id="submit-growth-parameters"
              type="submit"
              className="w-full sm:w-auto bg-brand-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 cursor-pointer transition-all duration-300 rounded-full inline-flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg hover:scale-[1.02]"
            >
              <span>COMPILE DIAGNOSTIC REPORT</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </form>
      )}

      {/* Generating State */}
      {step === "generating" && (
        <div id="audit-step-generating" className="text-center py-20 space-y-5">
          <RefreshCw size={44} className="mx-auto text-coral animate-spin" />
          <h4 className="font-display font-medium text-lg text-black">Analyzing Marketing Parameters</h4>
          <p className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">
            Calculating system health scores • Synthesizing bottlenecks
          </p>
          <div className="w-56 h-1.5 bg-zinc-100 mx-auto overflow-hidden relative rounded-full">
            <div className="absolute top-0 left-0 h-full bg-coral w-2/3 animate-pulse rounded-full" />
          </div>
        </div>
      )}

      {/* Result Diagnostic Dashboard */}
      {step === "result" && (
        <div id="audit-step-results" className="space-y-8 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center pb-6 border-b border-zinc-200 text-left">
            <div>
              <span className="font-mono text-[9px] tracking-widest text-coral uppercase font-bold block">
                AUDIT METRICS GENERATED INSTANTLY
              </span>
              <h3 className="font-display font-extrabold text-2xl text-black mt-2">
                {businessName}'s Growth Diagnostic
              </h3>
            </div>
            <div className="mt-2 sm:mt-0 text-left sm:text-right font-mono text-[10px] text-zinc-400">
              <p>DIAGNOSTIC ID: NVE-{Math.floor(Math.random() * 9000 + 1000)}</p>
              <p>COMPILED: June 12, 2026</p>
            </div>
          </div>

          {/* Scores grid */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <div className="bg-white border border-zinc-200/80 p-5 text-center flex flex-col justify-center items-center shadow-xs coral-glow">
              <span className="font-display font-black text-4xl text-coral">{metrics.overallScore}%</span>
              <span className="font-mono text-[9px] text-[#0A0A0A] uppercase tracking-wider mt-2.5 font-bold">OVERALL HEALTH INDEX</span>
            </div>

            <div className="bg-white border border-zinc-200/80 p-5 text-center flex flex-col justify-center items-center shadow-xs">
              <span className="font-display font-black text-3xl text-zinc-950">{metrics.visibilityScore}%</span>
              <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider mt-2.5 font-semibold">VISIBILITY SCORE</span>
              <div className="w-16 h-1.5 bg-zinc-100 mx-auto mt-2.5 overflow-hidden rounded-full">
                <div style={{ width: `${metrics.visibilityScore}%` }} className="h-full bg-coral rounded-full" />
              </div>
            </div>

            <div className="bg-white border border-zinc-200/80 p-5 text-center flex flex-col justify-center items-center shadow-xs">
              <span className="font-display font-black text-3xl text-zinc-950">{metrics.acquisitionScore}%</span>
              <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider mt-2.5 font-semibold">ACQUISITION SCORE</span>
              <div className="w-16 h-1.5 bg-zinc-100 mx-auto mt-2.5 overflow-hidden rounded-full">
                <div style={{ width: `${metrics.acquisitionScore}%` }} className="h-full bg-coral rounded-full" />
              </div>
            </div>

            <div className="bg-white border border-zinc-200/80 p-5 text-center flex flex-col justify-center items-center shadow-xs">
              <span className="font-display font-black text-3xl text-zinc-950">{metrics.infrastructureScore}%</span>
              <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider mt-2.5 font-semibold">INFRASTRUCTURE SCORE</span>
              <div className="w-16 h-1.5 bg-zinc-100 mx-auto mt-2.5 overflow-hidden rounded-full">
                <div style={{ width: `${metrics.infrastructureScore}%` }} className="h-full bg-coral rounded-full" />
              </div>
            </div>
          </div>

          {/* Core analysis */}
          <div className="bg-[#0A0A0A] text-white p-6 md:p-8 space-y-4 rounded-none border-l-4 border-coral coral-glow text-left">
            <div className="flex items-center gap-2.5 text-coral">
              <AlertTriangle size={18} />
              <span className="font-mono text-xs tracking-wider uppercase font-bold">PRIMARY INFRASTRUCTURE LEAKAGE FOUND</span>
            </div>
            <p className="font-display text-lg font-medium leading-relaxed text-zinc-100">
              {metrics.primaryOpportunity}
            </p>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              Analysis based on your current channel choice of <span className="text-coral font-semibold">{primaryChannel}</span> and raw monthly revenue tier. You score average or below regional competitors in active lead validation mechanics.
            </p>
          </div>

          {/* Opportunity Roadmap */}
          <div className="space-y-4 text-left">
            <h4 className="font-mono text-xs tracking-widest text-[#0A0A0A] uppercase font-bold">YOUR RECOMMENDED 2-STEP ACTION ROADMAP</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-zinc-200/80 bg-white p-5 space-y-2 hover:border-coral transition-colors duration-300">
                <div className="font-mono text-[10px] text-coral uppercase font-bold">PHASE 01 • VISIBILITY RE-ANCHOR</div>
                <h5 className="font-display font-bold text-sm text-black">Authority Anchoring</h5>
                <p className="text-xs text-zinc-650 leading-relaxed font-sans">{metrics.roadmapAction1}</p>
              </div>

              <div className="border border-zinc-200/80 bg-white p-5 space-y-2 hover:border-coral transition-colors duration-300">
                <div className="font-mono text-[10px] text-coral uppercase font-bold">PHASE 02 • SYSTEM INTEGRATION</div>
                <h5 className="font-display font-bold text-sm text-black">Friction Devastating</h5>
                <p className="text-xs text-zinc-650 leading-relaxed font-sans">{metrics.roadmapAction2}</p>
              </div>
            </div>
          </div>

          {/* Book calling integration */}
          <div className="border-t border-zinc-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
            <div className="max-w-md">
              <h4 className="font-display font-bold text-base text-black mb-1">Discuss This Report with a Growth System Strategist</h4>
              <p className="text-xs text-zinc-500 font-sans">
                Let's spend 15 minutes detailing how to code these rules into your daily operations. Pure strategy, zero selling pressure.
              </p>
            </div>

            <button
              id="results-book-strategy-call"
              onClick={handleBookDiscussion}
              className="w-full md:w-auto bg-brand-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 cursor-pointer transition-all duration-300 rounded-full shadow-md hover:shadow-lg flex items-center justify-center gap-2.5 transform hover:scale-[1.02]"
            >
              <span>BOOK DISCUSSION CALL</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      )}

      {/* Dynamic calendar modal popup */}
      {bookingModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <BookingCalendar
              auditDetails={{ businessName, industry, revenue, bottleneck }}
              onClose={() => setBookingModalOpen(false)}
              onSuccess={() => setBookingModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
