"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useCurrency } from "@/components/CurrencyContext";
import { useServiceCart } from "@/components/ServiceCartContext";
import {
  PACKAGES,
  A_LA_CARTE_SERVICES,
  formatPrice,
} from "@/lib/pricing-data";
import { CrosshairCta } from "@/components/home/CrosshairCta";

export default function PricingPage() {
  const { currency, setCurrency } = useCurrency();
  const { toggleItem, addItem, hasItem } = useServiceCart();
  const router = useRouter();

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation />

      <main className="grow">
        {/* Header */}
        <section
          className="pt-16 pb-12 sm:pt-24 sm:pb-16"
          style={{ borderBottom: "1px solid var(--nv-line)" }}
        >
          <div className="nv-wrap flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="nv-eyebrow mb-4">Transparent investment</div>
              <h1
                className="nv-hero-closing m-0 max-w-[860px]"
                style={{ color: "var(--nv-ink)" }}
              >
                Clear pricing for single scopes and full growth systems.
              </h1>
            </div>

            <div
              className="flex items-stretch shrink-0 self-start"
              style={{
                borderTop: "1px solid var(--nv-line)",
                borderLeft: "1px solid var(--nv-line)",
              }}
            >
              {(["IDR", "SGD"] as const).map((cur) => {
                const active = currency === cur;
                return (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => setCurrency(cur)}
                    className="px-5 h-[44px] text-[12px] font-mono uppercase tracking-[0.08em] border-0 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active
                        ? "var(--nv-accent)"
                        : "var(--nv-paper)",
                      color: active ? "#F4F2EE" : "var(--nv-muted)",
                      borderRight: "1px solid var(--nv-line)",
                      borderBottom: "1px solid var(--nv-line)",
                    }}
                  >
                    {cur}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Retainer Packages */}
        <section
          style={{
            paddingBlock: "var(--nv-sec-y)",
            borderBottom: "1px solid var(--nv-line)",
          }}
        >
          <div className="nv-wrap">
            <div className="nv-eyebrow mb-8">Monthly Growth Retainers</div>
            <div
              className="grid grid-cols-1 lg:grid-cols-3"
              style={{
                borderTop: "1px solid var(--nv-line)",
                borderLeft: "1px solid var(--nv-line)",
              }}
            >
              {PACKAGES.map((pkg) => {
                const id = `pkg-${pkg.id}`;
                const inCart = hasItem(id);
                return (
                  <div
                    key={pkg.id}
                    className="p-8 sm:p-10 flex flex-col justify-between gap-8"
                    style={{
                      backgroundColor: pkg.featured
                        ? "var(--nv-surface)"
                        : "var(--nv-paper)",
                      borderRight: "1px solid var(--nv-line)",
                      borderBottom: "1px solid var(--nv-line)",
                      borderTop: pkg.featured
                        ? "2px solid var(--nv-accent)"
                        : "none",
                    }}
                  >
                    <div className="space-y-5">
                      <div>
                        <div className="nv-eyebrow mb-1.5">
                          {pkg.featured ? "Recommended · " : ""}
                          {pkg.tagline}
                        </div>
                        <h2
                          className="nv-display text-[30px] m-0"
                          style={{ color: "var(--nv-ink)" }}
                        >
                          {pkg.name}
                        </h2>
                        <p
                          className="m-0 mt-2 text-[14px]"
                          style={{ color: "var(--nv-muted)" }}
                        >
                          {pkg.bestFor}
                        </p>
                      </div>

                      <div
                        className="py-4 flex items-baseline gap-2"
                        style={{
                          borderTop: "1px solid var(--nv-line)",
                          borderBottom: "1px solid var(--nv-line)",
                        }}
                      >
                        <span
                          className="nv-display text-[34px]"
                          style={{ color: "var(--nv-ink)" }}
                        >
                          {formatPrice(pkg.priceIDR, currency)}
                        </span>
                        <span
                          className="font-mono text-[13px]"
                          style={{ color: "var(--nv-muted)" }}
                        >
                          / month
                        </span>
                      </div>

                      <ul className="list-none p-0 m-0 space-y-2.5 text-[14px]">
                        {pkg.includedDeliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5"
                            style={{ color: "var(--nv-ink)" }}
                          >
                            <span style={{ color: "var(--nv-violet)" }}>—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            toggleItem({
                              id,
                              name: pkg.name,
                              category: "Retainer Package",
                              priceIDR: pkg.priceIDR,
                              billing: "Monthly",
                            })
                          }
                          className="grow h-[50px] px-5 text-[14px] font-medium cursor-pointer transition-colors"
                          style={{
                            backgroundColor:
                              inCart || pkg.featured
                                ? "var(--nv-accent)"
                                : "transparent",
                            color:
                              inCart || pkg.featured
                                ? "#F4F2EE"
                                : "var(--nv-ink)",
                            border:
                              inCart || pkg.featured
                                ? "1px solid var(--nv-accent)"
                                : "1px solid var(--nv-line)",
                          }}
                        >
                          {inCart ? "✓ Selected in Scope" : `+ Add ${pkg.name}`}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            addItem({
                              id,
                              name: pkg.name,
                              category: "Retainer Package",
                              priceIDR: pkg.priceIDR,
                              billing: "Monthly",
                            });
                            router.push("/contact");
                          }}
                          className="h-[50px] px-5 text-[14px] font-medium cursor-pointer"
                          style={{
                            backgroundColor: "var(--nv-surface-2)",
                            color: "var(--nv-ink)",
                            border: "1px solid var(--nv-line)",
                          }}
                        >
                          Book →
                        </button>
                      </div>
                      <div
                        className="text-[11px] font-mono uppercase tracking-[0.06em]"
                        style={{ color: "var(--nv-muted)" }}
                      >
                        Minimum engagement: 3 months
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Full A-La-Carte Catalog */}
        <section style={{ paddingBlock: "var(--nv-sec-y)" }}>
          <div className="nv-wrap">
            <div className="nv-eyebrow mb-3">A-La-Carte Services</div>
            <h2
              className="nv-h2 m-0 mb-10"
              style={{ color: "var(--nv-ink)" }}
            >
              Single-deliverable rate card
            </h2>

            <div style={{ borderTop: "1px solid var(--nv-line)" }}>
              {A_LA_CARTE_SERVICES.map((item) => {
                const id = `srv-${item.id}`;
                const inCart = hasItem(id);
                return (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 md:grid-cols-[140px_1fr_190px_auto] items-center gap-4 py-6 px-3 transition-colors hover:bg-[var(--nv-surface)]"
                    style={{ borderBottom: "1px solid var(--nv-line)" }}
                  >
                    <span className="nv-eyebrow">{item.category}</span>
                    <div>
                      <div
                        className="nv-display text-[22px]"
                        style={{ color: "var(--nv-ink)" }}
                      >
                        {item.name}
                      </div>
                      <p
                        className="m-0 mt-1 text-[14px]"
                        style={{ color: "var(--nv-muted)" }}
                      >
                        {item.shortDescription}
                      </p>
                    </div>
                    <div className="md:text-right">
                      <div
                        className="nv-display text-[22px]"
                        style={{ color: "var(--nv-ink)" }}
                      >
                        {formatPrice(item.priceIDR, currency)}
                      </div>
                      <div
                        className="font-mono text-[11px] uppercase"
                        style={{ color: "var(--nv-muted)" }}
                      >
                        {item.billingType}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          toggleItem({
                            id,
                            name: item.name,
                            category: item.category.toUpperCase(),
                            priceIDR: item.priceIDR,
                            billing: item.billingType,
                          })
                        }
                        className="px-4 h-[38px] text-[12px] font-mono uppercase tracking-[0.06em] cursor-pointer transition-colors"
                        style={{
                          backgroundColor: inCart
                            ? "var(--nv-accent)"
                            : "transparent",
                          color: inCart ? "#F4F2EE" : "var(--nv-ink)",
                          border: inCart
                            ? "1px solid var(--nv-accent)"
                            : "1px solid var(--nv-line)",
                        }}
                      >
                        {inCart ? "✓ Added" : "+ Add"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          addItem({
                            id,
                            name: item.name,
                            category: item.category.toUpperCase(),
                            priceIDR: item.priceIDR,
                            billing: item.billingType,
                          });
                          router.push("/contact");
                        }}
                        className="px-4 h-[38px] text-[12px] font-mono uppercase tracking-[0.06em] cursor-pointer"
                        style={{
                          backgroundColor: "var(--nv-surface-2)",
                          color: "var(--nv-ink)",
                          border: "1px solid var(--nv-line)",
                        }}
                      >
                        Book →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <CrosshairCta />
      </main>

      <Footer />
    </div>
  );
}
