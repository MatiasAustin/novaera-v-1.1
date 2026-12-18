"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Check, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  HelpCircle, 
  Layers, 
  ExternalLink,
  ChevronRight,
  MessageSquare
} from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BookingCalendar } from "@/components/BookingCalendar";
import { useCurrency } from "@/components/CurrencyContext";
import { 
  PACKAGES, 
  A_LA_CARTE_SERVICES, 
  PACKAGE_COMPARISON,
  ServiceCategory, 
  formatPrice 
} from "@/lib/pricing-data";

export default function PricingPage() {
  const { currency } = useCurrency();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>("all");
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState<any>(null);

  const categories: { id: ServiceCategory; label: string }[] = [
    { id: "all", label: "All Services" },
    { id: "website", label: "Websites & Digital" },
    { id: "branding", label: "Branding" },
    { id: "social", label: "Social & Content" },
    { id: "ads", label: "Ads & Lead Gen" },
    { id: "crm", label: "CRM & Automation" },
    { id: "creator", label: "Creator Marketing" },
  ];

  const filteredServices = selectedCategory === "all"
    ? A_LA_CARTE_SERVICES
    : A_LA_CARTE_SERVICES.filter((s) => s.category === selectedCategory);

  const handleBookService = (serviceName: string) => {
    setBookingContext({
      businessName: "Service Inquiry",
      bottleneck: serviceName
    });
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingModalOpen(true)} />
      <Navigation />

      <main className="grow">
        {/* HERO SECTION */}
        <section className="bg-white py-16 sm:py-24 px-6 border-b border-zinc-200">
          <div className="max-w-5xl mx-auto text-left space-y-6">
            <h1 className="font-display font-black text-black text-4xl sm:text-6xl tracking-tight leading-[1.05] font-extrabold">
              Start With What You Need. <br />
              <span className="text-zinc-400 font-light italic">Add More When You're Ready.</span>
            </h1>

            <p className="font-sans text-base sm:text-lg text-zinc-650 max-w-3xl leading-relaxed">
              Transparent investment tiers designed for ambitious brands in Singapore, Indonesia, and across the region. No hidden fees. No guesswork.
            </p>

            {/* Commercial Principle Banner */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-zinc-100 text-left">
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">1. Entry Point</span>
                <p className="text-xs text-zinc-600 font-sans">
                  Start with a high-converting website or single service to establish traction.
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">2. Organic Expansion</span>
                <p className="text-xs text-zinc-600 font-sans">
                  Add social media, paid ads, or lead generation when your foundation is built.
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">3. Managed Retainers</span>
                <p className="text-xs text-zinc-600 font-sans">
                  Scale with integrated monthly growth packages to dominate your category.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: PACKAGES */}
        <section id="packages" className="py-24 px-6 max-w-7xl mx-auto space-y-16 text-left">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display font-black text-black text-3xl sm:text-5xl tracking-tight font-extrabold">
              Need More Than One Service?
            </h2>
            <p className="font-sans text-sm sm:text-base text-zinc-600 leading-relaxed">
              Choose an integrated package if you want NOVAERA to manage multiple parts of your digital growth simultaneously under a single coordinated framework.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {PACKAGES.map((pkg) => {
              const isPopular = pkg.featured;
              return (
                <div
                  key={pkg.id}
                  className={`bg-white border flex flex-col justify-between p-8 sm:p-10 transition-all duration-300 relative ${
                    isPopular 
                      ? "border-coral coral-glow shadow-md" 
                      : "border-zinc-250 hover:border-coral hover:shadow-sm"
                  }`}
                >
                  {isPopular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-coral text-white font-mono text-[9px] tracking-widest uppercase py-1.5 px-4 font-bold border border-coral shadow-sm">
                      MOST POPULAR
                    </span>
                  )}

                  <div className="space-y-6">
                    <div className="space-y-1.5">
                      <span className="font-mono text-[10px] text-coral uppercase tracking-widest font-bold block">
                        {pkg.tagline}
                      </span>
                      <h3 className="font-display font-black text-black text-2xl sm:text-3xl tracking-tight font-extrabold">
                        {pkg.name}
                      </h3>
                      <p className="text-xs text-zinc-600 leading-relaxed font-sans">
                        {pkg.bestFor}
                      </p>
                    </div>

                    <div className="py-3 border-y border-zinc-100 flex items-baseline gap-2">
                      <span className="font-display font-black text-3xl sm:text-4xl text-black font-extrabold">
                        {formatPrice(pkg.priceIDR, currency)}
                      </span>
                      <span className="font-mono text-zinc-400 text-xs font-semibold">/ month</span>
                    </div>

                    {/* Minimum 3 Months Note */}
                    <div className="inline-flex items-center gap-1.5 bg-zinc-50 border border-zinc-200 px-3 py-1 font-mono text-[9px] text-zinc-700 uppercase font-bold">
                      <Clock size={11} className="text-coral" />
                      <span>Minimum 3 Months Commitment</span>
                    </div>

                    {/* Included Deliverables */}
                    <div className="space-y-2 pt-2">
                      <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block font-bold">
                        What You Get:
                      </span>
                      <ul className="space-y-2.5">
                        {pkg.includedDeliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-750 font-sans">
                            <Check size={14} className="text-coral shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Included Bonus */}
                    {pkg.bonusIncluded && (
                      <div className="bg-coral/5 border border-coral/20 p-3 space-y-1">
                        <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold block">
                          Included At No Extra Cost:
                        </span>
                        <p className="text-xs font-medium text-black font-sans">
                          {pkg.bonusIncluded}
                        </p>
                      </div>
                    )}

                    {/* Exclusions */}
                    {pkg.notIncluded && pkg.notIncluded.length > 0 && (
                      <div className="pt-2">
                        <span className="font-mono text-[8px] text-zinc-400 uppercase tracking-widest block mb-1">
                          Not Included:
                        </span>
                        <p className="text-[10px] text-zinc-500 font-sans leading-tight">
                          {pkg.notIncluded.join(", ")}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-8 mt-8 border-t border-zinc-100 space-y-3">
                    <button
                      onClick={() => handleBookService(pkg.name)}
                      className={`w-full font-mono text-xs tracking-widest uppercase font-bold py-4 rounded-full text-center cursor-pointer transition-all duration-300 transform hover:scale-[1.01] border-0 ${
                        isPopular
                          ? "bg-black hover:bg-coral text-white shadow-sm hover:shadow-md"
                          : "bg-white text-black hover:bg-zinc-50 border border-black hover:border-coral hover:text-coral"
                      }`}
                    >
                      {pkg.ctaText}
                    </button>

                    <div className="text-center">
                      <Link
                        href={`/qualify?service=${encodeURIComponent(pkg.name)}`}
                        className="text-[10px] font-mono text-zinc-500 hover:text-black uppercase tracking-wider underline inline-flex items-center gap-1"
                      >
                        <span>Questions? Qualify Your Scope</span>
                        <ChevronRight size={10} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: WHY 3 MONTHS ROADMAP */}
        <section className="bg-zinc-950 text-white py-24 px-6 border-y border-zinc-900 relative text-left">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="max-w-3xl space-y-4">
              <h2 className="font-display font-black text-white text-3xl sm:text-5xl tracking-tight font-extrabold leading-tight">
                Why A 3-Month Minimum?
              </h2>
              <p className="font-sans text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
                Real growth needs enough time to test, learn, and optimize. Our 3-month minimum gives us sufficient runway to build the foundation, identify what resonates with your audience, and compound performance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  month: "MONTH 01",
                  phase: "FOUNDATION",
                  tagline: "Build the Growth Infrastructure",
                  items: [
                    "Brand positioning & messaging review",
                    "Content strategy and asset production",
                    "Pixel, tracking & analytics configuration",
                    "Lead intake funnels & CRM integration",
                    "Initial campaign deployment & launch"
                  ]
                },
                {
                  month: "MONTH 02",
                  phase: "OPTIMIZATION",
                  tagline: "Testing, Iteration & Learning",
                  items: [
                    "A/B creative format testing",
                    "Audience feedback & drop-off analysis",
                    "Landing page conversion optimization",
                    "Refining messaging hooks and formats",
                    "Identifying winning creative angles"
                  ]
                },
                {
                  month: "MONTH 03",
                  phase: "SCALE",
                  tagline: "Double Down on Proven Winners",
                  items: [
                    "Scaling budget on proven campaigns",
                    "Audience retargeting & lookalike expansion",
                    "Automating follow-up nurture sequences",
                    "Compounding organic reach momentum",
                    "Executive quarterly roadmap review"
                  ]
                }
              ].map((step, idx) => (
                <div 
                  key={idx} 
                  className="bg-zinc-900/60 border border-zinc-850 p-8 space-y-6 hover:border-coral transition-colors duration-300 relative"
                >
                  <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
                    <span className="font-mono text-xs font-bold text-coral tracking-widest">
                      {step.month}
                    </span>
                    <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest bg-zinc-800/80 px-2.5 py-1">
                      {step.phase}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-xl text-white">
                      {step.tagline}
                    </h3>
                  </div>

                  <ul className="space-y-3 font-mono text-[10px] text-zinc-400 uppercase tracking-wider">
                    {step.items.map((it, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 bg-coral rounded-full mt-1.5 shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-6 max-w-3xl mx-auto text-center space-y-2">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">
                Commercial Note for One-Time Projects
              </span>
              <p className="text-xs text-zinc-400 font-sans">
                One-time projects such as websites, branding, and CRM setups do <strong>not</strong> require a 3-month commitment. You pay once upon agreed milestones and receive full deliverables upon launch.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: PACKAGE COMPARISON TABLE */}
        <section className="py-24 px-6 max-w-7xl mx-auto space-y-12 text-left">
          <div className="space-y-3">
            <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase font-bold block">
              FEATURE MATRIX
            </span>
            <h2 className="font-display font-black text-black text-3xl sm:text-4xl tracking-tight font-extrabold">
              Compare Monthly Packages
            </h2>
            <p className="font-sans text-sm text-zinc-600">
              Clear side-by-side deliverables so you know exactly what is included in each tier.
            </p>
          </div>

          <div className="overflow-x-auto border border-zinc-200 bg-white">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50">
                  <th className="p-4 sm:p-5 font-mono text-xs font-bold text-black uppercase tracking-wider w-1/3">
                    Deliverable
                  </th>
                  <th className="p-4 sm:p-5 font-mono text-xs font-bold text-black uppercase tracking-wider text-center">
                    NOVA START
                    <span className="block font-normal text-[10px] text-zinc-500 mt-0.5">
                      {formatPrice(19000000, currency)}/mo
                    </span>
                  </th>
                  <th className="p-4 sm:p-5 font-mono text-xs font-bold text-coral uppercase tracking-wider text-center bg-coral/5 border-x border-coral/20">
                    NOVA GROW (POPULAR)
                    <span className="block font-normal text-[10px] text-zinc-600 mt-0.5">
                      {formatPrice(35000000, currency)}/mo
                    </span>
                  </th>
                  <th className="p-4 sm:p-5 font-mono text-xs font-bold text-black uppercase tracking-wider text-center">
                    NOVA PERFORMANCE
                    <span className="block font-normal text-[10px] text-zinc-500 mt-0.5">
                      {formatPrice(56000000, currency)}/mo
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 font-sans text-xs">
                {PACKAGE_COMPARISON.map((row, rIdx) => (
                  <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-zinc-50/50"}>
                    <td className="p-4 sm:p-5 font-medium text-black">
                      {row.feature}
                    </td>
                    <td className="p-4 sm:p-5 text-center text-zinc-650 font-mono text-[11px]">
                      {row.novaStart}
                    </td>
                    <td className="p-4 sm:p-5 text-center font-bold text-black font-mono text-[11px] bg-coral/5 border-x border-coral/20">
                      {row.novaGrow}
                    </td>
                    <td className="p-4 sm:p-5 text-center text-zinc-800 font-mono text-[11px]">
                      {row.novaPerformance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 4: A LA CARTE SERVICES */}
        <section id="a-la-carte" className="bg-zinc-50 py-24 px-6 border-t border-zinc-200 text-left">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-display font-black text-black text-3xl sm:text-5xl tracking-tight font-extrabold">
                  Only Need One Thing?
                </h2>
                <p className="font-sans text-sm sm:text-base text-zinc-650 leading-relaxed">
                  Start with the single service your business needs most today. We can expand into maintenance, ads, or full growth systems whenever you're ready.
                </p>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 border-b border-zinc-200 pb-4">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`font-mono text-[10px] uppercase tracking-wider py-2 px-4 rounded-full transition-all cursor-pointer border ${
                    selectedCategory === cat.id
                      ? "bg-black text-white border-black font-bold"
                      : "bg-white text-zinc-600 border-zinc-250 hover:border-black hover:text-black"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="bg-white border border-zinc-250 hover:border-coral transition-all duration-300 p-7 flex flex-col justify-between group rounded-none"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-coral font-bold bg-coral/5 px-2 py-0.5 border border-coral/20">
                        {service.category.toUpperCase()}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 font-semibold">
                        {service.billingType}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-extrabold text-xl text-black group-hover:text-coral transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-xs text-zinc-600 font-sans mt-2 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>

                    {/* Price display */}
                    <div className="py-2.5 border-y border-zinc-100 flex items-baseline justify-between">
                      <div>
                        <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block">Starting From</span>
                        <span className="font-display font-black text-2xl text-black font-extrabold">
                          {formatPrice(service.priceIDR, currency)}
                        </span>
                      </div>
                      {service.minimumEngagement && (
                        <span className="font-mono text-[9px] text-coral font-bold bg-coral/5 px-2 py-1 border border-coral/20">
                          {service.minimumEngagement}
                        </span>
                      )}
                    </div>

                    {/* Deliverables snippet */}
                    <div className="space-y-1.5 pt-1">
                      <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block font-bold">
                        What's Included:
                      </span>
                      <ul className="space-y-1.5">
                        {service.deliverables.slice(0, 4).map((d, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2 text-[11px] text-zinc-700 font-sans">
                            <Check size={12} className="text-coral shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                      {service.deliverables.length > 4 && (
                        <span className="text-[10px] font-mono text-zinc-400 block pt-0.5">
                          + {service.deliverables.length - 4} more deliverables
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-zinc-100 flex items-center justify-between gap-3">
                    <button
                      onClick={() => handleBookService(service.name)}
                      className="grow bg-zinc-900 hover:bg-coral text-white font-mono text-[10px] tracking-widest uppercase font-bold py-3 px-4 rounded-full text-center cursor-pointer transition-colors duration-200 border-0"
                    >
                      {service.ctaText}
                    </button>

                    <Link
                      href={`/qualify?service=${encodeURIComponent(service.name)}`}
                      className="p-2.5 rounded-full border border-zinc-200 hover:border-black text-zinc-600 hover:text-black transition-colors cursor-pointer bg-zinc-50"
                      title="Qualify project scope"
                    >
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: CUSTOM PROJECTS & LARGER SCOPE */}
        <section className="bg-white py-20 px-6 border-t border-zinc-200 text-left">
          <div className="max-w-4xl mx-auto bg-zinc-950 text-white p-8 sm:p-12 border border-zinc-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold bg-zinc-900 px-3 py-1 border border-zinc-800 inline-block">
                CUSTOM SCOPE & INTEGRATIONS
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white font-extrabold">
                Need Something More Specific?
              </h3>
              <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Some businesses require complex multi-city campaigns, custom web applications, advanced CRM integrations, or large-scale video productions. We'll assemble a custom proposal tailored precisely to your operational targets.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/qualify?service=Custom+Scope"
                className="bg-coral hover:bg-coral-hover text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-6 rounded-full text-center transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <span>QUALIFY CUSTOM SCOPE</span>
                <ArrowRight size={13} />
              </Link>

              <button
                onClick={() => handleBookService("Custom Scope Inquiry")}
                className="bg-transparent hover:bg-zinc-900 text-white border border-zinc-700 font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-6 rounded-full text-center transition-colors cursor-pointer"
              >
                Book Discovery Call
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 6: NOT SURE WHAT YOU NEED? AUDIT CTA */}
        <section className="bg-zinc-100/60 py-24 px-6 border-t border-zinc-200 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="font-display font-black text-black text-3xl sm:text-5xl tracking-tight font-extrabold">
              Not Sure What You Need?
            </h2>
            <p className="font-sans text-sm sm:text-base text-zinc-650 max-w-xl mx-auto leading-relaxed">
              Don't guess your marketing strategy. Let's spend 15 minutes reviewing your current digital presence, identifying drop-offs, and recommending the most cost-effective first step.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/audit"
                className="w-full sm:w-auto bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-sm inline-flex items-center justify-center gap-2"
              >
                <span>GET A FREE GROWTH AUDIT</span>
                <ArrowRight size={14} />
              </Link>

              <button
                onClick={() => setBookingModalOpen(true)}
                className="w-full sm:w-auto bg-white hover:bg-zinc-50 text-black border border-black font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full transition-all duration-300 cursor-pointer"
              >
                Book 15-Min Strategy Call
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* BOOKING MODAL */}
      {bookingModalOpen && (
        <BookingCalendar 
          auditDetails={bookingContext}
          onClose={() => setBookingModalOpen(false)}
        />
      )}

      <Footer />
    </div>
  );
}
