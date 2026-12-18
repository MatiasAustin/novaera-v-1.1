"use client";

import React from "react";
import Link from "next/link";

interface TopBarProps {
  onCallToAction?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onCallToAction }) => {
  const handleClick = (e: React.MouseEvent) => {
    if (onCallToAction) {
      e.preventDefault();
      onCallToAction();
    }
  };

  return (
    <div 
      id="top-announcement-bar"
      className="bg-black text-white py-2.5 px-4 text-center text-xs font-mono tracking-widest uppercase transition-all duration-300 border-b border-zinc-800 relative z-[100]"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-center items-center gap-1 sm:gap-4">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-coral rounded-full animate-pulse" />
          <span>FREE 15-MINUTE <span className="text-coral">GROWTH AUDIT</span></span>
        </span>
        <Link 
          id="top-bar-cta-button"
          href="/audit"
          onClick={handleClick}
          className="underline hover:text-coral font-medium cursor-pointer transition-colors inline-flex items-center gap-1"
        >
          Book a strategy call <span className="text-xs transition-transform hover:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  );
};
