"use client";

import React from "react";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useSiteContent } from "@/components/SiteContentContext";
import { CrosshairCta } from "@/components/home/CrosshairCta";

const PRINCIPLES = [
  {
    num: "01",
    title: "Craft before noise",
    body: "We strip away decorative gimmicks and build brand worlds with typographic restraint, tactile materials, and unmistakable hierarchy.",
  },
  {
    num: "02",
    title: "Design tied to revenue",
    body: "Every identity system, storefront, and campaign is architected to convert attention into direct bookings, pre-orders, or qualified pipeline.",
  },
  {
    num: "03",
    title: "One senior team, zero silos",
    body: "Brand strategists, product engineers, and performance buyers work in one tight loop — eliminating the handoff leaks that stall growing brands.",
  },
  {
    num: "04",
    title: "Built to evolve with AI & MCP",
    body: "Modern brand systems must live cleanly across human touchpoints and agentic workflows — from structured web architecture to live MCP content operations.",
  },
];

export default function AboutPage() {
  const { content } = useSiteContent();

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation />

      <main className="grow">
        {/* Editorial Header */}
        <section
          className="pt-16 pb-16 sm:pt-24 sm:pb-24"
          style={{ borderBottom: "1px solid var(--nv-line)" }}
        >
          <div className="nv-wrap">
            <div className="nv-eyebrow mb-4">About NOVAERA · Singapore & Jakarta</div>
            <h1
              className="nv-hero-closing m-0 max-w-[1000px]"
              style={{ color: "var(--nv-ink)" }}
            >
              We build unmistakable brands and the digital systems that scale them.
            </h1>
            <p
              className="mt-8 mb-0 text-[18px] leading-relaxed max-w-[680px] font-light"
              style={{ color: "var(--nv-muted)" }}
            >
              {content.description}
            </p>
          </div>
        </section>

        {/* Principles Grid */}
        <section
          style={{
            paddingBlock: "var(--nv-sec-y)",
            borderBottom: "1px solid var(--nv-line)",
          }}
        >
          <div className="nv-wrap">
            <div className="nv-eyebrow mb-10">How we think</div>
            <div
              className="grid grid-cols-1 md:grid-cols-2"
              style={{
                borderTop: "1px solid var(--nv-line)",
                borderLeft: "1px solid var(--nv-line)",
              }}
            >
              {PRINCIPLES.map((p) => (
                <div
                  key={p.num}
                  className="p-8 sm:p-12 space-y-4"
                  style={{
                    borderRight: "1px solid var(--nv-line)",
                    borderBottom: "1px solid var(--nv-line)",
                  }}
                >
                  <div
                    className="font-mono text-[12px]"
                    style={{ color: "var(--nv-accent)" }}
                  >
                    {p.num}
                  </div>
                  <h2
                    className="nv-display text-[28px] m-0"
                    style={{ color: "var(--nv-ink)" }}
                  >
                    {p.title}
                  </h2>
                  <p
                    className="m-0 text-[15px] leading-relaxed"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Reviews */}
        <section
          id="reviews"
          style={{
            paddingBlock: "var(--nv-sec-y)",
            borderBottom: "1px solid var(--nv-line)",
          }}
        >
          <div className="nv-wrap">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <div className="nv-eyebrow mb-3">Client reviews</div>
                <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
                  What founders say
                </h2>
              </div>
              <Link
                href="/work"
                className="text-[14px] no-underline hover:text-[var(--nv-accent)]"
                style={{ color: "var(--nv-muted)" }}
              >
                Explore case studies →
              </Link>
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
                    className="m-0 text-[18px] leading-relaxed font-light"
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
                      style={{ color: "var(--nv-accent)" }}
                    >
                      {rev.sector}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <CrosshairCta />
      </main>

      <Footer />
    </div>
  );
}
