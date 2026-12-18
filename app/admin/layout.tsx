"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  DollarSign, 
  FileText, 
  Database, 
  ClipboardList, 
  ClipboardCheck,
  Sliders, 
  Menu, 
  X, 
  LogOut, 
  UserCheck,
  ShieldCheck,
  Zap,
  Sparkles
} from "lucide-react";
import { authSim, UserRole, SimUser } from "../../lib/auth-sim";
import { clearClientAdminSession, ADMIN_CREDENTIALS } from "@/lib/admin-auth";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Real authenticated user state
  const [currentUser, setCurrentUser] = useState<any>({
    name: ADMIN_CREDENTIALS.name,
    email: ADMIN_CREDENTIALS.email,
    role: "Admin"
  });
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    // If on /admin/login, bypass layout checks
    if (pathname === "/admin/login") {
      setIsCheckingAuth(false);
      return;
    }

    // Verify authentication with backend
    fetch("/api/admin/verify")
      .then((res) => res.json())
      .then((data) => {
        if (!data.authenticated) {
          router.push(`/admin/login?from=${encodeURIComponent(pathname)}`);
        } else {
          setCurrentUser(data.user);
          setIsCheckingAuth(false);
        }
      })
      .catch(() => {
        router.push(`/admin/login?from=${encodeURIComponent(pathname)}`);
      });
  }, [pathname, router]);

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch (e) {}
    clearClientAdminSession();
    router.push("/admin/login");
    router.refresh();
  };

  // If on login page, render child component directly without admin layout
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  // If checking authentication on protected admin route
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-brand-bg-light flex flex-col items-center justify-center font-mono text-xs text-zinc-400 gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-coral border-t-transparent animate-spin" />
        <span>AUTHENTICATING ADMINISTRATOR ACCESS...</span>
      </div>
    );
  }

  const navItems = [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Client Onboarding", href: "/admin/onboarding", icon: ClipboardCheck },
    { label: "Leads Pipeline", href: "/admin/leads", icon: Users },
    { label: "KOL Campaigns", href: "/admin/kol", icon: Sparkles },
    { label: "Clients Hub", href: "/admin/clients", icon: Briefcase },
    { label: "Projects Tasks", href: "/admin/projects", icon: ClipboardList },
    { label: "Finance Ledger", href: "/admin/finance", icon: DollarSign },
    { label: "Content CMS", href: "/admin/content", icon: Database },
    { label: "Audit Registry", href: "/admin/audits", icon: FileText },
    { label: "Settings", href: "/admin/settings", icon: Sliders },
  ];

  return (
    <div className="min-h-screen bg-brand-bg-light flex flex-col font-sans selection:bg-neutral-800 selection:text-white">
      
      {/* Main Admin framework */}
      <div className="grow flex flex-row relative">
        
        {/* Left Sidebar - Desktop */}
        <aside className="hidden lg:flex w-64 bg-white border-r border-zinc-200 flex-col justify-between shrink-0 sticky top-0 h-screen py-6">
          <div className="space-y-8 text-left px-6">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 relative overflow-hidden shrink-0">
                <Image
                  src="/FAVICON-1.png"
                  alt="NOVAERA"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-lg tracking-widest leading-none">NOVAERA</span>
                <span className="text-[8px] font-mono tracking-widest text-zinc-400 uppercase mt-1">CRM SYSTEM</span>
              </div>
            </Link>

            {/* Nav Links */}
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-zinc-400 tracking-widest uppercase block mb-3 font-semibold">MODULE LEDGERS</span>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 py-3 px-4 text-xs font-mono uppercase tracking-wider transition-colors ${
                      isActive 
                        ? "bg-zinc-900 text-white font-bold" 
                        : "text-zinc-550 hover:text-black hover:bg-zinc-50"
                    }`}
                  >
                    <Icon size={14} className={isActive ? "text-coral" : "text-zinc-400"} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* User Profile Footer inside Sidebar */}
          <div className="border-t border-zinc-100 pt-6 px-6 flex justify-between items-center text-left">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-zinc-900 text-white flex items-center justify-center font-bold font-mono text-xs border border-zinc-700 shrink-0 select-none">
                {currentUser?.name?.split(' ').map(n => n[0]).join('') || "U"}
              </div>
              <div>
                <div className="text-xs font-bold text-black font-display">{currentUser?.name}</div>
                <div className="text-[9px] font-mono text-zinc-450 uppercase">{currentUser?.role}</div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-2 text-zinc-400 hover:text-red-500 hover:bg-zinc-50 transition-colors border-0 bg-transparent cursor-pointer"
            >
              <LogOut size={16} />
            </button>
          </div>
        </aside>

        {/* Mobile Header + Floating drawer */}
        <div className="grow flex flex-col">
          <header className="lg:hidden bg-white border-b border-zinc-200 py-4 px-6 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-1 text-black border-0 bg-transparent cursor-pointer"
              >
                <Menu size={20} />
              </button>
              <span className="font-display font-black tracking-widest text-sm uppercase">NOVAERA CRM</span>
            </div>

            {/* Profile trigger */}
            <div className="flex items-center gap-3 text-left">
              <div className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center font-bold font-mono text-[11px] border border-zinc-700 select-none">
                {currentUser?.name?.split(' ').map(n => n[0]).join('') || "U"}
              </div>
              <span className="text-[10px] font-mono font-bold bg-zinc-100 py-1 px-2.5 uppercase">{currentUser?.role}</span>
            </div>
          </header>

          {/* Page Contents */}
          <main className="grow p-6 md:p-8 lg:p-10 max-w-7xl mx-auto w-full text-left overflow-y-auto">
            {children}
          </main>
        </div>

        {/* Mobile Sidebar overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/55 z-50 lg:hidden flex">
            <div className="w-64 bg-white h-full p-6 flex flex-col justify-between animate-in slide-in-from-left duration-250">
              <div className="space-y-8 text-left">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 relative overflow-hidden shrink-0">
                      <Image
                        src="/FAVICON-1.png"
                        alt="NOVAERA"
                        width={28}
                        height={28}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="font-display font-extrabold text-base tracking-widest">NOVAERA</span>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1 border-0 bg-transparent cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-3 py-3 px-4 text-xs font-mono uppercase tracking-wider transition-colors ${
                          isActive 
                            ? "bg-zinc-900 text-white font-bold" 
                            : "text-zinc-550 hover:text-black hover:bg-zinc-50"
                        }`}
                      >
                        <Icon size={14} className={isActive ? "text-coral" : "text-zinc-400"} />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-zinc-100 pt-6 flex justify-between items-center text-left">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-zinc-900 text-white flex items-center justify-center font-bold font-mono text-xs border border-zinc-700 shrink-0 select-none">
                    {currentUser?.name?.split(' ').map(n => n[0]).join('') || "U"}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-black font-display">{currentUser?.name}</div>
                    <div className="text-[9px] font-mono text-zinc-450 uppercase">{currentUser?.role}</div>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-zinc-450 hover:text-red-500 border-0 bg-transparent cursor-pointer"
                >
                  <LogOut size={16} />
                </button>
              </div>
            </div>
            <div className="grow" onClick={() => setSidebarOpen(false)} />
          </div>
        )}

      </div>
    </div>
  );
}
