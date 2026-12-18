"use client";

import React from "react";

interface TopBarProps {
  onCallToAction?: () => void;
}

/**
 * Legacy pulsing-dot TopBar removed site-wide (AI slop elimination).
 * Global navigation and announcement chrome are handled exclusively by Navigation.tsx.
 */
export const TopBar: React.FC<TopBarProps> = () => null;
