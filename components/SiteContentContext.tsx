"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_SITE_CONTENT, SiteContent } from "@/lib/site-content";

interface SiteContentContextValue {
  content: SiteContent;
  refresh: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue>({
  content: DEFAULT_SITE_CONTENT,
  refresh: async () => {},
});

export function SiteContentProvider({
  initialContent,
  children,
}: {
  initialContent?: SiteContent;
  children: React.ReactNode;
}) {
  const [content, setContent] = useState<SiteContent>(
    initialContent || DEFAULT_SITE_CONTENT
  );

  const refresh = async () => {
    try {
      const res = await fetch("/api/site-content", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as SiteContent;
        setContent(data);
      }
    } catch {
      // Keep current content on network error
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    if (content.theme?.accentLight) {
      root.style.setProperty("--nv-accent-light", content.theme.accentLight);
    }
    if (content.theme?.accentDark) {
      root.style.setProperty("--nv-accent-dark", content.theme.accentDark);
    }
  }, [content.theme]);

  return (
    <SiteContentContext.Provider value={{ content, refresh }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
