"use client";

import React from "react";
import { PortfolioIndexView } from "@/components/PortfolioIndexView";

export default function PortfolioPage() {
  return (
    <PortfolioIndexView
      eyebrow="Portfolio archive"
      headline="Complete visual systems across brand, digital & growth."
      subtitle="Explore the full multi-discipline visual exhibits — from identity kits and packaging to conversion storefronts, photography, and ERP systems."
      basePath="/portfolio"
    />
  );
}
