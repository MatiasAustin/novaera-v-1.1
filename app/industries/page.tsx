"use client";

import { useState } from "react";
import { TopBar } from "../../components/TopBar";
import { Navigation } from "../../components/Navigation";
import { Footer } from "../../components/Footer";
import { BookingCalendar } from "../../components/BookingCalendar";
import { Check, Star, Users, Utensils, Sparkles, Building, Shirt, ArrowRight } from "lucide-react";

export default function IndustriesPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);

  const industriesData = [
    {
      id: "restaurant",
      title: "Restaurant Influencer Marketing",
      subtitle: "F&B Creator Campaigns",
      icon: Utensils,
      bgClass: "bg-white",
      borderColor: "border-zinc-200",
      description: "Driving hyper-local foot traffic and high-value dining reservations by combining visually appetizing creator video campaigns with immediate conversion pathways.",
      challenges: "High restaurant density in Singapore and Jakarta makes standing out difficult. Traditional organic video views don't translate to actual table reservations.",
      solution: "We seed table bookings to targeted local food influencers and script storyboards that focus on signature dishes and atmosphere. Creator posts are whitelisted and linked directly to a high-contrast booking waitlist that sends automated SMS reservation reminders.",
      metric: "+245%",
      metricLabel: "ORGANIC REACH GROWTH INDEX",
      specifications: [
        "Hyper-local foodie creator whitelisting",
        "Visual storytelling grid mapping",
        "Direct reservation waitlist triggers",
        "Automated confirmation CRM sync"
      ]
    },
    {
      id: "beauty",
      title: "Beauty Clinic Influencer Marketing",
      subtitle: "Aesthetic Treatment UGC",
      icon: Sparkles,
      bgClass: "bg-zinc-50",
      borderColor: "border-zinc-300/60",
      description: "Securing premium, high-ticket clinical consultation intent through trusted beauty creators detailing treatment paths and clinical safety profiles.",
      challenges: "High-ticket aesthetic treatments (skin remodeling, clinic services) face high customer friction. Raw text inquiries are noisy and yield low direct bookings.",
      solution: "We build doctor authority video profiles and combine them with beauty creator transformation UGC campaigns. We capture interested prospects using a dynamic 5-question consultation matcher rather than generic chat forms, following up via auto-SMS within 3 minutes.",
      metric: "127 Leads",
      metricLabel: "HIGH-INTENT BOOKINGS INDEX (30 DAYS)",
      specifications: [
        "Before/After creator storytelling logs",
        "Doctor authority video scripting",
        "Dynamic multi-step diagnostic filtering",
        "Auto-SMS calendar scheduling triggers"
      ]
    },
    {
      id: "hospitality",
      title: "Hospitality Influencer Marketing",
      subtitle: "Luxury Travel Creator Systems",
      icon: Building,
      bgClass: "bg-white",
      borderColor: "border-zinc-200",
      description: "Bypassing high-commission OTA booking portals (Booking.com, Expedia) by scaling direct booking volume using premium travel influencers.",
      challenges: "Hospitality groups pay 15% to 22% commissions to reservation search engines, possessing zero client remarketing databases.",
      solution: "We invite premium travel and lifestyle vloggers for curated suite experiences. We capture high-intent traveler profiles by whitelisting travel content directly to targeted Meta conversion ads, funneling visitors to a high-speed headless booking platform.",
      metric: "3.8X",
      metricLabel: "CAMPAIGN ROAS DIRECT INDEX",
      specifications: [
        "Premium travel creator stays orchestration",
        "Friction-free headless checkout portal",
        "Whitelisted dynamic travel ads",
        "Corporate direct contact lead logging"
      ]
    },
    {
      id: "lifestyle",
      title: "Lifestyle Brand Influencer Marketing",
      subtitle: "UGC Product Seeding Campaigns",
      icon: Shirt,
      bgClass: "bg-zinc-50",
      borderColor: "border-zinc-300/60",
      description: "Driving digital catalog orders for premium consumer lifestyle and wellness retail lines using micro-influencer product seeding.",
      challenges: "Launching retail lines without legacy brand credibility leads to high customer acquisition costs and flat cold traffic conversion.",
      solution: "We seed products to audited local creators and syndicate their UGC reviews across whitelisted social channels. High-performing variations feed custom dynamic retargeting paths showing client feedback to pre-sell cart abandoners.",
      metric: "+320%",
      metricLabel: "DIRECT DTC SALES VOLUME",
      specifications: [
        "Micro-creator seeding operations",
        "High-retention UGC ad variations",
        "Dynamic shopping cart retargeting funnels",
        "Shopify conversion optimization hooks"
      ]
    }
  ];

  const handleBookWithIndustry = (ind: string) => {
    setSelectedIndustry(ind);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingOpen(true)} />
      <Navigation />

      <main className="grow">
        {/* Hero Section */}
        <section className="bg-white py-20 px-6 border-b border-zinc-200">
          <div className="max-w-5xl mx-auto text-left space-y-6">
            <h1 className="font-display font-black text-black text-4xl sm:text-6xl tracking-tight leading-none font-extrabold">
              Custom Growth Ecosystems <br />
              <span className="text-zinc-400 font-light italic">Built For Core Sectors.</span>
            </h1>
            <p className="font-sans text-lg text-zinc-750 max-w-3xl leading-relaxed">
              Standardized acquisition systems built specifically for Singapore and Indonesia's premium sectors. We pair creator campaigns with conversion funnels to drive direct business volume.
            </p>
          </div>
        </section>

        {/* Sectors Grid */}
        <section className="py-24 px-6 max-w-7xl mx-auto space-y-24">
          {industriesData.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div 
                key={ind.id}
                id={ind.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-b border-zinc-200 pb-20 last:border-0 last:pb-0 text-left`}
              >
                {/* Left side: descriptions */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-black text-white flex items-center justify-center font-mono font-bold">
                      0{idx + 1}
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl sm:text-2xl text-black font-extrabold">{ind.title}</h2>
                      <span className="font-mono text-xs text-coral tracking-widest uppercase font-bold">
                        {ind.subtitle}
                      </span>
                    </div>
                  </div>

                  <p className="font-sans text-sm sm:text-base text-zinc-700 leading-relaxed font-semibold">{ind.description}</p>
                  
                  <div className="space-y-4 pt-2">
                    <div>
                      <h4 className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase font-bold">THE CHALLENGE</h4>
                      <p className="text-xs text-zinc-600 leading-relaxed font-sans">{ind.challenges}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase font-bold">THE SOLUTION</h4>
                      <p className="text-xs text-zinc-600 leading-relaxed font-sans">{ind.solution}</p>
                    </div>
                  </div>

                  <div className="pt-4">
                    <h4 className="font-mono text-[10px] tracking-widest text-zinc-405 uppercase font-bold mb-2.5">Industry Specifications</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {ind.specifications.map((spec) => (
                        <span key={spec} className="bg-zinc-100 text-zinc-850 font-mono text-[9px] tracking-wider uppercase px-2 py-1.5 border border-zinc-200">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right side: metrics card */}
                <div className="lg:col-span-5 bg-zinc-50 border border-zinc-250 p-8 space-y-6 rounded-none relative">
                  <div className="absolute top-4 right-4 text-[9px] font-mono text-zinc-400 uppercase tracking-widest bg-zinc-200/50 px-2 py-0.5 border border-zinc-300/40">
                    Sectors Metrics
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Icon size={18} className="text-coral" />
                    <span className="font-mono text-xs font-bold text-black uppercase">Verified Outcomes</span>
                  </div>

                  <div className="w-full h-[1px] bg-zinc-200" />

                  <div className="space-y-1 text-left">
                    <div className="font-display font-black text-5xl text-black tracking-tight font-extrabold">{ind.metric}</div>
                    <div className="font-mono text-[9px] text-[#0A0A0A] uppercase tracking-widest font-bold">{ind.metricLabel}</div>
                  </div>
                  
                  <div className="pt-4 border-t border-zinc-200/60">
                    <button
                      onClick={() => handleBookWithIndustry(ind.title)}
                      className="w-full bg-black hover:bg-coral text-white font-mono text-[10px] tracking-widest uppercase font-bold py-3.5 px-6 rounded-full inline-flex items-center justify-center gap-2 cursor-pointer border-0 transition-all transform hover:scale-[1.01]"
                    >
                      <span>DISCUSS INDUSTRY BLUEPRINT</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Final CTA Banner */}
        <section className="bg-black text-white py-20 px-6 border-t-2 border-coral relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">
              ESTABLISH INDUSTRY CHANNELS
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white font-extrabold leading-tight">
              Ready to Optimize Your Industry Funnel?
            </h2>
            <p className="text-zinc-400 font-sans text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Book a strategy consultation. Let's spend 15 minutes mapping client acquisition leaks in your sector.
            </p>
            <button
              onClick={() => setBookingOpen(true)}
              className="bg-coral hover:bg-coral-hover text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full border-0 transition-transform hover:scale-[1.02] cursor-pointer shadow-md"
            >
              SCHEDULE SYSTEM REVIEW
            </button>
          </div>
        </section>
      </main>

      <Footer />

      {bookingOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <BookingCalendar
              auditDetails={{ businessName: selectedIndustry || "Industry Sector" }}
              onClose={() => setBookingOpen(false)}
              onSuccess={() => setBookingOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
