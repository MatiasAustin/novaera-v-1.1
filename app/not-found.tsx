import React from "react";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--nv-paper)", color: "var(--nv-ink)" }}
    >
      <Navigation />
      <main className="grow flex items-center justify-center px-6 py-24">
        <div className="max-w-[560px] text-center space-y-6">
          <div className="nv-eyebrow">404 · Off Orbit</div>
          <h1 className="nv-h2 m-0" style={{ color: "var(--nv-ink)" }}>
            This page has drifted out of orbit.
          </h1>
          <p className="m-0 text-[16px]" style={{ color: "var(--nv-muted)" }}>
            Return to the NOVAERA studio homepage or explore our selected work.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center px-7 h-[50px] text-[14px] font-medium no-underline text-[#F4F2EE] bg-[var(--nv-accent)] hover:bg-[var(--nv-accent-hover)] transition-colors"
            >
              Return Home →
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center px-7 h-[50px] text-[14px] font-medium no-underline"
              style={{
                border: "1px solid var(--nv-line)",
                color: "var(--nv-ink)",
              }}
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
