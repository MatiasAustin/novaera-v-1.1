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
      href={`/portfolio/${project.slug}`}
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
      {/* Framed 4:3 Stage: Authentic client showcase cover at rest -> Interactive Brand Universe on hover */}
      <div
        className="p-4 sm:p-5"
        style={{ backgroundColor: "var(--nv-ground)" }}
      >
        <div
          className="relative w-full aspect-[4/3] overflow-hidden"
          style={{ border: "1px solid var(--nv-line)" }}
        >
          <img
            src={project.coverImage}
            alt={project.client}
            className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Interactive Brand Universe Canvas crossfade on hover */}
          <div
            className="absolute inset-0"
            style={{
              opacity: hovered ? 0.94 : 0,
              transition: "opacity 0.5s var(--nv-ease-cross)",
            }}
          >
            <BrandUniverseCanvas
              type={project.backdropType}
              brandBg={project.brandBg}
              brandInk={project.brandInk}
              pointer={pointer}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 pointer-events-none z-10 text-center">
              <span
                className="nv-display text-[clamp(24px,2.2vw,34px)]"
                style={{ color: project.brandInk }}
              >
                {project.client}
              </span>
              <span
                className="font-mono text-[11px] uppercase tracking-[0.12em] mt-2 opacity-85"
                style={{ color: project.brandInk }}
              >
                {project.exhibits.length} visual exhibits →
              </span>
            </div>
          </div>

          {/* Sharp 42x42px Cosmic Indigo Corner Arrow Badge */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-[42px] h-[42px] flex items-center justify-center text-[#F4F2EE] text-[16px] z-20 transition-all duration-300"
            style={{
              backgroundColor: "var(--nv-accent)",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translate(0, 0)" : "translate(6px, -6px)",
            }}
          >
            ↗
          </div>
        </div>
      </div>

      {/* Hairline Metadata Footer */}
      <div
        className="p-5 sm:p-6 flex flex-col gap-2 grow justify-between"
        style={{ borderTop: "1px solid var(--nv-line)" }}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="nv-eyebrow">{project.sector}</span>
            <span
              className="font-mono text-[11px]"
              style={{ color: "var(--nv-muted)" }}
            >
              {project.exhibits.length} exhibits
            </span>
          </div>
          <h3
            className="nv-display text-[22px] m-0 mb-1 transition-colors group-hover:text-[var(--nv-violet)]"
            style={{ color: "var(--nv-ink)" }}
          >
            {project.client}
          </h3>
          <p
            className="m-0 text-[14px] leading-snug line-clamp-2"
            style={{ color: "var(--nv-muted)" }}
          >
            {project.tagline}
          </p>
        </div>

        <div
          className="flex items-center justify-between pt-3 text-[12px] font-mono"
          style={{ borderTop: "1px solid var(--nv-line)" }}
        >
          <span style={{ color: "var(--nv-muted)" }}>{project.location}</span>
          <span style={{ color: "var(--nv-crimson)" }}>{project.result}</span>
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
        borderTop: "1px solid var(--nv-line)",
        paddingBlock: "var(--nv-sec-y)",
      }}
    >
      <div className="nv-wrap">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="nv-eyebrow mb-3">Portfolio &amp; Case Studies</div>
            <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
              Selected work
            </h2>
            <p
              className="m-0 mt-3 text-[16px] max-w-[560px]"
              style={{ color: "var(--nv-muted)" }}
            >
              Each brand keeps its own distinct visual identity while running on
              NOVAERA&apos;s unified digital and performance architecture.
            </p>
          </div>

          <Link
            href="/case-studies"
            className="text-[14px] no-underline transition-colors hover:text-[var(--nv-violet)]"
            style={{ color: "var(--nv-ink)" }}
          >
            Explore all case studies →
          </Link>
        </div>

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

        <Link
          href="/portfolio"
          className="group flex items-center justify-between px-6 h-[64px] text-[15px] font-medium no-underline transition-colors duration-200 hover:bg-[var(--nv-surface)]"
          style={{
            borderLeft: "1px solid var(--nv-line)",
            borderRight: "1px solid var(--nv-line)",
            borderBottom: "1px solid var(--nv-line)",
            color: "var(--nv-ink)",
          }}
        >
          <span>View full portfolio archive (50+ visual exhibits)</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1.5">
            →
          </span>
        </Link>
      </div>
    </section>
  );
};
