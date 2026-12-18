"use client";

import React from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { OrbitalHero } from "@/components/home/OrbitalHero";
import { ScrollStatement } from "@/components/home/ScrollStatement";
import { ServicesTable } from "@/components/home/ServicesTable";
import { SelectedWorkGrid } from "@/components/home/SelectedWorkGrid";
import { NovaeraPricingFlow } from "@/components/home/NovaeraPricingFlow";
import { RoadmapAndReviews } from "@/components/home/RoadmapAndReviews";
import { CrosshairCta } from "@/components/home/CrosshairCta";

export default function HomePage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation />

      <main className="grow">
        {/* 1. Original NOVAERA Cosmic Orbital Horizon Hero */}
        <OrbitalHero />

        {/* 2. Why Systems > Content Scroll-Scrub Statement */}
        <ScrollStatement />

        {/* 3. 4-Pillar Growth Framework with Generative Canvas Peek */}
        <ServicesTable />

        {/* 4. Unified Portfolio & Case Studies Showcase (50+ Real Exhibits) */}
        <SelectedWorkGrid />

        {/* 5. Modular Entry Services & Growth Retainers (IDR / SGD / USD) */}
        <NovaeraPricingFlow />

        {/* 6. 90-Day Operating Roadmap & Founder Reviews */}
        <RoadmapAndReviews />

        {/* 7. Full-Bleed Cosmic Orbital Final CTA */}
        <CrosshairCta />
      </main>

      <Footer />
    </div>
  );
}
