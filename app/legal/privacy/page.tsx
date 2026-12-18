import React from "react";
import { TopBar } from "../../../components/TopBar";
import { Navigation } from "../../../components/Navigation";
import { Footer } from "../../../components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar />
      <Navigation />

      <main className="grow py-20 px-6 max-w-4xl mx-auto text-left space-y-8">
        <h1 className="font-display font-extrabold text-4xl text-black font-extrabold">Privacy Policy</h1>
        <p className="text-xs font-mono text-zinc-400">LAST UPDATED: June 12, 2026</p>

        <section className="space-y-4 font-sans text-sm text-zinc-700 leading-relaxed">
          <p>
            NOVAERA (“we,” “us,” or “our”) is committed to protecting the privacy and security of your business and personal credentials. This Privacy Policy details how we collect, store, and route data collected via our website, diagnostic audit tools, and client intake channels.
          </p>

          <h2 className="font-display font-bold text-lg text-black pt-4">1. Data Capture Specifications</h2>
          <p>
            We collect data points explicitly inputted when you complete our Interactive Audit Diagnostic, Contact forms, or Careers portals. These include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Identification Info:</strong> Name, business email, and telephone coordinates.</li>
            <li><strong>Business Parameters:</strong> Legal company name, revenue estimates, budget sizes, and industry segments.</li>
            <li><strong>Digital Metas:</strong> UTM parameters, referral sources, IP coordinates, and form submission timestamps.</li>
          </ul>

          <h2 className="font-display font-bold text-lg text-black pt-4">2. CRM Ledger & Storage</h2>
          <p>
            Collected parameters are saved securely in our Supabase databases or local storage adapters. Access is strictly governed under role-based control parameters (Admin, Sales, Operations, Finance) to prevent data leakages.
          </p>

          <h2 className="font-display font-bold text-lg text-black pt-4">3. Cookie & Pixels Routing</h2>
          <p>
            We deploy tracking scripts (Google Analytics, Clarity, and Meta Pixels) to analyze navigation pathways. You can manage cookies directly via your browser parameters.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
