"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/SiteContentContext";
import { PortfolioProject } from "@/lib/site-content";
import { BrandUniverseCanvas } from "./BrandUniverseCanvas";

const WorkCard: React.FC<{ project: PortfolioProject }> = ({ project }) => {
  const [hovered, setHovered] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    });
  };

  return (
    <Link
      href={`/work/${project.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerMove={handleMove}
      className="group relative flex flex-col no-underline overflow-hidden"
      style={{
        borderRight: "1px solid var(--nv-line)",
        borderBottom: "1px solid var(--nv-line)",
        backgroundColor: "var(--nv-paper)",
      }}
    >
      {/* 4:3 Stage: Neutral editorial wordmark at rest -> Live Interactive Brand Universe on hover */}
      <div
        className="relative w-full aspect-[4/3] overflow-hidden"
        style={{ backgroundColor: "var(--nv-surface)" }}
      >
        {/* Interactive Brand Universe Canvas fading in cleanly */}
        <div
          className="absolute inset-0"
          style={{
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.55s var(--nv-ease-cross)",
          }}
        >
          <BrandUniverseCanvas
            type={project.backdropType}
            brandBg={project.brandBg}
            brandInk={project.brandInk}
            pointer={pointer}
          />
        </div>

        {/* Centered Client Wordmark */}
        <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none z-10">
          <span
            className="nv-display text-[clamp(24px,2.2vw,36px)] tracking-[-0.015em] text-center transition-colors duration-400"
            style={{
              color: hovered ? project.brandInk : "var(--nv-ink)",
            }}
          >
            {project.client}
          </span>
        </div>

        {/* Sharp 44x44px Coral Corner Arrow Badge */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-[44px] h-[44px] flex items-center justify-center text-white text-[18px] z-20 transition-all duration-300"
          style={{
            backgroundColor: "var(--nv-accent)",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translate(0, 0)" : "translate(6px, -6px)",
          }}
        >
          ↗
        </div>
      </div>

      {/* Hairline Metadata Footer */}
      <div
        className="p-5 sm:p-6 flex flex-col gap-2 grow justify-between"
        style={{ borderTop: "1px solid var(--nv-line)" }}
      >
        <p
          className="m-0 text-[14px] leading-snug line-clamp-2"
          style={{ color: "var(--nv-ink)" }}
        >
          {project.tagline}
        </p>

        <div className="flex items-center justify-between pt-2 text-[12px] font-mono">
          <span style={{ color: "var(--nv-muted)" }}>{project.sector}</span>
          <span style={{ color: "var(--nv-accent)" }}>{project.result}</span>
        </div>
      </div>
    </Link>
  );
};

export const SelectedWorkGrid: React.FC = () => {
  const { content } = useSiteContent();
  const featured = content.projects.filter((p) => p.featured).slice(0, 6);

  return (
    <section
      id="featured-work-anchor"
      style={{
        backgroundColor: "var(--nv-paper)",
        paddingBlock: "var(--nv-sec-y)",
      }}
    >
      <div className="nv-wrap">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
              Selected work
            </h2>
            <p
              className="m-0 mt-3 text-[16px] max-w-[520px]"
              style={{ color: "var(--nv-muted)" }}
            >
              Brands we&apos;ve helped stand out in crowded categories across
              Singapore and Indonesia.
            </p>
          </div>

          <Link
            href="/world"
            className="text-[14px] no-underline transition-colors hover:text-[var(--nv-accent)]"
            style={{ color: "var(--nv-muted)" }}
          >
            Or explore Novaera 3D World →
          </Link>
        </div>

        {/* Seamless 1px-bordered 3-column architectural bento grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
          style={{
            borderTop: "1px solid var(--nv-line)",
            borderLeft: "1px solid var(--nv-line)",
          }}
        >
          {featured.map((project) => (
            <WorkCard key={project.slug} project={project} />
          ))}
        </div>

        {/* Full-width "View all" bar */}
        <Link
          href="/work"
          className="group flex items-center justify-between px-6 h-[68px] text-[16px] font-medium no-underline transition-colors duration-200 hover:bg-[var(--nv-surface)]"
          style={{
            borderLeft: "1px solid var(--nv-line)",
            borderRight: "1px solid var(--nv-line)",
            borderBottom: "1px solid var(--nv-line)",
            color: "var(--nv-ink)",
          }}
        >
          <span>View all work</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1.5">
            →
          </span>
        </Link>
      </div>
    </section>
  );
};
