"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useSiteContent } from "@/components/SiteContentContext";
import { CaseStudyExhibit, PortfolioProject } from "@/lib/site-content";
import { BrandUniverseCanvas } from "@/components/home/BrandUniverseCanvas";
import { CrosshairCta } from "@/components/home/CrosshairCta";

interface PortfolioShowcaseDetailProps {
  slug: string;
  basePath?: "/work" | "/portfolio" | "/case-studies";
}

/**
 * Unified, museum-grade Portfolio & Case Study Exhibition View:
 * - Shares 1 cohesive Cosmic-Obsidian architectural frame with the main website
 * - Preserves each client's authentic visual world & palette inside controlled frames (zero clashing)
 * - Displays ALL visual exhibits with category filtering and full-screen Lightbox inspection
 */
export const PortfolioShowcaseDetail: React.FC<PortfolioShowcaseDetailProps> = ({
  slug,
  basePath = "/work",
}) => {
  const { content } = useSiteContent();
  const project: PortfolioProject =
    content.projects.find((p) => p.slug === slug) || content.projects[0];

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightbox, setLightbox] = useState<CaseStudyExhibit | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    project.exhibits.forEach((ex) => set.add(ex.category));
    return ["All", ...Array.from(set)];
  }, [project.exhibits]);

  const visibleExhibits = useMemo(() => {
    if (activeCategory === "All") return project.exhibits;
    return project.exhibits.filter((ex) => ex.category === activeCategory);
  }, [project.exhibits, activeCategory]);

  const nextProjects = content.projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation transparent />

      <main className="grow">
        {/* 1. Interactive Client Brand Universe Hero (isolated inside architectural frame) */}
        <section
          className="relative w-full h-[74vh] min-h-[500px] overflow-hidden"
          style={{ borderBottom: "1px solid var(--nv-line)" }}
        >
          <BrandUniverseCanvas
            type={project.backdropType}
            brandBg={project.brandBg}
            brandInk={project.brandInk}
            interactive
          />

          {/* Top-left breadcrumb pill */}
          <div className="absolute top-6 left-6 z-20">
            <Link
              href={basePath}
              className="inline-flex items-center gap-2 px-4 h-[38px] text-[12px] font-mono uppercase tracking-[0.08em] no-underline"
              style={{
                backgroundColor: "var(--nv-paper)",
                border: "1px solid var(--nv-line)",
                color: "var(--nv-ink)",
              }}
            >
              <span>← All work</span>
            </Link>
          </div>

          {/* Center Title */}
          <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center px-6 text-center z-10">
            <span
              className="text-[12px] font-mono uppercase tracking-[0.14em] mb-3 opacity-85"
              style={{ color: project.brandInk }}
            >
              {project.sector} · {project.year} · Drag to interact
            </span>
            <h1 className="nv-hero-h1 m-0" style={{ color: project.brandInk }}>
              {project.client}
            </h1>
          </div>

          {/* Bottom Architectural Metadata Strip */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20 grid grid-cols-2 lg:grid-cols-4"
            style={{
              backgroundColor: "var(--nv-paper)",
              borderTop: "1px solid var(--nv-line)",
            }}
          >
            <div
              className="p-5 sm:p-6"
              style={{ borderRight: "1px solid var(--nv-line)" }}
            >
              <div className="nv-eyebrow mb-1">Market</div>
              <div className="text-[15px]" style={{ color: "var(--nv-ink)" }}>
                {project.location}
              </div>
            </div>
            <div
              className="p-5 sm:p-6"
              style={{ borderRight: "1px solid var(--nv-line)" }}
            >
              <div className="nv-eyebrow mb-1">Scope</div>
              <div className="text-[14px]" style={{ color: "var(--nv-ink)" }}>
                {project.services.join(" · ")}
              </div>
            </div>
            <div
              className="p-5 sm:p-6"
              style={{ borderRight: "1px solid var(--nv-line)" }}
            >
              <div className="nv-eyebrow mb-1">Visual Exhibits</div>
              <div className="text-[15px]" style={{ color: "var(--nv-ink)" }}>
                {project.exhibits.length} Deliverables
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="nv-eyebrow mb-1">Verified Outcome</div>
              <div
                className="text-[15px] font-medium"
                style={{ color: "var(--nv-crimson)" }}
              >
                {project.result}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Executive Narrative & Commercial Metrics */}
        <section
          style={{
            paddingBlock: "var(--nv-sec-y)",
            borderBottom: "1px solid var(--nv-line)",
          }}
        >
          <div className="nv-wrap space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5">
                <div className="nv-eyebrow mb-4">Case study overview</div>
                <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
                  {project.title}
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-10">
                <p
                  className="text-[19px] leading-relaxed m-0"
                  style={{ color: "var(--nv-ink)" }}
                >
                  {project.summary}
                </p>

                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8"
                  style={{ borderTop: "1px solid var(--nv-line)" }}
                >
                  <div>
                    <div className="nv-eyebrow mb-3">The Challenge</div>
                    <p
                      className="m-0 text-[15px] leading-relaxed"
                      style={{ color: "var(--nv-muted)" }}
                    >
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <div className="nv-eyebrow mb-3">The System Built</div>
                    <p
                      className="m-0 text-[15px] leading-relaxed"
                      style={{ color: "var(--nv-muted)" }}
                    >
                      {project.solution}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3-Column Metric Proof Strip */}
            {project.metrics?.length > 0 && (
              <div
                className="grid grid-cols-1 sm:grid-cols-3"
                style={{
                  borderTop: "1px solid var(--nv-line)",
                  borderLeft: "1px solid var(--nv-line)",
                }}
              >
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-7 sm:p-8"
                    style={{
                      backgroundColor: "var(--nv-surface)",
                      borderRight: "1px solid var(--nv-line)",
                      borderBottom: "1px solid var(--nv-line)",
                    }}
                  >
                    <div
                      className="nv-display text-[clamp(30px,3vw,46px)] leading-none mb-2"
                      style={{ color: "var(--nv-ink)" }}
                    >
                      {m.value}
                    </div>
                    <div
                      className="text-[13px]"
                      style={{ color: "var(--nv-muted)" }}
                    >
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 3. Complete Category-Filtered Visual Exhibition Gallery */}
        <section
          style={{
            paddingBlock: "var(--nv-sec-y)",
            borderBottom: "1px solid var(--nv-line)",
          }}
        >
          <div className="nv-wrap">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div className="nv-eyebrow mb-2">
                  Complete visual archive ({project.exhibits.length} artifacts)
                </div>
                <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
                  Every touchpoint, in one cohesive system
                </h2>
              </div>

              {/* Clean Hairline Discipline Filter */}
              <div
                className="flex flex-wrap"
                style={{
                  borderTop: "1px solid var(--nv-line)",
                  borderLeft: "1px solid var(--nv-line)",
                }}
              >
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className="px-4 h-[40px] text-[12px] font-mono uppercase tracking-[0.06em] border-0 cursor-pointer transition-colors"
                      style={{
                        backgroundColor: active
                          ? "var(--nv-accent)"
                          : "var(--nv-paper)",
                        color: active ? "#F4F2EE" : "var(--nv-muted)",
                        borderRight: "1px solid var(--nv-line)",
                        borderBottom: "1px solid var(--nv-line)",
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Museum-grade exhibition grid: uniform framing, zero clash */}
            <div
              className="grid grid-cols-1 md:grid-cols-2"
              style={{
                borderTop: "1px solid var(--nv-line)",
                borderLeft: "1px solid var(--nv-line)",
              }}
            >
              {visibleExhibits.map((ex, i) => (
                <figure
                  key={`${ex.url}-${i}`}
                  onClick={() => setLightbox(ex)}
                  className="group m-0 flex flex-col cursor-pointer transition-colors hover:bg-[var(--nv-surface)]"
                  style={{
                    borderRight: "1px solid var(--nv-line)",
                    borderBottom: "1px solid var(--nv-line)",
                  }}
                >
                  {/* Controlled neutral stage padding so client art never clashes with Obsidian chrome */}
                  <div
                    className="p-4 sm:p-6"
                    style={{ backgroundColor: "var(--nv-ground)" }}
                  >
                    <div
                      className="aspect-[16/10] overflow-hidden relative"
                      style={{ border: "1px solid var(--nv-line)" }}
                    >
                      <img
                        src={ex.url}
                        alt={ex.title}
                        loading="lazy"
                        className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <figcaption
                    className="p-6 flex flex-col gap-1.5 grow justify-between"
                    style={{ borderTop: "1px solid var(--nv-line)" }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="nv-eyebrow">{ex.category}</span>
                      <span
                        className="text-[11px] font-mono opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ color: "var(--nv-muted)" }}
                      >
                        Inspect ↗
                      </span>
                    </div>
                    <div
                      className="nv-display text-[21px] mt-1"
                      style={{ color: "var(--nv-ink)" }}
                    >
                      {ex.title}
                    </div>
                    <p
                      className="m-0 text-[14px] leading-relaxed"
                      style={{ color: "var(--nv-muted)" }}
                    >
                      {ex.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Next Case Studies */}
        <section className="py-16">
          <div className="nv-wrap">
            <div className="flex items-center justify-between mb-8">
              <span className="nv-eyebrow">Continue exploring</span>
              <Link
                href={basePath}
                className="text-[14px] no-underline hover:text-[var(--nv-violet)]"
                style={{ color: "var(--nv-ink)" }}
              >
                All projects →
              </Link>
            </div>

            <div
              className="grid grid-cols-1 md:grid-cols-3"
              style={{
                borderTop: "1px solid var(--nv-line)",
                borderLeft: "1px solid var(--nv-line)",
              }}
            >
              {nextProjects.map((np) => (
                <Link
                  key={np.slug}
                  href={`${basePath}/${np.slug}`}
                  className="group p-6 no-underline transition-colors hover:bg-[var(--nv-surface)] flex flex-col justify-between gap-5"
                  style={{
                    borderRight: "1px solid var(--nv-line)",
                    borderBottom: "1px solid var(--nv-line)",
                  }}
                >
                  <div className="aspect-[16/10] overflow-hidden" style={{ border: "1px solid var(--nv-line)" }}>
                    <img
                      src={np.coverImage}
                      alt={np.client}
                      className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div>
                    <div className="nv-eyebrow mb-1">{np.sector}</div>
                    <div
                      className="nv-display text-[24px] mb-1"
                      style={{ color: "var(--nv-ink)" }}
                    >
                      {np.client}
                    </div>
                    <div
                      className="font-mono text-[12px]"
                      style={{ color: "var(--nv-crimson)" }}
                    >
                      {np.result} →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CrosshairCta />
      </main>

      <Footer />

      {/* Full-Screen Exhibit Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-10"
          style={{
            backgroundColor: "rgba(15, 14, 15, 0.92)",
            backdropFilter: "blur(10px)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-[1160px] w-full flex flex-col"
            style={{
              backgroundColor: "var(--nv-paper)",
              border: "1px solid var(--nv-line)",
            }}
          >
            <div
              className="flex items-center justify-between px-6 py-4"
              style={{ borderBottom: "1px solid var(--nv-line)" }}
            >
              <div>
                <span className="nv-eyebrow mr-3">{lightbox.category}</span>
                <span
                  className="text-[15px] font-medium"
                  style={{ color: "var(--nv-ink)" }}
                >
                  {lightbox.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="px-3 h-[34px] text-[12px] font-mono uppercase bg-transparent cursor-pointer"
                style={{
                  border: "1px solid var(--nv-line)",
                  color: "var(--nv-ink)",
                }}
              >
                Close ×
              </button>
            </div>
            <div
              className="p-4 sm:p-6 flex items-center justify-center max-h-[74vh] overflow-hidden"
              style={{ backgroundColor: "var(--nv-ground)" }}
            >
              <img
                src={lightbox.url}
                alt={lightbox.title}
                className="max-w-full max-h-[68vh] object-contain block"
              />
            </div>
            <div
              className="px-6 py-4 text-[14px]"
              style={{
                borderTop: "1px solid var(--nv-line)",
                color: "var(--nv-muted)",
              }}
            >
              {lightbox.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
