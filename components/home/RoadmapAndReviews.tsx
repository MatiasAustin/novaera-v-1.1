"use client";

import React from "react";
import { useSiteContent } from "@/components/SiteContentContext";

const ROADMAP = [
  {
    phase: "Month 01",
    label: "Build",
    title: "Foundation & Architecture",
    summary:
      "Establish visual authority, tracking instrumentation, conversion storefront, and CRM pipelines.",
    items: [
      "Brand & conversion audit",
      "Visual system & storefront build",
      "Pixel, CAPI & analytics setup",
      "CRM & WhatsApp automation rules",
    ],
  },
  {
    phase: "Month 02",
    label: "Optimize",
    title: "Creative & Funnel Testing",
    summary:
      "Identify winning hooks, creator angles, and audience cohorts backed by live conversion data.",
    items: [
      "Structured creative sprints",
      "Creator seeding & whitelisting",
      "Landing page & offer iteration",
      "Baseline CAC & ROAS validation",
    ],
  },
  {
    phase: "Month 03",
    label: "Scale",
    title: "Compounding Expansion",
    summary:
      "Scale profitable acquisition channels while automated retention compounds customer lifetime value.",
    items: [
      "Budget scaling on winning cohorts",
      "Regional market expansion (SG / ID)",
      "Retention & VIP broadcast automation",
      "Executive revenue attribution reporting",
    ],
  },
];

export const RoadmapAndReviews: React.FC = () => {
  const { content } = useSiteContent();

  return (
    <>
      {/* 3-Month Compounding Roadmap */}
      <section
        style={{
          backgroundColor: "var(--nv-ground)",
          borderTop: "1px solid var(--nv-line)",
          paddingBlock: "var(--nv-sec-y)",
        }}
      >
        <div className="nv-wrap">
          <div className="mb-12 max-w-[680px]">
            <div className="nv-eyebrow mb-3">90-Day Operating Cadence</div>
            <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
              Growth requires data. Data requires rhythm.
            </h2>
          </div>

          <div
            className="grid grid-cols-1 lg:grid-cols-3"
            style={{
              borderTop: "1px solid var(--nv-line)",
              borderLeft: "1px solid var(--nv-line)",
              backgroundColor: "var(--nv-paper)",
            }}
          >
            {ROADMAP.map((step) => (
              <div
                key={step.phase}
                className="p-8 sm:p-10 flex flex-col justify-between gap-8"
                style={{
                  borderRight: "1px solid var(--nv-line)",
                  borderBottom: "1px solid var(--nv-line)",
                }}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.08em]">
                    <span style={{ color: "var(--nv-violet)" }}>
                      {step.phase}
                    </span>
                    <span style={{ color: "var(--nv-muted)" }}>
                      {step.label}
                    </span>
                  </div>

                  <h3
                    className="nv-display text-[26px] m-0"
                    style={{ color: "var(--nv-ink)" }}
                  >
                    {step.title}
                  </h3>

                  <p
                    className="m-0 text-[14px] leading-relaxed"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    {step.summary}
                  </p>
                </div>

                <ul
                  className="list-none p-0 pt-6 m-0 space-y-2.5 text-[14px]"
                  style={{ borderTop: "1px solid var(--nv-line)" }}
                >
                  {step.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5"
                      style={{ color: "var(--nv-ink)" }}
                    >
                      <span style={{ color: "var(--nv-crimson)" }}>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Reviews */}
      <section
        id="reviews"
        style={{
          backgroundColor: "var(--nv-paper)",
          borderTop: "1px solid var(--nv-line)",
          paddingBlock: "var(--nv-sec-y)",
        }}
      >
        <div className="nv-wrap">
          <div className="mb-12">
            <div className="nv-eyebrow mb-3">Founder perspective</div>
            <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
              Trusted by growing brands
            </h2>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2"
            style={{
              borderTop: "1px solid var(--nv-line)",
              borderLeft: "1px solid var(--nv-line)",
            }}
          >
            {content.reviews.map((rev) => (
              <blockquote
                key={rev.id}
                className="m-0 p-8 sm:p-10 flex flex-col justify-between gap-8"
                style={{
                  borderRight: "1px solid var(--nv-line)",
                  borderBottom: "1px solid var(--nv-line)",
                }}
              >
                <p
                  className="m-0 text-[18px] leading-relaxed"
                  style={{ color: "var(--nv-ink)" }}
                >
                  &ldquo;{rev.quote}&rdquo;
                </p>

                <footer className="flex items-center justify-between text-[13px]">
                  <div>
                    <div
                      className="font-medium"
                      style={{ color: "var(--nv-ink)" }}
                    >
                      {rev.author}
                    </div>
                    <div style={{ color: "var(--nv-muted)" }}>
                      {rev.role}, {rev.company}
                    </div>
                  </div>
                  <span
                    className="font-mono text-[11px] uppercase"
                    style={{ color: "var(--nv-crimson)" }}
                  >
                    {rev.sector}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
