"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { TopBar } from "../../../components/TopBar";
import { Navigation } from "../../../components/Navigation";
import { Footer } from "../../../components/Footer";
import { BookingCalendar } from "../../../components/BookingCalendar";
import {
  ArrowLeft,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  Layers,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import { dbStore } from "../../../lib/db";
import { PortfolioItem } from "../../../lib/types";
import { VisualExhibitsGallery } from "../../../components/VisualExhibitsGallery";

export default function PortfolioDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [project, setProject] = useState<PortfolioItem | null>(null);
  const [related, setRelated] = useState<PortfolioItem[]>([]);
  const slug = params?.slug as string;

  useEffect(() => {
    const load = () => {
      const allItems: PortfolioItem[] = dbStore.getContent("portfolio");
      const current = allItems.find((item) => item.slug === slug || item.id === slug);

      if (current) {
        setProject(current);
        const otherItems = allItems.filter(
          (item) => item.id !== current.id && (!item.status || item.status === "Published")
        );
        setRelated(otherItems.slice(0, 2));
      }
    };
    load();
    window.addEventListener("db_synced", load);
    return () => window.removeEventListener("db_synced", load);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans">
        <TopBar onCallToAction={() => setBookingOpen(true)} />
        <Navigation />
        <div className="grow flex flex-col items-center justify-center p-6 text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-450">
            Project entry not found
          </p>
          <button
            onClick={() => router.push("/portfolio")}
            className="font-mono text-xs tracking-widest text-coral uppercase font-bold border-b border-coral pb-0.5 bg-transparent border-0 cursor-pointer"
          >
            Return to gallery
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const gallery =
    project.mediaUrls && project.mediaUrls.length > 0 ? project.mediaUrls : [project.imageUrl];

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingOpen(true)} />
      <Navigation />

      <main className="grow">
        {/* Back button */}
        <div className="max-w-6xl mx-auto px-6 pt-10">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-zinc-500 hover:text-black transition-colors"
          >
            <ArrowLeft size={12} />
            <span>Back to portfolio gallery</span>
          </Link>
        </div>

        {/* Hero Section */}
        <section className="py-10 px-6 max-w-6xl mx-auto text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider font-bold">
                <span className="bg-black text-white px-2.5 py-1">{project.category}</span>
                <span className="bg-coral text-white px-2.5 py-1">{project.industry}</span>
                {project.market && (
                  <span className="text-zinc-500 pl-1">• {project.market}</span>
                )}
              </div>
              <h1 className="font-display font-black text-black text-3xl sm:text-5xl tracking-tight leading-tight">
                {project.name}
              </h1>
              <p className="font-sans text-base sm:text-lg text-zinc-700 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Project Metadata Box */}
            <div className="lg:col-span-4 bg-white border border-zinc-200 p-6 sm:p-7 space-y-5 text-left">
              <h3 className="font-mono text-[10px] tracking-widest text-black uppercase font-bold border-b border-zinc-200 pb-3">
                PROJECT SPECIFICATIONS
              </h3>
              <div className="space-y-3.5 font-mono text-[10px] uppercase">
                {project.client && (
                  <div className="flex justify-between items-center border-b border-zinc-100 pb-2.5 gap-3">
                    <span className="text-zinc-400">CLIENT</span>
                    <span className="text-black font-bold text-right">{project.client}</span>
                  </div>
                )}
                <div className="flex justify-between items-center border-b border-zinc-100 pb-2.5">
                  <span className="text-zinc-400">CATEGORY</span>
                  <span className="text-black font-semibold">{project.category}</span>
                </div>
                <div className="flex justify-between items-center border-b border-zinc-100 pb-2.5">
                  <span className="text-zinc-400">INDUSTRY</span>
                  <span className="text-black font-semibold">{project.industry}</span>
                </div>
                {project.timeline && (
                  <div className="flex justify-between items-center border-b border-zinc-100 pb-2.5">
                    <span className="text-zinc-400">TIMELINE</span>
                    <span className="text-black font-semibold">{project.timeline}</span>
                  </div>
                )}
                {project.year && (
                  <div className="flex justify-between items-center border-b border-zinc-100 pb-2.5">
                    <span className="text-zinc-400">YEAR</span>
                    <span className="text-black font-semibold">{project.year}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">STATUS</span>
                  <span className="text-emerald-600 font-bold">DEPLOYED IN PRODUCTION</span>
                </div>
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-coral text-white font-mono text-[10px] uppercase tracking-widest font-bold py-3 px-4 transition-colors"
                >
                  <span>PREVIEW CONCEPT URL</span>
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Impact Metrics Bar */}
        {project.impactMetrics && project.impactMetrics.length > 0 && (
          <section className="px-6 max-w-6xl mx-auto pb-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 bg-black text-white border-t-2 border-coral divide-y lg:divide-y-0 divide-x divide-zinc-800">
              {project.impactMetrics.map((m, idx) => (
                <div key={idx} className="p-5 sm:p-6 text-left space-y-1">
                  <div className="font-display font-black text-2xl sm:text-3xl text-coral leading-none">
                    {m.value}
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-300 font-bold">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Full-Color Categorized Visual Exhibits Showcase */}
        <section className="px-6 max-w-6xl mx-auto py-6">
          <VisualExhibitsGallery
            exhibits={project.visualExhibits}
            fallbackUrls={gallery}
            carouselSlides={project.carouselSlides}
            projectName={project.name}
          />
        </section>

        {/* Detailed Architecture & Strategy Breakdown */}
        <section className="py-16 px-6 max-w-6xl mx-auto text-left border-y border-zinc-200 my-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* 01 Objectives */}
            <div className="bg-white border border-zinc-200 p-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center font-mono text-[10px] font-bold">
                  01
                </div>
                <h3 className="font-display font-bold text-lg text-black">
                  Commercial Objectives
                </h3>
              </div>
              <p className="font-sans text-sm text-zinc-700 leading-relaxed">
                {project.objectives}
              </p>
            </div>

            {/* 02 Creative Direction */}
            <div className="bg-white border border-zinc-200 p-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center font-mono text-[10px] font-bold">
                  02
                </div>
                <h3 className="font-display font-bold text-lg text-black flex items-center gap-2">
                  Creative Direction &amp; Concept
                  <Sparkles size={15} className="text-coral" />
                </h3>
              </div>
              <p className="font-sans text-sm text-zinc-700 leading-relaxed">
                {project.creativeDirection ||
                  "Engineered with a minimalist Swiss grid, high-contrast editorial typography, and clear conversion pathways designed for affluent decision-makers."}
              </p>
            </div>

            {/* 03 Deliverables & Stack */}
            <div className="bg-white border border-zinc-200 p-7 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center font-mono text-[10px] font-bold">
                  03
                </div>
                <h3 className="font-display font-bold text-lg text-black">
                  System Deliverables &amp; Stack
                </h3>
              </div>
              <ul className="space-y-2.5 font-sans text-sm text-zinc-700">
                {(project.deliverables || []).map((del, dIdx) => (
                  <li key={dIdx} className="flex gap-2.5 items-start">
                    <CheckCircle2 size={15} className="text-coral shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
              {project.techStack && project.techStack.length > 0 && (
                <div className="pt-4 border-t border-zinc-100 space-y-2">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-zinc-400 font-bold">
                    <Layers size={11} />
                    STACK &amp; CAPABILITIES
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="font-mono text-[10px] bg-zinc-100 border border-zinc-200 text-zinc-800 px-2.5 py-1 font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 04 Verified Results */}
            <div className="bg-white border border-zinc-200 p-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center font-mono text-[10px] font-bold">
                  04
                </div>
                <h3 className="font-display font-bold text-lg text-black">
                  Verified Business Impact
                </h3>
              </div>
              <ul className="space-y-3 font-sans text-sm text-zinc-800">
                {(project.results || []).map((res, rIdx) => (
                  <li key={rIdx} className="flex gap-2.5 items-start font-medium">
                    <TrendingUp size={15} className="text-coral shrink-0 mt-0.5" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="py-10 px-6 max-w-6xl mx-auto space-y-6 text-left">
            <h3 className="font-mono text-xs tracking-widest text-[#111] uppercase font-bold">
              MORE PORTFOLIO DEPLOYMENTS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/portfolio/${item.slug || item.id}`}
                  className="group block border border-zinc-200 bg-white hover:border-coral transition-colors duration-200 overflow-hidden"
                >
                  <div className="aspect-video overflow-hidden relative bg-zinc-100 border-b border-zinc-200/50">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-103 duration-500 transition-transform"
                    />
                  </div>
                  <div className="p-5 flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold block">
                        {item.category} • {item.industry}
                      </span>
                      <h4 className="font-display font-bold text-black text-base group-hover:text-coral transition-colors">
                        {item.name}
                      </h4>
                    </div>
                    <ArrowUpRight size={16} className="text-zinc-400 group-hover:text-coral shrink-0 mt-1" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Final Audit Book CTA */}
        <section className="bg-black text-white py-20 px-6 border-t-2 border-coral relative mt-12">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">
              SYSTEM INTEGRATION
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight">
              Ready to Build a Similar Growth System?
            </h2>
            <p className="text-zinc-400 font-sans text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Book a free diagnostic audit. We spend 20 minutes auditing your conversion leaks, brand positioning, and digital infrastructure.
            </p>
            <button
              onClick={() => setBookingOpen(true)}
              className="bg-coral hover:bg-white hover:text-black text-white font-mono text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full transition-colors cursor-pointer border-0"
            >
              BOOK FREE DIAGNOSTIC AUDIT →
            </button>
          </div>
        </section>
      </main>

      <Footer />

      {/* Booking Calendar Modal */}
      {bookingOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <BookingCalendar
              auditDetails={{ businessName: project.client || project.name }}
              onClose={() => setBookingOpen(false)}
              onSuccess={() => setBookingOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
