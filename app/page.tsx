"use client";

import React from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { OrbitalHero } from "@/components/home/OrbitalHero";
import { ScrollStatement } from "@/components/home/ScrollStatement";
import { ServicesTable } from "@/components/home/ServicesTable";
import { JumpToGrid } from "@/components/home/JumpToGrid";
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
        {/* 1. Futuristic 230vh Sticky Cosmic Orbital Hero (Crosshair + Spotlight + Game of Life + 3-Phase Scroll) */}
        <OrbitalHero />

        {/* 2. Scroll-Scrub Editorial Statement with Sector Cursor Links */}
        <ScrollStatement />

        {/* 3. 4-Pillar Growth Framework with 156x156 Generative Canvas Cursor Peek */}
        <ServicesTable />

        {/* 4. Asymmetric 2x2 Pixel-Dissolve "Jump to" Canvas Grid */}
        <JumpToGrid />

        {/* 5. Unified Portfolio & Case Studies Showcase with Interactive Brand Universes */}
        <SelectedWorkGrid />

        {/* 6. Interactive Modular Entry Services & Retainers (with Service Scope Cart) */}
        <NovaeraPricingFlow />

        {/* 7. 90-Day Operating Roadmap & Founder Reviews */}
        <RoadmapAndReviews />

        {/* 8. Full-Bleed Interactive Crosshair & Orbital Final CTA */}
        <CrosshairCta />
      </main>

      <Footer />
    </div>
  );
}
