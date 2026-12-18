"use client";

import { use, useState, useEffect } from "react";
import { TopBar } from "../../../components/TopBar";
import { Navigation } from "../../../components/Navigation";
import { Footer } from "../../../components/Footer";
import { InsightsSection } from "../../../components/InsightsSection";
import { BookingCalendar } from "../../../components/BookingCalendar";
import { dbStore } from "../../../lib/db";
import { BlogArticle } from "../../../lib/types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function SingleInsightPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;

  const [article, setArticle] = useState<BlogArticle | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const list = dbStore.getContent("blogs");
    const found = list.find((a) => a.id === slug || a.slug === slug);
    if (found) {
      setArticle(found);
    }
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans">
        <TopBar />
        <Navigation />
        <main className="grow flex items-center justify-center py-32 font-mono text-xs text-zinc-500">
          Article parameters not found. Resolving index...
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar onCallToAction={() => setBookingOpen(true)} />
      <Navigation />

      <main className="grow py-16 px-6 bg-white border-b border-zinc-200">
        <div className="max-w-4xl mx-auto">
          <InsightsSection
            article={article}
            onBack={() => window.location.href = "/insights"}
            onBookCall={() => setBookingOpen(true)}
          />
        </div>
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
