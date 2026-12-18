"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle, Sparkles, TrendingUp, Layers } from "lucide-react";

interface HeroSectionProps {
  onBookCall: () => void;
  onViewCaseStudies: () => void;
  config?: {
    heroHeadline?: string;
    heroCopy?: string;
    ctaText1?: string;
    ctaText2?: string;
    featuredMetrics?: Array<{ value: string; label: string }>;
  };
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookCall,
  onViewCaseStudies,
  config,
}) => {
  const floatingTags = [
    { text: "Brand Visibility", category: "visibility", icon: Sparkles, delay: 0.1, x: "12%", y: "15%" },
    { text: "Customer Acquisition", category: "acquisition", icon: TrendingUp, delay: 0.2, x: "55%", y: "22%" },
    { text: "Creator Systems", category: "creator", icon: Sparkles, delay: 0.25, x: "78%", y: "30%" },
    { text: "KOL Campaigns", category: "creator", icon: CheckCircle, delay: 0.35, x: "82%", y: "60%" },
    { text: "Digital Infrastructure", category: "infrastructure", icon: Layers, delay: 0.3, x: "20%", y: "45%" },
    { text: "Meta Ads", category: "acquisition", icon: CheckCircle, delay: 0.4, x: "65%", y: "52%" },
    { text: "Websites", category: "infrastructure", icon: CheckCircle, delay: 0.5, x: "10%", y: "72%" },
    { text: "Automation", category: "infrastructure", icon: CheckCircle, delay: 0.6, x: "42%", y: "62%" },
    { text: "CRM Systems", category: "infrastructure", icon: CheckCircle, delay: 0.7, x: "70%", y: "78%" },
    { text: "AI Systems", category: "visibility", icon: Sparkles, delay: 0.8, x: "50%", y: "38%" },
    { text: "Lead Generation", category: "acquisition", icon: TrendingUp, delay: 0.9, x: "32%", y: "28%" },
  ];

  return (
    <section 
      id="hero-section" 
      className="relative bg-brand-bg-light pt-14 pb-24 md:py-32 px-6 overflow-hidden border-b border-zinc-200/50"
    >
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 select-none">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" className="w-full h-full">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#000000" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <path d="M-100,200 Q300,50 700,450 T1500,200" fill="none" stroke="#222" strokeWidth="0.75" strokeDasharray="3 3" />
          <path d="M-200,400 Q400,150 900,600 T1900,300" fill="none" stroke="#000" strokeWidth="1" />
          <path d="M0,600 Q600,300 1100,750 T2100,500" fill="none" stroke="#000" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:items-start items-center relative z-10">
        <div id="hero-left-content" className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.div
             initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span className="w-2 h-2 bg-coral rounded-full animate-pulse" />
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-coral font-bold">
              YOUR BRAND'S NEXT ERA
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-black leading-[0.95] tracking-tight text-5xl sm:text-7xl xl:text-8xl mb-8 font-extrabold animate-in fade-in"
          >
            {config?.heroHeadline ? (
              <span>{config.heroHeadline}</span>
            ) : (
              <>
                Growth Systems <br />
                <span className="font-light italic text-coral">For Modern</span>{" "}
                Brands
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-lg sm:text-xl text-zinc-700 font-normal leading-relaxed max-w-2xl mb-4"
          >
            {config?.heroCopy || "NOVAERA helps modern businesses build visibility, acquire customers, and grow through creative, digital and performance systems."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="border-l-2 border-coral pl-4 py-1 mb-10"
          >
            <p className="font-sans text-sm text-zinc-500 font-medium tracking-wide">
              Serving Singapore, Indonesia & regional growth brands across consumer, F&B, lifestyle, and modern services.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              id="hero-primary-cta"
              onClick={onBookCall}
              className="bg-[#0A0A0A] hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-4.5 px-9 transition-all duration-300 transform rounded-full text-center inline-flex items-center justify-center gap-2.5 cursor-pointer shadow-md hover:shadow-lg hover:scale-[1.02] border-0"
            >
              <span>{config?.ctaText1 || "BOOK A STRATEGY CALL"}</span>
              <ArrowRight size={14} />
            </button>
            
            <Link
              id="hero-secondary-cta"
              href="/pricing"
              className="bg-white hover:bg-zinc-50 text-black border border-black hover:border-coral hover:text-coral font-mono text-xs tracking-widest uppercase font-bold py-4.5 px-9 transition-all duration-300 rounded-full text-center inline-flex items-center justify-center gap-2 cursor-pointer transform hover:scale-[1.02]"
            >
              <span>{config?.ctaText2 || "VIEW PRICING & SERVICES"}</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-14 pt-8 border-t border-zinc-200/80 w-full grid grid-cols-3 gap-6 text-left"
          >
            {(config?.featuredMetrics || [
              { value: "+245%", label: "Average Organic Reach" },
              { value: "3.8x", label: "Campaign ROAS" },
              { value: "127 Leads", label: "Direct Bookings Index" }
            ]).map((metric, mIdx) => (
              <div key={mIdx}>
                <div className="font-display font-bold text-2xl text-coral sm:text-3xl font-extrabold">{metric.value}</div>
                <div className="font-mono text-[9px] tracking-widest text-[#0A0A0A] uppercase mt-1 font-semibold">{metric.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <div 
          id="hero-right-visual" 
          className="lg:col-span-5 h-[380px] sm:h-[480px] lg:h-[540px] relative bg-white border border-zinc-200/80 p-8 flex items-center justify-center overflow-hidden shadow-sm ring-4 ring-zinc-100 coral-glow text-left"
        >
          <div className="absolute w-72 h-72 bg-coral/5 rounded-full filter blur-3xl pointer-events-none select-none" />

          <div className="absolute inset-x-0 top-0 p-4 border-b border-zinc-100 flex justify-between items-center font-mono text-[9px] text-zinc-400 tracking-wider">
            <span>NOVAERA WORKFLOW DIAGRAM</span>
            <span className="text-coral flex items-center gap-1.5 font-bold">
              <span className="w-1.5 h-1.5 bg-coral rounded-full animate-ping inline-block" />
              INTEGRATED SYSTEM ACTIVE
            </span>
          </div>

          <div className="absolute inset-0 flex items-center justify-center opacity-70 select-none">
            <svg width="260" height="260" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="90" stroke="#EAEAEA" strokeWidth="1" />
              <circle cx="100" cy="100" r="60" stroke="#0A0A0A" strokeWidth="0.5" strokeDasharray="3 3" />
              <circle cx="100" cy="100" r="30" stroke="#F26A55" strokeWidth="1.2" />
              
              <path d="M 35,165 Q 100,100 165,35" stroke="#F26A55" strokeWidth="1" strokeDasharray="3 3" />
              <path d="M 35,165 L 100,100" stroke="#0A0A0A" strokeWidth="0.5" />
              <path d="M 165,35 L 150,37" stroke="#F26A55" strokeWidth="1" />
              <path d="M 165,35 L 163,50" stroke="#F26A55" strokeWidth="1" />
              
              <circle cx="100" cy="100" r="4.5" fill="#F26A55" />
              <circle cx="165" cy="35" r="3.5" fill="#F26A55" />
              <circle cx="35" cy="165" r="3.5" fill="#0A0A0A" />
              <circle cx="100" cy="10" r="3" fill="#0A0A0A" />
              <circle cx="100" cy="190" r="3" fill="#EAEAEA" />
              <circle cx="10" cy="100" r="3" fill="#EAEAEA" />
              <circle cx="190" cy="100" r="3" fill="#F26A55" />
              
              <line x1="100" y1="10" x2="100" y2="190" stroke="#EAEAEA" strokeWidth="0.25" />
              <line x1="10" y1="100" x2="190" y2="100" stroke="#EAEAEA" strokeWidth="0.25" />
            </svg>
          </div>

          <div className="absolute inset-0 w-full h-full p-4 pointer-events-auto">
            {floatingTags.map((tag, index) => {
              const IconComp = tag.icon;
              const colorClass = 
                tag.category === "visibility" 
                  ? "bg-zinc-50 border-zinc-200/80 text-black shadow-xs hover:border-coral duration-300" 
                  : tag.category === "acquisition"
                  ? "bg-black text-white border-zinc-900 shadow-sm hover:border-coral duration-300"
                  : tag.category === "creator"
                  ? "bg-coral/10 text-coral border-coral/30 shadow-xs hover:bg-coral hover:text-white duration-300 font-bold"
                  : "bg-white border-zinc-200 text-zinc-800 shadow-xs hover:border-coral duration-300";

              return (
                <motion.div
                  key={index}
                  style={{ left: tag.x, top: tag.y }}
                  className={`absolute p-2 sm:p-2.5 sm:px-3.5 border flex items-center gap-2 transition-all cursor-pointer font-mono text-[9px] sm:text-[10px] tracking-wider uppercase font-semibold ${colorClass} rounded-none`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ 
                    scale: 1, 
                    opacity: 1,
                    y: [0, -6, 0]
                  }}
                  transition={{ 
                    scale: { duration: 0.4, delay: tag.delay },
                    opacity: { duration: 0.4, delay: tag.delay },
                    y: { 
                      duration: 3 + (index % 3), 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: tag.delay 
                    }
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    borderColor: "#F26A55",
                    boxShadow: "0 0 15px rgba(242, 106, 85, 0.2)",
                    transition: { duration: 0.2 } 
                  }}
                >
                  <IconComp size={11} className={tag.category === "acquisition" || tag.category === "creator" ? "text-coral" : "text-black"} />
                  <span>{tag.text}</span>
                </motion.div>
              );
            })}
          </div>

          <div className="absolute inset-x-0 bottom-0 p-4 border-t border-zinc-100 flex justify-between items-center font-mono text-[9px] text-zinc-400">
            <span>REVENUE ENGINE S.04</span>
            <span>INTENT ENGINE EN-2026</span>
          </div>
        </div>
      </div>
    </section>
  );
};
