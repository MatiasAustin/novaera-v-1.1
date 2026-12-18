"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCurrency } from "@/components/CurrencyContext";
import { useServiceCart } from "@/components/ServiceCartContext";
import { PACKAGES, formatPrice } from "@/lib/pricing-data";

const ENTRY_SERVICES = [
  {
    id: "srv-business-website",
    title: "Business Website",
    category: "Website",
    priceIDR: 39000000,
    billing: "One-time",
    desc: "5–8 core pages, custom responsive design, CMS integration, technical SEO, analytics, and complete handover.",
  },
  {
    id: "srv-landing-page",
    title: "Conversion Landing Page",
    category: "Website",
    priceIDR: 18500000,
    billing: "One-time",
    desc: "High-converting campaign page engineered for launches, lead funnels, and paid acquisition traffic.",
  },
  {
    id: "srv-ecommerce",
    title: "E-Commerce Storefront",
    category: "Commerce",
    priceIDR: 59000000,
    billing: "One-time",
    desc: "Custom Shopify or headless storefront built to convert shoppers with tailored PDP and checkout flows.",
  },
  {
    id: "srv-branding",
    title: "Brand Identity System",
    category: "Branding",
    priceIDR: 7000000,
    billing: "One-time",
    desc: "Brand direction, wordmark & logo system, typography hierarchy, color palette, and full usage rules.",
  },
  {
    id: "srv-social",
    title: "Social Media Systems",
    category: "Social",
    priceIDR: 11000000,
    billing: "Monthly",
    desc: "Content direction, feed publishing, community management, and monthly growth reporting.",
  },
  {
    id: "srv-meta-ads",
    title: "Meta Ads Management",
    category: "Acquisition",
    priceIDR: 6500000,
    billing: "Monthly",
    desc: "Campaign architecture, pixel & CAPI tracking, weekly creative testing, and ROAS optimization.",
  },
];

export const NovaeraPricingFlow: React.FC = () => {
  const { currency, setCurrency } = useCurrency();
  const { toggleItem, addItem, hasItem } = useServiceCart();
  const router = useRouter();

  return (
    <section
      id="pricing-flow-section"
      style={{
        backgroundColor: "var(--nv-paper)",
        borderTop: "1px solid var(--nv-line)",
        paddingBlock: "var(--nv-sec-y)",
      }}
    >
      <div className="nv-wrap space-y-20">
        {/* Part 1: Start With What You Need */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="nv-eyebrow mb-3">Modular entry scopes</div>
              <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
                Start with what you need.
              </h2>
              <p
                className="m-0 mt-3 text-[16px] max-w-[580px]"
                style={{ color: "var(--nv-muted)" }}
              >
                Select one or more services to attach directly to your project
                brief — or pick a custom scope on the booking page.
              </p>
            </div>

            <div
              className="flex items-stretch shrink-0 self-start md:self-auto"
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
                    className="px-4 h-[40px] text-[12px] font-mono uppercase tracking-[0.08em] border-0 cursor-pointer transition-colors"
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

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            style={{
              borderTop: "1px solid var(--nv-line)",
              borderLeft: "1px solid var(--nv-line)",
            }}
          >
            {ENTRY_SERVICES.map((srv) => {
              const inCart = hasItem(srv.id);
              return (
                <div
                  key={srv.id}
                  className="p-7 flex flex-col justify-between gap-6 transition-colors hover:bg-[var(--nv-surface)]"
                  style={{
                    borderRight: "1px solid var(--nv-line)",
                    borderBottom: "1px solid var(--nv-line)",
                  }}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.08em]">
                      <span style={{ color: "var(--nv-violet)" }}>
                        {srv.category}
                      </span>
                      <span style={{ color: "var(--nv-muted)" }}>
                        {srv.billing}
                      </span>
                    </div>

                    <h3
                      className="nv-display text-[24px] m-0"
                      style={{ color: "var(--nv-ink)" }}
                    >
                      {srv.title}
                    </h3>

                    <p
                      className="m-0 text-[14px] leading-relaxed"
                      style={{ color: "var(--nv-muted)" }}
                    >
                      {srv.desc}
                    </p>
                  </div>

                  <div
                    className="pt-5 space-y-4"
                    style={{ borderTop: "1px solid var(--nv-line)" }}
                  >
                    <div>
                      <div
                        className="text-[11px] font-mono uppercase"
                        style={{ color: "var(--nv-muted)" }}
                      >
                        Starting from
                      </div>
                      <div
                        className="nv-display text-[24px]"
                        style={{ color: "var(--nv-ink)" }}
                      >
                        {formatPrice(srv.priceIDR, currency)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          toggleItem({
                            id: srv.id,
                            name: srv.title,
                            category: srv.category,
                            priceIDR: srv.priceIDR,
                            billing: srv.billing,
                          })
                        }
                        className="grow h-[42px] px-4 text-[13px] font-medium cursor-pointer transition-colors"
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
                        {inCart ? "✓ Added to Scope" : "+ Add to Scope"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          addItem({
                            id: srv.id,
                            name: srv.title,
                            category: srv.category,
                            priceIDR: srv.priceIDR,
                            billing: srv.billing,
                          });
                          router.push("/contact");
                        }}
                        className="h-[42px] px-4 text-[13px] font-medium cursor-pointer border-0 text-[#F4F2EE] bg-[var(--nv-ink)] hover:bg-[var(--nv-accent)] transition-colors"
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
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Unified Growth Retainers */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="nv-eyebrow mb-3">Integrated growth retainers</div>
              <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
                Need a full growth partner?
              </h2>
            </div>

            <Link
              href="/pricing"
              className="text-[14px] no-underline hover:text-[var(--nv-violet)]"
              style={{ color: "var(--nv-ink)" }}
            >
              Compare all 16 services &amp; packages →
            </Link>
          </div>

          <div
            className="grid grid-cols-1 lg:grid-cols-3"
            style={{
              borderTop: "1px solid var(--nv-line)",
              borderLeft: "1px solid var(--nv-line)",
            }}
          >
            {PACKAGES.map((pkg) => {
              const pkgId = `pkg-${pkg.id}`;
              const inCart = hasItem(pkgId);
              return (
                <div
                  key={pkg.id}
                  className="p-8 flex flex-col justify-between gap-8"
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
                      <h3
                        className="nv-display text-[28px] m-0"
                        style={{ color: "var(--nv-ink)" }}
                      >
                        {pkg.name}
                      </h3>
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
                        className="nv-display text-[32px]"
                        style={{ color: "var(--nv-ink)" }}
                      >
                        {formatPrice(pkg.priceIDR, currency)}
                      </span>
                      <span
                        className="text-[13px] font-mono"
                        style={{ color: "var(--nv-muted)" }}
                      >
                        / month
                      </span>
                    </div>

                    <ul className="list-none p-0 m-0 space-y-2.5 text-[14px]">
                      {pkg.includedDeliverables.slice(0, 6).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5"
                          style={{ color: "var(--nv-ink)" }}
                        >
                          <span style={{ color: "var(--nv-violet)" }}>—</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        toggleItem({
                          id: pkgId,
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
                          inCart || pkg.featured ? "#F4F2EE" : "var(--nv-ink)",
                        border:
                          inCart || pkg.featured
                            ? "1px solid var(--nv-accent)"
                            : "1px solid var(--nv-line)",
                      }}
                    >
                      {inCart ? "✓ Selected in Scope" : `+ Select ${pkg.name}`}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        addItem({
                          id: pkgId,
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
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
