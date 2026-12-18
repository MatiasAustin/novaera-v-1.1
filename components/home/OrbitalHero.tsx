"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/SiteContentContext";
import { useTheme } from "@/components/ThemeContext";

/**
 * Original NOVAERA Cosmic Orbital Horizon Hero:
 * - Distinct from thebranx.com's 4-quadrant split (zero copyright overlap)
 * - Live interactive orbital ellipses, drifting cosmic coordinates & cursor meridian
 *   using official Figma palette (#1B1919 Obsidian, #F4F2EE Ivory, #3930B8 Cosmic Indigo,
 *   #6B60CC Nebula Violet, #CC5F61 Orbit Crimson)
 * - Momo Trust Display headline + Mona Sans body + 4-column architectural proof strip
 */
export const OrbitalHero: React.FC = () => {
  const { content } = useSiteContent();
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.68, y: 0.42, tx: 0.68, ty: 0.42 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const start = performance.now();

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      const t = reduced ? 0 : (now - start) * 0.001;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.06;
      p.y += (p.ty - p.y) * 0.06;

      ctx.clearRect(0, 0, w, h);

      const isDark = theme === "dark";
      const lineMuted = isDark
        ? "rgba(244, 242, 238, 0.08)"
        : "rgba(27, 25, 25, 0.08)";
      const indigo = "#3930B8";
      const violet = "#6B60CC";
      const crimson = "#CC5F61";

      // Orbital center anchored softly toward right-center so typography stays crisp on left
      const ox = w * (0.72 + (p.x - 0.5) * 0.06);
      const oy = h * (0.46 + (p.y - 0.5) * 0.06);
      const baseR = Math.min(w, h) * 0.36;

      // 3 tilted cosmic orbital ellipses
      const orbits = [
        { rx: baseR * 1.18, ry: baseR * 0.42, rot: -0.42 + t * 0.04, color: indigo, alpha: isDark ? 0.52 : 0.32 },
        { rx: baseR * 0.92, ry: baseR * 0.34, rot: 0.28 - t * 0.03, color: violet, alpha: isDark ? 0.44 : 0.26 },
        { rx: baseR * 1.44, ry: baseR * 0.54, rot: -0.18 + t * 0.02, color: crimson, alpha: isDark ? 0.28 : 0.2 },
      ];

      orbits.forEach((orb, idx) => {
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(orb.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, orb.rx, orb.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = orb.color;
        ctx.globalAlpha = orb.alpha;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Orbiting satellite node along each ring
        const angle = t * (0.35 + idx * 0.14) + idx * 2.1;
        const sx = Math.cos(angle) * orb.rx;
        const sy = Math.sin(angle) * orb.ry;
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = orb.color;
        ctx.fillRect(sx - 3, sy - 3, 6, 6);
        ctx.restore();
      });

      // Subtle architectural meridian crosshair tracking cursor
      const cx = p.x * w;
      const cy = p.y * h;
      ctx.strokeStyle = lineMuted;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();

      // Cosmic Indigo coordinate intersection tick
      ctx.fillStyle = violet;
      ctx.fillRect(cx - 2.5, cy - 2.5, 5, 5);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [theme]);

  return (
    <section
      id="hero-section"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.tx = (e.clientX - rect.left) / rect.width;
        pointerRef.current.ty = (e.clientY - rect.top) / rect.height;
      }}
      className="relative w-full min-h-[calc(100vh-108px)] flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: "var(--nv-paper)",
        borderBottom: "1px solid var(--nv-line)",
      }}
    >
      {/* Interactive Cosmic Orbital Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Main Editorial Hero Content */}
      <div className="nv-wrap relative z-10 grow flex flex-col justify-center py-16 sm:py-24">
        <div className="max-w-[920px] space-y-7">
          <div className="nv-eyebrow">
            NOVAERA STUDIO · SINGAPORE &amp; JAKARTA
          </div>

          <h1 className="nv-hero-h1 m-0" style={{ color: "var(--nv-ink)" }}>
            {content.hero.headline}
          </h1>

          <p
            className="m-0 text-[18px] sm:text-[21px] leading-relaxed max-w-[660px]"
            style={{ color: "var(--nv-muted)" }}
          >
            {content.description}
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              id="hero-primary-cta"
              className="inline-flex items-center gap-3 px-8 h-[56px] text-[15px] font-medium no-underline transition-colors duration-200 text-[#F4F2EE] bg-[var(--nv-accent)] hover:bg-[var(--nv-accent-hover)]"
            >
              <span>Start a Project</span>
              <span>→</span>
            </Link>

            <Link
              href="/world"
              id="hero-secondary-cta"
              className="inline-flex items-center gap-3 px-8 h-[56px] text-[15px] font-medium no-underline transition-colors duration-200 hover:bg-[var(--nv-surface)]"
              style={{
                border: "1px solid var(--nv-line)",
                color: "var(--nv-ink)",
              }}
            >
              <span>Explore 3D World</span>
              <span style={{ color: "var(--nv-crimson)" }}>↗</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Architectural Proof Strip */}
      <div
        className="relative z-10 w-full"
        style={{
          borderTop: "1px solid var(--nv-line)",
          backgroundColor: "color-mix(in srgb, var(--nv-paper) 86%, transparent)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="nv-wrap grid grid-cols-2 lg:grid-cols-4">
          {content.hero.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className="py-6 pr-6 lg:px-6 first:lg:pl-0"
              style={{
                borderRight:
                  idx < content.hero.metrics.length - 1
                    ? "1px solid var(--nv-line)"
                    : "none",
              }}
            >
              <div
                className="nv-display text-[clamp(24px,2.4vw,38px)] leading-none"
                style={{ color: "var(--nv-ink)" }}
              >
                {metric.value}
              </div>
              <div
                className="text-[12px] font-mono uppercase tracking-[0.08em] mt-2"
                style={{ color: "var(--nv-muted)" }}
              >
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
