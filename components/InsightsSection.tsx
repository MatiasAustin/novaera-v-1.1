"use client";

import React from "react";
import { BlogArticle } from "../lib/types";
import { ArrowLeft, Clock, Calendar, ArrowRight } from "lucide-react";

interface InsightsSectionProps {
  article: BlogArticle;
  onBack: () => void;
  onBookCall: () => void;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({
  article,
  onBack,
  onBookCall,
}) => {
  const paragraphs = Array.isArray(article.content) 
    ? article.content 
    : (article.content || "").split("\n\n");

  return (
    <div id={`articles-reader-${article.id}`} className="max-w-3xl mx-auto py-12 px-6">
      <button
        onClick={onBack}
        id="back-to-insights-list"
        className="group mb-12 font-mono text-xs tracking-widest uppercase text-zinc-500 hover:text-black transition-colors inline-flex items-center gap-2 cursor-pointer"
      >
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        <span>Back to Insights</span>
      </button>

      {/* Editorial Header */}
      <div className="space-y-6 pb-8 border-b border-zinc-200">
        <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold block">
          {article.category}
        </span>
        
        <h2 className="font-display font-extrabold text-[#000] text-4xl sm:text-5xl leading-tight tracking-tight text-left">
          {article.title}
        </h2>

        <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
          <span className="flex items-center gap-1">
            <Calendar size={13} />
            {article.date}
          </span>
          <span className="w-1.5 h-1.5 bg-zinc-200 rounded-full" />
          <span className="flex items-center gap-1">
            <Clock size={13} />
            {article.readTime}
          </span>
          <span className="w-1.5 h-1.5 bg-zinc-200 rounded-full" />
          <span className="text-zinc-650 font-medium">By {article.author || "NOVAERA Editorial"}</span>
        </div>
      </div>

      {/* Spacious readable body */}
      <div className="py-10 space-y-6 text-left">
        <p className="font-sans text-lg sm:text-xl text-zinc-800 font-semibold leading-relaxed">
          {article.summary}
        </p>

        <div className="space-y-6 pt-4">
          {paragraphs.map((paragraph, idx) => {
            const isListItemStr = paragraph.match(/^\d\.\s/) || paragraph.startsWith("First:") || paragraph.startsWith("Second:") || paragraph.startsWith("Third:") || paragraph.startsWith("1.") || paragraph.startsWith("2.") || paragraph.startsWith("3.");
            const textBgClass = isListItemStr ? "bg-zinc-50 p-5 border-l-2 border-black font-semibold text-zinc-800 font-sans" : "text-zinc-700 leading-relaxed font-sans";

            return (
              <p 
                key={idx} 
                className={`text-base sm:text-lg ${textBgClass}`}
              >
                {paragraph}
              </p>
            );
          })}
        </div>
      </div>

      {/* Strategic Call Out */}
      <div className="mt-14 p-8 bg-zinc-900 text-white rounded-none space-y-5 text-left shadow-md">
        <span className="font-mono text-[9px] text-zinc-400 tracking-widest uppercase">
          NOVAERA CONVERTIBILITY CHECK
        </span>
        <h4 className="font-display font-bold text-xl text-white">
          Is your business infrastructure healthy enough to support scale?
        </h4>
        <p className="font-sans text-sm text-zinc-450 leading-relaxed">
          We build growth systems that combine Brand Visibility, Customer Acquisition, and Digital Infrastructure into an integrated powerhouse. Book a free growth audit or physical consultative session.
        </p>
        <button
          onClick={onBookCall}
          className="bg-white hover:bg-zinc-100 text-black font-mono text-xs tracking-widest uppercase font-bold py-3 px-6 transition-all inline-flex items-center gap-2 cursor-pointer rounded-none"
        >
          <span>BOOK A STRATEGY DIAL</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
};
