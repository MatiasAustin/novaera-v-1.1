"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CopyDictionary, DICTIONARY, Locale } from "@/lib/i18n";

interface LanguageContextValue {
  locale: Locale;
  t: CopyDictionary;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  t: DICTIONARY.en,
  setLocale: () => {},
  toggleLocale: () => {},
});

const STORAGE_KEY = "nv-locale-v1";

/**
 * Geo-IP aware language provider:
 * - Server reads x-vercel-ip-country (ID -> "id", SG/other -> "en") and passes initialLocale.
 * - Users can override anytime via the EN | ID toggle (persisted to localStorage + cookie).
 */
export function LanguageProvider({
  initialLocale = "en",
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved === "en" || saved === "id") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = initialLocale;
      }
    } catch {
      document.documentElement.lang = initialLocale;
    }
  }, [initialLocale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.cookie = `nv-lang=${next}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // ignore
    }
  };

  const toggleLocale = () => {
    setLocale(locale === "en" ? "id" : "en");
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        t: DICTIONARY[locale],
        setLocale,
        toggleLocale,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
