"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/SiteContentContext";
import { useTheme } from "@/components/ThemeContext";

/**
 * Interactive 4-Quadrant Sticky Hero modeled on thebranx.com:
 * - 260vh scroll runway with 100vh sticky viewport
 * - Live interactive crosshair + dot-matrix spotlight canvas
 * - Q0: Cycling Work thumbnails | Q1: Pixel-matrix Manifesto | Q2: Proof Metrics | Q3: Live Conway's Game of Life in Novaera Coral
 * - 3-phase scroll choreography: word split -> closing reveal -> frame scale-down inset
 */
export const QuadrantHero: React.FC = () => {
  const { content } = useSiteContent();
  const { theme } = useTheme();

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });

  const [scrollState, setScrollState] = useState({
    split: 0,
    rise: 0,
    inset: 0,
  });
  const [activeQuad, setActiveQuad] = useState<number | null>(null);
  const [cycleIdx, setCycleIdx] = useState(0);

  // Cycle quadrant content every 2.8s
  useEffect(() => {
    const id = window.setInterval(() => {
      setCycleIdx((i) => i + 1);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  // Scroll choreography listener
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const prog = Math.min(1, Math.max(0, -rect.top / total));

      const split = Math.min(1, prog / 0.42);
      const rise = Math.min(1, Math.max(0, (prog - 0.38) / 0.34));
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

  // Live Crosshair + Dot-Matrix Spotlight + Q3 Conway's Game of Life Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Conway's Game of Life grid for Q3 (bottom-right quadrant)
    const cols = 22;
    const rows = 14;
    let grid = Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => (Math.random() > 0.68 ? 1 : 0))
    );
    let lastGen = 0;

    const stepLife = () => {
      const next = grid.map((row) => [...row]);
      let alive = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let n = 0;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const rr = (r + dr + rows) % rows;
              const cc = (c + dc + cols) % cols;
              n += grid[rr][cc];
            }
          }
          if (grid[r][c] === 1) {
            next[r][c] = n === 2 || n === 3 ? 1 : 0;
          } else {
            next[r][c] = n === 3 ? 1 : 0;
          }
          alive += next[r][c];
        }
      }
      if (alive < 16) {
        for (let i = 0; i < 36; i++) {
          next[Math.floor(Math.random() * rows)][Math.floor(Math.random() * cols)] = 1;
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

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.1;
      p.y += (p.ty - p.y) * 0.1;

      const cx = p.x * w;
      const cy = p.y * h;

      ctx.clearRect(0, 0, w, h);

      const isDark = theme === "dark";
      const lineColor = isDark ? "rgba(255,255,255,0.12)" : "rgba(27,25,25,0.1)";
      const dotBase = isDark ? "rgba(255,255,255,0.14)" : "rgba(27,25,25,0.12)";
      const accent = isDark ? "#6B60CC" : "#3930B8";

      // Subtle architectural dot-matrix spotlight around cursor
      const step = 28;
      const radius = 210;
      const startX = Math.max(0, Math.floor((cx - radius) / step) * step);
      const endX = Math.min(w, cx + radius);
      const startY = Math.max(0, Math.floor((cy - radius) / step) * step);
      const endY = Math.min(h, cy + radius);

      for (let x = startX; x <= endX; x += step) {
        for (let y = startY; y <= endY; y += step) {
          const dist = Math.hypot(x - cx, y - cy);
          if (dist < radius) {
            const k = 1 - dist / radius;
            ctx.fillStyle = k > 0.62 ? accent : dotBase;
            ctx.globalAlpha = k * 0.55;
            ctx.fillRect(x - 1, y - 1, 2.2, 2.2);
          }
        }
      }
      ctx.globalAlpha = 1;

      // Dynamic crosshair splitting the 4 quadrants
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();

      // Coral center crosshair intersection marker
      ctx.fillStyle = accent;
      ctx.fillRect(cx - 2.5, cy - 2.5, 5, 5);

      // Q3 Live Conway's Game of Life (bottom-right area)
      if (!reduced && now - lastGen > 240) {
        stepLife();
        lastGen = now;
      }

      const cell = 7;
      const gap = 3;
      const padRight = Math.max(24, w * 0.045);
      const padBottom = Math.max(24, h * 0.055);
      const gridW = cols * (cell + gap);
      const gridH = rows * (cell + gap);
      const gx0 = w - padRight - gridW;
      const gy0 = h - padBottom - gridH;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (grid[r][c]) {
            ctx.fillStyle = (r + c) % 3 === 0 ? accent : dotBase;
            ctx.globalAlpha = (r + c) % 3 === 0 ? 0.78 : 0.45;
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

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.tx = Math.min(
      0.82,
      Math.max(0.18, (e.clientX - rect.left) / rect.width)
    );
    pointerRef.current.ty = Math.min(
      0.82,
      Math.max(0.18, (e.clientY - rect.top) / rect.height)
    );
  };

  const headlineWords = content.hero.headline.split(" ");
  const manifestoWord =
    content.hero.manifestoWords[cycleIdx % content.hero.manifestoWords.length];
  const activeMetric =
    content.hero.metrics[cycleIdx % content.hero.metrics.length];
  const activeProject =
    content.projects[cycleIdx % Math.max(1, content.projects.length)];

  const frameScale = 1 - scrollState.inset * 0.14;
  const quadOpacity = Math.max(0, 1 - scrollState.split * 1.35);

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className="relative w-full"
      style={{
        height: "240vh",
        backgroundColor: "var(--nv-ground)",
      }}
    >
      <div className="sticky top-[72px] h-[calc(100vh-72px)] w-full flex items-center justify-center overflow-hidden">
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={() => {
            pointerRef.current.tx = 0.5;
            pointerRef.current.ty = 0.5;
            setActiveQuad(null);
          }}
          style={{
            transform: `scale(${frameScale})`,
            backgroundColor: "var(--nv-paper)",
            border:
              scrollState.inset > 0.02
                ? "1px solid var(--nv-line)"
                : "1px solid transparent",
            transition: "border-color 0.2s var(--nv-ease)",
          }}
          className="relative w-full h-full overflow-hidden"
        >
          {/* Interactive Crosshair + Dot Spotlight + Conway's Life Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
          />

          {/* 4 Interactive Quadrant Panes */}
          <div
            style={{ opacity: quadOpacity }}
            className="absolute inset-0 grid grid-cols-2 grid-rows-2 z-20"
          >
            {/* Q0: Top-Left — Work Preview */}
            <Link
              href="/work"
              onMouseEnter={() => setActiveQuad(0)}
              onMouseLeave={() => setActiveQuad(null)}
              className="group relative p-6 sm:p-10 flex flex-col justify-start gap-4 no-underline"
            >
              <div className="flex items-center justify-between w-full">
                <span className="nv-eyebrow group-hover:text-[var(--nv-accent)] transition-colors">
                  01 / Work
                </span>
                <span
                  className="text-[12px] opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "var(--nv-accent)" }}
                >
                  Explore →
                </span>
              </div>

              {activeProject && (
                <div className="hidden sm:flex items-center gap-3.5 max-w-[260px]">
                  <div
                    className="w-[76px] h-[54px] overflow-hidden shrink-0"
                    style={{ border: "1px solid var(--nv-line)" }}
                  >
                    <img
                      src={activeProject.coverImage}
                      alt={activeProject.client}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="text-[12px] leading-snug">
                    <div
                      className="font-medium"
                      style={{ color: "var(--nv-ink)" }}
                    >
                      {activeProject.client}
                    </div>
                    <div style={{ color: "var(--nv-muted)" }}>
                      {activeProject.result}
                    </div>
                  </div>
                </div>
              )}
            </Link>

            {/* Q1: Top-Right — Brand Philosophy (Pixel-Matrix Manifesto) */}
            <Link
              href="/services"
              onMouseEnter={() => setActiveQuad(1)}
              onMouseLeave={() => setActiveQuad(null)}
              className="group relative p-6 sm:p-10 flex flex-col justify-start gap-3 items-end text-right no-underline"
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-[12px] opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "var(--nv-accent)" }}
                >
                  Capabilities →
                </span>
                <span className="nv-eyebrow group-hover:text-[var(--nv-accent)] transition-colors">
                  02 / Brand Systems
                </span>
              </div>

              <div className="hidden sm:block">
                <div
                  className="font-mono text-[clamp(18px,2vw,30px)] tracking-[0.22em] font-medium transition-colors"
                  style={{
                    color:
                      activeQuad === 1 ? "var(--nv-accent)" : "var(--nv-muted)",
                  }}
                >
                  {manifestoWord}
                </div>
                <div
                  className="text-[12px] mt-0.5"
                  style={{ color: "var(--nv-muted)" }}
                >
                  Crafted for category leadership
                </div>
              </div>
            </Link>

            {/* Q2: Bottom-Left — Reviews & Proof Metrics */}
            <Link
              href="/about#reviews"
              onMouseEnter={() => setActiveQuad(2)}
              onMouseLeave={() => setActiveQuad(null)}
              className="group relative p-6 sm:p-10 flex flex-col justify-end no-underline"
            >
              <div className="mb-3 hidden sm:block">
                <div
                  className="font-mono text-[clamp(26px,2.8vw,44px)] leading-none tracking-[-0.02em]"
                  style={{
                    color:
                      activeQuad === 2 ? "var(--nv-accent)" : "var(--nv-ink)",
                  }}
                >
                  {activeMetric.value}
                </div>
                <div
                  className="text-[13px] mt-1"
                  style={{ color: "var(--nv-muted)" }}
                >
                  {activeMetric.label}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="nv-eyebrow group-hover:text-[var(--nv-accent)] transition-colors">
                  03 / Proof & Reviews
                </span>
                <span
                  className="text-[12px] opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "var(--nv-accent)" }}
                >
                  Read →
                </span>
              </div>
            </Link>

            {/* Q3: Bottom-Right — Lab & 3D World */}
            <Link
              href="/world"
              onMouseEnter={() => setActiveQuad(3)}
              onMouseLeave={() => setActiveQuad(null)}
              className="group relative p-6 sm:p-10 flex flex-col justify-end items-end text-right no-underline"
            >
              <div className="flex items-center gap-3 relative z-10">
                <span
                  className="text-[12px] opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "var(--nv-accent)" }}
                >
                  Enter 3D Studio →
                </span>
                <span className="nv-eyebrow group-hover:text-[var(--nv-accent)] transition-colors">
                  04 / Lab & 3D World
                </span>
              </div>
            </Link>
          </div>

          {/* Centerpiece Headline (splits horizontally on scroll) */}
          <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center px-6 sm:px-14">
            <h1
              className="nv-hero-h1 text-center max-w-[1120px] m-0"
              style={{
                color: "var(--nv-ink)",
                opacity: Math.max(0, 1 - scrollState.split * 1.15),
              }}
            >
              {headlineWords.map((word, idx) => {
                const isLeft = idx < headlineWords.length / 2;
                const shift =
                  (isLeft ? -1 : 1) * scrollState.split * (36 + (idx % 3) * 14);
                return (
                  <span
                    key={`${word}-${idx}`}
                    className="inline-block mr-[0.26em] will-change-transform"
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
          </div>

          {/* Phase 2 Closing Statement (rises cleanly as H1 splits away) */}
          <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center px-6 sm:px-14">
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
        </div>
      </div>
    </section>
  );
};
