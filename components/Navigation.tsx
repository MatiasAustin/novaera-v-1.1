"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NovaeraLogo } from "./NovaeraLogo";
import { useTheme } from "./ThemeContext";
import { useLanguage } from "./LanguageContext";
import { useSiteContent } from "./SiteContentContext";
import { useServiceCart } from "./ServiceCartContext";

interface NavigationProps {
  onOpenAudit?: () => void;
  transparent?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({
  transparent = false,
}) => {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useLanguage();
  const { content } = useSiteContent();
  const { count: cartCount } = useServiceCart();

  const [announceDismissed, setAnnounceDismissed] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);

  const lastScrollY = useRef(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const COMPANY_LINKS = [
    { label: t.nav.about, href: "/about" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.portfolio, href: "/portfolio" },
    { label: t.nav.caseStudies, href: "/case-studies" },
    { label: t.nav.pricing, href: "/pricing" },
    { label: t.nav.contact, href: "/contact" },
  ];

  const showAnnouncement =
    content.announcement.enabled && !announceDismissed && !scrolledPastHero;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolledPastHero(y > 60);
      if (y > 140 && y > lastScrollY.current + 6 && !mobileOpen) {
        setNavHidden(true);
        setCompanyOpen(false);
      } else if (y < lastScrollY.current - 6 || y <= 80) {
        setNavHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setCompanyOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCompanyOpen(false);
  }, [pathname]);

