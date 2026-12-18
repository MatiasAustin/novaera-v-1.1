"use client";

import React, { useState } from "react";
import { VisualExhibit } from "@/lib/types";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

interface VisualExhibitsGalleryProps {
  exhibits?: VisualExhibit[];
  fallbackUrls?: string[];
  carouselSlides?: string[];
  projectName: string;
  compact?: boolean;
}

export function VisualExhibitsGallery({
  exhibits,
  fallbackUrls = [],
  carouselSlides = [],
  projectName,
  compact = false,
}: VisualExhibitsGalleryProps) {
  const normalizedExhibits: VisualExhibit[] =
    exhibits && exhibits.length > 0
      ? exhibits
      : fallbackUrls.filter(Boolean).map((url, idx) => ({
          url,
          category: "Deliverable",
          title: `${projectName} — Visual ${idx + 1}`,
          caption: "Production deliverable engineered by NOVAERA.",
        }));

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  if (normalizedExhibits.length === 0) return null;

  const categories = [
    "All",
    ...Array.from(new Set(normalizedExhibits.map((e) => e.category))),
  ];

  const visibleExhibits =
    activeCategory === "All"
      ? normalizedExhibits
      : normalizedExhibits.filter((e) => e.category === activeCategory);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIdx === null) return;
    setLightboxIdx((prev) =>
      prev === null ? 0 : prev === 0 ? visibleExhibits.length - 1 : prev - 1
    );
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIdx === null) return;
    setLightboxIdx((prev) =>
      prev === null ? 0 : prev === visibleExhibits.length - 1 ? 0 : prev + 1
    );
  };

  // Row-balanced organic editorial bento spans (every row sums cleanly to 6 cols — zero orphan gaps)
  const computeEditorialSpans = (items: VisualExhibit[]): string[] => {
    const spans: string[] = new Array(items.length).fill("md:col-span-3 lg:col-span-3");
    let i = 0;
    let rowIdx = 0;

    while (i < items.length) {
      const rem = items.length - i;
      const isPort = (idx: number) => items[idx]?.url.includes("/carousels/");

      // 3 consecutive portrait slides -> 2 + 2 + 2
      if (rem >= 3 && isPort(i) && isPort(i + 1) && isPort(i + 2)) {
        spans[i] = "md:col-span-2 lg:col-span-2";
        spans[i + 1] = "md:col-span-2 lg:col-span-2";
        spans[i + 2] = "md:col-span-2 lg:col-span-2";
        i += 3;
        rowIdx++;
        continue;
      }

      // 2 consecutive portrait slides -> 3 + 3
      if (rem >= 2 && isPort(i) && isPort(i + 1)) {
        spans[i] = "md:col-span-3 lg:col-span-3";
        spans[i + 1] = "md:col-span-3 lg:col-span-3";
        i += 2;
        rowIdx++;
        continue;
      }

      // Single remaining item -> full-width editorial feature (never orphaned)
      if (rem === 1) {
        spans[i] = "md:col-span-6 lg:col-span-6";
        i += 1;
        rowIdx++;
        continue;
      }

      // Pair of items -> alternate organic editorial rhythm (4+2, 3+3, 2+4)
      if (isPort(i) && !isPort(i + 1)) {
        spans[i] = "md:col-span-2 lg:col-span-2";
        spans[i + 1] = "md:col-span-4 lg:col-span-4";
      } else if (!isPort(i) && isPort(i + 1)) {
        spans[i] = "md:col-span-4 lg:col-span-4";
        spans[i + 1] = "md:col-span-2 lg:col-span-2";
      } else {
        const rhythm = rowIdx % 3;
        if (rhythm === 0) {
          spans[i] = "md:col-span-4 lg:col-span-4";
          spans[i + 1] = "md:col-span-2 lg:col-span-2";
        } else if (rhythm === 1) {
          spans[i] = "md:col-span-3 lg:col-span-3";
          spans[i + 1] = "md:col-span-3 lg:col-span-3";
        } else {
          spans[i] = "md:col-span-2 lg:col-span-2";
          spans[i + 1] = "md:col-span-4 lg:col-span-4";
        }
      }
      i += 2;
      rowIdx++;
    }

    return spans;
  };

  const editorialSpans = computeEditorialSpans(visibleExhibits);

  return (
    <div className="space-y-6 text-left">
      {/* Header + Natural Discipline Filters */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-200 pb-4">
        <div>
          <h4 className="font-display font-extrabold text-xl sm:text-2xl text-black tracking-tight">
            Selected Work &amp; Deliverables
          </h4>
          <p className="font-sans text-xs text-zinc-500 mt-1">
            {normalizedExhibits.length} production artifacts delivered for {projectName} — click any piece to inspect fullscreen.
          </p>
        </div>

        {categories.length > 2 && (
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const count =
                cat === "All"
                  ? normalizedExhibits.length
                  : normalizedExhibits.filter((e) => e.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={`font-sans text-xs font-semibold px-3 py-1.5 rounded-full border cursor-pointer transition-colors ${
                    isActive
                      ? "bg-black border-black text-white"
                      : "bg-white border-zinc-200 text-zinc-600 hover:border-black hover:text-black"
                  }`}
                >
                  {cat} <span className="opacity-60 ml-0.5">{count}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Organic Editorial Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
        {visibleExhibits.map((item, idx) => {
          const isPortrait = item.url.includes("/carousels/");
          const spanClass = editorialSpans[idx];
          return (
            <figure
              key={`${item.url}-${idx}`}
              onClick={() => openLightbox(idx)}
              className={`${spanClass} group bg-white border border-zinc-200/80 hover:border-zinc-400 transition-all duration-300 cursor-zoom-in flex flex-col overflow-hidden shadow-xs hover:shadow-lg`}
            >
              <div
                className={`relative ${
                  isPortrait ? "aspect-[4/5]" : "aspect-video"
                } overflow-hidden bg-zinc-100`}
              >
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
                <div className="absolute top-3 right-3 bg-white/90 text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 size={13} />
                </div>
              </div>

              <figcaption className="p-4 flex flex-col justify-between gap-1.5 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-semibold text-coral">
                    {item.category}
                  </span>
                </div>
                <h5 className="font-display font-bold text-sm text-black group-hover:text-coral transition-colors leading-snug">
                  {item.title}
                </h5>
                <p className="font-sans text-xs text-zinc-550 leading-relaxed">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Dedicated 4-Slide Instagram Carousel Strip (if not already viewing portrait slides) */}
      {carouselSlides && carouselSlides.length > 0 && activeCategory === "All" && (
        <div className="pt-8 mt-4 border-t border-zinc-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h5 className="font-display font-bold text-base text-black">
                Instagram Carousel Series ({carouselSlides.length} Slides • 4:5 Portrait)
              </h5>
              <p className="font-sans text-xs text-zinc-500">
                Swipe-ready social storytelling built natively for {projectName}.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {carouselSlides.map((slideUrl, sIdx) => (
              <a
                key={sIdx}
                href={slideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[4/5] bg-zinc-100 border border-zinc-200 hover:border-black overflow-hidden shadow-xs hover:shadow-lg transition-all block"
              >
                <img
                  src={slideUrl}
                  alt={`${projectName} Carousel Slide ${sIdx + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxIdx !== null && visibleExhibits[lightboxIdx] && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 bg-black/95 z-[400] flex flex-col justify-between p-4 sm:p-8 select-none"
        >
          <div className="flex items-start justify-between gap-4 text-white z-10">
            <div className="space-y-1 text-left">
              <div className="flex items-center gap-2.5 text-xs font-sans">
                <span className="text-coral font-semibold">
                  {visibleExhibits[lightboxIdx].category}
                </span>
                <span className="text-zinc-500">•</span>
                <span className="text-zinc-400">
                  {lightboxIdx + 1} of {visibleExhibits.length}
                </span>
              </div>
              <h4 className="font-display font-bold text-base sm:text-xl text-white">
                {visibleExhibits[lightboxIdx].title}
              </h4>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              className="bg-white/10 hover:bg-coral text-white p-2.5 rounded-full border-0 cursor-pointer transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="grow flex items-center justify-center relative my-4 max-h-[74vh]"
          >
            {visibleExhibits.length > 1 && (
              <button
                type="button"
                onClick={prevSlide}
                className="absolute left-1 sm:left-4 bg-black/75 hover:bg-coral text-white p-3 rounded-full border border-white/15 cursor-pointer z-10 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <img
              src={visibleExhibits[lightboxIdx].url}
              alt={visibleExhibits[lightboxIdx].title}
              className="max-h-[72vh] max-w-full object-contain shadow-2xl"
            />

            {visibleExhibits.length > 1 && (
              <button
                type="button"
                onClick={nextSlide}
                className="absolute right-1 sm:right-4 bg-black/75 hover:bg-coral text-white p-3 rounded-full border border-white/15 cursor-pointer z-10 transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>

          <div className="border-t border-white/10 pt-3 flex flex-col sm:flex-row justify-between items-center gap-2 text-zinc-300 text-xs font-sans">
            <p className="text-center sm:text-left">
              {visibleExhibits[lightboxIdx].caption}
            </p>
            <span className="text-zinc-500 shrink-0">{projectName}</span>
          </div>
        </div>
      )}
    </div>
  );
}
