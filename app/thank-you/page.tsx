"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { TopBar } from "../../components/TopBar";
import { Navigation } from "../../components/Navigation";
import { Footer } from "../../components/Footer";
import { Check, ArrowRight, ShieldCheck, Calendar } from "lucide-react";
import { BookingCalendar } from "../../components/BookingCalendar";

export default function ThankYouPage() {
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    // Fire beautiful premium confetti cascade on page load
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#F26A55", "#FF7C68", "#0A0A0A"]
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#F26A55", "#FF7C68", "#0A0A0A"]
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    // Fire Google Analytics Conversion Events if available
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "conversion", {
        send_to: "AW-XXXX/XXXXXX",
        value: 1.0,
        currency: "SGD"
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingOpen(true)} />
      <Navigation />

      <main className="grow flex items-center justify-center py-20 px-6">
        <div className="max-w-xl w-full bg-white border border-zinc-200/80 p-8 sm:p-12 text-center shadow-lg relative rounded-none space-y-8 animate-in zoom-in duration-300">
          
          <div className="w-16 h-16 bg-coral text-white rounded-full flex items-center justify-center mx-auto shadow-md">
            <Check size={28} />
          </div>

          <div className="space-y-3">
            <span className="font-mono text-[9px] text-coral tracking-widest uppercase font-bold block">
              SUBMISSION SECURED
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-black font-extrabold tracking-tight">
              Parameters Catalogued
            </h1>
            <p className="text-sm text-zinc-650 leading-relaxed font-sans max-w-sm mx-auto">
              Your details have been successfully written to our CRM pipeline ledger. A systems coordinator will review your brand's digital channels.
            </p>
          </div>

          {/* Secure indicator */}
          <div className="bg-zinc-50 border border-zinc-150 p-4 flex items-center gap-3.5 text-left rounded-none font-sans text-xs text-zinc-600 max-w-sm mx-auto">
            <ShieldCheck size={20} className="text-emerald-500 shrink-0" />
            <div>
              <strong className="text-black font-bold block">SSL Verified Connection</strong>
              <span className="text-[11px] text-zinc-450">Session credentials and parameters are encrypted to prevent public indexes leaks.</span>
            </div>
          </div>

          {/* Booking call overlay trigger */}
          <div className="pt-4 space-y-4">
            <button
              onClick={() => setBookingOpen(true)}
              className="w-full bg-[#0A0A0A] hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full border-0 transition-transform hover:scale-[1.01] cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <Calendar size={14} className="text-coral" />
              <span>SCHEDULE STRATEGY CONVERGE</span>
            </button>

            <Link
              href="/"
              className="text-xs font-mono text-zinc-500 hover:text-black uppercase tracking-wider block transition-colors border-b border-zinc-200 pb-1 w-fit mx-auto"
            >
              Return to main portal
            </Link>
          </div>

        </div>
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
