import React from "react";
import { TopBar } from "../../../components/TopBar";
import { Navigation } from "../../../components/Navigation";
import { Footer } from "../../../components/Footer";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans relative">
      <TopBar />
      <Navigation />

      <main className="grow py-20 px-6 max-w-4xl mx-auto text-left space-y-8">
        <h1 className="font-display font-extrabold text-4xl text-black font-extrabold">Terms of Service</h1>
        <p className="text-xs font-mono text-zinc-400">LAST UPDATED: June 12, 2026</p>

        <section className="space-y-4 font-sans text-sm text-zinc-700 leading-relaxed">
          <p>
            By accessing the NOVAERA website, diagnostic audit tools, and service catalog, you agree to comply with our operational terms.
          </p>

          <h2 className="font-display font-bold text-lg text-black pt-4">1. Scope of Strategic Audit</h2>
          <p>
            The generated diagnostic health index and recommendations roadmap are provided as complimentary strategic advice. They do not constitute structural legal or financial audits.
          </p>

          <h2 className="font-display font-bold text-lg text-black pt-4">2. Retainer Terms & Billing</h2>
          <p>
            Campaign whitelists and custom database installations are governed under specific monthly service contracts. Monthly invoice schedules are dispatched 5 days before active billing terms, payable via bank wire or Stripe.
          </p>

          <h2 className="font-display font-bold text-lg text-black pt-4">3. Data Usage Authorization</h2>
          <p>
            By submitting form details, you authorize our sales directors to review parameters and log coordinates in our pipeline ledger for communication purposes.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
