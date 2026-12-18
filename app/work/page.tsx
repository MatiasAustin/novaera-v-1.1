"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useSiteContent } from "@/components/SiteContentContext";
import { BrandUniverseCanvas } from "@/components/home/BrandUniverseCanvas";
import { CrosshairCta } from "@/components/home/CrosshairCta";

function WorkIndexInner() {
  const { content } = useSiteContent();
  const searchParams = useSearchParams();
  const initialSector = searchParams.get("sector") || "All";

  const [sector, setSector] = useState(initialSector);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const sectors = useMemo(() => {
    const counts = new Map<string, number>();
    content.projects.forEach((p) => {
      counts.set(p.sector, (counts.get(p.sector) || 0) + 1);
    });
    return [
      { name: "All", count: content.projects.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [content.projects]);

  const filtered = useMemo(() => {
    if (sector === "All") return content.projects;
    return content.projects.filter(
      (p) => p.sector.toLowerCase() === sector.toLowerCase()
    );
  }, [content.projects, sector]);

  return (
    <main className="grow">
      {/* Editorial Header */}
      <section
        className="pt-16 pb-12 sm:pt-24 sm:pb-16"
        style={{ borderBottom: "1px solid var(--nv-line)" }}
      >
        <div className="nv-wrap">
          <div className="nv-eyebrow mb-4">Selected work</div>
          <h1
            className="nv-hero-closing m-0 max-w-[960px]"
            style={{ color: "var(--nv-ink)" }}
          >
            35+ ambitious brands built to command their category.
          </h1>
        </div>
      </section>

      {/* Hairline Sector Filter Bar + Grid/List Toggle */}
      <section style={{ borderBottom: "1px solid var(--nv-line)" }}>
        <div className="nv-wrap flex flex-wrap items-stretch justify-between gap-4">
          <div className="flex flex-wrap items-stretch">
            {sectors.map((s) => {
              const active = sector.toLowerCase() === s.name.toLowerCase();
              return (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setSector(s.name)}
                  className="h-[54px] px-4 sm:px-5 text-[14px] bg-transparent border-0 cursor-pointer flex items-center gap-2 transition-colors"
                  style={{
                    color: active ? "var(--nv-accent)" : "var(--nv-muted)",
                    borderBottom: active
                      ? "2px solid var(--nv-accent)"
                      : "2px solid transparent",
                  }}
                >
                  <span>{s.name}</span>
                  <span className="font-mono text-[11px] opacity-70">
                    {s.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="flex items-stretch"
            style={{ borderLeft: "1px solid var(--nv-line)" }}
          >
            {(["grid", "list"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setViewMode(m)}
                className="h-[54px] px-5 text-[12px] font-mono uppercase tracking-[0.08em] border-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor:
                    viewMode === m ? "var(--nv-surface)" : "transparent",
                  color: viewMode === m ? "var(--nv-ink)" : "var(--nv-muted)",
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Display */}
      <section className="py-12 sm:py-16">
        <div className="nv-wrap">
          {viewMode === "grid" ? (
            <div
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
              style={{
                borderTop: "1px solid var(--nv-line)",
                borderLeft: "1px solid var(--nv-line)",
              }}
            >
              {filtered.map((project) => {
                const isHovered = hoveredSlug === project.slug;
                return (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    onMouseEnter={() => setHoveredSlug(project.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                    className="group relative flex flex-col no-underline"
                    style={{
                      borderRight: "1px solid var(--nv-line)",
                      borderBottom: "1px solid var(--nv-line)",
                      backgroundColor: "var(--nv-paper)",
                    }}
                  >
                    <div
                      className="relative aspect-[4/3] overflow-hidden"
                      style={{ backgroundColor: "var(--nv-surface)" }}
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          opacity: isHovered ? 1 : 0,
                          transition: "opacity 0.55s var(--nv-ease-cross)",
                        }}
                      >
                        <BrandUniverseCanvas
                          type={project.backdropType}
                          brandBg={project.brandBg}
                          brandInk={project.brandInk}
                        />
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center p-6 pointer-events-none z-10">
                        <span
                          className="nv-display text-[30px] transition-colors"
                          style={{
                            color: isHovered
                              ? project.brandInk
                              : "var(--nv-ink)",
                          }}
                        >
                          {project.client}
                        </span>
                      </div>

                      <div
                        className="absolute top-0 right-0 w-[44px] h-[44px] flex items-center justify-center text-white text-[18px] z-20 transition-opacity duration-300"
                        style={{
                          backgroundColor: "var(--nv-accent)",
                          opacity: isHovered ? 1 : 0,
                        }}
                      >
                        ↗
                      </div>
                    </div>

                    <div
                      className="p-6 flex flex-col gap-3 grow justify-between"
                      style={{ borderTop: "1px solid var(--nv-line)" }}
                    >
                      <p
                        className="m-0 text-[14px] leading-snug"
                        style={{ color: "var(--nv-ink)" }}
                      >
                        {project.tagline}
                      </p>
                      <div className="flex items-center justify-between text-[12px] font-mono">
                        <span style={{ color: "var(--nv-muted)" }}>
                          {project.sector} · {project.year}
                        </span>
                        <span style={{ color: "var(--nv-accent)" }}>
                          {project.result}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div style={{ borderTop: "1px solid var(--nv-line)" }}>
              {filtered.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-[240px_1fr_180px_auto] items-center gap-4 py-7 px-4 no-underline transition-colors hover:bg-[var(--nv-surface)]"
                  style={{ borderBottom: "1px solid var(--nv-line)" }}
                >
                  <span
                    className="nv-display text-[26px] group-hover:text-[var(--nv-accent)] transition-colors"
                    style={{ color: "var(--nv-ink)" }}
                  >
                    {project.client}
                  </span>
                  <span
                    className="text-[15px]"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    {project.tagline}
                  </span>
                  <span
                    className="font-mono text-[12px]"
                    style={{ color: "var(--nv-accent)" }}
                  >
                    {project.result}
                  </span>
                  <span style={{ color: "var(--nv-ink)" }}>→</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CrosshairCta />
    </main>
  );
}

export default function WorkPage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation />
      <Suspense fallback={<div className="grow" />}>
        <WorkIndexInner />
      </Suspense>
      <Footer />
    </div>
  );
}
