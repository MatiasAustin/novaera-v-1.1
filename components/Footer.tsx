"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NovaeraLogo } from "./NovaeraLogo";
import { useSiteContent } from "./SiteContentContext";
import { useLanguage } from "./LanguageContext";

export const Footer: React.FC = () => {
  const { content } = useSiteContent();
  const { locale, setLocale, t } = useLanguage();
  const [sitemapOpen, setSitemapOpen] = useState(false);

  return (
    <footer
      className="relative z-20"
      style={{
        backgroundColor: "var(--nv-paper)",
        borderTop: "1px solid var(--nv-line)",
        color: "var(--nv-muted)",
      }}
    >
      {/* Expandable 4-Column Architectural Sitemap */}
      {sitemapOpen && (
        <div
          style={{
            borderBottom: "1px solid var(--nv-line)",
            backgroundColor: "var(--nv-paper)",
          }}
        >
          <div className="nv-wrap py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
            <div>
              <div className="nv-eyebrow mb-4">Services</div>
              <ul className="list-none p-0 m-0 space-y-2.5 text-[14px]">
                <li>
                  <Link
                    href="/services#brand"
                    className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    Brand identities & systems
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services#digital"
                    className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    Flagship websites & commerce
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services#growth"
                    className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    Performance & creator growth
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    Transparent pricing
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="nv-eyebrow mb-4">Sectors</div>
              <ul className="list-none p-0 m-0 space-y-2.5 text-[14px]">
                {["F&B", "Fintech", "Consumer", "Wellness", "Hospitality"].map(
                  (sec) => (
                    <li key={sec}>
                      <Link
                        href={`/work?sector=${encodeURIComponent(sec)}`}
                        className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                        style={{ color: "var(--nv-muted)" }}
                      >
                        {sec}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <div className="nv-eyebrow mb-4">Studio</div>
              <ul className="list-none p-0 m-0 space-y-2.5 text-[14px]">
                <li>
                  <Link
                    href="/about"
                    className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    About us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work"
                    className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    Selected work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/lab"
                    className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    Lab & Brand Universes
                  </Link>
                </li>
                <li>
                  <Link
                    href="/world"
                    className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    Novaera 3D World
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="nv-eyebrow mb-4">Connect</div>
              <ul className="list-none p-0 m-0 space-y-2.5 text-[14px]">
                <li>
                  <a
                    href={`mailto:${content.contact.email}`}
                    className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    {content.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={content.contact.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    Instagram ↗
                  </a>
                </li>
                <li>
                  <a
                    href={content.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="no-underline hover:text-[var(--nv-ink)] transition-colors"
                    style={{ color: "var(--nv-muted)" }}
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li className="pt-2 text-[12px]">{content.contact.locations}</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Compact Single-Line Architectural Footer Bar */}
      <div className="nv-wrap py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[13px]">
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/" className="no-underline" style={{ color: "var(--nv-ink)" }}>
            <NovaeraLogo size={18} />
          </Link>
          <span>
            {content.brandName} ©{new Date().getFullYear()}. {t.footer.rights}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/legal/privacy"
            className="no-underline hover:text-[var(--nv-ink)] transition-colors"
            style={{ color: "var(--nv-muted)" }}
          >
            {t.footer.privacy}
          </Link>
          <Link
            href="/legal/terms"
            className="no-underline hover:text-[var(--nv-ink)] transition-colors"
            style={{ color: "var(--nv-muted)" }}
          >
            {t.footer.terms}
          </Link>
          <Link
            href="/contact"
            className="no-underline hover:text-[var(--nv-ink)] transition-colors"
            style={{ color: "var(--nv-muted)" }}
          >
            {t.footer.contact}
          </Link>
          <span className="inline-flex items-center gap-1.5 font-mono text-[12px]">
            <button
              type="button"
              onClick={() => setLocale("en")}
              className="bg-transparent border-0 p-0 cursor-pointer"
              style={{
                color: locale === "en" ? "var(--nv-ink)" : "var(--nv-muted)",
                fontWeight: locale === "en" ? 600 : 400,
              }}
            >
              EN
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => setLocale("id")}
              className="bg-transparent border-0 p-0 cursor-pointer"
              style={{
                color: locale === "id" ? "var(--nv-ink)" : "var(--nv-muted)",
                fontWeight: locale === "id" ? 600 : 400,
              }}
            >
              ID
            </button>
          </span>
          <button
            type="button"
            onClick={() => setSitemapOpen((v) => !v)}
            aria-expanded={sitemapOpen}
            className="bg-transparent border-0 p-0 text-[13px] font-medium cursor-pointer transition-colors hover:text-[var(--nv-accent)]"
            style={{ color: "var(--nv-ink)" }}
          >
            {t.footer.sitemap} {sitemapOpen ? "−" : "+"}
          </button>
        </div>
      </div>
    </footer>
  );
};
