"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { TopBar } from "../../components/TopBar";
import { Navigation } from "../../components/Navigation";
import { Footer } from "../../components/Footer";
import { BookingCalendar } from "../../components/BookingCalendar";
import { useCurrency } from "../../components/CurrencyContext";
import { formatPrice } from "../../lib/pricing-data";
import { dbStore } from "../../lib/db";
import { getWhatsAppNumber, getConsultantName, getFormattedWhatsAppNumber, getQualifiedWhatsAppLink } from "../../lib/whatsapp";
import { 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  MessageSquare, 
  Sparkles, 
  ShieldCheck, 
  Lock, 
  Building2, 
  Instagram, 
  Calendar, 
  Copy, 
  ExternalLink,
  Target,
  Globe,
  TrendingUp,
  Share2,
  Cpu,
  Layers
} from "lucide-react";

function QualifyFlow() {
  const searchParams = useSearchParams();
  const { currency } = useCurrency();

  const [step, setStep] = useState(1);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Source detection (e.g. from Instagram DM: ?source=ig or ?ref=dm)
  const isFromInstagram = searchParams.get("source") === "ig" || 
                          searchParams.get("source") === "instagram" || 
                          searchParams.get("ref") === "dm";

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Need & Bottleneck
    serviceNeeded: searchParams.get("service") || searchParams.get("pkg") || "Website",
    primaryGoal: "Acquire more qualified customers",
    
    // Step 2: Seriousness & Situation
    businessName: "",
    websiteOrSocial: "",
    revenueStage: "$10k – $50k / mo",
    approxBudget: "Rp 15M – Rp 40M (S$ 1,200 – S$ 3,400)",
    timeline: "Within 30 Days",
    
    // Step 3: Coordinates
    name: "",
    role: "Founder / Business Owner",
    email: "",
    whatsapp: "",
    country: "Singapore",
    description: ""
  });

  useEffect(() => {
    const srv = searchParams.get("service") || searchParams.get("pkg");
    if (srv) {
      if (srv.toLowerCase().includes("web") || srv.toLowerCase().includes("infra")) {
        setFormData(prev => ({ ...prev, serviceNeeded: "Website / Digital Infrastructure" }));
      } else if (srv.toLowerCase().includes("ad") || srv.toLowerCase().includes("acq")) {
        setFormData(prev => ({ ...prev, serviceNeeded: "Paid Customer Acquisition" }));
      } else if (srv.toLowerCase().includes("creator") || srv.toLowerCase().includes("kol") || srv.toLowerCase().includes("influencer")) {
        setFormData(prev => ({ ...prev, serviceNeeded: "Creator & Influencer Systems" }));
      } else if (srv.toLowerCase().includes("brand") || srv.toLowerCase().includes("social")) {
        setFormData(prev => ({ ...prev, serviceNeeded: "Brand Visibility & Content" }));
      }
    }
  }, [searchParams]);

  const serviceChoices = [
    {
      id: "Website",
      title: "Website / Ecommerce",
      desc: "High-converting web infrastructure, landing pages & speed optimizations.",
      icon: Globe
    },
    {
      id: "Customer Acquisition",
      title: "Paid Ads (Meta & Google)",
      desc: "Targeted advertising funnels designed to deliver predictable customer volume.",
      icon: Target
    },
    {
      id: "Brand Visibility",
      title: "Content & Social System",
      desc: "Brand identity, monthly vertical reels, photography & local map positioning.",
      icon: TrendingUp
    },
    {
      id: "Creator Campaigns",
      title: "Creator & Influencer Whitelisting",
      desc: "Vetted creator partnerships in SG & ID whitelisted into performance ad sets.",
      icon: Share2
    },
    {
      id: "Full Growth Retainer",
      title: "Integrated Monthly Retainer",
      desc: "NOVA START, GROW, or PERFORMANCE 3-month growth engine.",
      icon: Layers
    },
    {
      id: "CRM Automation",
      title: "CRM & Systems Automation",
      desc: "Lead pipeline sync, automated messaging responses & tracking.",
      icon: Cpu
    }
  ];

  const revenueStages = [
    { label: "Established Business", value: "$50,000+ / month revenue", desc: "Scaling market share and operational leverage" },
    { label: "Growing Brand", value: "$10,000 – $50,000 / month revenue", desc: "Validating predictable client acquisition" },
    { label: "Early Stage / Startup", value: "Under $10,000 / month revenue", desc: "Launching initial high-conversion foundation" },
    { label: "Pre-Launch Concept", value: "Pre-launch with allocated budget", desc: "Setting up market entry with seed/operating capital" }
  ];

  const budgetTiers = [
    { label: "Starter Wedge", value: "Rp 15M – Rp 40M (S$ 1,200 – S$ 3,400)", note: "Ideal for Landing Pages, Branding & Starter Sprints" },
    { label: "Growth Foundation", value: "Rp 40M – Rp 80M (S$ 3,400 – S$ 6,800)", note: "Ideal for Full Business Websites & Multi-Month Ads" },
    { label: "Scale Engine", value: "Rp 80M+ (S$ 6,800+)", note: "Ideal for Ecommerce, Full Retainers & Regional Campaigns" },
    { label: "Testing Scope", value: "Under Rp 15M (< S$ 1,200)", note: "Basic diagnostic audit or focused sprint" }
  ];

  const timelineChoices = [
    "Immediate (Within 1–2 weeks)",
    "Within 30 Days",
    "Exploring for Next Quarter"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.businessName || !formData.email || !formData.whatsapp) {
      alert("Please fill in all required contact details.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name,
        company: formData.businessName,
        email: formData.email,
        phone: formData.whatsapp,
        country: formData.country,
        website: formData.websiteOrSocial || "Not Provided",
        servicesInterested: [formData.serviceNeeded],
        budget: formData.approxBudget,
        revenue: formData.revenueStage,
        timeline: formData.timeline,
        message: `[Automated Qualifier] Role: ${formData.role} | Goal: ${formData.primaryGoal}. Notes: ${formData.description || "None"}`,
        leadSource: isFromInstagram ? "Instagram DM Qualifier" : "Website Automated Qualifier"
      };

      try {
        await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } catch (err) {
        console.error("API Error saving lead:", err);
      }

      // Always save to fallback store
      dbStore.saveLead(payload);

      setIsSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const consultantName = getConsultantName();
  const formattedNumber = getFormattedWhatsAppNumber();
  const whatsappUrl = getQualifiedWhatsAppLink({
    name: formData.name,
    businessName: formData.businessName,
    serviceNeeded: formData.serviceNeeded,
    budget: formData.approxBudget,
    timeline: formData.timeline
  });

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(formattedNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 sm:py-16 text-left">
      
      {/* Instagram DM Banner if coming from IG */}
      {isFromInstagram && (
        <div className="bg-zinc-950 text-white border-l-4 border-coral p-4 mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Instagram size={20} className="text-coral shrink-0" />
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-coral font-bold block">
                INSTAGRAM DM DIRECT HANDOFF
              </span>
              <p className="text-xs text-zinc-300 font-sans mt-0.5">
                Welcome! Complete this 60-second assessment to verify your project coordinates and unlock direct partner consultation.
              </p>
            </div>
          </div>
          <span className="font-mono text-[9px] bg-coral/20 text-coral px-2.5 py-1 uppercase font-bold border border-coral/30 hidden sm:inline-block shrink-0">
            Priority Queue
          </span>
        </div>
      )}

      {/* Header */}
      {!isSuccess && (
        <div className="space-y-4 mb-10 border-b border-zinc-200 pb-8">
          <div className="flex items-center gap-2 text-coral font-mono text-[10px] tracking-widest uppercase font-bold">
            <ShieldCheck size={14} />
            <span>EXECUTIVE BRIEF & QUALIFIER</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-black font-extrabold tracking-tight">
            Project Scope Qualifier
          </h1>
          <p className="font-sans text-sm sm:text-base text-zinc-650 max-w-2xl leading-relaxed">
            We value high-touch collaboration and protect our team's direct availability for serious partners. Complete this 60-second brief to determine scope feasibility and receive direct partner access.
          </p>

          {/* Stepper Dots */}
          <div className="flex items-center gap-3 pt-4">
            {[1, 2, 3].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStep(s)}
                className={`flex items-center gap-2 font-mono text-xs cursor-pointer border-0 bg-transparent ${
                  step === s ? "text-coral font-bold" : step > s ? "text-black" : "text-zinc-400"
                }`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                  step === s 
                    ? "bg-coral text-white" 
                    : step > s 
                    ? "bg-black text-white" 
                    : "bg-zinc-200 text-zinc-600"
                }`}>
                  {step > s ? "✓" : s}
                </span>
                <span className="hidden sm:inline">
                  {s === 1 ? "Core Need" : s === 2 ? "Business & Scope" : "Contact Details"}
                </span>
                {s < 3 && <span className="text-zinc-300 ml-2 hidden sm:inline">→</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* SUCCESS SCREEN: THE EXCLUSIVE REVEAL OF WHATSAPP NUMBER & DIRECT CHAT */}
      {isSuccess ? (
        <div className="bg-white border-2 border-emerald-500 p-8 sm:p-12 space-y-8 animate-in fade-in zoom-in-95 duration-300 shadow-sm text-left">
          
          <div className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-6">
            <div className="space-y-2">
              <span className="font-mono text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-300 px-3 py-1 font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                <Check size={12} className="text-emerald-700" />
                <span>PROJECT QUALIFIED & VERIFIED</span>
              </span>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-black font-extrabold tracking-tight">
                Direct Strategy Channel Unlocked
              </h2>
              <p className="font-sans text-sm text-zinc-600 max-w-xl">
                Thank you, <strong>{formData.name}</strong>. Your project for <strong>{formData.businessName}</strong> has been matched with our senior growth directors.
              </p>
            </div>
            
            <div className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shrink-0 shadow-md">
              <Check size={28} />
            </div>
          </div>

          {/* Qualified Summary Capsule */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-zinc-50 border border-zinc-200 p-5 font-mono text-xs">
            <div>
              <span className="text-zinc-400 text-[10px] uppercase block">Selected Service</span>
              <span className="text-black font-bold mt-0.5 block">{formData.serviceNeeded}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] uppercase block">Target Budget Tier</span>
              <span className="text-black font-bold mt-0.5 block">{formData.approxBudget.split(" (")[0]}</span>
            </div>
            <div>
              <span className="text-zinc-400 text-[10px] uppercase block">Assigned Team</span>
              <span className="text-coral font-bold mt-0.5 block">NOVAERA Partner Team</span>
            </div>
          </div>

          {/* DIRECT COMMUNICATION REVEAL BOX */}
          <div className="bg-zinc-950 text-white p-8 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-2 relative">
              <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest font-bold block">
                DIRECT PARTNER ADVISORY ACCESS
              </span>
              <h3 className="font-display font-extrabold text-2xl text-white">
                Connect With Our Senior Strategists
              </h3>
              <p className="text-xs text-zinc-400 font-sans max-w-lg leading-relaxed">
                We protect this direct line for verified business inquiries only. Your project parameters have been pre-formatted for an immediate strategic discussion.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 relative">
              {/* Primary Direct Channel Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-mono text-xs tracking-wider uppercase font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2.5 transition-all shadow-lg transform hover:scale-[1.02]"
              >
                <MessageSquare size={16} />
                <span>OPEN DIRECT STRATEGY CHAT</span>
              </a>

              {/* Number display with copy button */}
              <button
                type="button"
                onClick={handleCopyNumber}
                className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700 font-mono text-xs py-4 px-5 rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer"
                title="Copy phone number to clipboard"
              >
                <span>{formattedNumber}</span>
                {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span className="text-[10px] text-zinc-500">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="pt-2 border-t border-zinc-850 flex items-center gap-2 text-[11px] font-mono text-zinc-500">
              <Lock size={12} className="text-emerald-400 shrink-0" />
              <span>Direct encrypted line. No spam, bots, or unvetted sales sequences.</span>
            </div>
          </div>

          {/* Secondary Alternative: Schedule 15-min Call */}
          <div className="pt-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-zinc-600">
            <div>
              Prefer a formal video discussion? You can also reserve a live strategy session:
            </div>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="bg-white hover:bg-zinc-100 text-black border border-black font-mono text-xs tracking-widest uppercase font-bold py-3 px-6 rounded-full cursor-pointer transition-colors shrink-0"
            >
              BOOK 15-MIN ZOOM SLOT
            </button>
          </div>

        </div>
      ) : (
        /* STEPPED QUALIFICATION FORM */
        <form onSubmit={handleSubmit} className="bg-white border border-zinc-200 p-8 sm:p-10 space-y-8 shadow-xs">
          
          {/* STEP 1: SERVICE NEED */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold block mb-1">
                  STEP 01 OF 03
                </span>
                <h2 className="font-display font-extrabold text-2xl text-black">
                  What is your primary commercial need?
                </h2>
                <p className="text-xs text-zinc-500 font-sans mt-1">
                  Select the main system you are looking to build or optimize.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {serviceChoices.map((s) => {
                  const Icon = s.icon;
                  const isSelected = formData.serviceNeeded === s.id;
                  return (
                    <div
                      key={s.id}
                      onClick={() => setFormData({ ...formData, serviceNeeded: s.id })}
                      className={`p-5 border cursor-pointer transition-all duration-200 flex flex-col justify-between space-y-3 ${
                        isSelected 
                          ? "border-coral bg-coral/5 shadow-xs" 
                          : "border-zinc-200 hover:border-zinc-400 bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isSelected ? "bg-coral text-white" : "bg-zinc-100 text-zinc-600"
                        }`}>
                          <Icon size={16} />
                        </div>
                        {isSelected && <Check size={16} className="text-coral" />}
                      </div>

                      <div>
                        <h3 className="font-display font-bold text-sm text-black">{s.title}</h3>
                        <p className="text-[11px] text-zinc-500 font-sans mt-0.5 leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-1.5 font-bold">
                  What is the biggest bottleneck or objective right now?
                </label>
                <input
                  type="text"
                  value={formData.primaryGoal}
                  onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value })}
                  placeholder="e.g. Current website doesn't convert, need 30+ qualified leads per month, etc."
                  className="w-full bg-zinc-50 border border-zinc-250 p-3 text-sm focus:outline-none focus:border-black font-sans"
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-8 rounded-full inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>CONTINUE TO SCOPE</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: BUSINESS SERIOUSNESS & BUDGET FIT */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold block mb-1">
                  STEP 02 OF 03
                </span>
                <h2 className="font-display font-extrabold text-2xl text-black">
                  Business Context & Scope Alignment
                </h2>
                <p className="text-xs text-zinc-500 font-sans mt-1">
                  Helps our partners evaluate readiness and determine appropriate resource allocation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-1.5 font-bold">
                    Business / Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    placeholder="e.g. Aura Dining Group"
                    className="w-full bg-zinc-50 border border-zinc-250 p-3 text-sm focus:outline-none focus:border-black font-sans"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-1.5 font-bold">
                    Website or Instagram Profile *
                  </label>
                  <input
                    type="text"
                    value={formData.websiteOrSocial}
                    onChange={(e) => setFormData({ ...formData, websiteOrSocial: e.target.value })}
                    placeholder="e.g. auradining.com or @auradining"
                    className="w-full bg-zinc-50 border border-zinc-250 p-3 text-sm focus:outline-none focus:border-black font-sans"
                  />
                </div>
              </div>

              {/* Monthly Revenue Stage */}
              <div>
                <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-2 font-bold">
                  Current Operating Stage & Monthly Volume
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {revenueStages.map((stg) => {
                    const isSelected = formData.revenueStage === stg.value;
                    return (
                      <div
                        key={stg.label}
                        onClick={() => setFormData({ ...formData, revenueStage: stg.value })}
                        className={`p-3.5 border cursor-pointer text-left transition-colors ${
                          isSelected ? "border-coral bg-coral/5" : "border-zinc-200 hover:border-zinc-300"
                        }`}
                      >
                        <div className="font-display font-bold text-xs text-black">{stg.label}</div>
                        <div className="text-[11px] text-zinc-600 font-mono mt-0.5">{stg.value}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Target Investment Tier */}
              <div>
                <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-2 font-bold">
                  Allocated Project Investment / Budget
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {budgetTiers.map((b) => {
                    const isSelected = formData.approxBudget === b.value;
                    return (
                      <div
                        key={b.label}
                        onClick={() => setFormData({ ...formData, approxBudget: b.value })}
                        className={`p-3.5 border cursor-pointer text-left transition-colors ${
                          isSelected ? "border-coral bg-coral/5" : "border-zinc-200 hover:border-zinc-300"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-display font-bold text-xs text-black">{b.label}</span>
                          {isSelected && <Check size={14} className="text-coral" />}
                        </div>
                        <div className="text-[11px] font-mono text-coral font-bold mt-0.5">{b.value}</div>
                        <div className="text-[10px] text-zinc-400 font-sans mt-0.5">{b.note}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Timeline */}
              <div>
                <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-2 font-bold">
                  Target Decision & Implementation Timeline
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {timelineChoices.map((tl) => (
                    <button
                      key={tl}
                      type="button"
                      onClick={() => setFormData({ ...formData, timeline: tl })}
                      className={`p-2.5 border font-mono text-xs text-center cursor-pointer transition-colors ${
                        formData.timeline === tl 
                          ? "bg-black text-white border-black font-bold" 
                          : "bg-zinc-50 border-zinc-200 text-zinc-700 hover:border-zinc-400"
                      }`}
                    >
                      {tl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-mono text-zinc-500 hover:text-black inline-flex items-center gap-1 cursor-pointer bg-transparent border-0"
                >
                  <ArrowLeft size={13} />
                  <span>BACK</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!formData.businessName) {
                      alert("Please provide your business name to continue.");
                      return;
                    }
                    setStep(3);
                  }}
                  className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-8 rounded-full inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>CONTINUE TO CONTACT</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: CONTACT & REVEAL VERIFICATION */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold block mb-1">
                  STEP 03 OF 03 • FINAL CONFIRMATION
                </span>
                <h2 className="font-display font-extrabold text-2xl text-black">
                  Decision Maker Coordinates
                </h2>
                <p className="text-xs text-zinc-500 font-sans mt-1">
                  Provide your direct credentials to unlock the direct partner channel.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-1.5 font-bold">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Tan"
                    className="w-full bg-zinc-50 border border-zinc-250 p-3 text-sm focus:outline-none focus:border-black font-sans"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-1.5 font-bold">
                    Role in Business
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-250 p-3 text-sm focus:outline-none focus:border-black font-sans cursor-pointer"
                  >
                    <option value="Founder / Business Owner">Founder / Business Owner</option>
                    <option value="Managing Director / CEO">Managing Director / CEO</option>
                    <option value="Marketing Director / Head of Growth">Marketing Director / Head of Growth</option>
                    <option value="Brand Manager / Operator">Brand Manager / Operator</option>
                    <option value="Other Decision Maker">Other Decision Maker</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-1.5 font-bold">
                    Business Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. director@company.com"
                    className="w-full bg-zinc-50 border border-zinc-250 p-3 text-sm focus:outline-none focus:border-black font-sans"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-1.5 font-bold">
                    Direct Phone / Mobile Number (with Country Code) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder="e.g. +65 9123 4567 or +62 812..."
                    className="w-full bg-zinc-50 border border-zinc-250 p-3 text-sm focus:outline-none focus:border-black font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-1.5 font-bold">
                  Country / Operating Hub
                </label>
                <select
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-250 p-3 text-sm focus:outline-none focus:border-black font-sans cursor-pointer"
                >
                  <option value="Singapore">Singapore (Primary Hub)</option>
                  <option value="Indonesia">Indonesia (Jakarta / Regional)</option>
                  <option value="Malaysia">Malaysia</option>
                  <option value="Australia">Australia</option>
                  <option value="Other">Other Global Market</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-zinc-600 tracking-wider mb-1.5 font-bold">
                  Additional Notes or Specific Deliverable Scope (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Share any target URLs, references, or specific deliverables you require..."
                  className="w-full bg-zinc-50 border border-zinc-250 p-3 text-sm focus:outline-none focus:border-black font-sans"
                />
              </div>

              {/* Privacy notice */}
              <div className="bg-zinc-50 border border-zinc-200 p-4 flex items-start gap-2.5 text-xs text-zinc-600">
                <Lock size={15} className="text-zinc-400 shrink-0 mt-0.5" />
                <p className="text-[11px] font-sans leading-normal">
                  Your coordinates are used strictly to establish direct partner communication. Upon submission, you will be granted immediate access to our senior partner advisory line.
                </p>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-mono text-zinc-500 hover:text-black inline-flex items-center gap-1 cursor-pointer bg-transparent border-0"
                >
                  <ArrowLeft size={13} />
                  <span>BACK</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-coral hover:bg-coral-hover text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-9 rounded-full inline-flex items-center gap-2 cursor-pointer transition-all shadow-md transform hover:scale-[1.01]"
                >
                  <span>{isSubmitting ? "QUALIFYING..." : "SUBMIT & UNLOCK DIRECT CHANNEL"}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

        </form>
      )}

      {/* Booking Calendar modal fallback */}
      {bookingOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <BookingCalendar
              auditDetails={{
                businessName: formData.businessName,
                revenue: formData.revenueStage,
                bottleneck: formData.primaryGoal
              }}
              onClose={() => setBookingOpen(false)}
              onSuccess={() => setBookingOpen(false)}
            />
          </div>
        </div>
      )}

    </div>
  );
}

export default function QualifyPage() {
  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar />
      <Navigation />

      <main className="grow">
        <Suspense fallback={
          <div className="py-24 text-center font-mono text-xs text-zinc-400">
            Initializing qualifier engine...
          </div>
        }>
          <QualifyFlow />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
