"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/SiteContentContext";
import { ServiceRowItem } from "@/lib/site-content";

/**
 * "What we do" 3-row architectural hairline table matching thebranx.com:
 * - On desktop hover, hides native cursor and spawns a 156x156px floating <canvas>
 *   animating a bespoke generative pixel glyph per service in Novaera Coral.
 */
export const ServicesTable: React.FC = () => {
  const { content } = useSiteContent();
  const [hovered, setHovered] = useState<ServiceRowItem["glyphType"] | null>(
    null
  );
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const peekCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!hovered) return;
    const canvas = peekCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const size = 156;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const start = performance.now();

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      const t = (now - start) * 0.002;
      ctx.fillStyle = "#050608";
      ctx.fillRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;

      if (hovered === "orbit") {
        // Generative Novaera starburst spiral in pixel dots
        for (let i = 0; i < 64; i++) {
          const a = i * 0.36 + t * 1.4;
          const r = 6 + (i / 64) * 60;
          const x = Math.round((cx + Math.cos(a) * r) / 4) * 4;
          const y = Math.round((cy + Math.sin(a) * r) / 4) * 4;
          ctx.fillStyle = i % 3 === 0 ? "#F26A55" : "#FFFFFF";
          ctx.fillRect(x, y, 4, 4);
        }
      } else if (hovered === "grid") {
        // Generative isometric pixel grid matrix
        const step = 14;
        for (let gx = 16; gx < size - 16; gx += step) {
          for (let gy = 16; gy < size - 16; gy += step) {
            const d = Math.hypot(gx - cx, gy - cy);
            const wave = Math.sin(d * 0.08 - t * 2.5);
            if (wave > -0.1) {
              ctx.fillStyle = wave > 0.55 ? "#F26A55" : "#FFFFFF";
              const s = wave > 0.55 ? 6 : 3;
              ctx.fillRect(gx - s / 2, gy - s / 2, s, s);
            }
          }
        }
      } else {
        // Kinetic growth wave bars
        for (let i = 0; i < 14; i++) {
          const x = 14 + i * 9.5;
          const h = 18 + (Math.sin(t * 2.2 + i * 0.55) * 0.5 + 0.5) * 90;
          const y = size - 18 - h;
          ctx.fillStyle = i >= 10 ? "#F26A55" : "#FFFFFF";
          ctx.fillRect(x, y, 5, h);
        }
      }

      // Crisp 1px border
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, size - 1, size - 1);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [hovered]);

  return (
    <section
      className="relative"
      style={{
        backgroundColor: "var(--nv-paper)",
        paddingBlock: "var(--nv-sec-y)",
      }}
    >
      {/* Floating 156x156px generative pixel canvas peek on desktop hover */}
      {hovered && (
        <div
          aria-hidden="true"
          className="hidden lg:block fixed z-[85] pointer-events-none"
          style={{
            left: pos.x - 78,
            top: pos.y - 78,
            width: 156,
            height: 156,
          }}
        >
          <canvas ref={peekCanvasRef} className="w-full h-full block" />
        </div>
      )}

      <div className="nv-wrap">
        <div className="nv-eyebrow mb-8">What we do</div>

        <div style={{ borderTop: "1px solid var(--nv-line)" }}>
          {content.services.map((srv) => (
            <Link
              key={srv.id}
              href={srv.href}
              onMouseEnter={(e) => {
                setHovered(srv.glyphType);
                setPos({ x: e.clientX, y: e.clientY });
              }}
              onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}
              onMouseLeave={() => setHovered(null)}
              className="group grid grid-cols-1 lg:grid-cols-[minmax(280px,42%)_1fr_auto] items-baseline gap-4 lg:gap-10 py-9 lg:py-12 px-2 lg:px-6 no-underline transition-colors duration-200 hover:bg-[var(--nv-surface)] lg:cursor-none"
              style={{ borderBottom: "1px solid var(--nv-line)" }}
            >
              <h3
                className="nv-service-title m-0 transition-colors group-hover:text-[var(--nv-accent)]"
                style={{ color: "var(--nv-ink)" }}
              >
                {srv.title}
              </h3>

              <p
                className="nv-service-desc m-0"
                style={{ color: "var(--nv-muted)" }}
              >
                {srv.description}
              </p>

              <span
                className="text-[22px] leading-none transition-transform duration-200 group-hover:translate-x-1.5"
                style={{ color: "var(--nv-ink)" }}
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
