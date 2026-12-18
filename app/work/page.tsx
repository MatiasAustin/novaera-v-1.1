"use client";

import React from "react";
import { PortfolioIndexView } from "@/components/PortfolioIndexView";

export default function WorkPage() {
  return (
    <PortfolioIndexView
      eyebrow="Selected work"
      headline="Brands engineered to lead their category."
      subtitle="Each project preserves its own unmistakable brand world — spanning identity, packaging, flagship commerce, creator growth, and internal operations."
      basePath="/work"
    />
  );
}
