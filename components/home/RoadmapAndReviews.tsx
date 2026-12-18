"use client";

import React from "react";
import { useSiteContent } from "@/components/SiteContentContext";
import { useLanguage } from "@/components/LanguageContext";

export const RoadmapAndReviews: React.FC = () => {
  const { content } = useSiteContent();
  const { t } = useLanguage();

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
            <div className="nv-eyebrow mb-3">{t.roadmap.eyebrow}</div>
            <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
              {t.roadmap.headline}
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
            {t.roadmap.steps.map((step) => (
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
            <div className="nv-eyebrow mb-3">{t.roadmap.reviewsEyebrow}</div>
            <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
              {t.roadmap.reviewsHeadline}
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
