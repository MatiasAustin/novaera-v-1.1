"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/SiteContentContext";

/**
 * Pixel-dissolve 4:3 thumbnail canvas:
 * Shows a subtle coarse mosaic at rest and smoothly un-pixelates to crisp photo on hover.
 */
const PixelThumbCanvas: React.FC<{ src: string; active: boolean }> = ({
  src,
  active,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const levelRef = useRef(active ? 1 : 0);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    img.onload = () => {
      imgRef.current = img;
    };
  }, [src]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 115;
    const h = 86;
    canvas.width = w;
    canvas.height = h;

    let rafId = 0;

    const draw = () => {
      const target = active ? 1 : 0;
      levelRef.current += (target - levelRef.current) * 0.14;
      const img = imgRef.current;

      if (img && img.complete && img.naturalWidth > 0) {
        const blocks = Math.round(14 + levelRef.current * (w - 14));
        const bh = Math.max(10, Math.round((blocks / w) * h));

        // Cover crop calculation
        const ir = img.naturalWidth / img.naturalHeight;
        const cr = w / h;
        let sx = 0,
          sy = 0,
          sw = img.naturalWidth,
          sh = img.naturalHeight;
        if (ir > cr) {
          sw = img.naturalHeight * cr;
          sx = (img.naturalWidth - sw) / 2;
        } else {
          sh = img.naturalWidth / cr;
          sy = (img.naturalHeight - sh) / 2;
        }

        if (levelRef.current > 0.96) {
          ctx.imageSmoothingEnabled = true;
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
        } else {
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, blocks, bh);
          ctx.drawImage(canvas, 0, 0, blocks, bh, 0, 0, w, h);
        }
      }

      if (Math.abs(target - levelRef.current) > 0.01 || !imgRef.current) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [active, src]);

  return (
    <canvas
      ref={canvasRef}
      width={115}
      height={86}
      className="w-[115px] h-[86px] block shrink-0"
      style={{
        backgroundColor: "var(--nv-surface-2)",
        border: "1px solid var(--nv-line)",
      }}
    />
  );
};

export const JumpToGrid: React.FC = () => {
  const { content } = useSiteContent();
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
        <div className="nv-eyebrow pt-2">Jump to</div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2"
          style={{
            borderTop: "1px solid var(--nv-line)",
            borderLeft: "1px solid var(--nv-line)",
          }}
        >
          {content.jumpTiles.map((tile) => {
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
                  <PixelThumbCanvas src={tile.image} active={isHovered} />
                  <span
                    className="nv-display text-[clamp(22px,2vw,34px)] leading-none truncate transition-colors group-hover:text-[var(--nv-accent)]"
                    style={{ color: "var(--nv-ink)" }}
                  >
                    {tile.label}
                  </span>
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
