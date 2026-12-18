"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Currency } from "@/lib/pricing-data";

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  toggleCurrency: () => void;
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: "IDR",
  setCurrency: () => {},
  toggleCurrency: () => {}
});

const STORAGE_KEY = "novaera_currency_pref";

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<Currency>("IDR");

  useEffect(() => {
    // Read user preference from localStorage if set
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Currency | null;
      if (saved === "IDR" || saved === "SGD") {
        setCurrencyState(saved);
      }
    } catch {
      // Ignore localStorage read errors in SSR/strict modes
    }
  }, []);

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem(STORAGE_KEY, c);
    } catch {
      // Ignore localStorage write error
    }
  };

  const toggleCurrency = () => {
    const next: Currency = currency === "IDR" ? "SGD" : "IDR";
    setCurrency(next);
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, toggleCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
