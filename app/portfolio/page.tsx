"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { TopBar } from "../../components/TopBar";
import { Navigation } from "../../components/Navigation";
import { Footer } from "../../components/Footer";
import { BookingCalendar } from "../../components/BookingCalendar";
import { X, ChevronLeft, ChevronRight, Eye, ArrowUpRight, MapPin } from "lucide-react";
import { dbStore } from "../../lib/db";
import { PortfolioItem } from "../../lib/types";

export default function PortfolioPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  // Lightbox State
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);

  useEffect(() => {
    const load = () => setItems(dbStore.getContent("portfolio"));
    load();
    window.addEventListener("db_synced", load);
    return () => window.removeEventListener("db_synced", load);
  }, []);

  const filters = [
    "All",
    "Websites",
    "Branding",
    "Hospitality",
    "Beauty",
    "F&B",
    "Content",
    "Ads",
    "Automation",
    "Creator Campaigns",
  ];

  const filteredItems = items.filter((item) => {
    if (item.status && item.status !== "Published") return false;
    if (activeFilter === "All") return true;
    const matchesCategory = (item.category || "").toLowerCase() === activeFilter.toLowerCase();
    const matchesIndustry = (item.industry || "").toLowerCase() === activeFilter.toLowerCase();
    return matchesCategory || matchesIndustry;
  });

  const openLightbox = (item: PortfolioItem) => {
    setActiveItem(item);
    setActiveMediaIndex(0);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setActiveItem(null);
  };

  const handlePrevMedia = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeItem) return;
    const urls = activeItem.mediaUrls?.length ? activeItem.mediaUrls : [activeItem.imageUrl];
    setActiveMediaIndex((prev) => (prev === 0 ? urls.length - 1 : prev - 1));
  };

  const handleNextMedia = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeItem) return;
    const urls = activeItem.mediaUrls?.length ? activeItem.mediaUrls : [activeItem.imageUrl];
    setActiveMediaIndex((prev) => (prev === urls.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingOpen(true)} />
      <Navigation />

      <main className="grow">
        {/* Hero Section */}
        <section className="bg-white py-20 px-6 border-b border-zinc-200">
          <div className="max-w-6xl mx-auto text-left space-y-6">
            <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">
              CREATIVE EXECUTION GALLERY
            </span>
            <h1 className="font-display font-black text-black text-4xl sm:text-6xl tracking-tight leading-none">
              Visual proof of <br />
              <span className="text-zinc-400 font-light italic">systems in action.</span>
            </h1>
            <p className="font-sans text-lg text-zinc-750 max-w-3xl leading-relaxed">
              Explore the production interfaces, tactile brand identities, and conversion funnels shipped by NOVAERA. Every artifact is tied directly to measurable commercial outcomes.
            </p>
          </div>
        </section>

        {/* Filters and Grid */}
        <section className="py-16 px-6 max-w-7xl mx-auto space-y-12">
          <div className="flex flex-wrap gap-2 pb-4 border-b border-zinc-200 justify-start items-center">
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest mr-4 font-bold">
              FILTER WORK:
            </span>
            {filters.map((f) => {
              const isActive = activeFilter.toLowerCase() === f.toLowerCase();
              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`py-2 px-4 rounded-full font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer font-bold ${
                    isActive
                      ? "bg-black text-white"
                      : "bg-white text-zinc-650 hover:bg-zinc-150 border border-zinc-200/60"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-zinc-300">
              <p className="font-mono text-zinc-400 text-xs uppercase tracking-widest">
                No portfolio entries published under &ldquo;{activeFilter}&rdquo; yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white border border-zinc-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Cover image wrapper */}
                    <div
                      onClick={() => openLightbox(item)}
                      className="relative aspect-video overflow-hidden bg-zinc-100 border-b border-zinc-100 cursor-pointer"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                      />
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-black/30 transition-colors duration-300" />

                      {/* Quick Gallery Icon */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white/95 text-black px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg font-mono text-[9px] uppercase font-bold tracking-wider">
                          <Eye size={13} />
                          Quick Preview ({item.mediaUrls?.length || 1})
                        </div>
                      </div>

                      {/* Top labels */}
                      <div className="absolute top-3.5 left-3.5 flex gap-1.5 font-mono text-[8px] tracking-wider uppercase font-bold text-white z-10">
                        <span className="bg-black/80 backdrop-blur-xs py-1 px-2.5">
                          {item.category}
                        </span>
                        <span className="bg-coral/90 backdrop-blur-xs py-1 px-2.5">
                          {item.industry}
                        </span>
                      </div>

                      {item.year && (
                        <span className="absolute top-3.5 right-3.5 bg-white/90 text-black font-mono text-[8px] font-bold px-2 py-1 z-10">
                          {item.year}
                        </span>
                      )}
                    </div>

                    {/* Meta info */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2 font-mono text-[9px] text-zinc-500 uppercase tracking-wider">
                        <span className="text-coral font-bold">
                          {item.client || item.industry}
                        </span>
                        {item.market && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={9} /> {item.market}
                          </span>
                        )}
                      </div>

                      <Link href={`/portfolio/${item.slug || item.id}`} className="block">
                        <h3 className="font-display font-extrabold text-black text-xl group-hover:text-coral transition-colors tracking-tight leading-snug">
                          {item.name}
                        </h3>
                      </Link>

                      <p className="text-zinc-600 text-xs leading-relaxed font-sans line-clamp-3">
                        {item.description}
                      </p>

                      {/* Multi-Discipline Exhibits Strip */}
                      {item.visualExhibits && item.visualExhibits.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {item.visualExhibits.map((ex, eIdx) => (
                            <span
                              key={eIdx}
                              className="font-mono text-[8px] uppercase tracking-wider bg-zinc-100 text-zinc-600 px-2 py-0.5 border border-zinc-200/70"
                            >
                              {ex.category}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Impact Metrics Mini Strip */}
                      {item.impactMetrics && item.impactMetrics.length > 0 && (
                        <div className="grid grid-cols-2 gap-2 pt-2">
                          {item.impactMetrics.slice(0, 2).map((m, idx) => (
                            <div key={idx} className="bg-zinc-50 border border-zinc-200/70 px-3 py-2">
                              <div className="font-display font-black text-sm text-black leading-none">
                                {m.value}
                              </div>
                              <div className="font-mono text-[8px] uppercase text-zinc-500 mt-0.5 truncate">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card bottom actions */}
                  <div className="px-6 py-4 flex justify-between items-center border-t border-zinc-100 bg-zinc-50/40 mt-auto">
                    <button
                      type="button"
                      onClick={() => openLightbox(item)}
                      className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 hover:text-black font-bold bg-transparent border-0 cursor-pointer p-0"
                    >
                      GALLERY ({item.mediaUrls?.length || 1})
                    </button>
                    <Link
                      href={`/portfolio/${item.slug || item.id}`}
                      className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-black hover:text-coral font-bold transition-colors"
                    >
                      FULL SPECS
                      <ArrowUpRight size={12} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />

      {/* Booking Calendar Modal */}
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

      {/* Lightbox Gallery Modal */}
      {lightboxOpen && activeItem && (
        <div
          className="fixed inset-0 bg-black/95 z-[300] flex flex-col justify-between p-4 sm:p-6 select-none animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Top Bar inside Lightbox */}
          <div className="flex justify-between items-center w-full z-10 gap-4">
            <div className="text-left text-white space-y-1">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">
                {activeItem.category} • {activeItem.industry}
                {activeItem.market ? ` • ${activeItem.market}` : ""}
              </span>
              <h4 className="font-display font-bold text-lg text-white leading-tight">
                {activeItem.name}
              </h4>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/portfolio/${activeItem.slug || activeItem.id}`}
                onClick={(e) => e.stopPropagation()}
                className="bg-coral hover:bg-white hover:text-black text-white font-mono text-[10px] uppercase tracking-widest font-bold px-4 py-2.5 transition-colors inline-flex items-center gap-1.5"
              >
                Full Project Specs
                <ArrowUpRight size={13} />
              </Link>
              <button
                onClick={closeLightbox}
                className="bg-white/10 hover:bg-coral text-white p-2.5 transition-colors cursor-pointer border-0"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Center Media View */}
          <div
            className="grow flex items-center justify-center relative my-4 max-h-[72vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const urls = activeItem.mediaUrls?.length
                ? activeItem.mediaUrls
                : [activeItem.imageUrl];
              return (
                <>
                  {urls.length > 1 && (
                    <button
                      onClick={handlePrevMedia}
                      className="absolute left-2 sm:left-6 bg-black/70 hover:bg-coral text-white p-3 rounded-full cursor-pointer border border-white/15 z-10"
                    >
                      <ChevronLeft size={20} />
                    </button>
                  )}

                  <img
                    src={urls[activeMediaIndex] || activeItem.imageUrl}
                    alt={`${activeItem.name} media ${activeMediaIndex + 1}`}
                    className="max-h-[70vh] max-w-full object-contain border border-white/10 shadow-2xl"
                  />

                  {urls.length > 1 && (
                    <button
                      onClick={handleNextMedia}
                      className="absolute right-2 sm:right-6 bg-black/70 hover:bg-coral text-white p-3 rounded-full cursor-pointer border border-white/15 z-10"
                    >
                      <ChevronRight size={20} />
                    </button>
                  )}
                </>
              );
            })()}
          </div>

          {/* Bottom Caption / Counter */}
          <div className="flex flex-col sm:flex-row justify-between items-center text-zinc-400 font-mono text-[10px] gap-2 border-t border-white/10 pt-3">
            <span className="truncate max-w-2xl">{activeItem.description}</span>
            <span>
              ASSET {activeMediaIndex + 1} /{" "}
              {(activeItem.mediaUrls?.length ? activeItem.mediaUrls : [activeItem.imageUrl]).length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
