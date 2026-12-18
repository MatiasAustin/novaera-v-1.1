"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { useTheme } from "@/components/ThemeContext";

type TileVisualKind = "portfolio" | "case-studies" | "world" | "pricing";

/**
 * Contextual Cosmic-Obsidian micro-canvas for each Jump-To tile:
 * - portfolio: architectural exhibition bento frames
 * - case-studies: live compounding revenue curve & metric bars
 * - world: rotating mini NOVAERA Orbital Planet with diagonal ring & 4-point star
 * - pricing: modular tiered scope blocks snapping into alignment
 */
const ContextualTileCanvas: React.FC<{
  kind: TileVisualKind;
  active: boolean;
}> = ({ kind, active }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const hoverRef = useRef(active ? 1 : 0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 115;
    const h = 86;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const target = active ? 1 : 0;
      hoverRef.current += (target - hoverRef.current) * 0.12;
      const k = hoverRef.current;
      const t = (now - start) * 0.0018;

      const isDark = theme === "dark";
      const bg = isDark ? "#141313" : "#EAE7E1";
      const ink = isDark ? "#F4F2EE" : "#1B1919";
      const muted = isDark ? "rgba(244,242,238,0.18)" : "rgba(27,25,25,0.16)";
      const indigo = "#3930B8";
      const violet = "#6B60CC";
      const crimson = "#CC5F61";

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      if (kind === "portfolio") {
        // Architectural multi-frame exhibition bento grid
        const pad = 11;
        const shift = Math.sin(t * 1.4) * (1.5 + k * 2.5);

        ctx.strokeStyle = muted;
        ctx.lineWidth = 1;
        // Large primary frame left
        ctx.fillStyle = k > 0.3 ? indigo : "rgba(57,48,184,0.28)";
        ctx.fillRect(pad, pad + shift * 0.4, 52, 40);
        ctx.strokeRect(pad, pad + shift * 0.4, 52, 40);

        // Top-right tall frame
        ctx.fillStyle = k > 0.3 ? violet : "rgba(107,96,204,0.24)";
        ctx.fillRect(pad + 58, pad - shift * 0.4, 35, 28);
        ctx.strokeRect(pad + 58, pad - shift * 0.4, 35, 28);

        // Bottom-left strip
        ctx.fillStyle = muted;
        ctx.fillRect(pad, pad + 46, 52, 18);

        // Bottom-right accent frame
        ctx.fillStyle = crimson;
        ctx.fillRect(pad + 58, pad + 34, 35, 30);
      } else if (kind === "case-studies") {
        // Ascending growth bars + live compounding performance curve
        const bars = [0.28, 0.42, 0.38, 0.62, 0.78, 0.92];
        const bx0 = 14;
        const bw = 11;
        const gap = 4.5;
        bars.forEach((val, idx) => {
          const pulse = Math.sin(t * 1.6 + idx * 0.6) * (0.04 + k * 0.06);
          const bh = Math.max(8, (val + pulse) * 54);
          ctx.fillStyle =
            idx === bars.length - 1
              ? crimson
              : idx >= bars.length - 3
              ? violet
              : muted;
          ctx.fillRect(bx0 + idx * (bw + gap), h - 12 - bh, bw, bh);
        });

        // Trend line overlay
        ctx.beginPath();
        bars.forEach((val, idx) => {
          const x = bx0 + idx * (bw + gap) + bw / 2;
          const y = h - 16 - val * 54;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      } else if (kind === "world") {
        // Mini NOVAERA Orbital Planet with diagonal ring & 4-point star
        const cx = w * 0.5;
        const cy = h * 0.52;
        const r = 19 + k * 2;

        // Back orbital arc
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.48 + Math.sin(t) * (0.08 + k * 0.15));
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 1.75, r * 0.55, 0, Math.PI, Math.PI * 2);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();

        // Planet sphere
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? "#F4F2EE" : "#1B1919";
        ctx.fill();

        // Clip tricolor ribbons inside sphere
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.clip();
        [
          { dy: -8, c: crimson },
          { dy: -3, c: violet },
          { dy: 2, c: indigo },
        ].forEach((b) => {
          ctx.beginPath();
          ctx.arc(cx + 9, cy - 9 + b.dy, r * 0.95, 0, Math.PI * 2);
          ctx.strokeStyle = b.c;
          ctx.lineWidth = 3.5;
          ctx.stroke();
        });
        ctx.restore();

        // Front orbital arc
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.48 + Math.sin(t) * (0.08 + k * 0.15));
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 1.75, r * 0.55, 0, 0, Math.PI);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();

        // 4-point star at top-right apex
        const sx = cx + 22;
        const sy = cy - 20 - Math.sin(t * 2) * 1.5;
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.moveTo(sx, sy - 6);
        ctx.quadraticCurveTo(sx, sy, sx + 6, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy + 6);
        ctx.quadraticCurveTo(sx, sy, sx - 6, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy - 6);
        ctx.fill();
      } else {
        // Pricing: 3 modular tiered scope columns snapping cleanly
        const cols = [
          { x: 14, h: 32, c: muted },
          { x: 44, h: 48, c: indigo },
          { x: 74, h: 60, c: violet },
        ];
        cols.forEach((col, i) => {
          const lift = k * (i + 1) * 2.5;
          const y = h - 12 - col.h - lift;
          ctx.fillStyle = col.c;
          ctx.fillRect(col.x, y, 25, col.h + lift);
          // Top tier accent line
          ctx.fillStyle = i === 1 ? crimson : ink;
          ctx.fillRect(col.x, y, 25, 2.5);
        });
      }

      if (active || Math.abs(target - hoverRef.current) > 0.01) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [kind, active, theme]);

  return (
    <canvas
      ref={canvasRef}
      width={115}
      height={86}
      className="w-[115px] h-[86px] block shrink-0"
      style={{ border: "1px solid var(--nv-line)" }}
    />
  );
};

