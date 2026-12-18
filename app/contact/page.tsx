"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useSiteContent } from "@/components/SiteContentContext";
import { useLanguage } from "@/components/LanguageContext";
import {
  useServiceCart,
  SelectedServiceItem,
} from "@/components/ServiceCartContext";
import { useCurrency } from "@/components/CurrencyContext";
import { PACKAGES, A_LA_CARTE_SERVICES, formatPrice } from "@/lib/pricing-data";

const ALL_CATALOG_OPTIONS: SelectedServiceItem[] = [
  ...PACKAGES.map((p) => ({
    id: `pkg-${p.id}`,
    name: p.name,
    category: "Retainer Package",
    priceIDR: p.priceIDR,
    billing: "Monthly",
  })),
  ...A_LA_CARTE_SERVICES.map((s) => ({
    id: `srv-${s.id}`,
    name: s.name,
    category: s.category.toUpperCase(),
    priceIDR: s.priceIDR,
    billing: s.billingType,
  })),
];

function ContactFormInner() {
  const { content } = useSiteContent();
  const { locale, t } = useLanguage();
  const { items, addItem, removeItem, toggleItem, hasItem, clearCart } =
    useServiceCart();
  const { currency } = useCurrency();
  const searchParams = useSearchParams();

  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedServices, setSubmittedServices] = useState<string[]>([]);
  const [showPicker, setShowPicker] = useState(false);
  const [customEnabled, setCustomEnabled] = useState(false);
  const [customServiceText, setCustomServiceText] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
    source: "Referral",
  });

  useEffect(() => {
    const scopeParam = searchParams.get("scope");
    const pkgParam = searchParams.get("package");
    const target = scopeParam || pkgParam;
    if (!target) return;

    const matched = ALL_CATALOG_OPTIONS.find(
      (opt) => opt.name.toLowerCase() === target.toLowerCase()
    );
    if (matched) {
      addItem(matched);
    } else {
      addItem({
        id: `custom-${target.toLowerCase().replace(/\s+/g, "-")}`,
        name: target,
        category: pkgParam ? "Retainer Package" : "Selected Service",
      });
    }
  }, [searchParams, addItem]);

  const totalEstimateIDR = useMemo(
    () => items.reduce((sum, it) => sum + (it.priceIDR || 0), 0),
    [items]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const selectedNames = items.map((i) =>
      i.priceIDR
        ? `${i.name} (${formatPrice(i.priceIDR, currency)}${
            i.billing ? ` · ${i.billing}` : ""
          })`
        : i.name
    );

    if (customEnabled && customServiceText.trim()) {
      const prefix = locale === "id" ? "Lainnya (Kustom)" : "Other (Custom)";
      selectedNames.push(`${prefix}: ${customServiceText.trim()}`);
    }

    const finalServices =
      selectedNames.length > 0
        ? selectedNames
        : [locale === "id" ? "Konsultasi Umum" : "General Consultation"];

    const scopeAttachment = [
      "=== ATTACHED SERVICE SCOPE ===",
      ...finalServices.map((s, idx) => `${idx + 1}. ${s}`),
      totalEstimateIDR > 0
        ? `Estimated Starting Scope: ${formatPrice(totalEstimateIDR, currency)}`
        : "",
      `Language: ${locale.toUpperCase()}`,
      "==============================",
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company || "Direct Inquiry",
          message: scopeAttachment,
          referralSource: form.source,
          leadSource: "Contact Scope Cart",
          budget:
            totalEstimateIDR > 0
              ? formatPrice(totalEstimateIDR, currency)
              : "Custom",
          servicesInterested: finalServices,
        }),
      });
      setSubmittedServices(finalServices);
      clearCart();
      setSubmitted(true);
    } catch {
      setSubmittedServices(finalServices);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const totalCount = items.length + (customEnabled ? 1 : 0);

  return (
    <main className="grow">
      <section
        className="py-16 sm:py-24"
        style={{ borderBottom: "1px solid var(--nv-line)" }}
      >
        <div className="nv-wrap grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="nv-eyebrow mb-4">{t.contact.eyebrow}</div>
              <h1
                className="nv-hero-closing m-0"
                style={{ color: "var(--nv-ink)" }}
              >
                {t.contact.headline}
              </h1>
            </div>

            <p
              className="text-[16px] leading-relaxed m-0"
              style={{ color: "var(--nv-muted)" }}
            >
              {t.contact.founderNote}
            </p>

            <div
              className="p-6 space-y-4"
              style={{
                border: "1px solid var(--nv-line)",
                backgroundColor: "var(--nv-surface)",
              }}
            >
              <div className="nv-eyebrow">{t.contact.directEmail}</div>
              <div className="flex items-center justify-between gap-4">
                <a
                  href={`mailto:${content.contact.email}`}
                  className="text-[16px] font-medium no-underline"
                  style={{ color: "var(--nv-ink)" }}
                >
                  {content.contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3.5 h-[34px] text-[12px] font-mono uppercase tracking-[0.06em] cursor-pointer"
                  style={{
                    backgroundColor: copied
                      ? "var(--nv-accent)"
                      : "var(--nv-paper)",
                    color: copied ? "#F4F2EE" : "var(--nv-ink)",
                    border: "1px solid var(--nv-line)",
                  }}
                >
                  {copied ? t.contact.copied : t.contact.copy}
                </button>
              </div>
              <div
                className="text-[13px] pt-2"
                style={{
                  color: "var(--nv-muted)",
                  borderTop: "1px solid var(--nv-line)",
                }}
              >
                {t.contact.replyNote}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                className="p-10 space-y-5"
                style={{
                  border: "1px solid var(--nv-line)",
                  backgroundColor: "var(--nv-surface)",
                }}
              >
                <div className="nv-eyebrow">{t.contact.successEyebrow}</div>
                <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
                  {t.contact.successTitle(form.name)}
                </h2>
                <p
                  className="m-0 text-[16px]"
                  style={{ color: "var(--nv-muted)" }}
                >
                  {t.contact.successBody(form.email)}
                </p>

                <div
                  className="p-5 space-y-2"
                  style={{
                    backgroundColor: "var(--nv-paper)",
                    border: "1px solid var(--nv-line)",
                  }}
                >
                  <div className="nv-eyebrow">{t.contact.attachedListTitle}</div>
                  <ul className="list-none p-0 m-0 space-y-1.5 text-[14px]">
                    {submittedServices.map((s) => (
                      <li key={s} style={{ color: "var(--nv-ink)" }}>
                        • {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                style={{
                  border: "1px solid var(--nv-line)",
                  padding: "clamp(24px, 3vw, 44px)",
                }}
              >
                {/* SELECTED SERVICE SCOPE CART & BADGES (100% pure EN or pure ID) */}
                <div
                  className="p-5 space-y-4"
                  style={{
                    backgroundColor: "var(--nv-surface)",
                    border: "1px solid var(--nv-line)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="nv-eyebrow">
                        {t.contact.scopeTitle} ({totalCount})
                      </div>
                      <div
                        className="text-[13px] mt-0.5"
                        style={{ color: "var(--nv-muted)" }}
                      >
                        {t.contact.scopeHint}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowPicker((v) => !v)}
                      className="px-3.5 h-[34px] text-[12px] font-mono uppercase tracking-[0.06em] cursor-pointer"
                      style={{
                        backgroundColor: "var(--nv-paper)",
                        border: "1px solid var(--nv-line)",
                        color: "var(--nv-ink)",
                      }}
                    >
                      {showPicker ? t.contact.closeList : t.contact.addService}
                    </button>
                  </div>

                  {/* Active Service Badges */}
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item.id}
                        className="inline-flex items-center gap-2 px-3 py-1.5 text-[13px]"
                        style={{
                          backgroundColor: "var(--nv-accent)",
                          color: "#F4F2EE",
                        }}
                      >
                        <span className="font-medium">{item.name}</span>
                        {item.priceIDR ? (
                          <span className="font-mono text-[11px] opacity-85">
                            {formatPrice(item.priceIDR, currency)}
                          </span>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="bg-transparent border-0 text-[#F4F2EE] cursor-pointer pl-1 text-[14px] leading-none hover:opacity-75"
                        >
                          ×
                        </button>
                      </span>
                    ))}

                    <button
                      type="button"
                      onClick={() => setCustomEnabled((v) => !v)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] cursor-pointer transition-colors"
                      style={{
                        backgroundColor: customEnabled
                          ? "var(--nv-crimson)"
                          : "var(--nv-paper)",
                        color: customEnabled ? "#F4F2EE" : "var(--nv-ink)",
                        border: "1px solid var(--nv-line)",
                      }}
                    >
                      <span>
                        {customEnabled
                          ? t.contact.otherCustomActive
                          : t.contact.otherCustom}
                      </span>
                    </button>
                  </div>

                  {customEnabled && (
                    <div>
                      <input
                        type="text"
                        required
                        value={customServiceText}
                        onChange={(e) => setCustomServiceText(e.target.value)}
                        placeholder={t.contact.otherPlaceholder}
                        className="w-full h-[44px] px-3.5 text-[14px] outline-none"
                        style={{
                          backgroundColor: "var(--nv-paper)",
                          border: "1px solid var(--nv-crimson)",
                          color: "var(--nv-ink)",
                        }}
                      />
                    </div>
                  )}

                  {showPicker && (
                    <div
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 max-h-[240px] overflow-y-auto"
                      style={{ borderTop: "1px solid var(--nv-line)" }}
                    >
                      {ALL_CATALOG_OPTIONS.map((opt) => {
                        const selected = hasItem(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => toggleItem(opt)}
                            className="p-3 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors"
                            style={{
                              backgroundColor: selected
                                ? "var(--nv-accent)"
                                : "var(--nv-paper)",
                              color: selected ? "#F4F2EE" : "var(--nv-ink)",
                              border: "1px solid var(--nv-line)",
                            }}
                          >
                            <div className="min-w-0">
                              <div className="text-[13px] font-medium truncate">
                                {opt.name}
                              </div>
                              <div className="text-[11px] font-mono opacity-75">
                                {opt.priceIDR
                                  ? formatPrice(opt.priceIDR, currency)
                                  : opt.category}
                              </div>
                            </div>
                            <span className="text-[13px] shrink-0">
                              {selected ? "✓" : "+"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {totalEstimateIDR > 0 && (
                    <div
                      className="pt-3 flex items-center justify-between text-[13px] font-mono"
                      style={{
                        borderTop: "1px solid var(--nv-line)",
                        color: "var(--nv-muted)",
                      }}
                    >
                      <span>{t.contact.estimatedScope}</span>
                      <strong style={{ color: "var(--nv-ink)" }}>
                        {formatPrice(totalEstimateIDR, currency)}
                      </strong>
                    </div>
                  )}
                </div>

                {/* Client Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="nv-eyebrow block mb-2">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder={t.contact.namePlaceholder}
                      className="w-full h-[48px] px-4 text-[15px] bg-transparent outline-none focus:border-[var(--nv-accent)]"
                      style={{
                        border: "1px solid var(--nv-line)",
                        color: "var(--nv-ink)",
                      }}
                    />
                  </div>

                  <div>
                    <label className="nv-eyebrow block mb-2">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full h-[48px] px-4 text-[15px] bg-transparent outline-none focus:border-[var(--nv-accent)]"
                      style={{
                        border: "1px solid var(--nv-line)",
                        color: "var(--nv-ink)",
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="nv-eyebrow block mb-2">
                      {t.contact.companyLabel}
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) =>
                        setForm({ ...form, company: e.target.value })
                      }
                      placeholder={t.contact.companyPlaceholder}
                      className="w-full h-[48px] px-4 text-[15px] bg-transparent outline-none focus:border-[var(--nv-accent)]"
                      style={{
                        border: "1px solid var(--nv-line)",
                        color: "var(--nv-ink)",
                      }}
                    />
                  </div>

                  <div>
                    <label className="nv-eyebrow block mb-2">
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder={t.contact.phonePlaceholder}
                      className="w-full h-[48px] px-4 text-[15px] bg-transparent outline-none focus:border-[var(--nv-accent)]"
                      style={{
                        border: "1px solid var(--nv-line)",
                        color: "var(--nv-ink)",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="nv-eyebrow block mb-2">
                    {t.contact.projectInfoLabel}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder={t.contact.projectInfoPlaceholder}
                    className="w-full p-4 text-[15px] bg-transparent outline-none focus:border-[var(--nv-accent)] resize-y"
                    style={{
                      border: "1px solid var(--nv-line)",
                      color: "var(--nv-ink)",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-[56px] text-[15px] font-medium border-0 cursor-pointer transition-colors text-[#F4F2EE] bg-[var(--nv-accent)] hover:bg-[var(--nv-accent-hover)]"
                >
                  {submitting
                    ? t.contact.submitting
                    : totalCount > 0
                    ? t.contact.submitWithCount(totalCount)
                    : t.contact.submitIdle}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ContactPage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation />
      <Suspense fallback={<div className="grow" />}>
        <ContactFormInner />
      </Suspense>
      <Footer />
    </div>
  );
}
