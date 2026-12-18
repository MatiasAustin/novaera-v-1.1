"use client";

import React from "react";
import { useSiteContent } from "./SiteContentContext";
import { useTheme } from "./ThemeContext";

interface NovaeraLogoProps {
  showWordmark?: boolean;
  size?: number;
  className?: string;
}

/**
 * Official NEW NOVAERA Logo from Figma Brand Guideline:
 * - Full wordmark with Orbital Planet "O", tricolor wave ribbons (#CC5F61, #6B60CC, #3930B8),
 *   tilted orbital ring, and 4-point star.
 * - Automatically switches between light-mode and dark-mode renders,
 *   and respects custom logo overrides pushed via MCP.
 */
export const NovaeraLogo: React.FC<NovaeraLogoProps> = ({
  showWordmark = true,
  size = 34,
  className = "",
}) => {
  const { content } = useSiteContent();
  const { theme } = useTheme();

  const src =
    !showWordmark
      ? theme === "dark"
        ? "/brand/favicon-dark.png"
        : "/brand/favicon-light.png"
      : theme === "dark"
      ? content.assets.logoDark || "/brand/logo-dark.png"
      : content.assets.logoLight || "/brand/logo-light.png";

  if (!showWordmark) {
    return (
      <img
        src={src}
        alt={content.brandName}
        width={size}
        height={size}
        className={`block object-contain select-none ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  // Official Figma aspect ratio: 638 x 225 (~2.835)
  const height = Math.round(size * 1.45);
  const width = Math.round(height * (638 / 225));

  return (
    <img
      src={src}
      alt={content.brandName}
      width={width}
      height={height}
      className={`block object-contain select-none ${className}`}
      style={{ height, width: "auto" }}
    />
  );
};