export const JumpToGrid: React.FC = () => {
  const { t } = useLanguage();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      style={{
        backgroundColor: "var(--nv-paper)",
        borderTop: "1px solid var(--nv-line)",
        borderBottom: "1px solid var(--nv-line)",
        paddingBlock: "var(--nv-sec-y)",
      }}
    >
      <div className="nv-wrap grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-8 lg:gap-12 items-start">
        <div className="nv-eyebrow pt-2">{t.jumpTo.eyebrow}</div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2"
          style={{
            borderTop: "1px solid var(--nv-line)",
            borderLeft: "1px solid var(--nv-line)",
          }}
        >
          {t.jumpTo.tiles.map((tile) => {
            const isHovered = hoveredId === tile.id;
            return (
              <Link
                key={tile.id}
                href={tile.href}
                onMouseEnter={() => setHoveredId(tile.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group flex items-center justify-between gap-5 p-5 sm:p-6 no-underline transition-colors duration-200 hover:bg-[var(--nv-surface)]"
                style={{
                  borderRight: "1px solid var(--nv-line)",
                  borderBottom: "1px solid var(--nv-line)",
                }}
              >
                <div className="flex items-center gap-5 min-w-0">
                  <ContextualTileCanvas kind={tile.id} active={isHovered} />
                  <div className="min-w-0">
                    <span
                      className="nv-display block text-[clamp(21px,1.9vw,30px)] leading-tight truncate transition-colors group-hover:text-[var(--nv-violet)]"
                      style={{ color: "var(--nv-ink)" }}
                    >
                      {tile.label}
                    </span>
                    <span
                      className="block text-[12px] font-mono mt-1 truncate"
                      style={{ color: "var(--nv-muted)" }}
                    >
                      {tile.subtitle}
                    </span>
                  </div>
                </div>

                <span
                  className="text-[20px] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  style={{ color: "var(--nv-muted)" }}
                >
                  →
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
