"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { TopBar } from "../../../components/TopBar";
import { Navigation } from "../../../components/Navigation";
import { Footer } from "../../../components/Footer";
import { CaseStudyDetail } from "../../../components/CaseStudyDetail";
import { BookingCalendar } from "../../../components/BookingCalendar";
import { dbStore } from "../../../lib/db";
import { CaseStudy } from "../../../lib/types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function SingleCaseStudyPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;

  const [caseStudy, setCaseStudy] = useState<CaseStudy | null>(null);
  const [relatedCases, setRelatedCases] = useState<CaseStudy[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const load = () => {
      const list: CaseStudy[] = dbStore.getContent("cases");
      const found = list.find((c) => c.id === slug);
      if (found) {
        setCaseStudy(found);
        setRelatedCases(list.filter((c) => c.id !== found.id).slice(0, 2));
      }
    };
    load();
    window.addEventListener("db_synced", load);
    return () => window.removeEventListener("db_synced", load);
  }, [slug]);

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans">
        <TopBar />
        <Navigation />
        <main className="grow flex flex-col items-center justify-center py-32 gap-4 font-mono text-xs text-zinc-500">
          <span>Case study not found.</span>
          <Link href="/case-studies" className="text-coral uppercase font-bold underline">
            Return to Case Studies
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingOpen(true)} />
      <Navigation />

      <main className="grow py-10 sm:py-16 px-4 sm:px-6 space-y-16">
        <div className="max-w-5xl mx-auto space-y-6">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-zinc-500 hover:text-black transition-colors"
          >
            <ArrowLeft size={12} />
            <span>Back to all case studies</span>
          </Link>

          <CaseStudyDetail
            caseStudy={caseStudy}
            isStandalonePage
            onBookCall={() => setBookingOpen(true)}
          />
        </div>

        {/* Post-Consumption Continuity: Related Case Studies */}
        {relatedCases.length > 0 && (
          <section className="max-w-5xl mx-auto space-y-6 text-left pt-4 border-t border-zinc-200">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-widest uppercase text-zinc-500 font-bold">
                EXPLORE MORE VERIFIED CASE STUDIES
              </span>
              <Link
                href="/case-studies"
                className="font-mono text-[10px] uppercase tracking-widest text-coral font-bold hover:underline"
              >
                VIEW ALL →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedCases.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/case-studies/${rel.id}`}
                  className="group bg-white border border-zinc-200 hover:border-coral transition-all flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-video overflow-hidden bg-zinc-100">
                    <img
                      src={rel.imageUrl}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-black/90 text-white px-3 py-1.5 border-l-2 border-coral">
                      <span className="font-display font-black text-base text-coral">{rel.metric}</span>
                      <span className="font-mono text-[8px] uppercase text-zinc-300 ml-1.5">{rel.metricLabel}</span>
                    </div>
                  </div>
                  <div className="p-5 flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-coral font-bold">
                        {rel.client} • {rel.category}
                      </span>
                      <h4 className="font-display font-bold text-black text-base group-hover:text-coral transition-colors leading-snug">
                        {rel.title}
                      </h4>
                    </div>
                    <ArrowUpRight size={16} className="text-zinc-400 group-hover:text-coral shrink-0 mt-1" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />

      {bookingOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <BookingCalendar
              auditDetails={{ businessName: caseStudy.client }}
              onClose={() => setBookingOpen(false)}
              onSuccess={() => setBookingOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
