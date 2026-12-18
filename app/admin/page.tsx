"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Users, 
  PhoneCall, 
  FileText, 
  DollarSign, 
  TrendingUp, 
  Activity, 
  ArrowRight,
  UserCheck
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { dbStore } from "../../lib/db";

export default function AdminDashboardPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [audits, setAudits] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [finance, setFinance] = useState<any>({ mrr: 0, projectRevenue: 0, invoices: [] });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLeads(dbStore.getLeads());
    setAudits(dbStore.getAudits());
    setClients(dbStore.getClients());
    setFinance(dbStore.getFinanceData());
  }, []);

  if (!mounted) return null;

  // Calculators
  const totalLeads = leads.length;
  const qualifiedLeads = leads.filter(l => ["Discovery Call", "Proposal Sent", "Negotiation", "Won"].includes(l.status)).length;
  const bookedCalls = audits.filter(a => a.status === "Scheduled").length;
  const wonDeals = leads.filter(l => l.status === "Won").length;
  const conversionRate = totalLeads ? Math.round((wonDeals / totalLeads) * 100) : 0;
  
  // Finance scores
  const totalMRR = finance.mrr;
  
  // Lead Source breakdown for pie chart
  const sourceCount = leads.reduce((acc: any, curr: any) => {
    const src = curr.leadSource || "Other";
    acc[src] = (acc[src] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(sourceCount).map(key => ({
    name: key,
    value: sourceCount[key]
  }));

  const COLORS = ["#F26A55", "#FF8A75", "#0A0A0A", "#EAEAEA"];

  // Monthly Revenue trend calculated from invoices
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const currentMonthIdx = new Date().getMonth();
  const past6Months = Array.from({ length: 6 }).map((_, i) => {
    const idx = (currentMonthIdx - 5 + i + 12) % 12;
    return months[idx];
  });

  const revenueTrend = past6Months.map(m => {
    const matchingInvoices = (finance.invoices || []).filter((inv: any) => {
      if (!inv.date) return false;
      const d = new Date(inv.date);
      return months[d.getMonth()] === m && inv.status === "Paid";
    });
    const rev = matchingInvoices.reduce((sum: number, inv: any) => sum + (Number(inv.amount) || 0), 0);
    return { month: m, revenue: rev };
  });

  return (
    <div className="space-y-10">
      
      {/* Top Welcome Title */}
      <div className="flex justify-between items-center text-left">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-black font-extrabold">CRM Overview</h1>
          <p className="text-xs text-zinc-500 font-mono mt-1 uppercase">OPERATIONS BLUEPRINT STATUS LOGS</p>
        </div>

        <span className="hidden sm:inline-flex items-center gap-2 bg-white border border-zinc-200 py-1.5 px-3.5 font-mono text-[10px] text-zinc-650 uppercase font-bold">
          <Activity size={12} className="text-coral shrink-0" />
          <span>Real-time DB online</span>
        </span>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Leads */}
        <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between shadow-xs">
          <div className="flex justify-between items-start">
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-bold">Total Leads</span>
            <Users size={16} className="text-coral" />
          </div>
          <div className="mt-4">
            <div className="font-display font-black text-3xl text-black font-extrabold">{totalLeads}</div>
            <span className="text-[10px] text-zinc-400 font-mono flex items-center gap-1 mt-1 font-semibold">
              {totalLeads > 0 ? "Active pipeline" : "No active leads"}
            </span>
          </div>
        </div>

        {/* Qualified Leads */}
        <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between shadow-xs">
          <div className="flex justify-between items-start">
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-bold">Qualified</span>
            <UserCheck size={16} className="text-coral" />
          </div>
          <div className="mt-4">
            <div className="font-display font-black text-3xl text-black font-extrabold">{qualifiedLeads}</div>
            <span className="text-[10px] text-emerald-500 font-mono flex items-center gap-1 mt-1 font-semibold">
              {totalLeads ? Math.round((qualifiedLeads / totalLeads) * 100) : 0}% qualification rate
            </span>
          </div>
        </div>

        {/* Booked Audit Sessions */}
        <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between shadow-xs">
          <div className="flex justify-between items-start">
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-bold">Strategy Sessions</span>
            <PhoneCall size={16} className="text-coral" />
          </div>
          <div className="mt-4">
            <div className="font-display font-black text-3xl text-black font-extrabold">{bookedCalls}</div>
            <span className="text-[10px] text-zinc-400 font-mono flex items-center gap-1 mt-1 font-semibold">
              Currently on calendar
            </span>
          </div>
        </div>

        {/* Total MRR */}
        <div className="bg-white border border-coral/30 p-6 flex flex-col justify-between shadow-xs coral-glow">
          <div className="flex justify-between items-start">
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-bold">Current MRR</span>
            <DollarSign size={16} className="text-coral" />
          </div>
          <div className="mt-4">
            <div className="font-display font-black text-3xl text-black font-extrabold">SGD {totalMRR.toLocaleString()}</div>
            <span className="text-[10px] text-coral font-mono flex items-center gap-1 mt-1 font-bold">
              Target: SGD 35,000
            </span>
          </div>
        </div>

      </div>

      {/* Main charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue trend line chart */}
        <div className="lg:col-span-8 bg-white border border-zinc-200/80 p-6 flex flex-col justify-between min-h-[350px]">
          <div className="border-b border-zinc-100 pb-4 flex justify-between items-center text-left">
            <div>
              <h3 className="font-display font-bold text-sm text-black">Revenue Expansion</h3>
              <p className="text-[10px] text-zinc-400 font-mono uppercase mt-0.5">Retainers coordinates monthly trend</p>
            </div>
            <span className="font-mono text-[10px] text-zinc-650 font-bold">YTD 2026</span>
          </div>

          <div className="grow h-64 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F26A55" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#F26A55" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: 9, fontFamily: "monospace" }} />
                <YAxis tickLine={false} axisLine={false} style={{ fontSize: 9, fontFamily: "monospace" }} />
                <Tooltip contentStyle={{ fontSize: 10, fontFamily: "sans-serif" }} />
                <Area type="monotone" dataKey="revenue" stroke="#F26A55" strokeWidth={1.5} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lead Sources pie chart */}
        <div className="lg:col-span-4 bg-white border border-zinc-200/80 p-6 flex flex-col justify-between min-h-[350px]">
          <div className="border-b border-zinc-100 pb-4 text-left">
            <h3 className="font-display font-bold text-sm text-black">Lead Sources</h3>
            <p className="text-[10px] text-zinc-400 font-mono uppercase mt-0.5">Referral channel coordinates</p>
          </div>

          <div className="grow h-48 mt-6 relative flex items-center justify-center">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontSize: 9 }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <span className="text-xs font-mono text-zinc-400">No lead sources recorded</span>
            )}
          </div>

          {/* Labels legend */}
          {pieData.length > 0 ? (
            <div className="grid grid-cols-2 gap-2 pt-4 border-t border-zinc-100 text-left font-mono text-[9px]">
              {pieData.map((item, idx) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                  <span className="text-zinc-600 truncate uppercase">{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="pt-4 border-t border-zinc-100 text-center font-mono text-[9px] text-zinc-400 uppercase">
              Pipeline awaiting first lead
            </div>
          )}
        </div>

      </div>

      {/* Under Section: Recent activity logs & quick table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        
        {/* Recent leads incoming list */}
        <div className="lg:col-span-7 bg-white border border-zinc-200/80 p-6 space-y-6">
          <div className="border-b border-zinc-100 pb-4 flex justify-between items-center">
            <div>
              <h3 className="font-display font-bold text-sm text-black">Incoming Leads</h3>
              <p className="text-[10px] text-zinc-400 font-mono uppercase mt-0.5">Recent capture registrations</p>
            </div>
            <Link href="/admin/leads" className="font-mono text-[10px] text-coral hover:underline font-bold">
              VIEW PIPELINE →
            </Link>
          </div>

          <div className="space-y-4">
            {leads.length === 0 ? (
              <div className="py-10 text-center text-xs font-mono text-zinc-400 border border-dashed border-zinc-200">
                No incoming leads captured yet. Submissions will appear here in real-time.
              </div>
            ) : (
              leads.slice(0, 3).map((lead) => (
                <div key={lead.id} className="flex justify-between items-center border-b border-zinc-50 pb-3 last:border-0 last:pb-0">
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-black font-display">{lead.name}</div>
                    <div className="text-[10px] text-zinc-500 font-mono">{lead.company} • {lead.industry}</div>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="font-mono text-[9px] bg-zinc-100 py-1 px-2.5 uppercase font-bold text-zinc-700">
                      {lead.status}
                    </span>
                    <div className="text-[9px] text-zinc-400 font-mono">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Calendar booked calls alerts */}
        <div className="lg:col-span-5 bg-white border border-zinc-200/80 p-6 space-y-6">
          <div className="border-b border-zinc-100 pb-4 flex justify-between items-center">
            <div>
              <h3 className="font-display font-bold text-sm text-black">Upcoming Audits</h3>
              <p className="text-[10px] text-zinc-400 font-mono uppercase mt-0.5">Strategy consultation schedules</p>
            </div>
            <Link href="/admin/audits" className="font-mono text-[10px] text-coral hover:underline font-bold">
              MANAGE AUDITS →
            </Link>
          </div>

          <div className="space-y-4">
            {audits.length === 0 ? (
              <div className="py-10 text-center text-xs font-mono text-zinc-400 border border-dashed border-zinc-200">
                No upcoming strategy sessions booked yet.
              </div>
            ) : (
              audits.slice(0, 3).map((audit) => (
                <div key={audit.id} className="border border-zinc-100 bg-zinc-50 p-4 space-y-2 relative rounded-none">
                  <div className="text-xs font-bold text-black font-display">{audit.clientName}</div>
                  <div className="text-[10px] text-zinc-400 font-mono uppercase">{audit.businessName}</div>
                  <div className="flex items-center gap-2 font-mono text-[9px] text-zinc-650 bg-white p-2 border border-zinc-100">
                    <Activity size={10} className="text-coral shrink-0" />
                    <span>{audit.dateLabel} @ {audit.timeSlot.split(" (ST")[0]}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
