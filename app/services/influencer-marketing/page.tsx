"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { TopBar } from "../../../components/TopBar";
import { Navigation } from "../../../components/Navigation";
import { Footer } from "../../../components/Footer";
import { BookingCalendar } from "../../../components/BookingCalendar";
import { CaseStudyDetail } from "../../../components/CaseStudyDetail";
import { useCurrency } from "../../../components/CurrencyContext";
import { formatPrice } from "../../../lib/pricing-data";
import { dbStore } from "../../../lib/db";
import { CaseStudy } from "../../../lib/types";
import { 
  Check, 
  Users, 
  Sparkles, 
  Target, 
  Zap, 
  Share2, 
  Shield, 
  ChevronDown, 
  ArrowRight, 
  BarChart3,
  MessageCircle,
  ShieldCheck
} from "lucide-react";

export default function InfluencerMarketingService() {
  const { currency } = useCurrency();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    // Filter case studies under Influencer Campaigns
    const allCases = dbStore.getContent("cases");
    const filtered = allCases.filter((cs: any) => cs.category === "Influencer Campaigns");
    setCaseStudies(filtered);
  }, []);

  const processSteps = [
    {
      num: "01",
      title: "Creator Sourcing & Audit",
      desc: "We screen and audit creators across Singapore & Indonesia, matching target demographics, alignment metrics, and verified engagement rates to bypass vanity reach."
    },
    {
      num: "02",
      title: "Direct-Response Briefing",
      desc: "Instead of uncoordinated beauty shoots, we script and brief creators on direct-response hooks and product value propositions, ensuring assets convert attention into interest."
    },
    {
      num: "03",
      title: "Paid Whitelist Setup",
      desc: "We obtain licensing rights and configure Meta/TikTok whitelist credentials, routing high-converting creator reels directly through our targeted ad sets."
    },
    {
      num: "04",
      title: "Performance Oversight",
      desc: "Our systems log clicks, conversion rates, cost per acquired lead, and direct checkouts, delivering transparent monthly performance coordinates."
    }
  ];

  const campaignTypes = [
    { title: "KOL Campaign Management", desc: "End-to-end strategy, relationship coordination, and performance whitelisting." },
    { title: "Creator UGC Campaigns", desc: "cinematic customer testimonial video loops engineered for social and ad creatives." },
    { title: "Product Seeding Campaigns", desc: "Structured shipping logistics delivering seeding kits to high-affinity niche creators." },
    { title: "Cross-Border Campaigns", desc: "Multi-city creator coordination bridging Singapore brand visibility with Jakarta audiences." },
    { title: "Event Coverage & Hospitality", desc: "On-site creator check-ins and live coverage to boost reservations for launch campaigns." },
    { title: "Launch & Social Proof Campaigns", desc: "Concentrated influencer postings to generate rapid trust indexes for new concepts." }
  ];

  const packages = [
    {
      name: "Creator Starter Sprint",
      priceIdr: 7000000,
      subtitle: "Single Creator Sprint",
      idealFor: "Ideal for testing creator creative angles, new menu launches, or initial UGC assets.",
      features: [
        "1 Vetted Niche Creator",
        "Direct-Response Briefing & Scripting",
        "Full Advertising Whitelisting Rights",
        "Organic Post + Raw Video Delivery",
        "Campaign Performance Tracking"
      ]
    },
    {
      name: "Creator Launch System",
      priceIdr: 31700000,
      subtitle: "Campaign System 01",
      idealFor: "Ideal for Restaurants, Beauty Brands, Lifestyle Brands, and New Product Launches.",
      features: [
        "2 Curated Creators",
        "Campaign Planning & Angle Testing",
        "Content Coordination & Review",
        "Whitelisting Ad Integration",
        "End-of-Campaign Metric Report"
      ]
    },
    {
      name: "Market Expansion System",
      priceIdr: 59000000,
      subtitle: "Campaign System 02",
      idealFor: "Ideal for Growing Brands, Regional Expansion (SG & ID), and Rapid Awareness.",
      featured: true,
      features: [
        "3–4 Curated Creators (Cross-Border SG/ID)",
        "Strategic Campaign Positioning",
        "Multi-Asset Content Coordination",
        "Paid Whitelisting & Conversion Funnels",
        "Real-Time Attribution & Optimization"
      ]
    },
    {
      name: "Authority Campaign System",
      priceIdr: 109000000,
      subtitle: "Campaign System 03",
      idealFor: "Ideal for Established Brands, Multi-Location Groups, Aesthetic Clinics, and Consumer Brands.",
      features: [
        "3 Premium Creators or Up to 7 Mixed-Tier Creators",
        "Comprehensive Cross-Border Campaign",
        "Full Creator Negotiation & Contracting",
        "Dynamic Whitelist Ad Sequences",
        "Dedicated Campaign Manager & Executive Review"
      ]
    }
  ];

  const faqs = [
    {
      q: "Why position this as part of a Customer Acquisition ecosystem?",
      a: "Because raw impressions and vanity reach do not pay the bills. Creators establish the vital 'Trust' layer that links Brand Visibility to direct conversion actions. Whitelisting creator content in paid social ads generates up to 40% lower Cost-Per-Acquisition than standard brand ads."
    },
    {
      q: "Does the package pricing include the creators' direct fees?",
      a: "Yes. Our campaign packages include curated influencer payouts within the budget scope. For premium creators beyond standard tiers, we manage the negotiations and invoice them directly through transparent agency agreements."
    },
    {
      q: "How do you verify the creator demographics and engagement metrics?",
      a: "We bypass generic screenshots. We review backend creator database metrics, checking historical audience coordinates (city/gender/age), audience quality index (verifying bot presence), and average reach parameters before signing brief approvals."
    },
    {
      q: "How does Creator Whitelisting work?",
      a: "Creators grant secure advertiser access to their social accounts. This allows NOVAERA to run conversion-focused campaigns directly through their handles. The ads appear natural to social users, boosting click-through rates and directly capturing leads inside our custom CRM platforms."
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
            <h1 className="font-display font-black text-black text-4xl sm:text-6xl tracking-tight leading-none font-extrabold">
              Influencer Campaigns <br />
              <span className="text-zinc-400 font-light italic">Built For Business Growth.</span>
            </h1>
            <p className="font-sans text-lg text-zinc-700 max-w-3xl leading-relaxed">
              Connect your brand with creators who drive awareness, trust, and customer action. We do not run vanity influencer packages. We engineer Creator & Influencer Systems linked directly to your acquisition pipeline.
            </p>
            <div className="flex items-center gap-2 mt-4 font-mono text-xs">
              <span className="bg-coral/10 text-coral uppercase tracking-widest px-2.5 py-1 font-bold border border-coral/25">
                Visibility → Trust → Acquisition
              </span>
            </div>
          </div>
        </section>

        {/* Why Influencer Section */}
        <section className="py-24 px-6 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center text-left">
          <div className="lg:col-span-7 space-y-6">
            <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">THE STRATEGIC FORMULA</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-black font-extrabold">Creator Networks That Move Markets</h2>
            <p className="font-sans text-base text-zinc-650 leading-relaxed">
              Through NOVAERA's creator ecosystem, brands gain access to curated influencers, creators, and KOLs across Singapore and Indonesia. Designed for businesses that want more than reach. Built for businesses that want measurable growth.
            </p>
            <p className="font-sans text-xs sm:text-sm text-zinc-500 leading-relaxed">
              By seeding products to aesthetic profiles and whitelisting their authentic visual reviews, we bridge the gap between initial customer attention and the final buying commitment. This is Customer Acquisition built on validated social proof.
            </p>
          </div>

          <div className="lg:col-span-5 bg-zinc-50 border border-zinc-200 p-8 rounded-none space-y-4">
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block font-bold">SYSTEM METRIC IMPACT</span>
            <div className="font-display font-extrabold text-5xl text-black tracking-tight font-extrabold">+3.8X</div>
            <div className="font-mono text-[9px] text-[#0A0A0A] uppercase tracking-widest font-bold">AVERAGE CONVERSION ROAS USING WHITELISTED ASSETS</div>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans pt-2">
              Combining targeted paid social ads with whitelisted influencer assets results in up to 40% reduction in customer acquisition cost indexes.
            </p>
          </div>
        </section>

        {/* How Our Process Works */}
        <section className="bg-zinc-950 text-white py-24 px-6 border-y border-zinc-900 relative">
          <div className="max-w-6xl mx-auto space-y-16">
            <div className="text-left space-y-4">
              <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">SYSTEM IMPLEMENTATION</span>
              <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight font-extrabold leading-none">How Our Process Works</h2>
              <p className="font-sans text-sm text-zinc-400 max-w-xl">
                A structured execution methodology engineered to align creator content with actual commercial outcomes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch text-left">
              {processSteps.map((step, idx) => (
                <div key={idx} className="bg-zinc-900/40 border border-zinc-850 hover:border-coral duration-300 p-8 flex flex-col justify-between rounded-none group">
                  <div className="space-y-4">
                    <span className="font-mono text-2xl font-black text-coral block">{step.num}</span>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-coral transition-colors tracking-tight font-bold">{step.title}</h3>
                    <p className="font-sans text-xs text-zinc-450 leading-relaxed font-light">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Campaign Types Grid */}
        <section className="py-24 px-6 max-w-6xl mx-auto space-y-16 text-left">
          <div className="space-y-4">
            <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">ECOSYSTEM SCAPE</span>
            <h2 className="font-display font-extrabold text-3xl text-black font-bold">Creator Campaigns Spectrum</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campaignTypes.map((type, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-zinc-200/80 p-8 space-y-4 rounded-none hover:border-coral transition-colors duration-305"
              >
                <div className="w-10 h-10 bg-zinc-50 border border-zinc-100 flex items-center justify-center text-coral">
                  <Share2 size={18} />
                </div>
                <h3 className="font-display font-bold text-lg text-black">{type.title}</h3>
                <p className="text-xs text-zinc-650 leading-relaxed font-sans">{type.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Regional Creator Network Showcase */}
        <section className="bg-zinc-50 py-24 px-6 border-y border-zinc-200 text-left">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">CROSS-BORDER NETWORK</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-black font-extrabold">Singapore & Indonesia Network</h2>
              <p className="font-sans text-sm sm:text-base text-zinc-650 leading-relaxed">
                Unlock active creator networks across Southeast Asia's core markets. We coordinate localized campaigns in Singapore and Jakarta, managing creator screening, contracts, translation parameters, and cross-border currency payouts seamlessly.
              </p>
              <ul className="space-y-2.5 pt-2">
                {[
                  "Verified Singapore Influencer Networks",
                  "Verified Indonesia Creator Hubs",
                  "Unified Cross-Border Strategy & Oversight",
                  "Dual Region Currency & Contract Handling"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-xs font-mono text-zinc-700">
                    <Check size={13} className="text-coral shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-white border border-zinc-200 p-8 rounded-none space-y-4">
              <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block font-bold font-bold">REGIONAL COVERAGE</span>
              <div className="font-display font-black text-5xl text-black tracking-tight font-extrabold">250+</div>
              <div className="font-mono text-[9px] text-[#0A0A0A] uppercase tracking-widest font-bold">AUDITED CREATORS SECURED IN ACTIVE REGISTRY</div>
              <p className="text-xs text-zinc-500 leading-relaxed font-sans pt-2">
                Covering F&B foodies, beauty/aesthetic specialists, luxury travel/hospitality vloggers, and lifestyle content authorities.
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies */}
        {caseStudies.length > 0 && (
          <section className="py-24 px-6 max-w-6xl mx-auto space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold block">CASE STUDIES</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-black font-extrabold">Influencer Systems in Action</h2>
              <p className="font-sans text-xs sm:text-sm text-zinc-500">
                Explore real metric outcomes achieved through whitelisted creator assets and coordinated influencer systems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 text-left">
              {caseStudies.map((cs) => (
                <div
                  key={cs.id}
                  onClick={() => setSelectedCase(cs)}
                  className="group cursor-pointer space-y-4"
                >
                  <div className="relative aspect-video overflow-hidden border border-zinc-200 bg-zinc-50">
                    <img
                      src={cs.imageUrl}
                      alt={cs.client}
                      className="w-full h-full object-cover transition-all duration-300 grayscale group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-all duration-300" />
                    
                    <div className="absolute top-4 right-4 bg-brand-black text-white p-3.5 shadow-md flex flex-col items-center justify-center min-w-[105px] border-l-2 border-coral z-20">
                      <span className="font-display font-black text-xl sm:text-2xl tracking-tighter text-coral leading-none font-extrabold">{cs.metric}</span>
                      <span className="font-mono text-[8px] tracking-[0.1em] text-zinc-350 uppercase mt-1 font-bold">
                        {cs.metricLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-start pt-2">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] uppercase text-coral tracking-widest font-bold">{cs.client}</span>
                      <h3 className="font-display font-extrabold text-black text-xl group-hover:text-coral transition-colors duration-300 tracking-tight font-bold">{cs.title}</h3>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center group-hover:bg-coral group-hover:text-white group-hover:border-coral transition-all duration-300 shrink-0">
                      <ArrowRight size={13} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Packages Section */}
        <section className="bg-zinc-50 py-24 px-6 border-t border-zinc-200">
          <div className="max-w-6xl mx-auto space-y-16">
            <div className="space-y-4 text-left">
              <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">
                CAMPAIGN SYSTEMS & INVESTMENT
              </span>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-black font-extrabold">
                    KOL & Creator Systems
                  </h2>
                  <p className="font-sans text-xs sm:text-sm text-zinc-600 mt-1">
                    Transparent campaign systems designed for measurable conversion. No vanity metrics or generic bundles.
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch text-left">
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`bg-white border flex flex-col justify-between p-6 sm:p-7 transition-all duration-300 relative ${
                    pkg.featured 
                      ? "border-coral coral-glow shadow-md" 
                      : "border-zinc-200/85 hover:border-coral hover:shadow-sm"
                  }`}
                >
                  {pkg.featured && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-coral text-white font-mono text-[9px] tracking-widest uppercase py-1 px-3 font-bold border border-coral shadow-sm">
                      FEATURED SYSTEM
                    </span>
                  )}

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-semibold">{pkg.subtitle}</span>
                      <h4 className="font-display font-black text-black text-xl tracking-normal font-bold">{pkg.name}</h4>
                      <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">{pkg.idealFor}</p>
                    </div>

                    <div className="py-2.5 border-y border-zinc-100 flex items-baseline gap-1.5">
                      <span className="font-display font-bold text-2xl text-black font-extrabold">
                        {formatPrice(pkg.priceIdr, currency)}
                      </span>
                      <span className="font-mono text-zinc-400 text-[10px]">/ from</span>
                    </div>

                    <ul className="space-y-2 pt-1">
                      {pkg.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-[11px] font-mono text-zinc-750">
                          <Check size={12} className="text-coral shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-zinc-100 space-y-2">
                    <Link
                      href={`/qualify?service=${encodeURIComponent(pkg.name)}`}
                      className={`w-full font-mono text-[11px] tracking-wider uppercase font-bold py-3 rounded-full text-center cursor-pointer transition-all duration-300 flex items-center justify-center gap-1.5 border-0 ${
                        pkg.featured
                          ? "bg-coral hover:bg-coral-hover text-white shadow-sm"
                          : "bg-[#0A0A0A] hover:bg-coral text-white"
                      }`}
                    >
                      <span>Qualify Campaign Scope</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clear Revision & Content Quality Policy */}
        <section className="bg-white py-16 px-6 border-y border-zinc-200 text-left">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-coral font-mono text-xs font-bold uppercase tracking-wider">
                <ShieldCheck size={16} />
                <span>Transparent Quality & Approval Safeguards</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl text-black">
                2 Review Rounds per Creator Draft Included
              </h3>
              <p className="font-sans text-xs sm:text-sm text-zinc-650 leading-relaxed">
                Prior to any creator publishing assets live, your team reviews and approves the storyboard and draft video (up to 2 rounds of refinement). We include full digital usage rights so high-performing creative hooks can be whitelisted directly into paid ads.
              </p>
            </div>
            <div className="md:col-span-4 bg-zinc-50 border border-zinc-200 p-6 text-left space-y-2">
              <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider font-bold">FULL RIGHTS INCLUDED</div>
              <div className="font-display font-bold text-lg text-black">Whitelisting Ready</div>
              <p className="text-xs text-zinc-600 font-sans leading-relaxed">
                All creator partnerships include paid advertising licensing, allowing your media buyers to run targeted ads from the creator's verified handle.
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
                Multiply Creator Impact with Acquisition & Infrastructure
              </h3>
              <p className="font-sans text-sm text-zinc-650 max-w-2xl">
                Creator content generates trusted social proof. Turn that trust into measurable customer acquisition and repeat sales:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                href="/services/customer-acquisition"
                className="bg-white border border-zinc-200 p-6 space-y-3 hover:border-coral transition-colors group block"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-wider font-bold">AMPLIFY WITH ADS</span>
                  <ArrowRight size={14} className="text-zinc-400 group-hover:text-coral transition-transform group-hover:translate-x-1" />
                </div>
                <h4 className="font-display font-bold text-lg text-black group-hover:text-coral transition-colors">
                  Paid Customer Acquisition
                </h4>
                <p className="font-sans text-xs text-zinc-600 leading-relaxed">
                  Whitelist winning creator reels into Meta & Google Ads (from Rp 6.5M/mo) to scale customer volume and lower acquisition costs by up to 40%.
                </p>
              </Link>

              <Link
                href="/services/digital-infrastructure"
                className="bg-white border border-zinc-200 p-6 space-y-3 hover:border-coral transition-colors group block"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-coral uppercase tracking-wider font-bold">CAPTURE SALES</span>
                  <ArrowRight size={14} className="text-zinc-400 group-hover:text-coral transition-transform group-hover:translate-x-1" />
                </div>
                <h4 className="font-display font-bold text-lg text-black group-hover:text-coral transition-colors">
                  Digital Infrastructure & Web
                </h4>
                <p className="font-sans text-xs text-zinc-600 leading-relaxed">
                  Route excited influencer audiences to high-speed Landing Pages (from Rp 18.5M) or Ecommerce stores (from Rp 59M) optimized for fast checkouts.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-24 px-6 max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold block">FAQ</span>
            <h2 className="font-display font-black text-3xl text-black font-extrabold">Campaign Systems FAQs</h2>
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
                      <p className="font-sans text-xs sm:text-sm text-zinc-655 leading-relaxed">{faq.a}</p>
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
              ENGAGE CREATOR PIPELINE
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white font-extrabold leading-tight">
              Ready to Partner with High-Converting Creators?
            </h2>
            <p className="text-zinc-400 font-sans text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Book a strategy call or connect with our strategy team to review creator availability in Singapore and Indonesia.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={() => setBookingOpen(true)}
                className="w-full sm:w-auto bg-coral hover:bg-coral-hover text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full border-0 transition-transform hover:scale-[1.02] cursor-pointer shadow-md"
              >
                SCHEDULE SYSTEM REVIEW
              </button>
              <Link
                href="/qualify?service=influencer-marketing"
                className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 hover:border-coral font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full flex items-center justify-center gap-2.5 transition-all"
              >
                <span>QUALIFY CREATOR CAMPAIGN</span>
                <ArrowRight size={14} className="text-coral" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Case study overlay */}
      {selectedCase && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs overflow-y-auto">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto my-8">
            <CaseStudyDetail
              caseStudy={selectedCase}
              onClose={() => setSelectedCase(null)}
              onBookCall={() => {
                const clientName = selectedCase.client;
                setSelectedCase(null);
                setBookingOpen(true);
              }}
            />
          </div>
        </div>
      )}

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
