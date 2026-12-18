"use client";

import React from "react";
import { useCurrency } from "./CurrencyContext";

interface CurrencySwitcherProps {
  variant?: "light" | "dark";
  className?: string;
}

export const CurrencySwitcher: React.FC<CurrencySwitcherProps> = ({
  variant = "light",
  className = ""
}) => {
  const { currency, setCurrency } = useCurrency();

  const isDark = variant === "dark";

  return (
    <div
      role="group"
      aria-label="Currency Switcher"
      className={`inline-flex items-center p-0.5 rounded-full border transition-all select-none ${
        isDark
          ? "bg-zinc-900 border-zinc-800 text-zinc-300"
          : "bg-zinc-100/90 border-zinc-250 text-zinc-600"
      } ${className}`}
    >
      <button
        type="button"
        onClick={() => setCurrency("IDR")}
        aria-pressed={currency === "IDR"}
        className={`px-2.5 py-1 text-[10px] font-mono tracking-wider font-bold rounded-full transition-all cursor-pointer border-0 ${
          currency === "IDR"
            ? isDark
              ? "bg-coral text-white shadow-xs"
              : "bg-black text-white shadow-xs"
            : isDark
            ? "hover:text-white"
            : "hover:text-black"
        }`}
      >
        IDR
      </button>

      <button
        type="button"
        onClick={() => setCurrency("SGD")}
        aria-pressed={currency === "SGD"}
        className={`px-2.5 py-1 text-[10px] font-mono tracking-wider font-bold rounded-full transition-all cursor-pointer border-0 ${
          currency === "SGD"
            ? isDark
              ? "bg-coral text-white shadow-xs"
              : "bg-black text-white shadow-xs"
            : isDark
            ? "hover:text-white"
            : "hover:text-black"
        }`}
      >
        SGD
      </button>
    </div>
  );
};
