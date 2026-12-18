"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/SiteContentContext";
import { useTheme } from "@/components/ThemeContext";

/**
 * Full-bleed final interactive crosshair CTA matching thebranx.com:
 * - min-height: 78vh
 * - Interactive crosshair + radial dot-matrix canvas tracking pointer
 * - Centered Marcellus headline + sharp Coral button inverting on hover
 */
export const CrosshairCta: React.FC = () => {
  const { content } = useSiteContent();
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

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

    const draw = () => {
      rafId = requestAnimationFrame(draw);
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
      const lineColor = isDark ? "rgba(255,255,255,0.1)" : "rgba(27,25,25,0.09)";
      const dotBase = isDark ? "rgba(255,255,255,0.12)" : "rgba(27,25,25,0.1)";
      const accent = isDark ? "#6B60CC" : "#3930B8";

      const step = 30;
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
            ctx.fillStyle = k > 0.6 ? accent : dotBase;
            ctx.globalAlpha = k * 0.5;
            ctx.fillRect(x - 1, y - 1, 2, 2);
          }
        }
      }
      ctx.globalAlpha = 1;

      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();

      ctx.fillStyle = accent;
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
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.tx = (e.clientX - rect.left) / rect.width;
        pointerRef.current.ty = (e.clientY - rect.top) / rect.height;
      }}
      onPointerLeave={() => {
        pointerRef.current.tx = 0.5;
        pointerRef.current.ty = 0.5;
      }}
      className="relative min-h-[76vh] flex items-center justify-center overflow-hidden px-6"
      style={{
        backgroundColor: "var(--nv-paper)",
        borderTop: "1px solid var(--nv-line)",
      }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      <div className="relative z-10 text-center max-w-[920px] flex flex-col items-center gap-10">
        <h2 className="nv-hero-closing m-0" style={{ color: "var(--nv-ink)" }}>
          {content.finalCta.headline}
        </h2>

        <Link
          href={content.finalCta.buttonHref}
          className="inline-flex items-center gap-3 px-9 h-[58px] text-[16px] font-medium no-underline transition-colors duration-200 bg-[var(--nv-accent)] text-white border border-[var(--nv-accent)] hover:bg-[var(--nv-paper)] hover:text-[var(--nv-accent)]"
        >
          <span>{content.finalCta.buttonLabel}</span>
          <span>→</span>
        </Link>
      </div>
    </section>
  );
};
