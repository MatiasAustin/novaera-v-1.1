import React from "react";
import Link from "next/link";
import { TopBar } from "../components/TopBar";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { AlertCircle, ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar />
      <Navigation />

      <main className="grow flex items-center justify-center py-24 px-6 overflow-hidden relative">
        {/* Graph background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-10 select-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid404" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#000" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid404)" />
          </svg>
        </div>

        <div className="max-w-md w-full bg-white border border-zinc-200/80 p-8 sm:p-12 text-center shadow-lg relative z-10 space-y-6">
          <AlertCircle size={44} className="mx-auto text-coral animate-pulse" />
          
          <div className="space-y-2">
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block font-bold">ERROR CODE 404</span>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-black font-extrabold tracking-tight">Coordinates Lost</h1>
            <p className="text-xs text-zinc-550 leading-relaxed font-sans">
              The page you are looking for has been relocated or does not exist within our digital database mapping indexes.
            </p>
          </div>

          <div className="pt-4">
            <Link
              href="/"
              className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-6 rounded-full inline-flex items-center justify-center gap-2 border-0 transition-transform hover:scale-[1.02] cursor-pointer"
            >
              <span>RETURN TO MAIN PORTAL</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
