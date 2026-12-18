"use client";

import React from "react";
import Link from "next/link";
import { 
  Globe, 
  Eye, 
  Share2, 
  TrendingUp, 
  Sparkles, 
  Target, 
  Layers, 
  Workflow, 
  Cpu, 
  ArrowRight,
  CheckCircle2,
  Lock
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

interface OnboardingService {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  deliverables: string[];
  active: boolean;
  icon: React.ElementType;
  badge?: string;
  duration?: string;
}

const ONBOARDING_SERVICES: OnboardingService[] = [
  {
    id: "website-development",
    title: "Website Development",
    slug: "website",
    category: "Digital Infrastructure",
    description: "High-performance business websites, headless conversion platforms, and custom digital architecture engineered to turn visitors into revenue.",
    deliverables: [
      "Custom Architecture & Wireframing",
      "Editorial Brand Art Direction",
      "Conversion Funnel Integration",
      "CMS & Headless Infrastructure"
    ],
    active: true,
    icon: Globe,
    badge: "Active Onboarding",
    duration: "10-15 Min Strategic Brief"
  },
  {
    id: "brand-visibility",
    title: "Brand Visibility",
    slug: "brand-visibility",
    category: "Organic Systems",
    description: "Authority positioning and visual identity frameworks designed to make your brand the unmistakable leader in your category.",
    deliverables: [
      "Visual Identity System",
      "Core Messaging Playbook",
      "Authority Positioning Strategy"
    ],
    active: false,
    icon: Eye,
    badge: "Coming Soon"
  },
  {
    id: "social-media",
    title: "Social Media",
    slug: "social-media",
    category: "Content Production",
    description: "Cinematic vertical video systems, monthly content loops, and short-form storytelling engineered for sustained local engagement.",
    deliverables: [
      "Short-Form Video Production",
      "Monthly Editorial Grid",
      "Multi-Platform Distribution"
    ],
    active: false,
    icon: Share2,
    badge: "Coming Soon"
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    slug: "performance-marketing",
    category: "Customer Acquisition",
    description: "High-intent Meta and Google advertising funnels, conversion tracking infrastructure, and creative iteration loops.",
    deliverables: [
      "Paid Ads Architecture",
      "Retargeting Funnels",
      "Tracking Pixel Infrastructure"
    ],
    active: false,
    icon: TrendingUp,
    badge: "Coming Soon"
  },
  {
    id: "kol-marketing",
    title: "KOL & Influencer Marketing",
    slug: "kol",
    category: "Creator Networks",
    description: "Vetted creator partnerships, micro-influencer product seedings, and whitelisted UGC ad campaigns across Southeast Asia.",
    deliverables: [
      "Curated Creator Sourcing",
      "Campaign Rights & Licensing",
      "Conversion Attribution Logs"
    ],
    active: false,
    icon: Sparkles,
    badge: "Coming Soon"
  },
  {
    id: "lead-generation",
    title: "Lead Generation",
    slug: "lead-generation",
    category: "Growth Funnels",
    description: "Multi-step qualification intake funnels, automated follow-up sequences, and CRM pipeline synchronization.",
    deliverables: [
      "Qualification Quiz Funnels",
      "Instant SMS/Email Responses",
      "CRM Lead Scoring"
    ],
    active: false,
    icon: Target,
    badge: "Coming Soon"
  },
  {
    id: "digital-infrastructure",
    title: "Digital Infrastructure",
    slug: "digital-infrastructure",
    category: "Custom Systems",
    description: "Custom headless portals, database integrations, booking engines, and internal client management dashboards.",
    deliverables: [
      "Headless API Setup",
      "Database Architecture",
      "Operational Dashboards"
    ],
    active: false,
    icon: Layers,
    badge: "Coming Soon"
  },
  {
    id: "automation",
    title: "Automation",
    slug: "automation",
    category: "Operational Efficiency",
    description: "End-to-end webhook pipelines, automated notification engines, and admin workflow automations to save 15+ hours weekly.",
    deliverables: [
      "Webhook Routing Networks",
      "Automated Messaging API Triggers",
      "Invoice Dispatch Automation"
    ],
    active: false,
    icon: Workflow,
    badge: "Coming Soon"
  },
  {
    id: "ai-systems",
    title: "AI Systems",
    slug: "ai-systems",
    category: "Intelligence Systems",
    description: "Autonomous customer matching agents, AI lead triage, synthetic content generators, and predictive growth analytics.",
    deliverables: [
      "Custom AI Agents",
      "Inquiry Triage Workflows",
      "Predictive Data Pipelines"
    ],
    active: false,
    icon: Cpu,
    badge: "Coming Soon"
  }
];

export default function OnboardingServiceSelectionPage() {
  return (
    <div className="min-h-screen bg-brand-bg-light text-brand-black flex flex-col font-sans selection:bg-brand-black selection:text-white">
      <Navigation />

      <main className="grow py-16 md:py-24 px-6 max-w-7xl mx-auto w-full">
        {/* Editorial Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-coral font-bold mb-4 bg-coral/10 px-3 py-1.5 rounded-full border border-coral/20">
            <span className="w-1.5 h-1.5 rounded-full bg-coral animate-pulse" />
            Client Strategic Onboarding
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.08] text-brand-black mb-6">
            Client Production Onboarding.
          </h1>

          <p className="text-zinc-600 text-lg md:text-xl font-normal leading-relaxed mb-8">
            Welcome to NOVAERA. Following contract confirmation and payment, please choose how you would like to complete your project kick-off:
          </p>

          {/* Option A & Option B Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="bg-white border-2 border-zinc-200 p-6 rounded-xl space-y-3 hover:border-black transition-colors">
              <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold block">
                OPTION A • DIRECT INTERACTION
              </span>
              <h3 className="font-display font-bold text-lg text-black">
                Book an Onboarding Call
              </h3>
              <p className="text-xs text-zinc-600 font-sans leading-relaxed">
                Prefer to talk through it? Schedule a 30-minute kick-off call with our strategy team. We will transcribe, summarize with AI, and send you the confirmed scope.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-black hover:bg-coral text-white font-mono text-[10px] tracking-widest uppercase font-bold py-3 px-5 rounded-lg transition-colors mt-2"
              >
                <span>BOOK ONBOARDING CALL</span>
                <ArrowRight size={12} />
              </Link>
            </div>

            <div className="bg-white border-2 border-coral p-6 rounded-xl space-y-3 relative shadow-xs">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold block">
                OPTION B • SELF-PACED (FASTEST)
              </span>
              <h3 className="font-display font-bold text-lg text-black">
                Online Strategic Brief
              </h3>
              <p className="text-xs text-zinc-600 font-sans leading-relaxed">
                Complete our guided questionnaire below with voice notes, file uploads, and brand references whenever you have 10–15 minutes.
              </p>
              <Link
                href="/onboarding/website"
                className="inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white font-mono text-[10px] tracking-widest uppercase font-bold py-3 px-5 rounded-lg transition-colors mt-2"
              >
                <span>START ONLINE BRIEF</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ONBOARDING_SERVICES.map((service) => {
            const Icon = service.icon;

            if (service.active) {
              return (
                <div
                  key={service.id}
                  className="group relative bg-white border-2 border-coral/80 rounded-2xl p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-coral transition-all duration-300 transform hover:-translate-y-1"
                >
                  {/* Active highlight corner */}
                  <div className="absolute top-0 right-0 bg-coral text-white text-[9px] font-mono font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-bl-xl rounded-tr-xl">
                    {service.badge}
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-coral/10 text-coral flex items-center justify-center font-bold">
                        <Icon size={24} />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 block font-semibold">
                          {service.category}
                        </span>
                        <h2 className="font-display font-bold text-2xl text-brand-black">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <div className="space-y-2 mb-8 pt-4 border-t border-zinc-100">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-2">
                        Covered in Brief:
                      </span>
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-zinc-700">
                          <CheckCircle2 size={14} className="text-coral shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-100">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-4">
                      <span>ESTIMATED TIME</span>
                      <span className="font-bold text-zinc-700">{service.duration}</span>
                    </div>

                    <Link
                      href={`/onboarding/${service.slug}`}
                      className="w-full bg-brand-black hover:bg-coral text-white font-mono text-xs uppercase tracking-widest font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 group-hover:shadow-md cursor-pointer"
                    >
                      <span>Start Strategic Brief</span>
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </div>
              );
            }

            // Inactive (Coming Soon) Cards
            return (
              <div
                key={service.id}
                className="bg-white/80 border border-brand-border rounded-2xl p-8 flex flex-col justify-between opacity-85 hover:opacity-100 hover:border-zinc-300 transition-all duration-200 relative overflow-hidden"
              >
                {/* Coming Soon badge */}
                <div className="absolute top-0 right-0 bg-zinc-100 text-zinc-500 text-[9px] font-mono font-semibold tracking-widest uppercase px-3 py-1 rounded-bl-xl rounded-tr-xl flex items-center gap-1.5 border-l border-b border-zinc-200/60">
                  <Lock size={10} className="text-zinc-400" />
                  <span>{service.badge}</span>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-zinc-100 text-zinc-400 flex items-center justify-center font-bold">
                      <Icon size={22} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 block font-semibold">
                        {service.category}
                      </span>
                      <h2 className="font-display font-bold text-xl text-zinc-800">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-zinc-500 text-xs leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-1.5 mb-6 pt-3 border-t border-zinc-100">
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-zinc-400">
                        <span className="w-1 h-1 rounded-full bg-zinc-300 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-100">
                  <div className="w-full bg-zinc-100 text-zinc-400 font-mono text-[11px] uppercase tracking-widest font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed select-none">
                    <Lock size={12} />
                    <span>Onboarding Module In Queue</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Support Banner */}
        <div className="mt-16 bg-white border border-brand-border rounded-2xl p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h3 className="font-display font-bold text-lg text-brand-black mb-1">
              Have questions about your project scope or onboarding access?
            </h3>
            <p className="text-zinc-500 text-xs md:text-sm">
              Our technical direction team is available via priority support to assist with multi-stakeholder or custom enterprise briefs.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 font-mono text-xs uppercase tracking-wider font-bold text-brand-black hover:text-coral border border-zinc-200 hover:border-coral py-3 px-5 rounded-xl transition-colors inline-flex items-center gap-2"
          >
            <span>Contact Project Director</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
