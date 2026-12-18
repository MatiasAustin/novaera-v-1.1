"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { 
  Lock, 
  Mail, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  ShieldCheck, 
  Zap 
} from "lucide-react";
import { setClientAdminSession } from "@/lib/admin-auth";

function AdminLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setClientAdminSession(data.user);
        router.push(from);
        router.refresh();
      } else {
        setError(data.error || "Authentication failed. Please check your credentials.");
      }
    } catch (err: any) {
      setError("A network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg-light text-brand-black flex flex-col justify-between p-6 font-sans selection:bg-brand-black selection:text-white">
      
      {/* Top Header */}
      <div className="flex justify-between items-center max-w-6xl mx-auto w-full">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 relative overflow-hidden group-hover:scale-105 transition-transform duration-200 shrink-0">
            <Image
              src="/FAVICON-1.png"
              alt="NOVAERA"
              width={32}
              height={32}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display font-extrabold text-lg tracking-widest leading-none">NOVAERA</span>
            <span className="text-[9px] font-mono tracking-widest text-coral uppercase mt-1 font-bold">
              ADMIN SECURE GATEWAY
            </span>
          </div>
        </Link>

        <Link 
          href="/"
          className="font-mono text-xs text-zinc-500 hover:text-black uppercase tracking-wider font-semibold transition-colors"
        >
          ← Return to Website
        </Link>
      </div>

      {/* Login Card */}
      <div className="max-w-md w-full mx-auto my-12">
        <div className="bg-white border border-brand-border rounded-3xl p-8 sm:p-10 shadow-lg text-left animate-in fade-in zoom-in-95 duration-200">
          
          <div className="w-12 h-12 rounded-2xl bg-coral/10 text-coral flex items-center justify-center mb-6 border border-coral/20">
            <ShieldCheck size={26} />
          </div>

          <h1 className="font-display font-black text-2xl sm:text-3xl text-brand-black tracking-tight mb-2">
            Admin Access Portal.
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed mb-8">
            Please authenticate using your verified administrator credentials to access the CRM, client briefs, and production ledgers.
          </p>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-3 animate-in shake">
              <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-bold mb-0.5">Authentication Failure</strong>
                <span>{error}</span>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-brand-black font-bold mb-2">
                Administrator Email
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@novaera.sg"
                  className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral focus:bg-white rounded-xl pl-10 pr-4 py-3 text-xs outline-hidden font-mono transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-brand-black font-bold mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral focus:bg-white rounded-xl pl-10 pr-10 py-3 text-xs outline-hidden font-mono transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black border-0 bg-transparent cursor-pointer p-1"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-black hover:bg-coral text-white font-mono text-xs uppercase tracking-widest font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-xl disabled:opacity-50 mt-2"
            >
              {loading ? (
                <span>Verifying Credentials...</span>
              ) : (
                <>
                  <span>Sign In To Admin</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-zinc-100 flex items-center justify-between text-[11px] font-mono text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              256-Bit SSL Encrypted
            </span>
            <span>NOVAERA CRM 1.0</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs font-mono text-zinc-400">
        © {new Date().getFullYear()} NOVAERA. Internal Authorized Access Only.
      </div>

    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-brand-bg-light flex items-center justify-center font-mono text-xs text-zinc-400">
          Loading Security Gateway...
        </div>
      }
    >
      <AdminLoginContent />
    </React.Suspense>
  );
}
