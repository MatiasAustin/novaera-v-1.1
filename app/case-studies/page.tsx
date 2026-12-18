"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { TopBar } from "../../components/TopBar";
import { Navigation } from "../../components/Navigation";
import { Footer } from "../../components/Footer";
import { CaseStudyDetail } from "../../components/CaseStudyDetail";
import { BookingCalendar } from "../../components/BookingCalendar";
import { dbStore } from "../../lib/db";
import { CaseStudy } from "../../lib/types";
import { Search, ArrowUpRight, MapPin, Clock, Eye } from "lucide-react";

export default function CaseStudiesPage() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingContext, setBookingContext] = useState<any>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    const load = () => setCaseStudies(dbStore.getContent("cases"));
    load();
    window.addEventListener("db_synced", load);
    return () => window.removeEventListener("db_synced", load);
  }, []);

  const filteredCases = caseStudies.filter((cs) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      (cs.client || "").toLowerCase().includes(q) ||
      (cs.title || "").toLowerCase().includes(q) ||
      (cs.summary || "").toLowerCase().includes(q) ||
      (cs.industry || "").toLowerCase().includes(q) ||
      (cs.market || "").toLowerCase().includes(q) ||
      (cs.tags || []).some((t) => t.toLowerCase().includes(q));

    const matchesCategory =
      selectedCategory === "All" ||
      (cs.category || "").toLowerCase() === selectedCategory.toLowerCase() ||
      (cs.industry || "").toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredCases.length / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCases.slice(indexOfFirstItem, indexOfLastItem);

  const categories = [
    "All",
    "Digital Infrastructure",
    "Customer Acquisition",
    "Influencer Campaigns",
    "Brand Visibility",
  ];

  const triggerBooking = (client: string) => {
    setBookingContext({ businessName: client });
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingOpen(true)} />
      <Navigation />

      <main className="grow">
        {/* Header Hero */}
        <section className="bg-white py-20 px-6 border-b border-zinc-200">
          <div className="max-w-6xl mx-auto text-left space-y-6">
            <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">
              VERIFIED CLIENT CASE STUDIES
            </span>
            <h1 className="font-display font-black text-black text-4xl sm:text-6xl tracking-tight leading-none">
              Growth Systems in Action. <br />
              <span className="text-zinc-400 font-light italic">Direct Revenue Outcomes.</span>
            </h1>
            <p className="font-sans text-lg text-zinc-700 max-w-3xl leading-relaxed">
              Every case study breaks down the exact commercial bottleneck, three-pillar system architecture, before-vs-after unit economics, and verified client outcomes across Singapore &amp; Southeast Asia.
            </p>
          </div>
        </section>

        {/* Filter Toolbar */}
        <section className="py-6 px-6 bg-zinc-50 border-b border-zinc-200">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:max-w-sm">
              <input
                type="text"
                placeholder="Search client, industry, or outcome..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-white border border-zinc-250 py-2.5 pl-10 pr-4 text-xs text-black focus:outline-none focus:border-coral transition-colors font-mono"
              />
              <Search size={14} className="absolute left-3.5 top-3.5 text-zinc-400" />
            </div>

            <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`text-[9px] font-mono tracking-widest uppercase py-2 px-4 border cursor-pointer transition-all ${
                    selectedCategory === cat
                      ? "bg-black border-black text-white font-bold"
                      : "bg-white border-zinc-200 text-zinc-500 hover:text-black hover:border-black"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Showcase Grid */}
        <section className="py-16 px-6 max-w-6xl mx-auto space-y-12">
          {currentItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-10">
              {currentItems.map((cs) => (
                <article
                  key={cs.id}
                  className="group bg-white border border-zinc-200 hover:border-zinc-400 shadow-xs hover:shadow-lg transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 overflow-hidden text-left"
                >
                  {/* Visual Cover */}
                  <div
                    onClick={() => setSelectedCase(cs)}
                    className="lg:col-span-5 relative min-h-[260px] lg:min-h-[340px] overflow-hidden bg-zinc-900 cursor-pointer"
                  >
                    <img
                      src={cs.imageUrl}
                      alt={cs.client}
                      className="w-full h-full object-cover group-hover:scale-103 duration-500 transition-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                    {/* Top Category Tag */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 z-10">
                      <span className="bg-coral text-white font-mono text-[9px] tracking-widest uppercase font-bold px-2.5 py-1">
                        {cs.category}
                      </span>
                      {cs.industry && (
                        <span className="bg-black/75 backdrop-blur-xs text-white font-mono text-[9px] tracking-widest uppercase font-bold px-2.5 py-1">
                          {cs.industry}
                        </span>
                      )}
                    </div>

                    {/* Primary Metric Badge */}
                    <div className="absolute bottom-4 left-4 bg-black/90 backdrop-blur-xs text-white px-4 py-3 border-l-2 border-coral z-10">
                      <span className="font-display font-black text-2xl sm:text-3xl tracking-tight text-coral leading-none block">
                        {cs.metric}
                      </span>
                      <span className="font-mono text-[8px] tracking-widest text-zinc-300 uppercase mt-1 block font-bold">
                        {cs.metricLabel}
                      </span>
                    </div>
                  </div>

                  {/* Narrative & KPI Body */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      {/* Client & Meta */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        <span className="text-coral font-bold">{cs.client}</span>
                        {cs.market && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={10} /> {cs.market}
                          </span>
                        )}
                        {cs.timeline && (
                          <span className="inline-flex items-center gap-1">
                            <Clock size={10} /> {cs.timeline}
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <Link href={`/case-studies/${cs.id}`} className="block">
                        <h2 className="font-display font-extrabold text-black text-xl sm:text-2xl group-hover:text-coral transition-colors leading-snug tracking-tight">
                          {cs.title}
                        </h2>
                      </Link>

                      {/* Summary */}
                      <p className="font-sans text-sm text-zinc-650 leading-relaxed">
                        {cs.summary}
                      </p>

                      {/* KPI Highlight Strip */}
                      {cs.kpiHighlights && cs.kpiHighlights.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                          {cs.kpiHighlights.slice(0, 4).map((kpi, kIdx) => (
                            <div
                              key={kIdx}
                              className="bg-zinc-50 border border-zinc-200/80 p-3 space-y-0.5"
                            >
                              <div className="font-display font-black text-base sm:text-lg text-black leading-none">
                                {kpi.value}
                              </div>
                              <div className="font-mono text-[8px] uppercase tracking-wider text-zinc-500 font-bold leading-tight">
                                {kpi.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Bottom Action Row */}
                    <div className="pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {(cs.tags || []).slice(0, 3).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="font-mono text-[9px] uppercase text-zinc-500 bg-zinc-100 px-2 py-0.5"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedCase(cs)}
                          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider font-bold text-zinc-600 hover:text-black bg-zinc-100 hover:bg-zinc-200 px-3.5 py-2 transition-colors cursor-pointer border-0"
                        >
                          <Eye size={12} />
                          Quick Inspect
                        </button>
                        <Link
                          href={`/case-studies/${cs.id}`}
                          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider font-bold text-white bg-black hover:bg-coral px-4 py-2 transition-colors"
                        >
                          Full Case Study
                          <ArrowUpRight size={12} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-zinc-500 font-mono text-xs border border-dashed border-zinc-250">
              No case studies matching your criteria. Try adjusting filters.
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pt-8 border-t border-zinc-200 flex justify-between items-center font-mono text-xs">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className={`py-2 px-4 border ${
                  currentPage === 1
                    ? "text-zinc-350 border-zinc-200 cursor-not-allowed"
                    : "border-black text-black hover:bg-black hover:text-white cursor-pointer"
                }`}
              >
                ← PREVIOUS
              </button>

              <span className="text-zinc-400">
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                className={`py-2 px-4 border ${
                  currentPage === totalPages
                    ? "text-zinc-350 border-zinc-200 cursor-not-allowed"
                    : "border-black text-black hover:bg-black hover:text-white cursor-pointer"
                }`}
              >
                NEXT →
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />

      {/* Case study quick-view overlay */}
      {selectedCase && (
        <div className="fixed inset-0 bg-black/70 z-[200] flex items-center justify-center p-4 backdrop-blur-xs overflow-y-auto">
          <div className="max-w-5xl w-full max-h-[92vh] overflow-y-auto my-6">
            <CaseStudyDetail
              caseStudy={selectedCase}
              onClose={() => setSelectedCase(null)}
              onBookCall={() => {
                const clientName = selectedCase.client;
                setSelectedCase(null);
                triggerBooking(clientName);
              }}
            />
          </div>
        </div>
      )}

      {/* Calendar booking modal */}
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
