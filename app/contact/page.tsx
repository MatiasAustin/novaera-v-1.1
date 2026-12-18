"use client";

import React, { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useSiteContent } from "@/components/SiteContentContext";

export default function ContactPage() {
  const { content } = useSiteContent();
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    source: "Referral",
    agreed: true,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company || "Direct Inquiry",
          message: form.message,
          referralSource: form.source,
          leadSource: "Contact Page",
          servicesInterested: ["Brand & Growth System"],
        }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation />

      <main className="grow">
        <section
          className="py-16 sm:py-24"
          style={{ borderBottom: "1px solid var(--nv-line)" }}
        >
          <div className="nv-wrap grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
            {/* Left Column: Editorial Pitch + One-Click Copy Email */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="nv-eyebrow mb-4">Start a project</div>
                <h1
                  className="nv-hero-closing m-0"
                  style={{ color: "var(--nv-ink)" }}
                >
                  Let&apos;s build what comes next.
                </h1>
              </div>

              <p
                className="text-[16px] leading-relaxed m-0"
                style={{ color: "var(--nv-muted)" }}
              >
                {content.contact.founderNote}
              </p>

              <div
                className="p-6 space-y-4"
                style={{
                  border: "1px solid var(--nv-line)",
                  backgroundColor: "var(--nv-surface)",
                }}
              >
                <div className="nv-eyebrow">Direct email</div>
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
                      color: copied ? "#FFFFFF" : "var(--nv-ink)",
                      border: "1px solid var(--nv-line)",
                    }}
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <div
                  className="text-[13px] pt-2"
                  style={{
                    color: "var(--nv-muted)",
                    borderTop: "1px solid var(--nv-line)",
                  }}
                >
                  {content.contact.locations} · Replies within 1 business day
                </div>
              </div>
            </div>

            {/* Right Column: Sharp-Bordered Architectural Project Brief Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div
                  className="p-10 space-y-4"
                  style={{
                    border: "1px solid var(--nv-line)",
                    backgroundColor: "var(--nv-surface)",
                  }}
                >
                  <div
                    className="nv-eyebrow"
                    style={{ color: "var(--nv-accent)" }}
                  >
                    Brief received
                  </div>
                  <h2 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
                    Thank you, {form.name}.
                  </h2>
                  <p
                    className="m-0 text-[16px]"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    We&apos;ve logged your project brief and will respond to{" "}
                    <strong style={{ color: "var(--nv-ink)" }}>
                      {form.email}
                    </strong>{" "}
                    within one business day.
                  </p>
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="nv-eyebrow block mb-2">Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className="w-full h-[48px] px-4 text-[15px] bg-transparent outline-none focus:border-[var(--nv-accent)]"
                        style={{
                          border: "1px solid var(--nv-line)",
                          color: "var(--nv-ink)",
                        }}
                      />
                    </div>

                    <div>
                      <label className="nv-eyebrow block mb-2">Email *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@company.com"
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
                      Company / Brand
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) =>
                        setForm({ ...form, company: e.target.value })
                      }
                      placeholder="Brand name or URL"
                      className="w-full h-[48px] px-4 text-[15px] bg-transparent outline-none focus:border-[var(--nv-accent)]"
                      style={{
                        border: "1px solid var(--nv-line)",
                        color: "var(--nv-ink)",
                      }}
                    />
                  </div>

                  <div>
                    <label className="nv-eyebrow block mb-2">
                      Project information *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Tell us about your goals, timeline, and what you need built..."
                      className="w-full p-4 text-[15px] bg-transparent outline-none focus:border-[var(--nv-accent)] resize-y"
                      style={{
                        border: "1px solid var(--nv-line)",
                        color: "var(--nv-ink)",
                      }}
                    />
                  </div>

                  <div>
                    <label className="nv-eyebrow block mb-2">
                      How did you find us?
                    </label>
                    <select
                      value={form.source}
                      onChange={(e) =>
                        setForm({ ...form, source: e.target.value })
                      }
                      className="w-full h-[48px] px-4 text-[15px] outline-none"
                      style={{
                        backgroundColor: "var(--nv-paper)",
                        border: "1px solid var(--nv-line)",
                        color: "var(--nv-ink)",
                      }}
                    >
                      <option value="Referral">Founder referral</option>
                      <option value="Google">Google Search</option>
                      <option value="Instagram">Instagram</option>
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="ChatGPT / Claude / Gemini">
                        AI Assistant (ChatGPT / Claude / Gemini)
                      </option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-[56px] text-[15px] font-medium border-0 cursor-pointer transition-colors bg-[var(--nv-ink)] text-[var(--nv-paper)] hover:bg-[var(--nv-accent)] hover:text-white"
                  >
                    {submitting ? "Sending brief..." : "Send message →"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Studio Proof Metrics Band */}
        <section className="py-16">
          <div className="nv-wrap">
            <div className="nv-eyebrow mb-8">Regional excellence</div>
            <div
              className="grid grid-cols-2 lg:grid-cols-4"
              style={{
                borderTop: "1px solid var(--nv-line)",
                borderLeft: "1px solid var(--nv-line)",
              }}
            >
              {content.hero.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-8"
                  style={{
                    borderRight: "1px solid var(--nv-line)",
                    borderBottom: "1px solid var(--nv-line)",
                  }}
                >
                  <div
                    className="nv-display text-[clamp(32px,3.2vw,52px)] leading-none mb-2"
                    style={{ color: "var(--nv-ink)" }}
                  >
                    {m.value}
                  </div>
                  <div
                    className="text-[14px]"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
