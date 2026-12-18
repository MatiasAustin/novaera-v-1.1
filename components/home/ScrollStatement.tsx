"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/SiteContentContext";

/**
 * Scroll-driven editorial statement matching thebranx.com:
 * - 165vh tall container with 100vh sticky viewport
 * - Word-by-word scroll scrub from muted/blurred to crisp full ink
 * - Interactive inline sector links with floating 44x44px Coral arrow cursor badge
 */
export const ScrollStatement: React.FC = () => {
  const { content } = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [cursor, setCursor] = useState({ active: false, x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / total));
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Flatten statement into ordered tokens for smooth scrub reveal
  type Token =
    | { kind: "word"; text: string }
    | { kind: "sector"; label: string; slug: string; trailingComma: boolean };

  const tokens: Token[] = [];
  content.statement.prefix
    .split(" ")
    .filter(Boolean)
    .forEach((w) => tokens.push({ kind: "word", text: w }));

  content.statement.sectors.forEach((sec, idx) => {
    tokens.push({
      kind: "sector",
      label: sec.label,
      slug: sec.slug,
      trailingComma: idx < content.statement.sectors.length - 1,
    });
  });

  content.statement.suffix
    .split(" ")
    .filter(Boolean)
    .forEach((w) => tokens.push({ kind: "word", text: w }));

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{
        height: "165vh",
        backgroundColor: "var(--nv-paper)",
        borderTop: "1px solid var(--nv-line)",
        borderBottom: "1px solid var(--nv-line)",
      }}
    >
      {/* Floating 44x44px Coral square arrow badge following pointer on sector links */}
      {cursor.active && (
        <div
          aria-hidden="true"
          className="hidden md:flex fixed z-[90] w-[44px] h-[44px] items-center justify-center pointer-events-none text-white text-[18px]"
          style={{
            left: cursor.x + 14,
            top: cursor.y - 22,
            backgroundColor: "var(--nv-accent)",
            transition: "transform 0.08s linear",
          }}
        >
          ↗
        </div>
      )}

      <div className="sticky top-0 h-screen flex items-center">
        <div className="nv-wrap">
          <div className="nv-eyebrow mb-8">Built for compounding growth</div>
          <p className="nv-statement m-0 max-w-[1220px]">
            {tokens.map((tok, i) => {
              const threshold = i / Math.max(1, tokens.length);
              const local = Math.min(
                1,
                Math.max(0, (progress * 1.25 - threshold) * 5.2 + 0.18)
              );
              const opacity = 0.16 + local * 0.84;
              const blur = (1 - local) * 2.5;

              if (tok.kind === "sector") {
                return (
                  <span
                    key={`sec-${tok.slug}-${i}`}
                    style={{
                      opacity,
                      filter: blur > 0.1 ? `blur(${blur}px)` : "none",
                      transition: "opacity 0.12s linear",
                    }}
                    className="inline-block mr-[0.26em]"
                  >
                    <Link
                      href={`/work?sector=${encodeURIComponent(tok.slug)}`}
                      className="nv-inline-link"
                      onMouseEnter={(e) =>
                        setCursor({
                          active: true,
                          x: e.clientX,
                          y: e.clientY,
                        })
                      }
                      onMouseMove={(e) =>
                        setCursor({
                          active: true,
                          x: e.clientX,
                          y: e.clientY,
                        })
                      }
                      onMouseLeave={() =>
                        setCursor((c) => ({ ...c, active: false }))
                      }
                    >
                      {tok.label}
                    </Link>
                    {tok.trailingComma ? "," : ""}
                  </span>
                );
              }

              return (
                <span
                  key={`w-${i}`}
                  style={{
                    opacity,
                    filter: blur > 0.1 ? `blur(${blur}px)` : "none",
                    color: "var(--nv-ink)",
                    transition: "opacity 0.12s linear",
                  }}
                  className="inline-block mr-[0.26em]"
                >
                  {tok.text}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
};
