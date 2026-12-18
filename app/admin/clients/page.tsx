"use client";

import React, { useState, useEffect } from "react";
import { Mail, Phone, Calendar, FileText, CheckCircle, Plus, X, Edit3, Heart, TrendingUp } from "lucide-react";
import { dbStore } from "../../../lib/db";

export default function ClientsHubPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [finance, setFinance] = useState<any>({ invoices: [] });
  const [selectedClient, setSelectedClient] = useState<any | null>(null);

  const [statusFilter, setStatusFilter] = useState<"ALL" | "NEGOTIATE" | "ON PROGRESS" | "COMPLETE">("ALL");

  // Lifecycle Inline Editor state
  const [isEditingLifecycle, setIsEditingLifecycle] = useState(false);
  const [lifecycleForm, setLifecycleForm] = useState({
    status: "Negotiate",
    currentPhase: "Month 1: Foundation",
    contractEndDate: "",
    renewalDate: "",
    mrr: 5000,
    healthScore: 100,
    kpiProgress: "0%",
    notes: ""
  });

  // New Client Modal states
  const [newClientOpen, setNewClientOpen] = useState(false);
  const [newClientForm, setNewClientForm] = useState({
    name: "",
    contactName: "",
    email: "",
    phone: "",
    status: "Negotiate",
    packageType: "NOVA GROWTH",
    billingFrequency: "Monthly Retainer",
    retainerAmount: 5000,
    startDate: new Date().toISOString().split("T")[0],
    notes: "",
    // Lifecycle additions
    currentPhase: "Month 1: Foundation",
    contractEndDate: "",
    renewalDate: "",
    mrr: 5000,
    healthScore: 100,
    kpiProgress: "Setup 30% Complete"
  });

  useEffect(() => {
    refreshClients();
    setFinance(dbStore.getFinanceData());

    const handleSync = () => {
      refreshClients();
      setFinance(dbStore.getFinanceData());
    };
    window.addEventListener("db_synced", handleSync);
    return () => window.removeEventListener("db_synced", handleSync);
  }, []);

  const refreshClients = () => {
    setClients(dbStore.getClients());
  };

  const getClientStatusBadge = (status: string) => {
    switch (status) {
      case "Negotiate":
        return "bg-amber-50 text-amber-700 border-amber-300";
      case "On Progress":
      case "In Progress":
        return "bg-coral/10 text-coral border-coral/30";
      case "Complete":
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-300";
      default:
        return "bg-zinc-100 text-zinc-700 border-zinc-200";
    }
  };

  const handleQuickStatusChange = (e: React.MouseEvent, clientId: string, newStatus: string) => {
    e.stopPropagation();
    dbStore.updateClient(clientId, { status: newStatus });
    refreshClients();
    if (selectedClient && selectedClient.id === clientId) {
      setSelectedClient((prev: any) => ({ ...prev, status: newStatus }));
    }
  };

  const handleSelectClient = (client: any) => {
    setSelectedClient(client);
    setIsEditingLifecycle(false);
    if (client) {
      setLifecycleForm({
        status: client.status || "Negotiate",
        currentPhase: client.currentPhase || "Month 1: Foundation",
        contractEndDate: client.contractEndDate || "",
        renewalDate: client.renewalDate || "",
        mrr: Number(client.mrr || client.retainerAmount || 0),
        healthScore: Number(client.healthScore || 100),
        kpiProgress: client.kpiProgress || "0%",
        notes: client.notes || ""
      });
    }
  };

  const handleSaveLifecycle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClient) return;

    const updates = {
      status: lifecycleForm.status,
      currentPhase: lifecycleForm.currentPhase,
      contractEndDate: lifecycleForm.contractEndDate,
      renewalDate: lifecycleForm.renewalDate,
      mrr: Number(lifecycleForm.mrr),
      healthScore: Number(lifecycleForm.healthScore),
      kpiProgress: lifecycleForm.kpiProgress,
      notes: lifecycleForm.notes
    };

    dbStore.updateClient(selectedClient.id, updates);
    const refreshedClients = dbStore.getClients();
    setClients(refreshedClients);
    const updatedClient = refreshedClients.find(c => c.id === selectedClient.id);
    if (updatedClient) {
      setSelectedClient(updatedClient);
    }
    setIsEditingLifecycle(false);
  };

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: newClientForm.name,
      contactName: newClientForm.contactName,
      email: newClientForm.email,
      phone: newClientForm.phone,
      packageType: newClientForm.packageType,
      billingFrequency: newClientForm.billingFrequency,
      retainerAmount: Number(newClientForm.retainerAmount),
      startDate: newClientForm.startDate,
      notes: newClientForm.notes,
      status: newClientForm.status || "Negotiate",
      // Lifecycle
      currentPhase: newClientForm.currentPhase,
      contractEndDate: newClientForm.contractEndDate,
      renewalDate: newClientForm.renewalDate,
      mrr: Number(newClientForm.mrr || newClientForm.retainerAmount),
      healthScore: Number(newClientForm.healthScore),
      kpiProgress: newClientForm.kpiProgress
    };

    dbStore.saveClient(payload);
    refreshClients();
    setNewClientOpen(false);
    setNewClientForm({
      name: "",
      contactName: "",
      email: "",
      phone: "",
      status: "Negotiate",
      packageType: "NOVA GROWTH",
      billingFrequency: "Monthly Retainer",
      retainerAmount: 5000,
      startDate: new Date().toISOString().split("T")[0],
      notes: "",
      currentPhase: "Month 1: Foundation",
      contractEndDate: "",
      renewalDate: "",
      mrr: 5000,
      healthScore: 100,
      kpiProgress: "Setup 30% Complete"
    });
  };

  return (
    <div className="space-y-8">
      
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-black font-extrabold">Clients Ledger</h1>
          <p className="text-xs text-zinc-550 font-mono mt-1 uppercase">CLIENT HUB &amp; SERVICE INTAKE REPOSITORY</p>
        </div>

        <button
          onClick={() => setNewClientOpen(true)}
          className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-6 rounded-none cursor-pointer flex items-center gap-2 border-0 transition-colors"
        >
          <Plus size={14} className="text-coral" />
          <span>ADD CLIENT</span>
        </button>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-mono">
        {[
          { key: "ALL", label: "All Clients", count: clients.length },
          { key: "NEGOTIATE", label: "Negotiate", count: clients.filter(c => c.status === "Negotiate").length },
          { key: "ON PROGRESS", label: "On Progress", count: clients.filter(c => c.status === "On Progress" || c.status === "In Progress").length },
          { key: "COMPLETE", label: "Complete", count: clients.filter(c => c.status === "Complete" || c.status === "Completed" || c.status === "Active").length }
        ].map(tab => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setStatusFilter(tab.key as any)}
            className={`px-4 py-2 uppercase font-bold border transition-colors cursor-pointer flex items-center gap-2 rounded-none ${
              statusFilter === tab.key
                ? "bg-black text-white border-black"
                : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
            }`}
          >
            <span>{tab.label}</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
              statusFilter === tab.key ? "bg-white/20 text-white" : "bg-zinc-100 text-zinc-600"
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {clients
          .filter(client => {
            if (statusFilter === "ALL") return true;
            if (statusFilter === "NEGOTIATE") return client.status === "Negotiate";
            if (statusFilter === "ON PROGRESS") return client.status === "On Progress" || client.status === "In Progress";
            if (statusFilter === "COMPLETE") return client.status === "Complete" || client.status === "Completed" || client.status === "Active";
            return true;
          })
          .map((client) => {
            const clientInvoices = finance.invoices?.filter((i: any) => i.client.toUpperCase().includes(client.name.toUpperCase())) || [];
            
            return (
              <div
                key={client.id}
                onClick={() => handleSelectClient(client)}
                className="bg-white border border-zinc-200/85 p-6 space-y-5 hover:border-coral transition-colors duration-250 cursor-pointer shadow-xs relative"
              >
                <div className="flex justify-between items-start border-b border-zinc-100 pb-3 gap-2">
                  <div className="space-y-1 truncate pr-2">
                    <span className="font-mono text-[9px] text-coral uppercase font-bold tracking-wider block truncate">
                      {client.packageType || "Service System"}
                    </span>
                    <h3 className="font-display font-bold text-lg text-black leading-none truncate">{client.name}</h3>
                  </div>
                  
                  {/* Status Switcher Badge */}
                  <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={client.status || "Negotiate"}
                      onChange={(e) => handleQuickStatusChange(e as any, client.id, e.target.value)}
                      className={`font-mono text-[9px] px-2.5 py-1 uppercase font-bold border rounded-none cursor-pointer outline-hidden ${getClientStatusBadge(client.status)}`}
                      title="Click to switch status"
                    >
                      <option value="Negotiate">Negotiate</option>
                      <option value="On Progress">On Progress</option>
                      <option value="Complete">Complete</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2 font-sans text-xs text-zinc-650">
                  <div className="flex items-center gap-2">
                    <Mail size={13} className="text-zinc-400 shrink-0" />
                    <span className="truncate">{client.email || "No email on record"}</span>
                  </div>
                  {client.phone && (
                    <div className="flex items-center gap-2">
                      <Phone size={13} className="text-zinc-400 shrink-0" />
                      <span>{client.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar size={13} className="text-zinc-400 shrink-0" />
                    <span>Joined: {client.startDate ? new Date(client.startDate).toLocaleDateString() : "Active"}</span>
                  </div>
                </div>

                {/* Service Need & Notes Callout */}
                {client.notes && (
                  <div className="text-[11px] text-zinc-600 font-sans italic line-clamp-2 bg-zinc-50 p-2.5 border border-zinc-100">
                    &ldquo;{client.notes}&rdquo;
                  </div>
                )}

                {/* Lifecycle Highlights */}
                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-zinc-100 font-mono text-[10px] uppercase">
                  <div>
                    <span className="text-zinc-400 text-[8px] block">Current Phase</span>
                    <span className="text-black font-semibold block truncate">{client.currentPhase || "Month 1: Foundation"}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 text-[8px] block">Health Score</span>
                    <span className={`font-semibold ${(client.healthScore || 100) >= 90 ? "text-emerald-600" : (client.healthScore || 100) >= 75 ? "text-amber-500" : "text-red-500"}`}>
                      {client.healthScore || 100}% Health
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-zinc-50 font-mono text-[10px] uppercase">
                  <div>
                    <span className="text-zinc-400 text-[8px] block">Retainer Rate</span>
                    <span className="text-black font-semibold">SGD {Number(client.retainerAmount || 0).toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 text-[8px] block">Invoices logged</span>
                    <span className="text-black font-semibold">{clientInvoices.length} Bills</span>
                  </div>
                </div>
              </div>
            );
          })}
       </div>

      {/* CLIENT DETAILS OVERLAY PANEL */}
      {selectedClient && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border border-zinc-200 shadow-2xl max-w-xl w-full p-6 sm:p-8 relative text-left space-y-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedClient(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="border-b border-zinc-100 pb-4 flex justify-between items-start">
              <div>
                <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">{selectedClient.packageType}</span>
                <h3 className="font-display font-extrabold text-xl text-black mt-1 font-bold">{selectedClient.name}</h3>
                <p className="text-xs text-zinc-550 mt-0.5">Primary Contact: {selectedClient.contactName}</p>
              </div>
              <span className={`font-mono text-[10px] px-3 py-1 uppercase font-bold border ${getClientStatusBadge(selectedClient.status)}`}>
                {selectedClient.status || "Negotiate"}
              </span>
            </div>

            {/* General contact metrics */}
            <div className="grid grid-cols-2 gap-4 font-mono text-xs border-b border-zinc-100 pb-4">
              <div>
                <span className="text-zinc-400 text-[9px] uppercase block">Billing Email:</span>
                <span className="text-black font-semibold">{selectedClient.email || "Not Provided"}</span>
              </div>
              <div>
                <span className="text-zinc-400 text-[9px] uppercase block">Billing Phone:</span>
                <span className="text-black font-semibold">{selectedClient.phone || "Not Provided"}</span>
              </div>
              <div>
                <span className="text-zinc-400 text-[9px] uppercase block">Contract Commenced:</span>
                <span className="text-black font-semibold">{selectedClient.startDate ? new Date(selectedClient.startDate).toLocaleDateString() : "Active"}</span>
              </div>
              <div>
                <span className="text-zinc-400 text-[9px] uppercase block">Standard Retainer:</span>
                <span className="text-black font-semibold">SGD {Number(selectedClient.retainerAmount || 0).toLocaleString()} / mo</span>
              </div>
            </div>

            {/* Lifecycle Inline Update / Preview Layout */}
            {isEditingLifecycle ? (
              <form onSubmit={handleSaveLifecycle} className="space-y-4 bg-zinc-50 border border-zinc-200 p-5 rounded-none">
                <div className="flex justify-between items-center border-b border-zinc-200 pb-2 mb-2">
                  <span className="font-mono text-[10px] text-coral uppercase font-bold flex items-center gap-1.5">
                    <Edit3 size={12} />
                    <span>Edit Lifecycle &amp; Status Metrics</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <label className="block text-zinc-450 uppercase text-[8px] mb-1 font-bold">Client Status</label>
                    <select
                      value={lifecycleForm.status}
                      onChange={(e) => setLifecycleForm({ ...lifecycleForm, status: e.target.value })}
                      className="w-full bg-white border border-zinc-200 p-2 font-sans focus:outline-none cursor-pointer font-bold"
                    >
                      <option value="Negotiate">Negotiate</option>
                      <option value="On Progress">On Progress</option>
                      <option value="Complete">Complete</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-zinc-450 uppercase text-[8px] mb-1 font-bold">Lifecycle Phase</label>
                    <select
                      value={lifecycleForm.currentPhase}
                      onChange={(e) => setLifecycleForm({ ...lifecycleForm, currentPhase: e.target.value })}
                      className="w-full bg-white border border-zinc-200 p-2 font-sans focus:outline-none cursor-pointer"
                    >
                      <option value="Month 1: Foundation">Month 1: Foundation</option>
                      <option value="Month 2: Optimization">Month 2: Optimization</option>
                      <option value="Month 3: Scaling">Month 3: Scaling</option>
                      <option value="Completed / Scaling">Completed / Scaling</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-zinc-450 uppercase text-[8px] mb-1 font-bold">Health Score (0-100)</label>
                    <input
                      type="number"
                      required
                      min={0}
                      max={100}
                      value={lifecycleForm.healthScore}
                      onChange={(e) => setLifecycleForm({ ...lifecycleForm, healthScore: Number(e.target.value) })}
                      className="w-full bg-white border border-zinc-200 p-2 font-sans focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-450 uppercase text-[8px] mb-1 font-bold">Contract End Date</label>
                    <input
                      type="date"
                      value={lifecycleForm.contractEndDate}
                      onChange={(e) => setLifecycleForm({ ...lifecycleForm, contractEndDate: e.target.value })}
                      className="w-full bg-white border border-zinc-200 p-2 font-sans focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-450 uppercase text-[8px] mb-1 font-bold">Renewal Target Date</label>
                    <input
                      type="date"
                      value={lifecycleForm.renewalDate}
                      onChange={(e) => setLifecycleForm({ ...lifecycleForm, renewalDate: e.target.value })}
                      className="w-full bg-white border border-zinc-200 p-2 font-sans focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-450 uppercase text-[8px] mb-1 font-bold">Active MRR (SGD)</label>
                    <input
                      type="number"
                      required
                      value={lifecycleForm.mrr}
                      onChange={(e) => setLifecycleForm({ ...lifecycleForm, mrr: Number(e.target.value) })}
                      className="w-full bg-white border border-zinc-200 p-2 font-sans focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-450 uppercase text-[8px] mb-1 font-bold">Growth KPI Progress Status</label>
                    <input
                      type="text"
                      required
                      value={lifecycleForm.kpiProgress}
                      onChange={(e) => setLifecycleForm({ ...lifecycleForm, kpiProgress: e.target.value })}
                      className="w-full bg-white border border-zinc-200 p-2 font-sans focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block font-mono text-[8px] text-zinc-450 uppercase font-bold">Operational Milestones Notes</label>
                  <textarea
                    rows={2}
                    value={lifecycleForm.notes}
                    onChange={(e) => setLifecycleForm({ ...lifecycleForm, notes: e.target.value })}
                    className="w-full bg-white border border-zinc-200 p-2 text-xs focus:outline-none font-sans"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingLifecycle(false)}
                    className="border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-700 font-mono text-[9px] tracking-widest uppercase font-bold py-2 px-4 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-black hover:bg-coral text-white font-mono text-[9px] tracking-widest uppercase font-bold py-2 px-4 cursor-pointer border-0"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div className="border border-zinc-200 p-5 bg-zinc-50 space-y-4">
                <div className="flex justify-between items-center border-b border-zinc-200 pb-2">
                  <span className="font-mono text-[10px] text-zinc-800 uppercase font-black">Engagement Lifecycle Tracker</span>
                  <button
                    onClick={() => setIsEditingLifecycle(true)}
                    className="font-mono text-[9px] text-coral uppercase tracking-wider font-bold border-0 bg-transparent cursor-pointer hover:underline"
                  >
                    Update lifecycle
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                  <div>
                    <span className="text-zinc-400 text-[8px] uppercase block">Engagement Phase</span>
                    <span className="text-black font-bold flex items-center gap-1">
                      <TrendingUp size={12} className="text-coral" />
                      <span>{selectedClient.currentPhase || "Month 1: Foundation"}</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 text-[8px] uppercase block">Client Health Score</span>
                    <span className={`font-bold flex items-center gap-1 ${(selectedClient.healthScore || 100) >= 90 ? "text-emerald-600" : (selectedClient.healthScore || 100) >= 75 ? "text-amber-500" : "text-red-500"}`}>
                      <Heart size={12} fill="currentColor" />
                      <span>{selectedClient.healthScore || 100}% Health</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 text-[8px] uppercase block">Contract End Date</span>
                    <span className="text-black font-semibold">
                      {selectedClient.contractEndDate ? new Date(selectedClient.contractEndDate).toLocaleDateString() : "Not set"}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 text-[8px] uppercase block">Renewal Target Date</span>
                    <span className="text-black font-semibold">
                      {selectedClient.renewalDate ? new Date(selectedClient.renewalDate).toLocaleDateString() : "Not set"}
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 text-[8px] uppercase block">Active MRR</span>
                    <span className="text-black font-bold">SGD {(selectedClient.mrr || selectedClient.retainerAmount || 0).toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 text-[8px] uppercase block">Growth KPI Progress</span>
                    <span className="text-black font-semibold">{selectedClient.kpiProgress || "0% Completed"}</span>
                  </div>
                </div>

                <div className="space-y-1 pt-2 border-t border-zinc-200/60 text-xs">
                  <span className="text-zinc-400 text-[8px] uppercase block font-mono">Operational Milestones Notes</span>
                  <p className="text-xs text-zinc-700 font-sans leading-relaxed">
                    {selectedClient.notes || "No milestones registered."}
                  </p>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-zinc-150 space-y-4">
              <h4 className="font-mono text-[10px] text-zinc-800 uppercase font-black">Contract Documents Ledger</h4>
              <div className="flex items-center justify-between p-3 border border-zinc-150 bg-zinc-50 font-mono text-[10px]">
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-coral" />
                  <span className="text-black font-semibold">NOVAERA_AGREEMENT_{selectedClient.name.toUpperCase().replace(/\s/g, "_")}.pdf</span>
                </div>
                <span className="text-emerald-500 font-bold flex items-center gap-1">
                  <CheckCircle size={12} /> SIGNED
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NEW CLIENT MANUAL FORM MODAL */}
      {newClientOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <form onSubmit={handleCreateClient} className="bg-white border border-zinc-200 shadow-2xl max-w-xl w-full p-6 sm:p-8 relative text-left space-y-4 max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setNewClientOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="border-b border-zinc-100 pb-3">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">MANUAL REGISTRATION</span>
              <h3 className="font-display font-extrabold text-xl text-black mt-1">Add Client Profile</h3>
              <p className="text-xs text-zinc-500 mt-0.5 font-sans">Set up client billing accounts and lifecycle fields.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="block text-zinc-455 uppercase text-[9px] mb-1">Company Legal Name *</label>
                <input
                  type="text"
                  required
                  value={newClientForm.name}
                  onChange={(e) => setNewClientForm({ ...newClientForm, name: e.target.value })}
                  placeholder="e.g. Aura Bistro Group"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-455 uppercase text-[9px] mb-1">Contact Rep Name *</label>
                <input
                  type="text"
                  required
                  value={newClientForm.contactName}
                  onChange={(e) => setNewClientForm({ ...newClientForm, contactName: e.target.value })}
                  placeholder="e.g. Rachel Tan"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-455 uppercase text-[9px] mb-1">Billing Email *</label>
                <input
                  type="email"
                  required
                  value={newClientForm.email}
                  onChange={(e) => setNewClientForm({ ...newClientForm, email: e.target.value })}
                  placeholder="e.g. billing@company.com"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-455 uppercase text-[9px] mb-1">Billing Phone *</label>
                <input
                  type="text"
                  required
                  value={newClientForm.phone}
                  onChange={(e) => setNewClientForm({ ...newClientForm, phone: e.target.value })}
                  placeholder="e.g. +65 9123 4567"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-455 uppercase text-[9px] mb-1">Retainer Package *</label>
                <select
                  value={newClientForm.packageType}
                  onChange={(e) => {
                    const val = e.target.value;
                    const amount = val === "NOVA STARTER" ? 2500 : val === "NOVA GROWTH" ? 5000 : 9000;
                    setNewClientForm({ ...newClientForm, packageType: val, retainerAmount: amount, mrr: amount });
                  }}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="NOVA STARTER">NOVA STARTER (SGD 2,500/mo)</option>
                  <option value="NOVA GROWTH">NOVA GROWTH (SGD 5,000/mo)</option>
                  <option value="NOVA DOMINATE">NOVA DOMINATE (SGD 9,000/mo)</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-455 uppercase text-[9px] mb-1">Monthly Amount (SGD) *</label>
                <input
                  type="number"
                  required
                  value={newClientForm.retainerAmount}
                  onChange={(e) => setNewClientForm({ ...newClientForm, retainerAmount: Number(e.target.value), mrr: Number(e.target.value) })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-455 uppercase text-[9px] mb-1 font-bold">Client Status *</label>
                <select
                  value={newClientForm.status}
                  onChange={(e) => setNewClientForm({ ...newClientForm, status: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none cursor-pointer font-bold"
                >
                  <option value="Negotiate">Negotiate</option>
                  <option value="On Progress">On Progress</option>
                  <option value="Complete">Complete</option>
                </select>
              </div>

              {/* Lifecycle additions in registration */}
              <div>
                <label className="block text-zinc-455 uppercase text-[9px] mb-1">Initial Phase</label>
                <select
                  value={newClientForm.currentPhase}
                  onChange={(e) => setNewClientForm({ ...newClientForm, currentPhase: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none cursor-pointer"
                >
                  <option value="Month 1: Foundation">Month 1: Foundation</option>
                  <option value="Month 2: Optimization">Month 2: Optimization</option>
                  <option value="Month 3: Scaling">Month 3: Scaling</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-455 uppercase text-[9px] mb-1">Health Score (0-100)</label>
                <input
                  type="number"
                  required
                  min={0}
                  max={100}
                  value={newClientForm.healthScore}
                  onChange={(e) => setNewClientForm({ ...newClientForm, healthScore: Number(e.target.value) })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-455 uppercase text-[9px] mb-1">Contract End Date</label>
                <input
                  type="date"
                  value={newClientForm.contractEndDate}
                  onChange={(e) => setNewClientForm({ ...newClientForm, contractEndDate: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-455 uppercase text-[9px] mb-1">Renewal Target Date</label>
                <input
                  type="date"
                  value={newClientForm.renewalDate}
                  onChange={(e) => setNewClientForm({ ...newClientForm, renewalDate: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-zinc-455 uppercase text-[9px] mb-1">Growth KPI Progress Status</label>
                <input
                  type="text"
                  required
                  value={newClientForm.kpiProgress}
                  onChange={(e) => setNewClientForm({ ...newClientForm, kpiProgress: e.target.value })}
                  placeholder="e.g. Setup 30% Complete or +245% Reach Growth"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[9px] text-zinc-400 uppercase">Operational Notes / Milestones</label>
              <textarea
                rows={2}
                value={newClientForm.notes}
                onChange={(e) => setNewClientForm({ ...newClientForm, notes: e.target.value })}
                placeholder="Log internal milestones, onboarding briefs, or CRM setup coordinates..."
                className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs focus:outline-none font-sans"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-7 rounded-none cursor-pointer border-0 shadow-sm"
              >
                CREATE CLIENT ACCOUNT
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
