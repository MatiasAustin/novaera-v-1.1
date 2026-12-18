"use client";

import React from "react";
import { useParams } from "next/navigation";
import { PortfolioShowcaseDetail } from "@/components/PortfolioShowcaseDetail";

export default function PortfolioDetailPage() {
  const params = useParams();
  return (
    <PortfolioShowcaseDetail
      slug={String(params?.slug || "")}
      basePath="/portfolio"
    />
  );
}
