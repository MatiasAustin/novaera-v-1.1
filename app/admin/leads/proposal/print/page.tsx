"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Printer, ArrowLeft, Download, Check, Shield, FileText } from "lucide-react";
import { dbStore } from "@/lib/db";

const packagePrices: { [key: string]: string } = {
  "Creator Launch System": "SGD 2,688",
  "Market Expansion System": "SGD 5,000",
  "Authority Campaign System": "SGD 9,288",
  "NOVA STARTER": "SGD 3,000",
  "NOVA GROWTH": "SGD 5,000",
  "NOVA DOMINATE": "SGD 9,000"
};

const getDeliverablesForPackage = (pkg: string): string[] => {
  switch (pkg) {
    case "Creator Launch System":
      return [
        "2 Curated Creators activated in local regions (Singapore / Indonesia)",
        "Campaign Planning & Brand Positioning Alignment",
        "Short-form Content Coordination & Review Oversight",
        "Performance Analytics Reporting & Engagement Logs",
        "Dedicated Campaign Management & Asset Archiving"
      ];
    case "Market Expansion System":
      return [
        "3–4 Curated Creators spanning cross-border coordinates",
        "Campaign Strategy & Visual Aesthetic Playbook Mapping",
        "Full Content Management & Creator Selection Oversight",
        "Dedicated Multi-City Coordinator Resource Allocations",
        "Performance Reporting & Live Tracking Logs",
        "Retargeting Campaign Optimization Setup"
      ];
    case "Authority Campaign System":
      return [
        "3 Premium Creators or Up To 7 Mixed-Tier Creators",
        "Strategic Campaign Planning & Hyper-Targeted Storytelling",
        "Creator Negotiation, Rights Sourcing & White-labeling Licenses",
        "Premium Content Coordination & High-converting Ad Setup",
        "Performance Analysis & Attribution Tracking Setup",
        "Executive Dashboard Reporting & Client-facing Reviews",
        "Campaign Optimization & Audience Expansion Loops"
      ];
    case "NOVA STARTER":
      return [
        "Brand Visibility Infrastructure Audit",
        "Content Production Setup (Single Channel Focus)",
        "Basic Lead Tracking & Organic Funnel Coordination",
        "Social Presence Management & Content Calendar",
        "Monthly Strategy Review & Pipeline Mapping"
      ];
    case "NOVA GROWTH":
      return [
        "Everything in NOVA STARTER + Paid Ads Pipeline",
        "Performance Marketing Integration (Meta / Google Ads)",
        "Conversion Funnel Optimization & Multi-platform retargeting",
        "Lead Capture Forms Setup & basic CRM Integration",
        "Weekly Optimization Reviews & Allocation Adjustments"
      ];
    case "NOVA DOMINATE":
      return [
        "Full Growth Ecosystem Integration",
        "Unlimited Creative Production & Advertising Testing",
        "Founder Personal Branding Strategy & PR Systems Integration",
        "Advanced CRM Automation, SMS & Email auto-responders",
        "Interactive Dashboards & Custom Web Application modules",
        "AI Campaign Systems & Weekly Strategic Client Conferences"
      ];
    default:
      return [
        "Custom Growth Ecosystem Audit & Consulting",
        "Direct-Response Creative Asset Deliverables",
        "Customer Acquisition Pipeline Optimization",
        "Digital Infrastructure Integration"
      ];
  }
};

function PrintProposalContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const leadId = searchParams.get("lead") || "";
  const proposalType = searchParams.get("type") || "Strategic Growth Proposal";
  const proposalPackage = searchParams.get("package") || "Creator Launch System";
  const proposalPrice = searchParams.get("price") || packagePrices[proposalPackage] || "SGD 2,688";
  const autoPrint = searchParams.get("autoprint");

  const [lead, setLead] = useState<any | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (leadId) {
      const leads = dbStore.getLeads();
      const found = leads.find((l: any) => l.id === leadId);
      if (found) {
        setLead(found);
      } else {
        // Fallback placeholder with param coordinates
        setLead({
          id: leadId,
          name: searchParams.get("name") || "Valued Client",
          company: searchParams.get("company") || "Partner Enterprise",
          email: searchParams.get("email") || "client@company.com",
          phone: searchParams.get("phone") || ""
        });
      }
    } else {
      setLead({
        id: "PROPOSAL-SPEC",
        name: "Enterprise Client",
        company: "Partner Enterprise",
        email: "client@enterprise.com",
        phone: ""
      });
    }
    setLoaded(true);
  }, [leadId, searchParams]);

  useEffect(() => {
    if (loaded && autoPrint === "true") {
      const timer = setTimeout(() => {
        window.print();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [loaded, autoPrint]);

  if (!loaded || !lead) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center font-mono text-xs text-zinc-400">
        Compiling print proposal...
      </div>
    );
  }

  const deliverables = getDeliverablesForPackage(proposalPackage);
  const referenceCode = `NE-${lead.id ? lead.id.toUpperCase() : "PROPOSAL"}`;
  const currentDate = new Date().toLocaleDateString("en-SG", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 print:bg-white print:text-black antialiased selection:bg-coral selection:text-white">
      {/* Non-printable Floating Top Toolbar */}
      <div className="print:hidden sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 px-6 py-3.5 flex items-center justify-between text-white">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer border-0 bg-transparent"
          >
            <ArrowLeft size={14} />
            <span>Back to Leads</span>
          </button>
          <div className="h-4 w-px bg-zinc-800" />
          <span className="font-mono text-xs text-coral font-bold uppercase tracking-wider">
            {proposalPackage} Proposal
          </span>
          <span className="text-zinc-500 text-xs font-mono">({referenceCode})</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-coral hover:bg-coral-hover text-white font-mono text-xs uppercase tracking-wider font-bold py-2 px-4 cursor-pointer flex items-center gap-2 transition-all shadow-sm"
          >
            <Printer size={14} />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Main Printable Document Sheet */}
      <main className="max-w-4xl mx-auto my-8 p-8 sm:p-14 bg-white border border-zinc-200 shadow-xl print:shadow-none print:border-none print:m-0 print:p-8 print:max-w-none">
        
        {/* Document Header */}
        <header className="border-b-2 border-zinc-900 pb-8 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-mono font-black text-base tracking-tighter">
                  <span>N</span>
                </div>
                <div>
                  <h1 className="font-display font-black text-2xl tracking-widest text-black uppercase">
                    NOVAERA
                  </h1>
                  <p className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 -mt-0.5">
                    CREATIVE &amp; GROWTH SYSTEMS
                  </p>
                </div>
              </div>
              <p className="text-xs font-mono text-zinc-600 mt-2">
                novaeracreative@gmail.com
              </p>
            </div>

            <div className="text-right font-mono text-xs space-y-1">
              <div className="inline-block bg-zinc-100 border border-zinc-300 px-2.5 py-1 font-bold text-zinc-900 text-[11px]">
                REF: {referenceCode}
              </div>
              <div className="text-zinc-500 text-[11px] pt-1">DATE: {currentDate}</div>
              <div className="text-coral font-bold text-xs uppercase tracking-wider">
                {proposalType}
              </div>
            </div>
          </div>
        </header>

        {/* Client & Agency Context Grid */}
        <section className="grid grid-cols-2 gap-8 border-b border-zinc-200 pb-8 mb-8 text-xs font-mono">
          <div className="bg-zinc-50 p-5 border border-zinc-200 print:bg-zinc-50/50">
            <span className="text-[10px] text-zinc-400 uppercase tracking-wider block font-bold mb-2">
              PREPARED EXCLUSIVELY FOR:
            </span>
            <div className="font-display font-bold text-base text-black mb-1">
              {lead.name}
            </div>
            <div className="text-zinc-700 font-semibold mb-1">{lead.company}</div>
            <div className="text-zinc-500">{lead.email}</div>
            {lead.phone && <div className="text-zinc-500 mt-0.5">{lead.phone}</div>}
          </div>

          <div className="bg-zinc-50 p-5 border border-zinc-200 print:bg-zinc-50/50">
            <span className="text-[10px] text-zinc-400 uppercase tracking-wider block font-bold mb-2">
              PREPARED BY:
            </span>
            <div className="font-display font-bold text-base text-black mb-1">
              NOVAERA Strategy Team
            </div>
            <div className="text-zinc-700 font-semibold mb-1">Creative Systems &amp; Operations</div>
            <div className="text-zinc-500">novaeracreative@gmail.com</div>
            <div className="text-zinc-500 mt-0.5">https://novaera.id</div>
          </div>
        </section>

        {/* Section 1: Objective Coordinates */}
        <section className="mb-8 space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-coral uppercase tracking-wider">01.</span>
            <h2 className="font-display font-black text-sm uppercase tracking-wider text-black">
              Objective Coordinates &amp; Strategic Premise
            </h2>
          </div>
          <p className="text-xs text-zinc-700 leading-relaxed font-sans bg-zinc-50/70 p-4 border border-zinc-100">
            This growth configuration details the deployment of a tailored <strong>{proposalType}</strong> calibrated to <strong>{lead.company}</strong>'s specific customer acquisition and market positioning goals. Rather than isolated, short-lived campaigns, NOVAERA builds repeatable, asset-driven creative ecosystems that systematically transform audience engagement into predictable commercial revenue.
          </p>
        </section>

        {/* Section 2: Deliverables Blueprint */}
        <section className="mb-8 space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-coral uppercase tracking-wider">02.</span>
            <h2 className="font-display font-black text-sm uppercase tracking-wider text-black">
              Deliverables Blueprint — {proposalPackage}
            </h2>
          </div>
          <div className="border border-zinc-200 bg-white">
            <div className="bg-zinc-900 text-white p-3 font-mono text-xs font-bold uppercase tracking-wider flex justify-between items-center print:bg-zinc-800">
              <span>Scope &amp; System Deliverables</span>
              <span className="text-coral text-[10px]">{deliverables.length} Core Milestones</span>
            </div>
            <ul className="divide-y divide-zinc-100 p-2 text-xs font-sans text-zinc-700">
              {deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 p-2.5">
                  <span className="font-mono font-bold text-coral text-xs mt-0.5 shrink-0">[✓]</span>
                  <span className="leading-relaxed font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 3: Budget Calibration */}
        <section className="mb-8 space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-coral uppercase tracking-wider">03.</span>
            <h2 className="font-display font-black text-sm uppercase tracking-wider text-black">
              Budget Calibration &amp; Commercial Terms
            </h2>
          </div>
          <div className="border border-zinc-200 p-5 bg-zinc-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-1">
                SYSTEM INVESTMENT LEVEL
              </span>
              <div className="font-display font-black text-xl text-black">
                {proposalPackage}
              </div>
              <p className="text-[11px] text-zinc-500 font-mono mt-0.5">
                Full-funnel implementation, dedicated management &amp; quality assurance
              </p>
            </div>
            <div className="text-right sm:border-l sm:border-zinc-200 sm:pl-6">
              <span className="text-xs font-mono text-zinc-400 block mb-1">PROPOSED FEE</span>
              <div className="font-display font-black text-2xl text-coral tracking-tight">
                {proposalPrice}
              </div>
              <span className="text-[10px] font-mono text-zinc-500 block">SGD / Monthly Retainer</span>
            </div>
          </div>
        </section>

        {/* Section 4: Operational Commitments */}
        <section className="mb-8 space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-coral uppercase tracking-wider">04.</span>
            <h2 className="font-display font-black text-sm uppercase tracking-wider text-black">
              Operational Commitments &amp; SLAs
            </h2>
          </div>
          <ul className="border border-zinc-200 p-4 space-y-2 text-[11px] font-mono text-zinc-600 bg-white">
            <li className="flex items-start gap-2">
              <span className="text-zinc-400">•</span>
              <span><strong>Performance Horizon:</strong> A standard 3-month performance cycle is recommended to calibrate creative conversion coefficients and achieve statistically significant attribution.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-zinc-400">•</span>
              <span><strong>Production Transparency:</strong> All creator selections, influencer briefs, visual storyboards, and out-of-pocket media expenditures require explicit written sign-off before deployment.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-zinc-400">•</span>
              <span><strong>Lifecycle Continuity:</strong> Retainer contracts operate on a 30-day written notice cycle for scope adjustment, pause, or termination after the foundational phase.</span>
            </li>
          </ul>
        </section>

        {/* Section 5: Authorization & Signatures */}
        <section className="border-t-2 border-zinc-900 pt-8 mt-10">
          <h3 className="font-display font-black text-xs uppercase tracking-wider text-zinc-400 mb-6 font-mono">
            AUTHORIZATION &amp; DEPLOYMENT CONFIRMATION
          </h3>
          <div className="grid grid-cols-2 gap-12 text-xs font-mono">
            {/* Client Signature */}
            <div>
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider block mb-12">
                ACCEPTED &amp; CONFIRMED FOR {lead.company.toUpperCase()}:
              </span>
              <div className="border-b border-zinc-800 pb-1 flex justify-between items-end">
                <span className="text-zinc-400 text-[10px]">Authorized Signature</span>
                <span className="text-zinc-400 text-[10px]">Date</span>
              </div>
              <div className="mt-2 text-zinc-600 text-[11px]">
                <div>Name: {lead.name}</div>
                <div>Title: Authorized Signatory</div>
              </div>
            </div>

            {/* NOVAERA Signature */}
            <div>
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider block mb-12">
                ACCEPTED &amp; CONFIRMED FOR NOVAERA:
              </span>
              <div className="border-b border-zinc-800 pb-1 flex justify-between items-end">
                <span className="font-display font-bold text-black text-xs">NOVAERA Executive Directorate</span>
                <span className="text-zinc-500 text-[10px]">{currentDate}</span>
              </div>
              <div className="mt-2 text-zinc-600 text-[11px]">
                <div>Managing Directorate</div>
                <div>NOVAERA Creative &amp; Growth Systems</div>
              </div>
            </div>
          </div>
        </section>

        {/* Document Footer */}
        <footer className="border-t border-zinc-200 mt-12 pt-4 flex justify-between items-center text-[9px] font-mono text-zinc-400">
          <div>NOVAERA DIRECT DEPLOYMENT SECURE VERIFICATION • REF: {referenceCode}</div>
          <div>CONFIDENTIAL &amp; PROPRIETARY INTELLECTUAL PROPERTY</div>
        </footer>

      </main>
    </div>
  );
}

export default function PrintProposalPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center font-mono text-xs text-zinc-400">
        Loading printable proposal...
      </div>
    }>
      <PrintProposalContent />
    </Suspense>
  );
}