  return (
    <>
      {/* 1. Dismissible Top Announcement Strip */}
      {content.announcement.enabled && !announceDismissed && (
        <div
          id="nv-announce-bar"
          style={{
            backgroundColor: content.theme.announcementBg,
            color: content.theme.announcementText,
            transform: showAnnouncement
              ? "translateY(0)"
              : "translateY(-101%)",
            transition: "transform 0.28s var(--nv-ease)",
          }}
          className="fixed top-0 left-0 right-0 z-[75] min-h-[36px] flex items-center justify-center px-10 text-[13px] tracking-[-0.01em]"
        >
          <p className="m-0 text-center leading-snug py-2">
            <span>{t.nav.announceText}</span>
            {" — "}
            <Link
              href={content.announcement.href}
              className="underline underline-offset-4 hover:opacity-80 transition-opacity font-medium"
              style={{ color: content.theme.announcementText }}
            >
              {t.nav.announceCta} →
            </Link>
          </p>
          <button
            type="button"
            onClick={() => setAnnounceDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center bg-transparent border-0 cursor-pointer hover:opacity-70 transition-opacity"
            style={{ color: content.theme.announcementText }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 2L10 10M10 2L2 10"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>
        </div>
      )}

      {/* 2. Architectural 4-Zone Navbar */}
      <header
        id="main-navigation"
        style={{
          top: showAnnouncement ? "36px" : "0px",
          transform: navHidden ? "translateY(-110%)" : "translateY(0)",
          backgroundColor:
            transparent && !scrolledPastHero
              ? "color-mix(in srgb, var(--nv-paper) 72%, transparent)"
              : "var(--nv-paper)",
          borderBottom: "1px solid var(--nv-line)",
          transition:
            "transform 0.28s var(--nv-ease), top 0.28s var(--nv-ease), background-color 0.22s var(--nv-ease)",
          backdropFilter: transparent ? "blur(14px)" : undefined,
        }}
        className="fixed left-0 right-0 z-[70] h-[72px] flex items-stretch justify-between"
      >
        {/* Zone 1: Brand Cell */}
        <Link
          href="/"
          className="flex items-center px-6 lg:px-8 shrink-0 no-underline"
          style={{
            borderRight: "1px solid var(--nv-line)",
            color: "var(--nv-ink)",
          }}
        >
          <NovaeraLogo size={24} />
        </Link>

        {/* Zone 2: Center Nav Links (Desktop) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-stretch grow justify-center gap-10 px-6"
        >
          <Link
            href="/portfolio"
            className="relative flex items-center text-[15px] tracking-[-0.01em] no-underline transition-colors"
            style={{
              color:
                pathname?.startsWith("/portfolio") ||
                pathname?.startsWith("/work")
                  ? "var(--nv-ink)"
                  : "var(--nv-muted)",
            }}
          >
            <span className="hover:text-[var(--nv-ink)] transition-colors relative pr-2.5">
              {t.nav.work}
              <span
                aria-hidden="true"
                className="absolute top-[2px] right-0 w-[5px] h-[5px]"
                style={{ backgroundColor: "var(--nv-violet)" }}
              />
            </span>
          </Link>

          <Link
            href="/lab"
            className="flex items-center text-[15px] tracking-[-0.01em] no-underline transition-colors hover:text-[var(--nv-ink)]"
            style={{
              color: pathname?.startsWith("/lab")
                ? "var(--nv-ink)"
                : "var(--nv-muted)",
            }}
          >
            {t.nav.lab}
          </Link>

          <Link
            href="/world"
            className="flex items-center text-[15px] tracking-[-0.01em] no-underline transition-colors hover:text-[var(--nv-ink)]"
            style={{
              color: pathname?.startsWith("/world")
                ? "var(--nv-ink)"
                : "var(--nv-muted)",
            }}
          >
            {t.nav.world3d}
          </Link>

          {/* Company Dropdown */}
          <div
            ref={dropdownRef}
            className="relative flex items-stretch"
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setCompanyOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCompanyOpen((v) => !v)}
              aria-expanded={companyOpen}
              className="flex items-center gap-1.5 text-[15px] tracking-[-0.01em] bg-transparent border-0 cursor-pointer transition-colors hover:text-[var(--nv-ink)]"
              style={{
                color: companyOpen ? "var(--nv-ink)" : "var(--nv-muted)",
              }}
            >
              <span>{t.nav.company}</span>
              <svg
                width="10"
                height="6"
                viewBox="0 0 10 6"
                fill="none"
                style={{
                  transform: companyOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.18s var(--nv-ease)",
                }}
              >
                <path
                  d="M1 1L5 5L9 1"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
              </svg>
            </button>

            {companyOpen && (
              <div
                className="absolute top-[71px] left-1/2 -translate-x-1/2 w-[240px]"
                style={{
                  backgroundColor: "var(--nv-paper)",
                  border: "1px solid var(--nv-line)",
                }}
              >
                {COMPANY_LINKS.map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between h-[52px] px-5 text-[14px] no-underline transition-colors hover:bg-[var(--nv-surface)]"
                    style={{
                      color:
                        pathname === item.href
                          ? "var(--nv-violet)"
                          : "var(--nv-ink)",
                      borderBottom:
                        idx < COMPANY_LINKS.length - 1
                          ? "1px solid var(--nv-line)"
                          : "none",
                    }}
                  >
                    <span>{item.label}</span>
                    <span
                      className="text-[12px]"
                      style={{ color: "var(--nv-muted)" }}
                    >
                      →
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3 & 4: EN/ID Toggle + Theme Switch + Sharp CTA Block (Desktop) */}
        <div className="hidden lg:flex items-stretch shrink-0">
          {/* Language Switcher (EN | ID) */}
          <div
            className="flex items-stretch"
            style={{ borderLeft: "1px solid var(--nv-line)" }}
            role="group"
            aria-label="Language"
          >
            {(["en", "id"] as const).map((lang) => {
              const active = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  className="px-3.5 flex items-center justify-center text-[12px] font-mono uppercase tracking-[0.06em] border-0 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active
                      ? "var(--nv-surface)"
                      : "transparent",
                    color: active ? "var(--nv-ink)" : "var(--nv-muted)",
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {lang.toUpperCase()}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={theme === "dark"}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            onClick={toggleTheme}
            className="w-[64px] flex items-center justify-center bg-transparent border-0 cursor-pointer transition-colors hover:bg-[var(--nv-surface)]"
            style={{
              borderLeft: "1px solid var(--nv-line)",
              color: "var(--nv-ink)",
            }}
          >
            {theme === "light" ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 16 16"
                fill="currentColor"
                shapeRendering="crispEdges"
              >
                <rect x="7" y="1" width="2" height="2" />
                <rect x="7" y="13" width="2" height="2" />
                <rect x="1" y="7" width="2" height="2" />
                <rect x="13" y="7" width="2" height="2" />
                <rect x="3" y="3" width="2" height="2" />
                <rect x="11" y="3" width="2" height="2" />
                <rect x="3" y="11" width="2" height="2" />
                <rect x="11" y="11" width="2" height="2" />
                <rect x="5" y="5" width="6" height="6" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 16 16"
                fill="currentColor"
                shapeRendering="crispEdges"
              >
                <rect x="6" y="2" width="4" height="2" />
                <rect x="4" y="4" width="3" height="2" />
                <rect x="3" y="6" width="3" height="4" />
                <rect x="4" y="10" width="3" height="2" />
                <rect x="6" y="12" width="6" height="2" />
                <rect x="10" y="10" width="3" height="2" />
              </svg>
            )}
          </button>

          {/* CTA with live scope count badge */}
          <Link
            href="/contact"
            id="desktop-nav-cta"
            className="flex items-center justify-center gap-2.5 px-7 text-[15px] font-medium tracking-[-0.01em] no-underline transition-colors duration-200 bg-[var(--nv-accent)] text-[#F4F2EE] hover:bg-[var(--nv-accent-hover)]"
            style={{
              borderLeft: "1px solid var(--nv-line)",
            }}
          >
            <span>{t.nav.startProject}</span>
            {cartCount > 0 && (
              <span
                className="px-1.5 py-0.5 text-[11px] font-mono leading-none"
                style={{
                  backgroundColor: "var(--nv-crimson)",
                  color: "#F4F2EE",
                }}
              >
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-stretch">
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "id" : "en")}
            className="px-4 flex items-center justify-center text-[12px] font-mono uppercase bg-transparent border-0 cursor-pointer"
            style={{
              borderLeft: "1px solid var(--nv-line)",
              color: "var(--nv-ink)",
            }}
          >
            {locale.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="w-[68px] flex items-center justify-center bg-transparent border-0 cursor-pointer"
            style={{
              borderLeft: "1px solid var(--nv-line)",
              color: "var(--nv-ink)",
            }}
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4 4L16 16M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              </svg>
            ) : (
              <svg width="22" height="12" viewBox="0 0 22 12" fill="none">
                <line
                  x1="0"
                  y1="2"
                  x2="22"
                  y2="2"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <line
                  x1="0"
                  y1="10"
                  x2="22"
                  y2="10"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Full-Width Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          style={{
            top: showAnnouncement ? "108px" : "72px",
            backgroundColor: "var(--nv-paper)",
            borderBottom: "1px solid var(--nv-line)",
          }}
          className="fixed left-0 right-0 z-[65] lg:hidden max-h-[calc(100vh-72px)] overflow-y-auto"
        >
          <div className="flex flex-col">
            {[
              { label: t.nav.work, href: "/portfolio" },
              { label: t.nav.lab, href: "/lab" },
              { label: t.nav.world3d, href: "/world" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between px-6 h-[60px] text-[18px] nv-display no-underline"
                style={{
                  color: "var(--nv-ink)",
                  borderBottom: "1px solid var(--nv-line)",
                }}
              >
                <span>{item.label}</span>
                <span style={{ color: "var(--nv-muted)" }}>→</span>
              </Link>
            ))}

            <div style={{ borderBottom: "1px solid var(--nv-line)" }}>
              <button
                type="button"
                onClick={() => setMobileCompanyOpen((v) => !v)}
                className="w-full flex items-center justify-between px-6 h-[60px] text-[18px] nv-display bg-transparent border-0 cursor-pointer"
                style={{ color: "var(--nv-ink)" }}
              >
                <span>{t.nav.company}</span>
                <span style={{ color: "var(--nv-muted)" }}>
                  {mobileCompanyOpen ? "−" : "+"}
                </span>
              </button>
              {mobileCompanyOpen && (
                <div
                  style={{
                    backgroundColor: "var(--nv-surface)",
                    borderTop: "1px solid var(--nv-line)",
                  }}
                >
                  {COMPANY_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center justify-between px-8 h-[48px] text-[14px] no-underline"
                      style={{
                        color: "var(--nv-ink)",
                        borderBottom: "1px solid var(--nv-line)",
                      }}
                    >
                      <span>{item.label}</span>
                      <span style={{ color: "var(--nv-muted)" }}>→</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="w-full flex items-center justify-between px-6 h-[56px] text-[14px] bg-transparent border-0 cursor-pointer"
              style={{
                color: "var(--nv-muted)",
                borderBottom: "1px solid var(--nv-line)",
              }}
            >
              <span>{t.nav.appearance}</span>
              <span style={{ color: "var(--nv-ink)" }}>
                {theme === "light" ? t.nav.lightMode : t.nav.darkMode}
              </span>
            </button>

            <Link
              href="/contact"
              className="flex items-center justify-between px-6 h-[64px] text-[16px] font-medium no-underline text-[#F4F2EE]"
              style={{ backgroundColor: "var(--nv-accent)" }}
            >
              <span>
                {t.nav.startProject}
                {cartCount > 0 ? ` (${cartCount})` : ""}
              </span>
              <span>→</span>
            </Link>
          </div>
        </div>
      )}

      {/* Spacer */}
      <div
        style={{
          height: showAnnouncement ? "108px" : "72px",
          transition: "height 0.28s var(--nv-ease)",
        }}
      />
    </>
  );
};
