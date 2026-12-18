"use client";

import { useState } from "react";
import { TopBar } from "../../components/TopBar";
import { Navigation } from "../../components/Navigation";
import { Footer } from "../../components/Footer";
import { InteractiveAudit } from "../../components/InteractiveAudit";
import { BookingCalendar } from "../../components/BookingCalendar";
import { HelpCircle, ChevronDown, CheckCircle, ClipboardList, Shield } from "lucide-react";

export default function FreeAuditPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState<any>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const benefits = [
    { title: "Revenue Leak Detection", desc: "We map checkout scripts and reserve redirect sequences to find client drop-offs." },
    { title: "Impressions Frequency Diagnostic", desc: "Analyze content publishing formats to verify organic local feed indexing." },
    { title: "Paid whitelisting checks", desc: "Identify budget leakages in boosted post structures and whitelisted creators." },
    { title: "CRM coordination log check", desc: "Spot check latency in contact alerts and automated SMS reminders." }
  ];

  const faqs = [
    {
      q: "What credentials do I need to supply for the strategy call?",
      a: "No technical admin passwords are required. We inspect front-end digital pages, organic grids, and simple budget parameters during our 15-minute diagnostic walkthrough."
    },
    {
      q: "Is there any financial commitment for the audit?",
      a: "No. The 15-minute strategy call and generated parameters scorecard report are 100% complimentary, representing our commitment to helping regional brands."
    }
  ];

  const handleBookSession = (context: any) => {
    setBookingContext(context);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingOpen(true)} />
      <Navigation />

      <main className="grow">
        {/* Header Hero */}
        <section className="bg-white py-16 px-6 border-b border-zinc-200">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">
              SYSTEM CONVERSION DIAGNOSTIC
            </span>
            <h1 className="font-display font-black text-black text-4xl sm:text-6xl tracking-tight leading-none font-extrabold">
              Get Your Strategy Audit
            </h1>
            <p className="font-sans text-sm sm:text-base text-zinc-650 max-w-xl mx-auto leading-relaxed">
              Identify technical leaks in your paid acquisition channels and organic impressions. Takes 90 seconds to compile diagnostic scores.
            </p>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-20 px-6 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {benefits.map((b, idx) => (
            <div key={idx} className="bg-white border border-zinc-200 p-6 flex gap-4">
              <CheckCircle size={18} className="text-coral shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="font-display font-bold text-sm sm:text-base text-black">{b.title}</h3>
                <p className="text-xs text-zinc-550 leading-relaxed font-sans">{b.desc}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Qualification Section */}
        <section className="bg-zinc-100 py-16 px-6 border-t border-zinc-200">
          <div className="max-w-4xl mx-auto bg-white border border-zinc-200 p-8 sm:p-10 space-y-6 shadow-sm text-left">
            <div className="border-b border-zinc-100 pb-3">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">Client Qualification Framework</span>
              <h2 className="font-display font-bold text-2xl text-black mt-1 font-extrabold">Who We Work With</h2>
              <p className="text-xs text-zinc-500 font-sans mt-0.5">We are selective with our operating partnerships to guarantee execution quality.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              <div className="space-y-3">
                <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-wider block font-bold">We are best suited for businesses that:</span>
                <ul className="space-y-2.5 font-sans text-xs text-zinc-700">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold shrink-0">✓</span>
                    <span>Want long-term growth (Minimum 3-Month commitment)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold shrink-0">✓</span>
                    <span>Value strategy and compounding assets over shortcuts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold shrink-0">✓</span>
                    <span>Are ready to actively invest in scalable digital systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold shrink-0">✓</span>
                    <span>Understand growth requires testing, tracking, and optimization</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3 border-t sm:border-t-0 sm:border-l border-zinc-100 pt-6 sm:pt-0 sm:pl-8">
                <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-wider block font-bold">Not ideal for:</span>
                <ul className="space-y-2.5 font-sans text-xs text-zinc-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>One-off content deliverables projects (we don't sell reels in a vacuum)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>Businesses seeking overnight spikes or instant results</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>Price-shopping engagements looking for cheap templates</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold shrink-0">✕</span>
                    <span>High-revision, low-value, transactional client-vendor models</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Audit Section */}
        <section className="bg-zinc-50 py-12 border-y border-zinc-200">
          <InteractiveAudit onBookCall={handleBookSession} />
        </section>

        {/* FAQs */}
        <section className="py-20 px-6 max-w-3xl mx-auto space-y-12">
          <h2 className="font-display font-black text-2xl text-black font-extrabold text-center">Audit FAQs</h2>
          <div className="space-y-4 text-left">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white border border-zinc-200">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex justify-between items-center gap-4 cursor-pointer border-0 bg-transparent"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-black">{faq.q}</span>
                    <ChevronDown size={18} className={`text-zinc-500 transition-transform ${isOpen ? "rotate-180 text-coral" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-left border-t border-zinc-100 pt-3 animate-in fade-in duration-200">
                      <p className="font-sans text-xs sm:text-sm text-zinc-650 leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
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
