"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/SiteContentContext";
import { useTheme } from "@/components/ThemeContext";

/**
 * Futuristic Cosmic-Obsidian Sticky Orbital Hero:
 * - 230vh scroll runway with 100vh sticky viewport
 * - Combines NOVAERA's original Cosmic Orbital Ellipses + satellites WITH
 *   interactive cursor crosshair, radial dot-matrix spotlight, and live Conway's Game of Life
 *   in Cosmic Indigo (#3930B8), Nebula Violet (#6B60CC), and Orbit Crimson (#CC5F61)
 * - 3-phase scroll choreography: word split & blur -> closing manifesto rise -> viewport scale-down inset
 */
export const OrbitalHero: React.FC = () => {
  const { content } = useSiteContent();
  const { theme } = useTheme();

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.52, y: 0.48, tx: 0.52, ty: 0.48 });

  const [scrollState, setScrollState] = useState({
    split: 0,
    rise: 0,
    inset: 0,
  });
  const [cycleIdx, setCycleIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setCycleIdx((i) => i + 1), 2800);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const prog = Math.min(1, Math.max(0, -rect.top / total));

      const split = Math.min(1, prog / 0.42);
      const rise = Math.min(1, Math.max(0, (prog - 0.36) / 0.34));
      const inset = Math.min(1, Math.max(0, (prog - 0.72) / 0.28));

      setScrollState({ split, rise, inset });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Live Conway's Game of Life grid in bottom-right sector
    const cols = 22;
    const rows = 13;
    let grid = Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => (Math.random() > 0.68 ? 1 : 0))
    );
    let lastGen = 0;

    const stepLife = () => {
      const next = grid.map((r) => [...r]);
      let alive = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let n = 0;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              n += grid[(r + dr + rows) % rows][(c + dc + cols) % cols];
            }
          }
          next[r][c] =
            grid[r][c] === 1 ? (n === 2 || n === 3 ? 1 : 0) : n === 3 ? 1 : 0;
          alive += next[r][c];
        }
      }
      if (alive < 16) {
        for (let i = 0; i < 36; i++) {
          next[Math.floor(Math.random() * rows)][
            Math.floor(Math.random() * cols)
          ] = 1;
        }
      }
      grid = next;
    };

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

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      const t = reduced ? 0 : (now - start) * 0.001;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.09;
      p.y += (p.ty - p.y) * 0.09;

      const cx = p.x * w;
      const cy = p.y * h;

      ctx.clearRect(0, 0, w, h);

      const isDark = theme === "dark";
      const lineMuted = isDark
        ? "rgba(244, 242, 238, 0.09)"
        : "rgba(27, 25, 25, 0.09)";
      const dotMuted = isDark
        ? "rgba(244, 242, 238, 0.14)"
        : "rgba(27, 25, 25, 0.12)";
      const indigo = "#3930B8";
      const violet = "#6B60CC";
      const crimson = "#CC5F61";

      // 1. Radial Cosmic Dot-Matrix Spotlight following cursor
      const step = 28;
      const radius = 220;
      const sx = Math.max(0, Math.floor((cx - radius) / step) * step);
      const ex = Math.min(w, cx + radius);
      const sy = Math.max(0, Math.floor((cy - radius) / step) * step);
      const ey = Math.min(h, cy + radius);

      for (let x = sx; x <= ex; x += step) {
        for (let y = sy; y <= ey; y += step) {
          const dist = Math.hypot(x - cx, y - cy);
          if (dist < radius) {
            const k = 1 - dist / radius;
            ctx.fillStyle = k > 0.65 ? violet : k > 0.4 ? indigo : dotMuted;
            ctx.globalAlpha = k * 0.65;
            ctx.fillRect(x - 1, y - 1, 2.4, 2.4);
          }
        }
      }
      ctx.globalAlpha = 1;

      // 2. Three Tilted Cosmic Orbital Ellipses + Moving Satellites
      const ox = w * (0.5 + (p.x - 0.5) * 0.08);
      const oy = h * (0.5 + (p.y - 0.5) * 0.08);
      const baseR = Math.min(w, h) * 0.36;

      const orbits = [
        { rx: baseR * 1.32, ry: baseR * 0.44, rot: -0.36 + t * 0.03, color: indigo, alpha: isDark ? 0.5 : 0.32 },
        { rx: baseR * 1.05, ry: baseR * 0.36, rot: 0.28 - t * 0.025, color: violet, alpha: isDark ? 0.44 : 0.28 },
        { rx: baseR * 1.56, ry: baseR * 0.56, rot: -0.14 + t * 0.02, color: crimson, alpha: isDark ? 0.26 : 0.2 },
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

        const angle = t * (0.35 + idx * 0.14) + idx * 2.1;
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = orb.color;
        ctx.fillRect(Math.cos(angle) * orb.rx - 3, Math.sin(angle) * orb.ry - 3, 6, 6);
        ctx.restore();
      });

      // 3. Dynamic Crosshair + Cosmic Intersection Marker
      ctx.strokeStyle = lineMuted;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();

      ctx.fillStyle = violet;
      ctx.fillRect(cx - 2.5, cy - 2.5, 5, 5);

      // 4. Live Conway's Game of Life (bottom-right sector)
      if (!reduced && now - lastGen > 240) {
        stepLife();
        lastGen = now;
      }

      const cell = 6;
      const gap = 3;
      const padRight = Math.max(24, w * 0.04);
      const padBottom = Math.max(76, h * 0.1);
      const gx0 = w - padRight - cols * (cell + gap);
      const gy0 = h - padBottom - rows * (cell + gap);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (grid[r][c]) {
            ctx.fillStyle =
              (r + c) % 4 === 0
                ? crimson
                : (r + c) % 2 === 0
                ? violet
                : dotMuted;
            ctx.globalAlpha = (r + c) % 2 === 0 ? 0.78 : 0.45;
            ctx.fillRect(gx0 + c * (cell + gap), gy0 + r * (cell + gap), cell, cell);
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [theme]);

  const headlineWords = content.hero.headline.split(" ");
  const manifestoWord =
    content.hero.manifestoWords[cycleIdx % content.hero.manifestoWords.length];
  const activeProject =
    content.projects[cycleIdx % Math.max(1, content.projects.length)];

  const frameScale = 1 - scrollState.inset * 0.13;
  const cornerOpacity = Math.max(0, 1 - scrollState.split * 1.45);

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className="relative w-full"
      style={{
        height: "230vh",
        backgroundColor: "var(--nv-ground)",
      }}
    >
      <div className="sticky top-[72px] h-[calc(100vh-72px)] w-full flex items-center justify-center overflow-hidden">
        <div
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            pointerRef.current.tx = Math.min(
              0.86,
              Math.max(0.14, (e.clientX - rect.left) / rect.width)
            );
            pointerRef.current.ty = Math.min(
              0.86,
              Math.max(0.14, (e.clientY - rect.top) / rect.height)
            );
          }}
          onPointerLeave={() => {
            pointerRef.current.tx = 0.52;
            pointerRef.current.ty = 0.48;
          }}
          style={{
            transform: `scale(${frameScale})`,
            backgroundColor: "var(--nv-paper)",
            border:
              scrollState.inset > 0.02
                ? "1px solid var(--nv-line)"
                : "1px solid transparent",
          }}
          className="relative w-full h-full overflow-hidden flex flex-col justify-between"
        >
          {/* Futuristic Cosmic Orbital + Crosshair + Spotlight + Game of Life Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
          />

          {/* Top Corners Live Telemetry (anchored strictly at top so center H1 never collides) */}
          <div
            style={{ opacity: cornerOpacity }}
            className="relative z-20 flex items-start justify-between px-6 sm:px-10 pt-6 sm:pt-8 pointer-events-none"
          >
            {/* Top-Left: Live Cycling Case Study Preview */}
            {activeProject && (
              <Link
                href={`/portfolio/${activeProject.slug}`}
                className="pointer-events-auto hidden sm:flex items-center gap-3.5 no-underline group"
              >
                <div
                  className="w-[72px] h-[50px] overflow-hidden shrink-0"
                  style={{ border: "1px solid var(--nv-line)" }}
                >
                  <img
                    src={activeProject.coverImage}
                    alt={activeProject.client}
                    className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="text-[12px] leading-snug">
                  <div className="nv-eyebrow text-[10px]">Featured Work</div>
                  <div
                    className="font-medium"
                    style={{ color: "var(--nv-ink)" }}
                  >
                    {activeProject.client}{" "}
                    <span style={{ color: "var(--nv-crimson)" }}>
                      · {activeProject.result}
                    </span>
                  </div>
                </div>
              </Link>
            )}

            {/* Top-Right: Cycling Pixel-Matrix Brand Pillar */}
            <Link
              href="/world"
              className="pointer-events-auto text-right no-underline group ml-auto"
            >
              <div className="nv-eyebrow text-[10px] group-hover:text-[var(--nv-crimson)] transition-colors">
                Orbital Discipline · 3D Studio ↗
              </div>
              <div
                className="font-mono text-[clamp(16px,1.8vw,26px)] tracking-[0.22em] font-medium mt-0.5"
                style={{ color: "var(--nv-ink)" }}
              >
                {manifestoWord}
              </div>
            </Link>
          </div>

          {/* Phase 1: Centerpiece Headline + CTAs (splits horizontally with blur on scroll) */}
          <div className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center px-6 sm:px-12 text-center">
            <div
              style={{
                opacity: Math.max(0, 1 - scrollState.split * 1.15),
              }}
              className="max-w-[1040px] flex flex-col items-center gap-6"
            >
              <h1 className="nv-hero-h1 m-0" style={{ color: "var(--nv-ink)" }}>
                {headlineWords.map((word, idx) => {
                  const isLeft = idx < headlineWords.length / 2;
                  const shift =
                    (isLeft ? -1 : 1) *
                    scrollState.split *
                    (40 + (idx % 3) * 16);
                  return (
                    <span
                      key={`${word}-${idx}`}
                      className="inline-block mr-[0.24em] will-change-transform"
                      style={{
                        transform: `translate3d(${shift}px, 0, 0)`,
                        filter: `blur(${scrollState.split * 6}px)`,
                      }}
                    >
                      {word}
                    </span>
                  );
                })}
              </h1>

              <p
                className="m-0 text-[16px] sm:text-[19px] max-w-[640px]"
                style={{ color: "var(--nv-muted)" }}
              >
                Creative, digital &amp; performance growth systems for ambitious
                brands across Singapore and Indonesia.
              </p>

              <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <Link
                  href="/contact"
                  id="hero-primary-cta"
                  className="inline-flex items-center gap-2.5 px-7 h-[52px] text-[15px] font-medium no-underline transition-colors text-[#F4F2EE] bg-[var(--nv-accent)] hover:bg-[var(--nv-accent-hover)]"
                >
                  <span>Start a Project</span>
                  <span>→</span>
                </Link>

                <Link
                  href="/world"
                  id="hero-secondary-cta"
                  className="inline-flex items-center gap-2.5 px-7 h-[52px] text-[15px] font-medium no-underline transition-colors hover:bg-[var(--nv-surface)]"
                  style={{
                    border: "1px solid var(--nv-line)",
                    color: "var(--nv-ink)",
                    backgroundColor:
                      "color-mix(in srgb, var(--nv-paper) 75%, transparent)",
                  }}
                >
                  <span>Explore 3D Planet</span>
                  <span style={{ color: "var(--nv-crimson)" }}>↗</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Phase 2: Closing Manifesto rises sharply as H1 splits away */}
          <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center px-6 sm:px-14">
            <p
              className="nv-hero-closing text-center max-w-[960px] m-0 will-change-transform"
              style={{
                color: "var(--nv-ink)",
                opacity: scrollState.rise,
                transform: `translate3d(0, ${(1 - scrollState.rise) * 44}px, 0)`,
                filter: `blur(${(1 - scrollState.rise) * 8}px)`,
              }}
            >
              {content.hero.closingHeadline}
            </p>
          </div>

          {/* Bottom 4-Column Architectural Proof Strip */}
          <div
            style={{
              opacity: cornerOpacity,
              borderTop: "1px solid var(--nv-line)",
              backgroundColor:
                "color-mix(in srgb, var(--nv-paper) 82%, transparent)",
            }}
            className="relative z-20 w-full"
          >
            <div className="nv-wrap grid grid-cols-2 lg:grid-cols-4">
              {content.hero.metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className="py-4 pr-4 lg:px-5 first:lg:pl-0 flex items-baseline gap-3"
                  style={{
                    borderRight:
                      idx < content.hero.metrics.length - 1
                        ? "1px solid var(--nv-line)"
                        : "none",
                  }}
                >
                  <span
                    className="nv-display text-[22px] sm:text-[26px]"
                    style={{ color: "var(--nv-ink)" }}
                  >
                    {m.value}
                  </span>
                  <span
                    className="text-[11px] font-mono uppercase tracking-[0.06em]"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
