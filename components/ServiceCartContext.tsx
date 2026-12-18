"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageContext";

export interface SelectedServiceItem {
  id: string;
  name: string;
  category: string;
  priceIDR?: number;
  billing?: string;
}

interface ServiceCartContextValue {
  items: SelectedServiceItem[];
  count: number;
  addItem: (item: SelectedServiceItem) => void;
  removeItem: (id: string) => void;
  toggleItem: (item: SelectedServiceItem) => void;
  hasItem: (id: string) => boolean;
  clearCart: () => void;
}

const ServiceCartContext = createContext<ServiceCartContextValue>({
  items: [],
  count: 0,
  addItem: () => {},
  removeItem: () => {},
  toggleItem: () => {},
  hasItem: () => false,
  clearCart: () => {},
});

const STORAGE_KEY = "nv-service-cart-v1";

export function ServiceCartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<SelectedServiceItem[]>([]);
  const pathname = usePathname();
  const { t } = useLanguage();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persist = (next: SelectedServiceItem[]) => {
    setItems(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addItem = (item: SelectedServiceItem) => {
    setItems((prev) => {
      if (prev.some((x) => x.id === item.id || x.name === item.name)) return prev;
      const next = [...prev, item];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const removeItem = (id: string) => {
    persist(items.filter((x) => x.id !== id));
  };

  const toggleItem = (item: SelectedServiceItem) => {
    if (items.some((x) => x.id === item.id)) {
      removeItem(item.id);
    } else {
      addItem(item);
    }
  };

  const hasItem = (id: string) => items.some((x) => x.id === id);

  const clearCart = () => persist([]);

  const showFloatingDock =
    items.length > 0 &&
    !pathname?.startsWith("/contact") &&
    !pathname?.startsWith("/admin");

  return (
    <ServiceCartContext.Provider
      value={{
        items,
        count: items.length,
        addItem,
        removeItem,
        toggleItem,
        hasItem,
        clearCart,
      }}
    >
      {children}

      {/* Sharp Architectural Floating Scope Dock */}
      {showFloatingDock && (
        <div
          id="nv-scope-dock"
          className="fixed bottom-5 right-5 z-[80] flex items-stretch max-w-[calc(100vw-2.5rem)]"
          style={{
            backgroundColor: "var(--nv-paper)",
            border: "1px solid var(--nv-accent)",
          }}
        >
          <div className="px-4 py-3 flex items-center gap-3">
            <span
              className="w-6 h-6 flex items-center justify-center text-[12px] font-mono font-medium text-[#F4F2EE]"
              style={{ backgroundColor: "var(--nv-accent)" }}
            >
              {items.length}
            </span>
            <div className="text-[13px] leading-tight">
              <div className="font-medium" style={{ color: "var(--nv-ink)" }}>
                {t.cart.selectedScope}
              </div>
              <div
                className="text-[11px] font-mono truncate max-w-[160px]"
                style={{ color: "var(--nv-muted)" }}
              >
                {items.map((i) => i.name).join(", ")}
              </div>
            </div>
          </div>

          <Link
            href="/contact"
            className="px-5 flex items-center text-[13px] font-medium no-underline text-[#F4F2EE] transition-colors bg-[var(--nv-accent)] hover:bg-[var(--nv-accent-hover)]"
          >
            {t.cart.bookScope}
          </Link>
        </div>
      )}
    </ServiceCartContext.Provider>
  );
}

export function useServiceCart() {
  return useContext(ServiceCartContext);
}
