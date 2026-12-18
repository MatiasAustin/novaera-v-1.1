"use client";

import React from "react";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useSiteContent } from "@/components/SiteContentContext";
import { CrosshairCta } from "@/components/home/CrosshairCta";

export default function ServicesPage() {
  const { content } = useSiteContent();

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation />

      <main className="grow">
        <section
          className="pt-16 pb-16 sm:pt-24 sm:pb-20"
          style={{ borderBottom: "1px solid var(--nv-line)" }}
        >
          <div className="nv-wrap">
            <div className="nv-eyebrow mb-4">Capabilities</div>
            <h1
              className="nv-hero-closing m-0 max-w-[960px]"
              style={{ color: "var(--nv-ink)" }}
            >
              Three disciplines, engineered to work as one system.
            </h1>
          </div>
        </section>

        <section style={{ paddingBlock: "var(--nv-sec-y)" }}>
          <div className="nv-wrap">
            <div style={{ borderTop: "1px solid var(--nv-line)" }}>
              {content.services.map((srv, idx) => (
                <div
                  key={srv.id}
                  id={srv.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-14"
                  style={{ borderBottom: "1px solid var(--nv-line)" }}
                >
                  <div className="lg:col-span-5 space-y-3">
                    <div
                      className="font-mono text-[12px]"
                      style={{ color: "var(--nv-accent)" }}
                    >
                      0{idx + 1}
                    </div>
                    <h2
                      className="nv-service-title m-0"
                      style={{ color: "var(--nv-ink)" }}
                    >
                      {srv.title}
                    </h2>
                  </div>

                  <div className="lg:col-span-7 space-y-8">
                    <p
                      className="nv-service-desc m-0"
                      style={{ color: "var(--nv-muted)" }}
                    >
                      {srv.description}
                    </p>

                    <div
                      className="grid grid-cols-1 sm:grid-cols-2"
                      style={{
                        borderTop: "1px solid var(--nv-line)",
                        borderLeft: "1px solid var(--nv-line)",
                      }}
                    >
                      {srv.deliverables.map((d) => (
                        <div
                          key={d}
                          className="p-4 text-[14px]"
                          style={{
                            borderRight: "1px solid var(--nv-line)",
                            borderBottom: "1px solid var(--nv-line)",
                            color: "var(--nv-ink)",
                          }}
                        >
                          {d}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-6">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 h-[46px] text-[14px] font-medium no-underline bg-[var(--nv-ink)] text-[var(--nv-paper)] hover:bg-[var(--nv-accent)] hover:text-white transition-colors"
                      >
                        <span>Discuss this scope</span>
                        <span>→</span>
                      </Link>
                      <Link
                        href="/pricing"
                        className="text-[14px] no-underline hover:text-[var(--nv-accent)]"
                        style={{ color: "var(--nv-muted)" }}
                      >
                        View transparent rates →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CrosshairCta />
      </main>

      <Footer />
    </div>
  );
}
