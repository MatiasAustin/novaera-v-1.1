"use client";

import { useState } from "react";
import Link from "next/link";
import { TopBar } from "../../../components/TopBar";
import { Navigation } from "../../../components/Navigation";
import { Footer } from "../../../components/Footer";
import { BookingCalendar } from "../../../components/BookingCalendar";
import { useCurrency } from "@/components/CurrencyContext";
import { formatPrice } from "@/lib/pricing-data";
import { 
  Check, 
  Cpu, 
  Layout, 
  Layers, 
  Database, 
  ChevronDown, 
  ArrowRight,
  Shield,
  Clock,
  RefreshCw,
  FileCheck,
  ShoppingBag,
  ExternalLink,
  MessageSquare
} from "lucide-react";

export default function DigitalInfrastructureService() {
  const { currency } = useCurrency();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState<any>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const websiteServices = [
    {
      id: "landing-page",
      name: "Landing Page",
      priceIDR: 18500000,
      type: "One-time",
      timeline: "2–3 Weeks",
      bestFor: "Campaigns, lead generation, launches and businesses that need a focused conversion page.",
      deliverables: [
        "1 conversion-focused landing page",
        "Responsive desktop, tablet, and mobile design",
        "Lead capture CTA / contact form integration",
        "Basic SEO setup & meta tags",
        "Analytics & pixel tracking setup",
        "Basic conversion structure & copywriting direction",
        "2–3 revision rounds included",
        "Final handover document & live deployment"
      ],
      bonus: "Basic SEO & analytics setup included at no extra cost",
      cta: "Start a Landing Page"
    },
    {
      id: "business-website",
      name: "Business Website",
      priceIDR: 39000000,
      type: "One-time",
      timeline: "3–5 Weeks",
      featured: true,
      bestFor: "Businesses that need a professional, high-authority company website that builds trust and drives inquiries.",
      deliverables: [
        "Up to 5–8 core pages (Home, About, Services, Case Studies, Contact, etc.)",
        "Custom responsive design (no bloated generic templates)",
        "Integrated Headless CMS for simple content updates",
        "Basic SEO architecture & schema markup",
        "Analytics & conversion tracking configuration",
        "Contact / qualified inquiry forms",
        "Mobile performance optimization (<2s load time)",
        "2–3 revision rounds included",
        "Final handover document & admin training"
      ],
      bonus: "Basic SEO, analytics & conversion review included at no extra cost",
      cta: "Start a Website"
    },
    {
      id: "ecommerce-website",
      name: "Ecommerce Website",
      priceIDR: 59000000,
      type: "One-time",
      timeline: "4–6 Weeks",
      bestFor: "Brands selling products online that need a storefront designed for repeat sales and high average order value.",
      deliverables: [
        "Ecommerce setup & Shopify platform configuration",
        "Custom storefront styling matching your visual identity",
        "Core ecommerce pages (Home, Catalog, Product, Cart, FAQ)",
        "Custom product templates & variant selectors",
        "Mobile shopping & checkout optimization",
        "Payment gateway & shipping rate configuration",
        "Basic SEO & ecommerce event tracking (add_to_cart, purchase)",
        "2–3 revision rounds included",
        "Full store handover & operator walkthrough"
      ],
      exclusions: "Complex ERP integrations or custom checkout extensions quoted separately.",
      bonus: "Basic analytics & mobile checkout optimization included at no extra cost",
      cta: "Build My Store"
    },
    {
      id: "website-maintenance",
      name: "Website Maintenance",
      priceIDR: 1500000,
      type: "Monthly",
      timeline: "Ongoing Support",
      bestFor: "Keeping your website secure, running fast, and up to date without hiring an in-house developer.",
      deliverables: [
        "Minor website updates and copy changes",
        "Monthly technical health & security checks",
        "Basic bug fixes and platform monitoring",
        "Minor layout adjustments and asset swaps",
        "Dedicated operator support with priority response"
      ],
      bonus: "Cancel anytime with 30 days notice",
      cta: "Add Maintenance"
    }
  ];

  const faqs = [
    {
      q: "What is your revision policy for website projects?",
      a: "Every project includes 2–3 comprehensive revision rounds across wireframing and design phases, with up to 4 minor revisions per phase. Major structural pivots or scope expansions outside the agreed brief are quoted transparently. We never use vague 'unlimited revision' promises that cause project delays."
    },
    {
      q: "What do we receive upon website handover?",
      a: "You receive our official Handover Document covering domain records, CMS administrative credentials, Google Analytics/Pixel setups, asset folders, and a clear operating walkthrough. You own 100% of your digital assets."
    },
    {
      q: "Can you connect our website to our CRM, email, or messaging channels?",
      a: "Yes. All our websites are built with direct lead routing. Inquiries can trigger instant notifications to your corporate email, automated messaging channels, or CRM pipeline (HubSpot, Notion, or custom tables) with zero data loss."
    },
    {
      q: "What happens after our website is launched?",
      a: "We do not leave you alone after launch. We offer optional Website Maintenance (Rp 1.5M/mo) and can seamlessly connect your website to ongoing Social Media, SEO, or Meta Ads customer acquisition campaigns."
    }
  ];

  const handleBook = (serviceName: string) => {
    setBookingContext({
      businessName: "Website Service",
      bottleneck: serviceName
    });
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingOpen(true)} />
      <Navigation />

      <main className="grow">
        {/* Header Hero */}
        <section className="bg-white py-16 sm:py-24 px-6 border-b border-zinc-200">
          <div className="max-w-5xl mx-auto text-left space-y-6">
            <h1 className="font-display font-black text-black text-4xl sm:text-6xl tracking-tight leading-none font-extrabold">
              Web & Digital Systems. <br />
              <span className="text-zinc-400 font-light italic">Engineered For Conversion, Not Just Looks.</span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-zinc-700 max-w-3xl leading-relaxed">
              Your website is your primary conversion engine. We build fast, mobile-optimized digital platforms designed to position your brand with authority and turn visitors into qualified inquiries.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="bg-zinc-100 text-zinc-800 font-mono text-[9px] uppercase tracking-wider px-3 py-1 font-bold border border-zinc-250">
                NO 3-MONTH MINIMUM ON WEBSITES
              </span>
              <span className="text-zinc-400 font-mono text-xs">
                • Fixed project scope with clear milestone deliverables
              </span>
            </div>
          </div>
        </section>

        {/* Core Services Cards */}
        <section className="py-24 px-6 max-w-7xl mx-auto space-y-16 text-left">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display font-black text-black text-3xl sm:text-5xl tracking-tight font-extrabold">
              Choose Your Digital Foundation
            </h2>
            <p className="font-sans text-sm sm:text-base text-zinc-650 leading-relaxed">
              Transparent, fixed-scope website solutions for modern businesses in Singapore, Indonesia, and across the region.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {websiteServices.map((service) => {
              const isFeatured = service.featured;
              return (
                <div
                  key={service.id}
                  className={`bg-white border p-7 flex flex-col justify-between transition-all duration-300 relative group ${
                    isFeatured 
                      ? "border-coral coral-glow shadow-md" 
                      : "border-zinc-250 hover:border-coral hover:shadow-sm"
                  }`}
                >
                  {isFeatured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-coral text-white font-mono text-[8px] tracking-widest uppercase py-1 px-3 font-bold border border-coral">
                      RECOMMENDED
                    </span>
                  )}

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-coral font-bold bg-coral/5 px-2 py-0.5 border border-coral/20">
                        {service.type}
                      </span>
                      <span className="font-mono text-[9px] text-zinc-400 flex items-center gap-1">
                        <Clock size={11} />
                        {service.timeline}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-extrabold text-2xl text-black">
                        {service.name}
                      </h3>
                      <p className="text-xs text-zinc-600 font-sans mt-2 leading-relaxed min-h-[48px]">
                        {service.bestFor}
                      </p>
                    </div>

                    <div className="py-2.5 border-y border-zinc-100">
                      <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block">Starting From</span>
                      <span className="font-display font-black text-2xl text-black font-extrabold">
                        {formatPrice(service.priceIDR, currency)}
                      </span>
                    </div>

                    <div className="space-y-2 pt-1">
                      <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block font-bold">
                        What's Included:
                      </span>
                      <ul className="space-y-2">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-zinc-750 font-sans">
                            <Check size={13} className="text-coral shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {service.bonus && (
                      <div className="bg-coral/5 border border-coral/20 p-2.5 font-mono text-[9px] text-zinc-800">
                        ✓ {service.bonus}
                      </div>
                    )}

                    {service.exclusions && (
                      <p className="text-[10px] text-zinc-400 font-sans italic">
                        * {service.exclusions}
                      </p>
                    )}
                  </div>

                  <div className="pt-6 mt-6 border-t border-zinc-100 space-y-2">
                    <button
                      onClick={() => handleBook(service.name)}
                      className={`w-full font-mono text-xs tracking-widest uppercase font-bold py-3.5 rounded-full text-center cursor-pointer transition-colors border-0 ${
                        isFeatured
                          ? "bg-black hover:bg-coral text-white"
                          : "bg-zinc-900 hover:bg-coral text-white"
                      }`}
                    >
                      {service.cta}
                    </button>

                    <Link
                      href={`/qualify?service=${encodeURIComponent(service.name)}`}
                      className="block text-center text-[10px] font-mono text-zinc-500 hover:text-black uppercase tracking-wider underline py-1"
                    >
                      Questions? Qualify Your Scope
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Revision & Handover Policy Section */}
        <section className="bg-zinc-50 py-20 px-6 border-y border-zinc-200 text-left">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="space-y-2 text-left">
              <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">
                OPERATIONAL TRANSPARENCY
              </span>
              <h3 className="font-display font-black text-2xl sm:text-4xl text-black font-extrabold">
                Revision Policy & Handover Standards
              </h3>
              <p className="font-sans text-sm text-zinc-650 max-w-2xl">
                We believe in straightforward expectations so projects launch on time without disputes or hidden fees.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white border border-zinc-250 p-8 space-y-4">
                <div className="flex items-center gap-2.5 text-black font-display font-bold text-lg">
                  <RefreshCw size={18} className="text-coral" />
                  <span>Revision Standards</span>
                </div>
                <ul className="space-y-3 font-sans text-xs text-zinc-700 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-black">•</span>
                    <span><strong>2–3 Structured Rounds:</strong> Each major phase (wireframe, visual styling, copy) includes dedicated review rounds.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-black">•</span>
                    <span><strong>Up to 4 Minor Tweaks:</strong> Minor typography, spacing, or copy adjustments are accommodated smoothly.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-black">•</span>
                    <span><strong>No False "Unlimited":</strong> Unlimited revisions lead to scope creep and delayed launches. Major redesigns are quoted transparently.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-zinc-250 p-8 space-y-4">
                <div className="flex items-center gap-2.5 text-black font-display font-bold text-lg">
                  <FileCheck size={18} className="text-coral" />
                  <span>Handover Package</span>
                </div>
                <ul className="space-y-3 font-sans text-xs text-zinc-700 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-black">•</span>
                    <span><strong>100% Asset Ownership:</strong> You own your domain, code repository, CMS database, and digital design files.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-black">•</span>
                    <span><strong>Administrative Handover Document:</strong> Summarizing CMS credentials, tracking IDs, and maintenance guidance.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-black">•</span>
                    <span><strong>Operator Walkthrough:</strong> 30-minute training session for your staff to manage content independently.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* AFTER-SALES: YOUR NEXT GROWTH STEP */}
        <section className="bg-white py-24 px-6 border-b border-zinc-200 text-left">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold">
                AFTER-SALES & UPSELL PATHWAYS
              </span>
              <h3 className="font-display font-black text-3xl sm:text-4xl text-black font-extrabold">
                Your Next Growth Step
              </h3>
              <p className="font-sans text-sm sm:text-base text-zinc-650 max-w-2xl leading-relaxed">
                Your website is only step one. Once your digital hub is live, here is how we help you scale customer acquisition:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Website Maintenance",
                  price: "From Rp 1.5M / mo",
                  desc: "Keep your site running smoothly with routine updates, security checks, and priority technical support.",
                  href: "/services/digital-infrastructure",
                  linkText: "Add Maintenance"
                },
                {
                  step: "02",
                  title: "Search Engine Optimization",
                  price: "From Rp 8.5M / mo",
                  desc: "Rank on Google for high-intent search queries in Singapore and Indonesia to generate organic inquiries.",
                  href: "/services/digital-infrastructure",
                  linkText: "Explore SEO"
                },
                {
                  step: "03",
                  title: "Meta & Google Ads",
                  price: "From Rp 6.5M / mo",
                  desc: "Drive targeted buyer traffic directly into your new website with high-converting paid acquisition campaigns.",
                  href: "/services/customer-acquisition",
                  linkText: "Explore Paid Ads"
                },
                {
                  step: "04",
                  title: "Lead Generation & CRM",
                  price: "From Rp 12.5M / mo",
                  desc: "Capture, qualify, and route high-ticket prospect inquiries automatically into your sales ledger.",
                  href: "/services/customer-acquisition",
                  linkText: "Explore Lead Gen"
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-zinc-50 border border-zinc-200 p-6 flex flex-col justify-between hover:border-coral transition-colors space-y-6">
                  <div className="space-y-3">
                    <span className="font-mono text-2xl font-black text-coral/80 block">
                      {item.step}
                    </span>
                    <h4 className="font-display font-bold text-lg text-black">
                      {item.title}
                    </h4>
                    <span className="font-mono text-xs text-zinc-500 font-bold block">
                      {item.price}
                    </span>
                    <p className="text-xs text-zinc-600 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <Link
                    href={item.href}
                    className="font-mono text-[10px] uppercase tracking-widest text-black hover:text-coral font-bold inline-flex items-center gap-1.5 pt-4 border-t border-zinc-200/80"
                  >
                    <span>{item.linkText}</span>
                    <ArrowRight size={11} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-24 px-6 max-w-4xl mx-auto space-y-12 text-left">
          <div className="text-center space-y-3">
            <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
              COMMON QUESTIONS
            </span>
            <h2 className="font-display font-black text-3xl text-black font-extrabold">
              Website & Infrastructure FAQs
            </h2>
          </div>

          <div className="space-y-4">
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
        <section className="bg-black text-white py-20 px-6 border-t-2 border-coral relative text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">
              READY TO COMMENCE PRODUCTION?
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white font-extrabold leading-tight">
              Start With A High-Converting Website
            </h2>
            <p className="text-zinc-400 font-sans text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Let's schedule a 15-minute scoping call to map your page architecture and provide a firm proposal.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/qualify?service=Website+Scoping"
                className="w-full sm:w-auto bg-coral hover:bg-coral-hover text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full transition-colors flex items-center justify-center gap-2"
              >
                <span>QUALIFY PROJECT SCOPE</span>
                <ArrowRight size={14} />
              </Link>

              <button
                onClick={() => setBookingOpen(true)}
                className="w-full sm:w-auto bg-white hover:bg-zinc-100 text-black font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full border-0 transition-transform hover:scale-[1.02] cursor-pointer"
              >
                BOOK STRATEGY CALL
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {bookingOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <BookingCalendar
              auditDetails={bookingContext}
              onClose={() => setBookingOpen(false)}
              onSuccess={() => setBookingOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
