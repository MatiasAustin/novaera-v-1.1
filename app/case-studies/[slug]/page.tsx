"use client";

import React from "react";
import { useParams } from "next/navigation";
import { PortfolioShowcaseDetail } from "@/components/PortfolioShowcaseDetail";

export default function CaseStudySlugPage() {
  const params = useParams();
  return (
    <PortfolioShowcaseDetail
      slug={String(params?.slug || "")}
      basePath="/case-studies"
    />
  );
}
