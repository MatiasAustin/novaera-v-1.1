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
  Sparkles, 
  Video, 
  Camera, 
  Heart, 
  ChevronDown, 
  ArrowRight, 
  MessageCircle,
  ShieldCheck,
  Layers,
  MapPin
} from "lucide-react";

export default function BrandVisibilityService() {
  const { currency } = useCurrency();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const capabilities = [
    {
      title: "Social Media Management",
      desc: "End-to-end grid curation, visual direction, caption scripting, and optimized publishing schedules matching local search algorithms.",
      icon: Heart
    },
    {
      title: "Cinematic Vertical Video",
      desc: "Structured storyboarding, high-end mobile/mirrorless visual capturing, and rapid hooks editing optimized for Reels and TikTok placements.",
      icon: Video
    },
    {
      title: "Editorial Photography",
      desc: "High-contrast culinary setups, lifestyle product shoots, and clinical clinical captures that command brand premium.",
      icon: Camera
    },
    {
      title: "Founder & Executive Branding",
      desc: "Positioning partners and directors as industry authorities via ghost-written LinkedIn editorials and dynamic whitelisted talking heads.",
      icon: Sparkles
    }
  ];

  const faqs = [
    {
      q: "Do you supply the camera operators and gear for visual shoots?",
      a: "Yes. Our local teams coordinate creative directors, mirrorless 4K setups, lighting frameworks, and audio equipment, handling the visual production from storyboard to final render."
    },
    {
      q: "How many creative assets are produced each month?",
      a: "Depending on your selected module (NOVA STARTER or NOVA GROWTH), we produce and publish between 8 to 16 custom-tailored video and graphical assets each month."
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
              PILLAR 01 • BRAND VISIBILITY
            </span>
            <h1 className="font-display font-black text-black text-4xl sm:text-6xl tracking-tight leading-none font-extrabold">
              Premium Content Systems <br />
              <span className="text-zinc-400 font-light italic">Making Brands Impossible To Ignore.</span>
            </h1>
            <p className="font-sans text-lg text-zinc-700 max-w-3xl leading-relaxed">
              We design consistent audio-visual frameworks that position your brand as a clear segment authority, keeping you constantly top-of-mind for qualified consumer prospects.
            </p>
          </div>
        </section>

        {/* Capabilities grid */}
        <section className="py-24 px-6 max-w-6xl mx-auto space-y-16 text-left">
          <h2 className="font-display font-extrabold text-3xl text-black font-bold">Visibility Capabilities</h2>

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

        {/* Content workflow blueprint */}
        <section className="bg-zinc-50 py-24 px-6 border-y border-zinc-200 text-left">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">THE WORKFLOW BluePrint</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-black font-extrabold">The Cinematic Content System</h2>
              <p className="font-sans text-sm sm:text-base text-zinc-650 leading-relaxed">
                We plan storyboard themes to capture signature elements of your operations (e.g. chef knife skills, doctor consulting safety, resort interior lighting grids). All production occurs in highly organized, monthly batches, allowing your team to complete a month's creative input in a single 4-hour slot.
              </p>
              <ul className="space-y-2.5 pt-2">
                {[
                  "Batched monthly visual shoot scheduling",
                  "Structured storyboard signoffs",
                  "High-retention mobile hooks optimization",
                  "Localized hashtag and audio track whitelisting"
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
              <div className="font-display font-extrabold text-5xl text-black tracking-tight font-extrabold">+2.5X</div>
              <div className="font-mono text-[9px] text-[#0A0A0A] uppercase tracking-widest font-bold">AVERAGE ORGANIC IMPRESSIONS WITHIN 90 DAYS</div>
              <p className="text-xs text-zinc-500 leading-relaxed font-sans pt-2">
                Unified posting structures ensure consistent platform distribution, forcing search feeds to index your brand as a localized leader.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Cards Section */}
        <section className="py-24 px-6 max-w-6xl mx-auto space-y-16 text-left">
          <div className="space-y-4">
            <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">
              TRANSPARENT COMMERCIAL PACKAGES
            </span>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-black font-extrabold">
                  Brand Visibility Investment
                </h2>
                <p className="font-sans text-sm text-zinc-600 mt-1">
                  Start with what you need. Add more when you're ready. All packages shown in your active currency.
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Brand Identity */}
            <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between hover:border-coral transition-colors duration-300">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">ONE-TIME PROJECT</span>
                  <Sparkles size={16} className="text-zinc-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-black">Brand Identity & Style Guide</h3>
                  <p className="text-xs text-zinc-500 mt-1">Complete brand identity, typography, color palette, logo lockups, and social templates.</p>
                </div>
                <div className="pt-2 border-t border-zinc-100">
                  <div className="font-mono text-[10px] text-zinc-400 uppercase">Starting From</div>
                  <div className="font-display font-black text-2xl text-black mt-0.5">
                    {formatPrice(7000000, currency)}
                  </div>
                </div>
                <ul className="space-y-2 pt-2 border-t border-zinc-100 font-mono text-[11px] text-zinc-650">
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Primary + Secondary Logo</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Color Palette & Type Hierarchy</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Brand Guidelines Deck (PDF)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>5 Ready-to-use Social Templates</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6 mt-6 border-t border-zinc-100">
                <Link
                  href="/qualify?service=Brand+Identity"
                  className="w-full bg-[#0A0A0A] hover:bg-coral text-white font-mono text-[11px] tracking-wider uppercase font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2 transition-all"
                >
                  <span>Qualify Package Scope</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Card 2: Social Media Management */}
            <div className="bg-white border-2 border-coral p-6 flex flex-col justify-between shadow-sm relative">
              <span className="absolute -top-3 left-4 bg-coral text-white font-mono text-[9px] tracking-widest uppercase py-0.5 px-2.5 font-bold">
                POPULAR RETAINER
              </span>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">3-MONTH MINIMUM</span>
                  <Heart size={16} className="text-coral" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-black">Social Media Management</h3>
                  <p className="text-xs text-zinc-500 mt-1">End-to-end grid curation, copywriting, asset scheduling, and community engagement.</p>
                </div>
                <div className="pt-2 border-t border-zinc-100">
                  <div className="font-mono text-[10px] text-zinc-400 uppercase">Monthly Retainer</div>
                  <div className="font-display font-black text-2xl text-black mt-0.5">
                    {formatPrice(11000000, currency)}
                    <span className="text-xs font-mono text-zinc-400 font-normal"> / mo</span>
                  </div>
                </div>
                <ul className="space-y-2 pt-2 border-t border-zinc-100 font-mono text-[11px] text-zinc-650">
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>12–16 Posts & Reels / Month</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Story Management & Community</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Content Calendar & Copywriting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Monthly Analytics Report</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6 mt-6 border-t border-zinc-100">
                <Link
                  href="/qualify?service=Social+Media+Management"
                  className="w-full bg-coral hover:bg-coral-hover text-white font-mono text-[11px] tracking-wider uppercase font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <span>Qualify Retainer Scope</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Card 3: Content Creation */}
            <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between hover:border-coral transition-colors duration-300">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">BATCHED SHOOT</span>
                  <Video size={16} className="text-zinc-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-black">Content Creation Shoot</h3>
                  <p className="text-xs text-zinc-500 mt-1">High-end photography and short-form video production batched into a single dedicated shoot.</p>
                </div>
                <div className="pt-2 border-t border-zinc-100">
                  <div className="font-mono text-[10px] text-zinc-400 uppercase">Starting From</div>
                  <div className="font-display font-black text-2xl text-black mt-0.5">
                    {formatPrice(10000000, currency)}
                  </div>
                </div>
                <ul className="space-y-2 pt-2 border-t border-zinc-100 font-mono text-[11px] text-zinc-650">
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Half-day on-site production</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>15–20 Edited Short-Form Reels</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>30 High-Resolution Photos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Full Raw Asset Delivery</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6 mt-6 border-t border-zinc-100">
                <Link
                  href="/qualify?service=Content+Creation+Shoot"
                  className="w-full bg-[#0A0A0A] hover:bg-coral text-white font-mono text-[11px] tracking-wider uppercase font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2 transition-all"
                >
                  <span>Qualify Production Scope</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Card 4: Google Business Profile */}
            <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between hover:border-coral transition-colors duration-300">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">LOCAL SEO</span>
                  <MapPin size={16} className="text-zinc-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-black">Google Business Profile</h3>
                  <p className="text-xs text-zinc-500 mt-1">Local map rankings, review generation workflows, and optimized business profiles.</p>
                </div>
                <div className="pt-2 border-t border-zinc-100">
                  <div className="font-mono text-[10px] text-zinc-400 uppercase">Monthly Retainer</div>
                  <div className="font-display font-black text-2xl text-black mt-0.5">
                    {formatPrice(3000000, currency)}
                    <span className="text-xs font-mono text-zinc-400 font-normal"> / mo</span>
                  </div>
                </div>
                <ul className="space-y-2 pt-2 border-t border-zinc-100 font-mono text-[11px] text-zinc-650">
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Google Maps Optimization</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Weekly Updates & Geo Photos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Automated Review QR Framework</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={12} className="text-coral shrink-0" />
                    <span>Competitor Rank Tracking</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6 mt-6 border-t border-zinc-100">
                <Link
                  href="/qualify?service=Google+Business+Profile"
                  className="w-full bg-[#0A0A0A] hover:bg-coral text-white font-mono text-[11px] tracking-wider uppercase font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2 transition-all"
                >
                  <span>Qualify Local SEO Scope</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Clear Revision Policy & Scope Safeguards */}
        <section className="bg-white py-16 px-6 border-y border-zinc-200 text-left">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-coral font-mono text-xs font-bold uppercase tracking-wider">
                <ShieldCheck size={16} />
                <span>Transparent Delivery & Revision Policy</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl text-black">
                2–3 Structured Revision Rounds Included
              </h3>
              <p className="font-sans text-xs sm:text-sm text-zinc-650 leading-relaxed">
                Every creative deliverable includes 2–3 rounds of structured reviews (with up to 4 minor polish tweaks per round) to ensure the visual output matches your vision. Major shifts in core brand identity or new concept directions after signoff are scoped transparently without hidden surprises.
              </p>
            </div>
            <div className="md:col-span-4 bg-zinc-50 border border-zinc-200 p-6 text-left space-y-2">
              <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider font-bold">NO FALSE PROMISES</div>
              <div className="font-display font-bold text-lg text-black">Clear Milestones</div>
              <p className="text-xs text-zinc-600 font-sans leading-relaxed">
                We believe in genuine, high-quality execution rather than vague "unlimited" claims that compromise speed and craft.
              </p>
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
                Start with Content. Scale into Full Systems.
              </h3>
              <p className="font-sans text-sm text-zinc-650 max-w-2xl">
                Brand Visibility creates desire. The next step is directing that desire into high-converting conversion points:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                href="/services/digital-infrastructure"
                className="bg-white border border-zinc-200 p-6 space-y-3 hover:border-coral transition-colors group block"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-wider font-bold">NEXT UPGRADE</span>
                  <ArrowRight size={14} className="text-zinc-400 group-hover:text-coral transition-transform group-hover:translate-x-1" />
                </div>
                <h4 className="font-display font-bold text-lg text-black group-hover:text-coral transition-colors">
                  Digital Infrastructure & Web
                </h4>
                <p className="font-sans text-xs text-zinc-600 leading-relaxed">
                  Turn organic social visitors into captured leads with a high-speed Business Website (from Rp 39M) or Landing Page (from Rp 18.5M).
                </p>
              </Link>

              <Link
                href="/services/customer-acquisition"
                className="bg-white border border-zinc-200 p-6 space-y-3 hover:border-coral transition-colors group block"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-wider font-bold">AMPLIFY REACH</span>
                  <ArrowRight size={14} className="text-zinc-400 group-hover:text-coral transition-transform group-hover:translate-x-1" />
                </div>
                <h4 className="font-display font-bold text-lg text-black group-hover:text-coral transition-colors">
                  Paid Customer Acquisition
                </h4>
                <p className="font-sans text-xs text-zinc-600 leading-relaxed">
                  Amplify top-performing organic video posts with Meta & Google Ads (from Rp 6.5M/mo) to acquire high-intent buyers predictably.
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
              ESTABLISH VISIBILITY PLATFORMS
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white font-extrabold leading-tight">
              Ready to Secure Market Attention?
            </h2>
            <p className="text-zinc-400 font-sans text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Book a strategy consultation or connect with our brand team to build a tailored visibility package for your brand.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={() => setBookingOpen(true)}
                className="w-full sm:w-auto bg-coral hover:bg-coral-hover text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full border-0 transition-transform hover:scale-[1.02] cursor-pointer shadow-md"
              >
                SCHEDULE SYSTEM REVIEW
              </button>
              <Link
                href="/qualify?service=brand-visibility"
                className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 hover:border-coral font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2.5 transition-all"
              >
                <span>QUALIFY VISIBILITY SCOPE</span>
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
