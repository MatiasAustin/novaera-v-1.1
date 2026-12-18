"use client";

import React from "react";
import { useCurrency } from "./CurrencyContext";

export const FloatingCurrencySwitcher: React.FC = () => {
  const { currency, setCurrency } = useCurrency();

  return (
    <aside
      aria-label="Currency Preference"
      className="fixed bottom-6 right-6 z-50 select-none print:hidden animate-in fade-in slide-in-from-bottom-2 duration-300"
    >
      <div className="flex items-center bg-white/95 backdrop-blur-md border border-zinc-300/80 p-1 rounded-full shadow-lg hover:shadow-xl transition-all duration-200">
        <button
          type="button"
          onClick={() => setCurrency("IDR")}
          aria-pressed={currency === "IDR"}
          className={`px-3 py-1.5 text-[11px] font-mono tracking-wider font-bold rounded-full transition-all cursor-pointer border-0 ${
            currency === "IDR"
              ? "bg-black text-white shadow-xs"
              : "text-zinc-500 hover:text-black hover:bg-zinc-100/60"
          }`}
          title="Switch currency to Indonesian Rupiah (IDR)"
        >
          IDR
        </button>

        <button
          type="button"
          onClick={() => setCurrency("SGD")}
          aria-pressed={currency === "SGD"}
          className={`px-3 py-1.5 text-[11px] font-mono tracking-wider font-bold rounded-full transition-all cursor-pointer border-0 ${
            currency === "SGD"
              ? "bg-black text-white shadow-xs"
              : "text-zinc-500 hover:text-black hover:bg-zinc-100/60"
          }`}
          title="Switch currency to Singapore Dollar (SGD)"
        >
          SGD
        </button>
      </div>
    </aside>
  );
};
