"use client";

import React from "react";
import { useSiteContent } from "./SiteContentContext";

interface NovaeraLogoProps {
  showWordmark?: boolean;
  size?: number;
  className?: string;
}

/**
 * NOVAERA signature 6-ray starburst mark:
 * 2 diagonal Coral Vermilion rays + 4 orthogonal ink rays.
 * Automatically switches to a custom uploaded asset if changed via MCP.
 */
export const NovaeraLogo: React.FC<NovaeraLogoProps> = ({
  showWordmark = true,
  size = 24,
  className = "",
}) => {
  const { content } = useSiteContent();
  const isCustomUpload =
    content.assets.logoMark &&
    content.assets.logoMark !== "/logo_mark_hd_transparent.png" &&
    content.assets.logoMark !== "/FAVICON-1.png";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {isCustomUpload ? (
        <img
          src={content.assets.logoMark}
          alt={content.brandName}
          width={size}
          height={size}
          style={{ width: size, height: size, objectFit: "contain" }}
        />
      ) : (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* 4 orthogonal charcoal/ink rays */}
          <path
            d="M50 50 L45.5 24 C45.5 20.5 47.5 18 50 18 C52.5 18 54.5 20.5 54.5 24 Z"
            fill="currentColor"
          />
          <path
            d="M50 50 L54.5 76 C54.5 79.5 52.5 82 50 82 C47.5 82 45.5 79.5 45.5 76 Z"
            fill="currentColor"
          />
          <path
            d="M50 50 L22 44.5 C18 44.5 15 47 15 50 C15 53 18 55.5 22 55.5 Z"
            fill="currentColor"
          />
          <path
            d="M50 50 L78 55.5 C82 55.5 85 53 85 50 C85 47 82 44.5 78 44.5 Z"
            fill="currentColor"
          />
          {/* 2 signature diagonal Coral Vermilion rays */}
          <path
            d="M50 50 L19 29 C14 25 14 18 19 14 C23 11 29 12 33 17 Z"
            fill="var(--nv-accent)"
          />
          <path
            d="M50 50 L81 71 C86 75 86 82 81 86 C77 89 71 88 67 83 Z"
            fill="var(--nv-accent)"
          />
        </svg>
      )}
      {showWordmark && (
        <span
          className="text-[15px] font-medium tracking-[0.18em] uppercase leading-none"
          style={{ color: "var(--nv-ink)" }}
        >
          {content.brandName}
        </span>
      )}
    </span>
  );
};
