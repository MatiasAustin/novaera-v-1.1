"use client";

import React, { useState, useEffect } from "react";
import { Sliders, Link2, Key, Shield, Check, AlertCircle, Save, Database, RefreshCw, MessageSquare, Phone, Lock } from "lucide-react";
import { dbStore } from "../../../lib/db";
import { AppSettings, DEFAULT_APP_SETTINGS } from "../../../lib/types";

export default function SettingsCrmPage() {
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isPinging, setIsPinging] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_APP_SETTINGS);
  const [pingResult, setPingResult] = useState<{
    status?: string;
    message?: string;
    latencyMs?: number;
    timestamp?: string;
  } | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const current = dbStore.getAppSettings();
      setSettings(current);
    }
  }, []);

  const handlePingSupabase = async () => {
    setIsPinging(true);
    try {
      const res = await fetch("/api/cron/keepalive");
      const data = await res.json();
      setPingResult(data);
    } catch (err: any) {
      setPingResult({
        status: "error",
        message: err?.message || "Failed to reach keepalive endpoint"
      });
    } finally {
      setIsPinging(false);
    }
  };

  const integrations = [
    { name: "Supabase Database Client", desc: "For saving leads profiles and audit diagnostic bookings.", envKey: "NEXT_PUBLIC_SUPABASE_URL", status: process.env.NEXT_PUBLIC_SUPABASE_URL ? "active" : "dry" },
    { name: "Clerk Auth Manager", desc: "Admin portal login credentials validation.", envKey: "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", status: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? "active" : "dry" },
    { name: "Resend email dispatch", desc: "Automated verification emails for booked strategy slots.", envKey: "RESEND_API_KEY", status: process.env.RESEND_API_KEY ? "active" : "dry" },
    { name: "Google Analytics 4 Pixel", desc: "Tracks funnel metrics, page visits, and bookings conversions.", envKey: "NEXT_PUBLIC_GA_ID", status: process.env.NEXT_PUBLIC_GA_ID ? "active" : "dry" }
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    dbStore.saveAppSettings(settings);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-10 text-left">
      
      {/* Top Header */}
      <div className="border-b border-zinc-200 pb-4">
        <h1 className="font-display font-extrabold text-3xl text-black font-extrabold">Settings</h1>
        <p className="text-xs text-zinc-500 font-mono mt-1 uppercase">CRM Configurations Matrix</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Integrations Status */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-display font-bold text-lg text-black flex items-center gap-2">
            <Link2 size={18} className="text-coral" />
            <span>Service Integrations</span>
          </h2>

          <div className="space-y-4">
            {integrations.map((int, idx) => {
              const isActive = int.status === "active";
              return (
                <div key={idx} className="bg-white border border-zinc-200 p-5 flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-black font-display">{int.name}</h3>
                    <p className="text-[11px] text-zinc-550 leading-relaxed font-sans">{int.desc}</p>
                    <span className="font-mono text-[9px] text-zinc-400 block pt-1">Env key: {int.envKey}</span>
                  </div>

                  <span className={`font-mono text-[9px] px-2.5 py-1 uppercase font-bold border shrink-0 flex items-center gap-1 ${
                    isActive 
                      ? "bg-emerald-50 border-emerald-250 text-emerald-600" 
                      : "bg-amber-50 border-amber-250 text-amber-600"
                  }`}>
                    {isActive ? (
                      <>
                        <Check size={10} /> Active
                      </>
                    ) : (
                      <>
                        <AlertCircle size={10} /> Local Fallback
                      </>
                    )}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Supabase Keepalive & Anti-Pause Monitor */}
          <div className="bg-white border border-coral/30 p-6 space-y-4 text-left">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Database size={16} className="text-coral" />
                  <h3 className="font-display font-bold text-sm text-black">Supabase Anti-Pause Keepalive</h3>
                </div>
                <p className="text-[11px] text-zinc-500 font-sans leading-relaxed">
                  Supabase free-tier databases automatically pause after 7 days of inactivity. Automated cron jobs ping the database every 3 days (within your 6-day threshold) to keep the project active.
                </p>
              </div>
              <span className="font-mono text-[9px] bg-coral/10 text-coral border border-coral/30 px-2 py-1 uppercase font-bold shrink-0">
                Every 3 Days
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
              <div className="bg-zinc-50 border border-zinc-100 p-3">
                <span className="text-[9px] text-zinc-400 uppercase block font-bold">Vercel Cron</span>
                <span className="text-black font-bold mt-1 block">/api/cron/keepalive</span>
                <span className="text-[9px] text-emerald-600">Active (0 4 */3 * *)</span>
              </div>
              <div className="bg-zinc-50 border border-zinc-100 p-3">
                <span className="text-[9px] text-zinc-400 uppercase block font-bold">GitHub Actions</span>
                <span className="text-black font-bold mt-1 block">supabase-keepalive.yml</span>
                <span className="text-[9px] text-emerald-600">Active (0 4 */3 * *)</span>
              </div>
              <div className="bg-zinc-50 border border-zinc-100 p-3">
                <span className="text-[9px] text-zinc-400 uppercase block font-bold">Inactivity Limit</span>
                <span className="text-black font-bold mt-1 block">7 Days Max</span>
                <span className="text-[9px] text-coral font-bold">Pinged every 3-6 days</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-zinc-100">
              <div>
                {pingResult && (
                  <div className="text-[10px] font-mono">
                    <span className={pingResult.status === "success" ? "text-emerald-600 font-bold" : "text-amber-600"}>
                      {pingResult.status === "success" ? "✓ Ping Successful" : `Notice: ${pingResult.message}`}
                    </span>
                    {pingResult.latencyMs !== undefined && (
                      <span className="text-zinc-400 ml-2 font-mono">({pingResult.latencyMs}ms)</span>
                    )}
                    {pingResult.timestamp && (
                      <span className="text-zinc-400 block text-[9px] mt-0.5">Last verified: {new Date(pingResult.timestamp).toLocaleString()}</span>
                    )}
                  </div>
                )}
                {!pingResult && (
                  <span className="text-[10px] font-mono text-zinc-400">Ready for diagnostic ping</span>
                )}
              </div>

              <button
                type="button"
                onClick={handlePingSupabase}
                disabled={isPinging}
                className="bg-black hover:bg-coral text-white font-mono text-[10px] tracking-wider uppercase font-bold py-2.5 px-4 rounded-none cursor-pointer border-0 flex items-center justify-center gap-1.5 transition-colors shrink-0 disabled:opacity-50"
              >
                <RefreshCw size={12} className={isPinging ? "animate-spin" : ""} />
                <span>{isPinging ? "PINGING..." : "PING SUPABASE NOW"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Key Configuration & Branding Form */}
        <div className="lg:col-span-5 space-y-6">
          {/* WhatsApp & Qualifier Gateway Card */}
          <div className="bg-white border-2 border-coral p-6 sm:p-8 space-y-6 shadow-sm text-left">
            <div className="border-b border-zinc-100 pb-3 flex justify-between items-start">
              <div>
                <h2 className="font-display font-bold text-lg text-black flex items-center gap-2">
                  <MessageSquare size={18} className="text-coral" />
                  <span>Direct WhatsApp Gateway</span>
                </h2>
                <p className="text-[11px] text-zinc-500 font-sans mt-0.5">
                  Controls where qualified leads and IG DM prospects are routed for real-person communication.
                </p>
              </div>
              <span className="font-mono text-[9px] bg-coral/10 text-coral border border-coral/30 px-2 py-0.5 uppercase font-bold shrink-0">
                Gated Access
              </span>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-zinc-700 uppercase text-[9px] mb-1.5 font-bold flex items-center justify-between">
                  <span>Direct WhatsApp Number *</span>
                  <span className="text-[9px] text-zinc-400 font-normal lowercase">digits with country code</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    placeholder="e.g. 6589282026 or 628123456789"
                    className="w-full bg-zinc-50 border border-zinc-250 p-2.5 pl-8 font-mono text-sm text-black focus:outline-none focus:border-coral"
                  />
                  <Phone size={14} className="absolute left-2.5 top-3 text-zinc-400" />
                </div>
                <span className="text-[10px] text-zinc-400 mt-1 block">
                  Current target: wa.me/{settings.whatsappNumber.replace(/\D/g, "")}
                </span>
              </div>

              <div>
                <label className="block text-zinc-700 uppercase text-[9px] mb-1.5 font-bold">
                  Lead Consultant Name *
                </label>
                <input
                  type="text"
                  value={settings.consultantName}
                  onChange={(e) => setSettings({ ...settings, consultantName: e.target.value })}
                  placeholder="e.g. Lead Strategist"
                  className="w-full bg-zinc-50 border border-zinc-250 p-2.5 font-sans text-sm text-black focus:outline-none focus:border-coral"
                />
                <span className="text-[10px] text-zinc-400 mt-1 block">
                  Appears on qualified handoff buttons (e.g., "Connect with {settings.consultantName}").
                </span>
              </div>

              {/* Security / Exclusivity Policy */}
              <div className="bg-zinc-50 border border-zinc-200 p-3.5 space-y-2">
                <div className="flex items-center gap-2 text-zinc-900 font-bold text-[11px]">
                  <Lock size={13} className="text-coral shrink-0" />
                  <span>Number Privacy Enforcement</span>
                </div>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.directWhatsappOnlyAfterQualification}
                    onChange={(e) => setSettings({ ...settings, directWhatsappOnlyAfterQualification: e.target.checked })}
                    className="mt-0.5 accent-coral"
                  />
                  <span className="text-[11px] text-zinc-600 font-sans leading-normal">
                    Hide contact number and direct chat link on public pages. Only display the number on the <strong>/qualify completion screen</strong> for verified leads and Instagram DM traffic.
                  </span>
                </label>
              </div>

              {/* Live Preview of What Qualified Leads See */}
              <div className="bg-emerald-50/60 border border-emerald-250 p-3.5 space-y-1.5">
                <span className="font-mono text-[8px] uppercase tracking-wider text-emerald-700 font-bold block">
                  Qualified Lead Button Preview
                </span>
                <div className="bg-emerald-600 text-white font-mono text-[10px] tracking-wider uppercase font-bold py-2 px-3 text-center flex items-center justify-center gap-1.5 shadow-xs">
                  <MessageSquare size={12} />
                  <span>Connect with {settings.consultantName || "Strategy Team"} (+{settings.whatsappNumber.replace(/\D/g, "")})</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSave}
                  className="w-full bg-zinc-900 hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3 rounded-none cursor-pointer border-0 flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <Save size={13} />
                  <span>SAVE WHATSAPP SETTINGS</span>
                </button>
              </div>
            </div>
          </div>

          {/* General Branding Parameters Card */}
          <div className="bg-white border border-zinc-200/80 p-6 sm:p-8 space-y-6 text-left">
            <h2 className="font-display font-bold text-lg text-black flex items-center gap-2 border-b border-zinc-100 pb-3">
              <Key size={18} className="text-coral" />
              <span>Branding parameters</span>
            </h2>

            <form onSubmit={handleSave} className="space-y-5 text-xs font-mono">
              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1.5 font-bold">Consultancy Domain *</label>
                <input
                  type="text"
                  value={settings.consultancyDomain || "https://novaera.sg"}
                  onChange={(e) => setSettings({ ...settings, consultancyDomain: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1.5 font-bold">Signature Coral Code</label>
                <div className="flex gap-2">
                  <span className="w-9 h-9 border border-zinc-200 block bg-[#F26A55] shrink-0" />
                  <input
                    type="text"
                    value={settings.signatureColor || "#F26A55"}
                    onChange={(e) => setSettings({ ...settings, signatureColor: e.target.value })}
                    className="grow bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1.5 font-bold">Operational Time Zone</label>
                <select
                  value={settings.operationalTimezone || "Asia/Singapore"}
                  onChange={(e) => setSettings({ ...settings, operationalTimezone: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans cursor-pointer focus:outline-none"
                >
                  <option value="Asia/Singapore">Asia/Singapore (SGT)</option>
                  <option value="Asia/Jakarta">Asia/Jakarta (WIB)</option>
                  <option value="UTC">UTC / Greenwich GMT</option>
                </select>
              </div>

              {saveSuccess && (
                <div className="bg-emerald-50 border border-emerald-250 text-emerald-600 p-3.5 flex items-center gap-2 text-[10px]">
                  <Check size={12} />
                  <span>Settings & WhatsApp gateway updated successfully!</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 rounded-none cursor-pointer border-0 flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <Save size={13} />
                  <span>SAVE CONFIGURATIONS</span>
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>

    </div>
  );
}
