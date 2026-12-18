"use client";

import React, { useState } from "react";
import { CaseStudy } from "../lib/types";
import { VisualExhibitsGallery } from "./VisualExhibitsGallery";
import {
  X,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Layers,
  CheckCircle,
  MapPin,
  Clock,
  Building2,
  Quote,
  ArrowUpRight,
} from "lucide-react";

interface CaseStudyDetailProps {
  caseStudy: CaseStudy;
  onClose?: () => void;
  onBookCall: () => void;
  isStandalonePage?: boolean;
}

export const CaseStudyDetail: React.FC<CaseStudyDetailProps> = ({
  caseStudy,
  onClose,
  onBookCall,
  isStandalonePage = false,
}) => {
  const gallery =
    caseStudy.galleryImages && caseStudy.galleryImages.length > 0
      ? caseStudy.galleryImages
      : [caseStudy.imageUrl].filter(Boolean);
  const [activeImage, setActiveImage] = useState(gallery[0] || caseStudy.imageUrl);

  return (
    <div
      id={`casestudy-detail-${caseStudy.id}`}
      className={`bg-white border border-zinc-200 ${
        isStandalonePage ? "shadow-sm" : "shadow-2xl"
      } max-w-5xl w-full relative mx-auto text-left`}
    >
      {onClose && !isStandalonePage && (
        <button
          onClick={onClose}
          id="close-casestudy-detail"
          aria-label="Close case study"
          className="absolute top-4 right-4 z-20 bg-black/90 text-white hover:bg-coral p-2.5 rounded-none cursor-pointer transition-colors border-0"
        >
          <X size={16} />
        </button>
      )}

      {/* Hero Image Header with Executive Overlay */}
      <div className="relative h-[300px] sm:h-[420px] overflow-hidden bg-zinc-900">
        <img
          src={activeImage || caseStudy.imageUrl}
          alt={caseStudy.title}
          className="w-full h-full object-cover transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

        {/* Top-left Metadata Badges */}
        <div className="absolute top-5 left-5 sm:left-8 flex flex-wrap gap-2 z-10 pr-14">
          <span className="bg-coral text-white font-mono text-[9px] tracking-widest uppercase font-bold px-2.5 py-1">
            {caseStudy.category}
          </span>
          {caseStudy.industry && (
            <span className="bg-black/70 backdrop-blur-xs text-white font-mono text-[9px] tracking-widest uppercase font-bold px-2.5 py-1 inline-flex items-center gap-1">
              <Building2 size={10} />
              {caseStudy.industry}
            </span>
          )}
          {caseStudy.market && (
            <span className="bg-black/70 backdrop-blur-xs text-white font-mono text-[9px] tracking-widest uppercase font-bold px-2.5 py-1 inline-flex items-center gap-1">
              <MapPin size={10} />
              {caseStudy.market}
            </span>
          )}
          {caseStudy.timeline && (
            <span className="bg-black/70 backdrop-blur-xs text-white font-mono text-[9px] tracking-widest uppercase font-bold px-2.5 py-1 inline-flex items-center gap-1">
              <Clock size={10} />
              {caseStudy.timeline}
            </span>
          )}
        </div>

        {/* Bottom Hero Title + Primary Metric */}
        <div className="absolute bottom-0 left-0 p-6 sm:p-10 w-full text-white flex flex-col sm:flex-row sm:items-end justify-between gap-6 z-10">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold block">
              CLIENT CASE STUDY • {caseStudy.client}
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight">
              {caseStudy.title}
            </h3>
          </div>

          <div className="bg-black/90 backdrop-blur-xs text-white border-l-2 border-coral p-4 sm:p-5 text-center flex flex-col justify-center min-w-[160px] shadow-lg shrink-0">
            <span className="font-display font-black text-3xl sm:text-4xl text-coral leading-none">
              {caseStudy.metric}
            </span>
            <span className="font-mono text-[9px] text-zinc-300 uppercase tracking-widest mt-1.5 font-bold">
              {caseStudy.metricLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Gallery Thumbnail Switcher (if multiple visuals) */}
      {gallery.length > 1 && (
        <div className="bg-zinc-950 px-6 sm:px-10 py-3 flex items-center justify-between gap-4 border-b border-zinc-800">
          <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 font-bold">
            VISUAL PROOF GALLERY ({gallery.length} ASSETS)
          </span>
          <div className="flex gap-2">
            {gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImage(imgUrl)}
                className={`relative w-16 h-10 overflow-hidden border-2 transition-all cursor-pointer p-0 ${
                  activeImage === imgUrl
                    ? "border-coral opacity-100 scale-105"
                    : "border-zinc-700 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={imgUrl} alt={`Asset ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hero Data Density: Executive KPI Bar */}
      {caseStudy.kpiHighlights && caseStudy.kpiHighlights.length > 0 && (
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-zinc-200 bg-zinc-50 divide-y lg:divide-y-0 divide-x divide-zinc-200">
          {caseStudy.kpiHighlights.map((kpi, idx) => (
            <div key={idx} className="p-5 sm:p-6 space-y-1">
              <div className="font-display font-black text-2xl sm:text-3xl text-black tracking-tight">
                {kpi.value}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-coral font-bold">
                {kpi.label}
              </div>
              {kpi.context && (
                <div className="font-sans text-[11px] text-zinc-500 leading-snug">
                  {kpi.context}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Main Content Body */}
      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 text-left">
        {/* Left Narrative Column */}
        <div className="lg:col-span-7 space-y-8">
          {/* Executive Summary */}
          {caseStudy.summary && (
            <div className="space-y-2">
              <h4 className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase font-bold">
                01 / EXECUTIVE SUMMARY
              </h4>
              <p className="font-sans text-base text-zinc-900 font-medium leading-relaxed">
                {caseStudy.summary}
              </p>
            </div>
          )}

          {/* The Challenge */}
          <div className="space-y-3">
            <h4 className="font-mono text-[11px] tracking-widest text-zinc-900 border-l-2 border-coral pl-2.5 uppercase font-black">
              02 / THE DIAGNOSTIC CHALLENGE
            </h4>
            <p className="font-sans text-sm text-zinc-700 leading-relaxed">
              {caseStudy.challenge}
            </p>
          </div>

          {/* Before vs After Comparison Table */}
          {caseStudy.beforeAfter && caseStudy.beforeAfter.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] tracking-widest text-zinc-900 border-l-2 border-coral pl-2.5 uppercase font-black">
                03 / BEFORE VS. AFTER TRANSFORMATION
              </h4>
              <div className="border border-zinc-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-900 text-white font-mono text-[9px] uppercase tracking-widest">
                      <th className="py-2.5 px-3.5">Metric</th>
                      <th className="py-2.5 px-3.5">Before</th>
                      <th className="py-2.5 px-3.5">After NOVAERA</th>
                      <th className="py-2.5 px-3.5 text-right">Impact</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 font-sans text-xs">
                    {caseStudy.beforeAfter.map((row, idx) => (
                      <tr key={idx} className="bg-white hover:bg-zinc-50">
                        <td className="py-3 px-3.5 font-semibold text-zinc-900">{row.metric}</td>
                        <td className="py-3 px-3.5 text-zinc-500 font-mono">{row.before}</td>
                        <td className="py-3 px-3.5 font-bold text-black font-mono">{row.after}</td>
                        <td className="py-3 px-3.5 text-right">
                          <span className="inline-block bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono text-[10px] font-bold px-2 py-0.5">
                            {row.delta}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Execution Roadmap */}
          {caseStudy.executionPhases && caseStudy.executionPhases.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] tracking-widest text-zinc-900 border-l-2 border-coral pl-2.5 uppercase font-black">
                04 / EXECUTION ROADMAP
              </h4>
              <div className="space-y-3">
                {caseStudy.executionPhases.map((item, idx) => (
                  <div key={idx} className="border border-zinc-200 bg-zinc-50/70 p-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-black">
                        {item.phase}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-wider bg-black text-white px-2 py-0.5 font-bold">
                        {item.duration}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-zinc-650 leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Verified Outcomes */}
          <div className="space-y-3">
            <h4 className="font-mono text-[11px] tracking-widest text-zinc-900 border-l-2 border-coral pl-2.5 uppercase font-black">
              05 / VERIFIED BUSINESS OUTCOMES
            </h4>
            <ul className="space-y-2.5">
              {(caseStudy.results || []).map((r, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-800">
                  <CheckCircle size={15} className="text-coral shrink-0 mt-0.5" />
                  <span className="font-sans leading-normal font-medium">{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Testimonial Quote */}
          {caseStudy.testimonial && caseStudy.testimonial.quote && (
            <div className="bg-zinc-950 text-white p-6 border-l-4 border-coral space-y-4">
              <Quote size={20} className="text-coral opacity-80" />
              <p className="font-sans text-sm sm:text-base text-zinc-100 leading-relaxed italic">
                &ldquo;{caseStudy.testimonial.quote}&rdquo;
              </p>
              <div className="pt-2 border-t border-zinc-800 flex items-center justify-between">
                <div>
                  <div className="font-display font-bold text-sm text-white">
                    {caseStudy.testimonial.author}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {caseStudy.testimonial.role}
                  </div>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-coral font-bold">
                  VERIFIED CLIENT
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Growth Infrastructure Architecture */}
        <div className="lg:col-span-5 space-y-6">
          {/* Engagement Scope Pills */}
          {caseStudy.engagementScope && caseStudy.engagementScope.length > 0 && (
            <div className="bg-white border border-zinc-200 p-5 space-y-3">
              <h4 className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase font-bold">
                ENGAGEMENT SCOPE
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {caseStudy.engagementScope.map((scope, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[10px] bg-zinc-100 text-zinc-800 border border-zinc-200 px-2.5 py-1 font-semibold"
                  >
                    {scope}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 3-Pillar Architecture */}
          <div className="bg-zinc-50 p-6 border border-zinc-200/80 space-y-6">
            <h4 className="font-mono text-[11px] tracking-widest text-zinc-900 border-l-2 border-coral pl-2.5 uppercase font-black">
              GROWTH SYSTEM ARCHITECTURE
            </h4>

            {/* Visibility Deployment */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-900">
                <Sparkles size={14} className="text-coral" />
                <span className="font-mono text-[10px] tracking-wider uppercase font-bold">
                  01. Brand Visibility
                </span>
              </div>
              <ul className="pl-3.5 border-l-2 border-zinc-300 space-y-2">
                {(caseStudy.systemBuilt?.visibility || []).length > 0 ? (
                  caseStudy.systemBuilt.visibility.map((v, i) => (
                    <li key={i} className="text-xs text-zinc-700 leading-relaxed font-sans">
                      {v}
                    </li>
                  ))
                ) : (
                  <li className="text-xs text-zinc-400 italic font-sans">
                    Leveraged existing brand identity assets
                  </li>
                )}
              </ul>
            </div>

            {/* Acquisition Deployment */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-900">
                <TrendingUp size={14} className="text-coral" />
                <span className="font-mono text-[10px] tracking-wider uppercase font-bold">
                  02. Customer Acquisition
                </span>
              </div>
              <ul className="pl-3.5 border-l-2 border-zinc-300 space-y-2">
                {(caseStudy.systemBuilt?.acquisition || []).length > 0 ? (
                  caseStudy.systemBuilt.acquisition.map((a, i) => (
                    <li key={i} className="text-xs text-zinc-700 leading-relaxed font-sans">
                      {a}
                    </li>
                  ))
                ) : (
                  <li className="text-xs text-zinc-400 italic font-sans">
                    Organic inbound conversion pipeline
                  </li>
                )}
              </ul>
            </div>

            {/* Infrastructure Deployment */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-zinc-900">
                <Layers size={14} className="text-coral" />
                <span className="font-mono text-[10px] tracking-wider uppercase font-bold">
                  03. Digital Infrastructure
                </span>
              </div>
              <ul className="pl-3.5 border-l-2 border-zinc-300 space-y-2">
                {(caseStudy.systemBuilt?.infrastructure || []).length > 0 ? (
                  caseStudy.systemBuilt.infrastructure.map((inf, i) => (
                    <li key={i} className="text-xs text-zinc-700 leading-relaxed font-sans">
                      {inf}
                    </li>
                  ))
                ) : (
                  <li className="text-xs text-zinc-400 italic font-sans">
                    Leveraged existing legacy CRM pipeline
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Inline Sidebar Conversion Card */}
          <div className="bg-black text-white p-6 space-y-4 border-t-2 border-coral">
            <span className="font-mono text-[9px] uppercase tracking-widest text-coral font-bold">
              REPLICATE THIS ARCHITECTURE
            </span>
            <h5 className="font-display font-bold text-lg leading-snug">
              Want a diagnostic blueprint tailored to your unit economics?
            </h5>
            <p className="font-sans text-xs text-zinc-400 leading-relaxed">
              We audit your current acquisition funnel, conversion bottlenecks, and digital stack in a 20-minute strategy call.
            </p>
            <button
              onClick={onBookCall}
              className="w-full bg-coral hover:bg-white hover:text-black text-white font-mono text-[10px] tracking-widest uppercase font-bold py-3 px-4 transition-colors cursor-pointer border-0 inline-flex items-center justify-center gap-2"
            >
              <span>BOOK DIAGNOSTIC CALL</span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Full Multi-Discipline Visual Exhibits Showcase */}
      {((caseStudy.visualExhibits && caseStudy.visualExhibits.length > 0) ||
        (caseStudy.galleryImages && caseStudy.galleryImages.length > 0)) && (
        <div className="p-6 sm:p-10 border-t border-zinc-200 bg-zinc-50/70">
          <VisualExhibitsGallery
            exhibits={caseStudy.visualExhibits}
            fallbackUrls={caseStudy.galleryImages}
            carouselSlides={caseStudy.carouselSlides}
            projectName={caseStudy.client}
            compact
          />
        </div>
      )}

      {/* Bottom Footer CTA */}
      <div className="bg-zinc-100 p-6 sm:px-10 border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-zinc-700 text-center sm:text-left font-medium">
          Ready to install a measurable growth system engineered around your business goals?
        </p>

        <button
          onClick={onBookCall}
          className="group relative bg-[#0A0A0A] hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-7 rounded-full transition-all duration-300 inline-flex items-center gap-2.5 cursor-pointer shadow-md border-0"
        >
          <span>DEPLOY A GROWTH SYSTEM</span>
          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-200" />
        </button>
      </div>
    </div>
  );
};
