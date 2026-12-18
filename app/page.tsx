"use client";

import React from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { QuadrantHero } from "@/components/home/QuadrantHero";
import { ScrollStatement } from "@/components/home/ScrollStatement";
import { ServicesTable } from "@/components/home/ServicesTable";
import { JumpToGrid } from "@/components/home/JumpToGrid";
import { SelectedWorkGrid } from "@/components/home/SelectedWorkGrid";
import { CrosshairCta } from "@/components/home/CrosshairCta";

export default function HomePage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation />

      <main className="grow">
        {/* 1. Interactive 4-Quadrant Crosshair Sticky Hero */}
        <QuadrantHero />

        {/* 2. Scroll-Scrub Editorial Statement with Sector Cursor Links */}
        <ScrollStatement />

        {/* 3. Architectural "What we do" Services Table with Generative Canvas Peek */}
        <ServicesTable />

        {/* 4. Asymmetric "Jump to" 2x2 Pixel-Dissolve Grid */}
        <JumpToGrid />

        {/* 5. Seamless 1px-Bordered "Selected work" Grid with Interactive Brand Universes */}
        <SelectedWorkGrid />

        {/* 6. Full-Bleed Crosshair Final CTA */}
        <CrosshairCta />
      </main>

      <Footer />
    </div>
  );
}
