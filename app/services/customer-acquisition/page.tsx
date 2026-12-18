"use client";

import { useState } from "react";
import Link from "next/link";
import { TopBar } from "../../../components/TopBar";
import { Navigation } from "../../../components/Navigation";
import { Footer } from "../../../components/Footer";
import { BookingCalendar } from "../../../components/BookingCalendar";
import { useCurrency } from "../../../components/CurrencyContext";
import { formatPrice } from "../../../lib/pricing-data";
import { 
  Check, 
  Target, 
  TrendingUp, 
  RefreshCw, 
  BarChart2, 
  ChevronDown, 
  ArrowRight,
  MessageCircle,
  Search,
  Zap,
  CalendarCheck,
  ShieldCheck
} from "lucide-react";

export default function CustomerAcquisitionService() {
  const { currency } = useCurrency();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const capabilities = [
    {
      title: "Multi-Channel Paid Advertising",
      desc: "Custom whitelists campaign structure, copy drafting, and micro-audience setups across Meta (Instagram/Facebook), Google Search, and TikTok.",
      icon: Target
    },
    {
      title: "High-Intent Lead Matchers",
      desc: "Multi-step qualification assessments that separate curiosity browsers from motivated buyers, collecting budget, phone coordinates, and urgency parameters.",
      icon: RefreshCw
    },
    {
      title: "Conversion Optimization (CRO)",
      desc: "Landing page layouts retrofitted with friction-free signup hooks, clean grids, sticky CTA buttons, and exit-intent modals.",
      icon: TrendingUp
    },
    {
      title: "Dynamic Retargeting Funnels",
      desc: "Sequenced ad paths showing client video proof, clinic doctor safety walk-throughs, and customer reviews to pre-sell leads.",
      icon: BarChart2
    }
  ];

  const faqs = [
    {
      q: "Does the monthly retainer cover the ad budget spend?",
      a: "No. Retainer fees cover strategy, funnel building, whitelisting execution, and daily optimization adjustments. Advertising ad spend is billed directly to your corporate payment methods."
    },
    {
      q: "How do you filters out low-quality/invalid contact signups?",
      a: "We avoid single-click auto-fill lead ads. We guide prospects through dynamic multi-step matching calculators and enforce SMS verification to confirm operational phone numbers."
    }
  ];

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingOpen(true)} />
      <Navigation />

      <main className="grow">
        {/* Header Hero */}
        <section className="bg-white py-20 px-6 border-b border-zinc-200">
          <div className="max-w-5xl mx-auto text-left space-y-6">
            <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">
              PILLAR 02 • CUSTOMER ACQUISITION
            </span>
            <h1 className="font-display font-black text-black text-4xl sm:text-6xl tracking-tight leading-none font-extrabold">
              Qualified Lead Generation <br />
              <span className="text-zinc-400 font-light italic">Paid Advertising + Influencer Marketing.</span>
            </h1>
            <p className="font-sans text-lg text-zinc-700 max-w-3xl leading-relaxed">
              We construct high-intent acquisition campaigns combining whitelisted paid advertising and strategic creator content whitelisting. By pairing mathematical search/social ad targeting with trusted influencer assets, we maximize trust and drive conversion metrics: appointments, secured sales leads, and direct transactions.
            </p>
          </div>
        </section>

        {/* Capabilities grid */}
        <section className="py-24 px-6 max-w-6xl mx-auto space-y-16 text-left">
          <h2 className="font-display font-extrabold text-3xl text-black font-bold">Acquisition Capabilities</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-white border border-zinc-200/80 p-8 space-y-4 rounded-none hover:border-coral transition-colors duration-305"
                >
                  <div className="w-10 h-10 bg-zinc-50 border border-zinc-100 flex items-center justify-center text-coral">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-black">{cap.title}</h3>
                  <p className="text-xs text-zinc-650 leading-relaxed font-sans">{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Paid acquisition metrics blueprint */}
        <section className="bg-zinc-50 py-24 px-6 border-y border-zinc-200 text-left">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">THE ACQUISITION BluePrint</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-black font-extrabold">The Paid Pipeline</h2>
              <p className="font-sans text-sm sm:text-base text-zinc-650 leading-relaxed">
                Rather than broadcasting broad messages to a generic audience, we integrate **Paid Advertising + Influencer Marketing** as a unified customer acquisition pipeline. By whitelisting high-performing creator and influencer assets alongside direct-response copy, we target qualified profiles across Singapore and Indonesia, maximizing direct conversion rates.
              </p>
              <ul className="space-y-2.5 pt-2">
                {[
                  "Combined Paid Advertising + Creator Whitelisting",
                  "Multi-step qualification diagnostics",
                  "Interactive diagnostic scoring pathways",
                  "SMS phone credential verification"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-xs font-mono text-zinc-700">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-white border border-zinc-200 p-8 rounded-none space-y-4">
              <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block font-bold">SYSTEM METRIC IMPACT</span>
              <div className="font-display font-extrabold text-5xl text-black tracking-tight font-extrabold">-41%</div>
              <div className="font-mono text-[9px] text-[#0A0A0A] uppercase tracking-widest font-bold">AVERAGE COST PER CONVERTED LEAD WITHIN 30 DAYS</div>
              <p className="text-xs text-zinc-500 leading-relaxed font-sans pt-2">
                By removing friction for serious buyers and adding qualification gates for window shoppers, we maximize direct returns on ad spend.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Cards Section */}
        <section className="py-24 px-6 max-w-6xl mx-auto space-y-16 text-left">
          <div className="space-y-4">
            <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">
              PERFORMANCE ACQUISITION PACKAGES
            </span>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-black font-extrabold">
                  Predictable Acquisition Investment
                </h2>
                <p className="font-sans text-sm text-zinc-600 mt-1">
                  Stop burning money on unoptimized boost buttons. Structured performance campaigns with transparent fee retainers.
                </p>
              </div>
              <Link
                href="/pricing"
                className="font-mono text-xs text-coral hover:underline flex items-center gap-1 font-bold shrink-0"
              >
                <span>View Full Pricing Matrix</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Meta Ads */}
            <div className="bg-white border border-zinc-200/80 p-8 flex flex-col justify-between hover:border-coral transition-colors duration-300">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">3-MONTH MINIMUM</span>
                  <Target size={18} className="text-zinc-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-black">Meta Ads (IG & FB)</h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Full Meta ad setup, creative testing framework, audience segmentation, and daily ROAS optimization.
                  </p>
                </div>
                <div className="pt-2 border-t border-zinc-100">
                  <div className="font-mono text-[10px] text-zinc-400 uppercase">Monthly Retainer</div>
                  <div className="font-display font-black text-3xl text-black mt-0.5">
                    {formatPrice(6500000, currency)}
                    <span className="text-xs font-mono text-zinc-400 font-normal"> / mo</span>
                  </div>
                </div>
                <ul className="space-y-2.5 pt-2 border-t border-zinc-100 font-mono text-xs text-zinc-650">
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Pixel & CAPI Server Tracking</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Creative A/B Testing Matrix</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Custom Retargeting Audiences</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Weekly Performance Briefings</span>
                  </li>
                </ul>
              </div>
              <div className="pt-8 mt-8 border-t border-zinc-100">
                <Link
                  href="/qualify?service=Meta+Ads"
                  className="w-full bg-[#0A0A0A] hover:bg-coral text-white font-mono text-xs tracking-wider uppercase font-bold py-3.5 px-4 rounded-full flex items-center justify-center gap-2 transition-all"
                >
                  <span>Qualify Meta Ads Scope</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Card 2: Google Ads */}
            <div className="bg-white border border-zinc-200/80 p-8 flex flex-col justify-between hover:border-coral transition-colors duration-300">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">3-MONTH MINIMUM</span>
                  <Search size={18} className="text-zinc-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-black">Google Ads & Search Intent</h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Capture active, high-intent buyers searching directly for your solutions on Google Search & Maps.
                  </p>
                </div>
                <div className="pt-2 border-t border-zinc-100">
                  <div className="font-mono text-[10px] text-zinc-400 uppercase">Monthly Retainer</div>
                  <div className="font-display font-black text-3xl text-black mt-0.5">
                    {formatPrice(7500000, currency)}
                    <span className="text-xs font-mono text-zinc-400 font-normal"> / mo</span>
                  </div>
                </div>
                <ul className="space-y-2.5 pt-2 border-t border-zinc-100 font-mono text-xs text-zinc-650">
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Search Intent & Keyword Matrix</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Negative Keyword Sculpting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Ad Copy & Extension Optimization</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Direct Call / Conversion Tracking</span>
                  </li>
                </ul>
              </div>
              <div className="pt-8 mt-8 border-t border-zinc-100">
                <Link
                  href="/qualify?service=Google+Ads"
                  className="w-full bg-[#0A0A0A] hover:bg-coral text-white font-mono text-xs tracking-wider uppercase font-bold py-3.5 px-4 rounded-full flex items-center justify-center gap-2 transition-all"
                >
                  <span>Qualify Google Ads Scope</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Card 3: Lead Gen System (Featured) */}
            <div className="bg-white border-2 border-coral p-8 flex flex-col justify-between shadow-md relative">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-coral text-white font-mono text-[9px] tracking-widest uppercase py-1 px-4 font-bold">
                COMPLETE ACQUISITION ENGINE
              </span>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">3-MONTH MINIMUM</span>
                  <Zap size={18} className="text-coral" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-black">High-Intent Lead Gen System</h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Multi-step qualification funnel + Meta & Google advertising to deliver sales-ready, vetted appointments.
                  </p>
                </div>
                <div className="pt-2 border-t border-zinc-100">
                  <div className="font-mono text-[10px] text-zinc-400 uppercase">Monthly Retainer</div>
                  <div className="font-display font-black text-3xl text-black mt-0.5">
                    {formatPrice(12500000, currency)}
                    <span className="text-xs font-mono text-zinc-400 font-normal"> / mo</span>
                  </div>
                </div>
                <ul className="space-y-2.5 pt-2 border-t border-zinc-100 font-mono text-xs text-zinc-650">
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Multi-Step Interactive Qualification Funnel</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Dual-Channel Ads (Meta + Google)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Instant Lead & CRM Routing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>Weekly Lead Quality Review & Calibrations</span>
                  </li>
                </ul>
              </div>
              <div className="pt-8 mt-8 border-t border-zinc-100">
                <Link
                  href="/qualify?service=High-Intent+Lead+Gen+System"
                  className="w-full bg-coral hover:bg-coral-hover text-white font-mono text-xs tracking-wider uppercase font-bold py-3.5 px-4 rounded-full flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <span>Qualify Lead Gen Engine</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why 3 Months Rationale */}
        <section className="bg-white py-20 px-6 border-y border-zinc-200 text-left">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">
                COMMERCIAL COMMITMENT RATIONALE
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-black">
                Why Paid Acquisition Requires a 3-Month Minimum
              </h3>
              <p className="font-sans text-sm text-zinc-650 max-w-2xl">
                Algorithmic advertising is mathematical, not magical. Quick 2-week tests burn cash without letting machine-learning models mature. Here is our 90-day trajectory:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-zinc-50 border border-zinc-200 p-6 space-y-3">
                <div className="font-mono text-xs text-coral font-bold uppercase tracking-wider">MONTH 01</div>
                <h4 className="font-display font-bold text-lg text-black">Foundation & Calibration</h4>
                <p className="font-sans text-xs text-zinc-650 leading-relaxed">
                  Tracking verification (Pixel, CAPI, GTM), creative angle testing, baseline KPI collection, and audience hypothesis discovery.
                </p>
              </div>

              <div className="bg-zinc-50 border border-zinc-200 p-6 space-y-3">
                <div className="font-mono text-xs text-coral font-bold uppercase tracking-wider">MONTH 02</div>
                <h4 className="font-display font-bold text-lg text-black">Optimization & Culling</h4>
                <p className="font-sans text-xs text-zinc-650 leading-relaxed">
                  Culling non-performing creatives, cutting ad fatigue, doubling down on lowest-CPA audience segments, and improving conversion rates.
                </p>
              </div>

              <div className="bg-zinc-50 border border-zinc-200 p-6 space-y-3">
                <div className="font-mono text-xs text-coral font-bold uppercase tracking-wider">MONTH 03</div>
                <h4 className="font-display font-bold text-lg text-black">Predictable Scaling</h4>
                <p className="font-sans text-xs text-zinc-650 leading-relaxed">
                  Systematic budget scaling on validated winner ad sets, automated retargeting loops, and predictable monthly customer flow.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Upsell / Growth Journey Roadmap */}
        <section className="bg-zinc-50 py-20 px-6 border-b border-zinc-200 text-left">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">
                COMMERCIAL GROWTH ROADMAP
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-black">
                Amplify Acquisition with Infrastructure & Social Proof
              </h3>
              <p className="font-sans text-sm text-zinc-650 max-w-2xl">
                Paid ads deliver targeted traffic. Maximize conversion efficiency and lead follow-up with complementary systems:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                href="/services/digital-infrastructure"
                className="bg-white border border-zinc-200 p-6 space-y-3 hover:border-coral transition-colors group block"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-wider font-bold">MAXIMIZE AD ROAS</span>
                  <ArrowRight size={14} className="text-zinc-400 group-hover:text-coral transition-transform group-hover:translate-x-1" />
                </div>
                <h4 className="font-display font-bold text-lg text-black group-hover:text-coral transition-colors">
                  Digital Infrastructure & CRM Automation
                </h4>
                <p className="font-sans text-xs text-zinc-600 leading-relaxed">
                  Route ad leads into automated instant responder sequences and CRM pipelines (from Rp 6M) so zero opportunities slip away.
                </p>
              </Link>

              <Link
                href="/services/influencer-marketing"
                className="bg-white border border-zinc-200 p-6 space-y-3 hover:border-coral transition-colors group block"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-wider font-bold">LOWER CPA BY 40%</span>
                  <ArrowRight size={14} className="text-zinc-400 group-hover:text-coral transition-transform group-hover:translate-x-1" />
                </div>
                <h4 className="font-display font-bold text-lg text-black group-hover:text-coral transition-colors">
                  Creator & Influencer Whitelisting
                </h4>
                <p className="font-sans text-xs text-zinc-600 leading-relaxed">
                  Run paid ads directly through verified creator handles (from Rp 7M) to generate instant trust and outperform generic brand ads.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-24 px-6 max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="font-display font-black text-3xl text-black font-extrabold">Pillar FAQs</h2>
          </div>

          <div className="space-y-4 text-left">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white border border-zinc-200">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex justify-between items-center gap-4 cursor-pointer border-0 bg-transparent"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-black">{faq.q}</span>
                    <ChevronDown size={18} className={`text-zinc-500 transition-transform ${isOpen ? "rotate-180 text-coral" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-left border-t border-zinc-100 pt-4 animate-in fade-in duration-200">
                      <p className="font-sans text-xs sm:text-sm text-zinc-650 leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="bg-black text-white py-20 px-6 border-t-2 border-coral relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">
              ESTABLISH ACQUISITION PIPELINE
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white font-extrabold leading-tight">
              Ready to Upgrade Your Customer Acquisition?
            </h2>
            <p className="text-zinc-400 font-sans text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Book a strategy consultation or connect with our directors to evaluate your current ad funnel performance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={() => setBookingOpen(true)}
                className="w-full sm:w-auto bg-coral hover:bg-coral-hover text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full border-0 transition-transform hover:scale-[1.02] cursor-pointer shadow-md"
              >
                SCHEDULE SYSTEM REVIEW
              </button>
              <Link
                href="/qualify?service=customer-acquisition"
                className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 hover:border-coral font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2.5 transition-all"
              >
                <span>QUALIFY ACQUISITION SCOPE</span>
                <ArrowRight size={14} className="text-coral" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {bookingOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <BookingCalendar
              onClose={() => setBookingOpen(false)}
              onSuccess={() => setBookingOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
