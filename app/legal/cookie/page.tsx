import React from "react";
import { TopBar } from "../../../components/TopBar";
import { Navigation } from "../../../components/Navigation";
import { Footer } from "../../../components/Footer";

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar />
      <Navigation />

      <main className="grow py-20 px-6 max-w-4xl mx-auto text-left space-y-8">
        <h1 className="font-display font-extrabold text-4xl text-black font-extrabold">Cookie Policy</h1>
        <p className="text-xs font-mono text-zinc-400">LAST UPDATED: June 12, 2026</p>

        <section className="space-y-4 font-sans text-sm text-zinc-700 leading-relaxed">
          <p>
            This Cookie Policy explains how NOVAERA uses cookies and tracking pixels (like Google Analytics, Microsoft Clarity, and Meta Pixel) to monitor page views and optimize conversion rates.
          </p>

          <h2 className="font-display font-bold text-lg text-black pt-4">1. What are Cookies?</h2>
          <p>
            Cookies are lightweight data files loaded onto your device storage when you visit a webpage. They help keep navigation parameters clean and remember user details (like audit diagnostic parameters).
          </p>

          <h2 className="font-display font-bold text-lg text-black pt-4">2. Cookies Deployed</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Essential:</strong> Remember active authentication sessions in our admin dashboard panels.</li>
            <li><strong>Analytics:</strong> Collect page path views, loading times, and click actions (GA4 & Microsoft Clarity).</li>
            <li><strong>Marketing:</strong> Target whitelisted ads based on page interaction context (Meta Pixel).</li>
          </ul>

          <h2 className="font-display font-bold text-lg text-black pt-4">3. Disabling Tracking</h2>
          <p>
            You can modify your browser settings to reject marketing cookies. Disabling analytics will not affect your ability to run our diagnostic audit calculator.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
