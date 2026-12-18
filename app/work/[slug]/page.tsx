"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useSiteContent } from "@/components/SiteContentContext";
import { BrandUniverseCanvas } from "@/components/home/BrandUniverseCanvas";
import { CrosshairCta } from "@/components/home/CrosshairCta";

export default function WorkDetailPage() {
  const params = useParams();
  const slug = String(params?.slug || "");
  const { content } = useSiteContent();

  const project =
    content.projects.find((p) => p.slug === slug) || content.projects[0];

  const otherProjects = content.projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation transparent />

      <main className="grow">
        {/* Full-Bleed Interactive Brand Universe Hero */}
        <section className="relative w-full h-[78vh] min-h-[520px] overflow-hidden">
          <BrandUniverseCanvas
            type={project.backdropType}
            brandBg={project.brandBg}
            brandInk={project.brandInk}
            interactive
          />

          {/* Centered Title Overlay */}
          <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center px-6 text-center z-10">
            <span
              className="text-[12px] font-mono uppercase tracking-[0.14em] mb-3 opacity-80"
              style={{ color: project.brandInk }}
            >
              {project.sector} · {project.year} · Drag to interact
            </span>
            <h1
              className="nv-hero-h1 m-0"
              style={{ color: project.brandInk }}
            >
              {project.client}
            </h1>
          </div>

          {/* Floating Architectural Metadata Strip */}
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
              <div className="nv-eyebrow mb-1">Based in</div>
              <div className="text-[15px]" style={{ color: "var(--nv-ink)" }}>
                {project.location}
              </div>
            </div>
            <div
              className="p-5 sm:p-6"
              style={{ borderRight: "1px solid var(--nv-line)" }}
            >
              <div className="nv-eyebrow mb-1">What we did</div>
              <div className="text-[15px]" style={{ color: "var(--nv-ink)" }}>
                {project.services.join(", ")}
              </div>
            </div>
            <div
              className="p-5 sm:p-6"
              style={{ borderRight: "1px solid var(--nv-line)" }}
            >
              <div className="nv-eyebrow mb-1">Sector</div>
              <div className="text-[15px]" style={{ color: "var(--nv-ink)" }}>
                {project.sector}
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="nv-eyebrow mb-1">Outcome</div>
              <div
                className="text-[15px] font-medium"
                style={{ color: "var(--nv-accent)" }}
              >
                {project.result}
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Case Study Narrative */}
        <section
          style={{
            paddingBlock: "var(--nv-sec-y)",
            borderBottom: "1px solid var(--nv-line)",
          }}
        >
          <div className="nv-wrap grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="nv-eyebrow mb-4">Overview</div>
              <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
                {project.title}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <p
                className="text-[20px] leading-relaxed m-0 font-light"
                style={{ color: "var(--nv-ink)" }}
              >
                {project.summary}
              </p>

              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8"
                style={{ borderTop: "1px solid var(--nv-line)" }}
              >
                <div>
                  <div className="nv-eyebrow mb-3">The challenge</div>
                  <p
                    className="m-0 text-[15px] leading-relaxed"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <div className="nv-eyebrow mb-3">What we built</div>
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
        </section>

        {/* Visual Exhibits Gallery */}
        {project.exhibits.length > 0 && (
          <section
            style={{
              paddingBlock: "var(--nv-sec-y)",
              borderBottom: "1px solid var(--nv-line)",
            }}
          >
            <div className="nv-wrap">
              <div className="nv-eyebrow mb-10">Selected deliverables</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {project.exhibits.map((ex, i) => (
                  <figure
                    key={i}
                    className="m-0 flex flex-col"
                    style={{ border: "1px solid var(--nv-line)" }}
                  >
                    <div
                      className="aspect-[16/10] overflow-hidden"
                      style={{ backgroundColor: "var(--nv-surface)" }}
                    >
                      <img
                        src={ex.url}
                        alt={ex.title}
                        className="w-full h-full object-cover block"
                      />
                    </div>
                    <figcaption
                      className="p-6"
                      style={{ borderTop: "1px solid var(--nv-line)" }}
                    >
                      <div className="nv-eyebrow mb-1.5">{ex.category}</div>
                      <div
                        className="nv-display text-[22px] mb-1.5"
                        style={{ color: "var(--nv-ink)" }}
                      >
                        {ex.title}
                      </div>
                      <p
                        className="m-0 text-[14px]"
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
        )}

        {/* Next Projects Strip */}
        <section className="py-16">
          <div className="nv-wrap">
            <div className="flex items-center justify-between mb-8">
              <span className="nv-eyebrow">More selected work</span>
              <Link
                href="/work"
                className="text-[14px] no-underline hover:text-[var(--nv-accent)]"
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
              {otherProjects.map((op) => (
                <Link
                  key={op.slug}
                  href={`/work/${op.slug}`}
                  className="p-6 no-underline transition-colors hover:bg-[var(--nv-surface)] flex flex-col justify-between gap-4"
                  style={{
                    borderRight: "1px solid var(--nv-line)",
                    borderBottom: "1px solid var(--nv-line)",
                  }}
                >
                  <div className="nv-eyebrow">{op.sector}</div>
                  <div
                    className="nv-display text-[26px]"
                    style={{ color: "var(--nv-ink)" }}
                  >
                    {op.client}
                  </div>
                  <div
                    className="font-mono text-[12px]"
                    style={{ color: "var(--nv-accent)" }}
                  >
                    {op.result} →
                  </div>
                </Link>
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
