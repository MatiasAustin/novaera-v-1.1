"use client";

import React from "react";
import { PortfolioIndexView } from "@/components/PortfolioIndexView";

export default function CaseStudiesPage() {
  return (
    <PortfolioIndexView
      eyebrow="Case studies"
      headline="Commercial outcomes backed by complete systems."
      subtitle="Inspect the strategic challenge, full-funnel architecture, and verified revenue impact behind every NOVAERA engagement."
      basePath="/case-studies"
    />
  );
}
