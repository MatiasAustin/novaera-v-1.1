"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useSiteContent } from "@/components/SiteContentContext";
import { BrandUniverseCanvas } from "@/components/home/BrandUniverseCanvas";

export default function LabPage() {
  const { content } = useSiteContent();
  const [activeSlug, setActiveSlug] = useState(
    content.projects[0]?.slug || "crumb-and-co"
  );

  const activeProject =
    content.projects.find((p) => p.slug === activeSlug) || content.projects[0];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation />

      <main className="grow">
        {/* Lab Header */}
        <section
          className="pt-16 pb-12 sm:pt-24 sm:pb-16"
          style={{ borderBottom: "1px solid var(--nv-line)" }}
        >
          <div className="nv-wrap flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="nv-eyebrow mb-4">Novaera Lab</div>
              <h1
                className="nv-hero-closing m-0 max-w-[820px]"
                style={{ color: "var(--nv-ink)" }}
              >
                Interactive 3D worlds, brand universes & generative motion.
              </h1>
            </div>

            <Link
              href="/world"
              className="inline-flex items-center gap-3 px-7 h-[54px] text-[15px] font-medium no-underline bg-[var(--nv-accent)] text-white hover:bg-[var(--nv-ink)] transition-colors shrink-0"
            >
              <span>Open Novaera 3D World</span>
              <span>→</span>
            </Link>
          </div>
        </section>

        {/* Interactive Brand Universes Live Playground */}
        <section
          className="py-16"
          style={{ borderBottom: "1px solid var(--nv-line)" }}
        >
          <div className="nv-wrap">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <div className="nv-eyebrow mb-1">
                  Experiment 01 · Live Interactive Backdrops
                </div>
                <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
                  Brand Universes
                </h2>
              </div>

              <div className="flex flex-wrap gap-0" style={{ border: "1px solid var(--nv-line)" }}>
                {content.projects.map((p) => {
                  const isSelected = p.slug === activeProject.slug;
                  return (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => setActiveSlug(p.slug)}
                      className="px-4 h-[42px] text-[13px] border-0 cursor-pointer transition-colors"
                      style={{
                        backgroundColor: isSelected
                          ? "var(--nv-ink)"
                          : "var(--nv-paper)",
                        color: isSelected
                          ? "var(--nv-paper)"
                          : "var(--nv-muted)",
                        borderRight: "1px solid var(--nv-line)",
                      }}
                    >
                      {p.client}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Draggable Stage */}
            <div
              className="relative w-full h-[540px] overflow-hidden"
              style={{ border: "1px solid var(--nv-line)" }}
            >
              <BrandUniverseCanvas
                type={activeProject.backdropType}
                brandBg={activeProject.brandBg}
                brandInk={activeProject.brandInk}
                interactive
              />

              <div
                className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-4 px-5 py-3.5"
                style={{
                  backgroundColor: "var(--nv-paper)",
                  border: "1px solid var(--nv-line)",
                }}
              >
                <div className="text-[14px]">
                  <strong style={{ color: "var(--nv-ink)" }}>
                    {activeProject.client}
                  </strong>{" "}
                  <span style={{ color: "var(--nv-muted)" }}>
                    — {activeProject.tagline}
                  </span>
                </div>
                <Link
                  href={`/work/${activeProject.slug}`}
                  className="text-[13px] font-mono no-underline"
                  style={{ color: "var(--nv-accent)" }}
                >
                  Open full case study →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Experiment 02: Novaera 3D Monolith + MCP Studio */}
        <section className="py-16">
          <div className="nv-wrap grid grid-cols-1 md:grid-cols-2 gap-0" style={{ borderTop: "1px solid var(--nv-line)", borderLeft: "1px solid var(--nv-line)" }}>
            <Link
              href="/world"
              className="group p-10 no-underline transition-colors hover:bg-[var(--nv-surface)] flex flex-col justify-between gap-8"
              style={{
                borderRight: "1px solid var(--nv-line)",
                borderBottom: "1px solid var(--nv-line)",
              }}
            >
              <div>
                <div className="nv-eyebrow mb-3">Experiment 02 · Three.js WebGL</div>
                <h3
                  className="nv-display text-[32px] m-0 mb-3 group-hover:text-[var(--nv-accent)] transition-colors"
                  style={{ color: "var(--nv-ink)" }}
                >
                  Novaera 3D Starburst Studio
                </h3>
                <p
                  className="m-0 text-[15px] leading-relaxed"
                  style={{ color: "var(--nv-muted)" }}
                >
                  A real-time WebGL sculpture of our 6-ray starburst mark with
                  four clickable orbiting brand artifacts.
                </p>
              </div>
              <span className="text-[14px] font-medium" style={{ color: "var(--nv-ink)" }}>
                Launch 3D Studio →
              </span>
            </Link>

            <Link
              href="/portfolio"
              className="group p-10 no-underline transition-colors hover:bg-[var(--nv-surface)] flex flex-col justify-between gap-8"
              style={{
                borderRight: "1px solid var(--nv-line)",
                borderBottom: "1px solid var(--nv-line)",
              }}
            >
              <div>
                <div className="nv-eyebrow mb-3">Archive · 54+ Visual Exhibits</div>
                <h3
                  className="nv-display text-[32px] m-0 mb-3 group-hover:text-[var(--nv-violet)] transition-colors"
                  style={{ color: "var(--nv-ink)" }}
                >
                  Complete Brand Systems Archive
                </h3>
                <p
                  className="m-0 text-[15px] leading-relaxed"
                  style={{ color: "var(--nv-muted)" }}
                >
                  Inspect every identity kit, packaging system, storefront UI,
                  and growth architecture built for our clients.
                </p>
              </div>
              <span className="text-[14px] font-medium" style={{ color: "var(--nv-ink)" }}>
                Explore Portfolio Archive →
              </span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
