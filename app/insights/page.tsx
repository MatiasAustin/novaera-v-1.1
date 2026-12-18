"use client";

import { useState, useEffect } from "react";
import { TopBar } from "../../components/TopBar";
import { Navigation } from "../../components/Navigation";
import { Footer } from "../../components/Footer";
import { InsightsSection } from "../../components/InsightsSection";
import { BookingCalendar } from "../../components/BookingCalendar";
import { dbStore } from "../../lib/db";
import { BlogArticle } from "../../lib/types";
import { Search, Calendar, Clock } from "lucide-react";

export default function InsightsPage() {
  const [articles, setArticles] = useState<BlogArticle[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    setArticles(dbStore.getContent("blogs"));
  }, []);

  const filteredArticles = articles.filter((art) => {
    const matchesSearch = 
      (art.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (art.summary || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (art.category || "").toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "All" || art.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredArticles.length / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredArticles.slice(indexOfFirstItem, indexOfLastItem);

  const categories = ["All", "Brand Visibility", "Customer Acquisition", "Digital Infrastructure"];

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingOpen(true)} />
      <Navigation />

      <main className="grow">
        {selectedArticle ? (
          <div className="bg-white border-b border-zinc-200">
            <InsightsSection
              article={selectedArticle}
              onBack={() => setSelectedArticle(null)}
              onBookCall={() => setBookingOpen(true)}
            />
          </div>
        ) : (
          <div>
            {/* Header Hero */}
            <section className="bg-white py-20 px-6 border-b border-zinc-200">
              <div className="max-w-5xl mx-auto text-left space-y-6">
                <span className="font-mono text-[10px] tracking-widest text-coral uppercase font-bold">
                  NOVAERA RESEARCH GROUP
                </span>
                <h1 className="font-display font-black text-black text-4xl sm:text-6xl tracking-tight leading-none font-extrabold">
                  Growth Insights & Opinions <br />
                  <span className="text-zinc-400 font-light italic">Systematic Strategies.</span>
                </h1>
                <p className="font-sans text-lg text-zinc-700 max-w-3xl leading-relaxed">
                  Rigorous analysis detailing whitelisting offer structures, conversion leaks, and automations parameters.
                </p>
              </div>
            </section>

            {/* Filter toolbar */}
            <section className="py-8 px-6 bg-zinc-50 border-b border-zinc-200">
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="relative w-full md:max-w-sm">
                  <input
                    type="text"
                    placeholder="Search articles..."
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

            {/* Articles grid */}
            <section className="py-20 px-6 max-w-6xl mx-auto space-y-12">
              {currentItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                  {currentItems.map((art) => (
                    <div
                      key={art.id}
                      onClick={() => setSelectedArticle(art)}
                      className="bg-white border border-zinc-200 p-6 flex flex-col justify-between hover:border-black transition-colors duration-250 cursor-pointer shadow-xs"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-center text-[9px] font-mono tracking-wider uppercase text-zinc-400">
                          <span>{art.category}</span>
                          <span>{art.readTime}</span>
                        </div>

                        <h3 className="font-display font-bold text-base text-black font-bold group-hover:underline line-clamp-3">
                          {art.title}
                        </h3>

                        <p className="text-xs text-zinc-550 line-clamp-4 leading-relaxed font-sans">
                          {art.summary}
                        </p>
                      </div>

                      <div className="pt-6 border-t border-zinc-105 mt-6 text-xs font-mono font-semibold text-[#111] flex items-center justify-between">
                        <span>READ ARTICLE</span>
                        <span>→</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 text-zinc-500 font-mono text-xs border border-dashed border-zinc-250">
                  No insights found. Modify criteria.
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pt-8 border-t border-zinc-200 flex justify-between items-center font-mono text-xs">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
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
                    onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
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
          </div>
        )}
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
