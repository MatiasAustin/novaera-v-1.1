"use client";

import React, { useState, useEffect } from "react";
import { 
  Users, 
  Plus, 
  Search, 
  ArrowRight, 
  Download, 
  Upload, 
  X, 
  Check, 
  UserPlus, 
  Sliders,
  ChevronRight,
  ChevronLeft,
  Mail,
  Printer,
  Send,
  FileText,
  ExternalLink,
  Copy,
  Trash2,
  AlertTriangle
} from "lucide-react";
import { dbStore } from "../../../lib/db";

const PIPELINE_STAGES = [
  "New Lead",
  "Contacted",
  "Discovery Call",
  "Proposal Sent",
  "Negotiation",
  "Won",
  "Lost"
];

const packagePrices: { [key: string]: string } = {
  "Creator Launch System": "SGD 2,688",
  "Market Expansion System": "SGD 5,000",
  "Authority Campaign System": "SGD 9,288",
  "NOVA STARTER": "SGD 3,000",
  "NOVA GROWTH": "SGD 5,000",
  "NOVA DOMINATE": "SGD 9,000"
};

const getDeliverablesForPackage = (pkg: string): string[] => {
  switch (pkg) {
    case "Creator Launch System":
      return [
        "2 Curated Creators activated in local regions (Singapore / Indonesia)",
        "Campaign Planning & Brand Positioning Alignment",
        "Short-form Content Coordination & Review Oversight",
        "Performance Analytics Reporting & Engagement Logs",
        "Dedicated Campaign Management & Asset Archiving"
      ];
    case "Market Expansion System":
      return [
        "3–4 Curated Creators spanning cross-border coordinates",
        "Campaign Strategy & Visual Aesthetic Playbook Mapping",
        "Full Content Management & Creator Selection Oversight",
        "Dedicated Multi-City Coordinator Resource Allocations",
        "Performance Reporting & Live Tracking Logs",
        "Retargeting Campaign Optimization Setup"
      ];
    case "Authority Campaign System":
      return [
        "3 Premium Creators or Up To 7 Mixed-Tier Creators",
        "Strategic Campaign Planning & Hyper-Targeted Storytelling",
        "Creator Negotiation, Rights Sourcing & White-labeling Licenses",
        "Premium Content Coordination & High-converting Ad Setup",
        "Performance Analysis & Attribution Tracking Setup",
        "Executive Dashboard Reporting & Client-facing Reviews",
        "Campaign Optimization & Audience Expansion Loops"
      ];
    case "NOVA STARTER":
      return [
        "Brand Visibility Infrastructure Audit",
        "Content Production Setup (Single Channel Focus)",
        "Basic Lead Tracking & Organic Funnel Coordination",
        "Social Presence Management & Content Calendar",
        "Monthly Strategy Review & Pipeline Mapping"
      ];
    case "NOVA GROWTH":
      return [
        "Everything in NOVA STARTER + Paid Ads Pipeline",
        "Performance Marketing Integration (Meta / Google Ads)",
        "Conversion Funnel Optimization & Multi-platform retargeting",
        "Lead Capture Forms Setup & basic CRM Integration",
        "Weekly Optimization Reviews & Allocation Adjustments"
      ];
    case "NOVA DOMINATE":
      return [
        "Full Growth Ecosystem Integration",
        "Unlimited Creative Production & Advertising Testing",
        "Founder Personal Branding Strategy & PR Systems Integration",
        "Advanced CRM Automation, SMS & Email auto-responders",
        "Interactive Dashboards & Custom Web Application modules",
        "AI Campaign Systems & Weekly Strategic Client Conferences"
      ];
    default:
      return [
        "Custom Growth Ecosystem Audit & Consulting",
        "Direct-Response Creative Asset Deliverables",
        "Customer Acquisition Pipeline Optimization",
        "Digital Infrastructure Integration"
      ];
  }
};

export default function LeadsPipelinePage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLead, setSelectedLead] = useState<any | null>(null);

  // Proposal Generator state hooks
  const [proposalLead, setProposalLead] = useState<any | null>(null);
  const [proposalType, setProposalType] = useState<string>("Influencer Marketing Proposal");
  const [proposalPackage, setProposalPackage] = useState<string>("Creator Launch System");
  const [proposalPrice, setProposalPrice] = useState<string>("SGD 2,688");
  const [proposalGenerated, setProposalGenerated] = useState<boolean>(false);
  const [proposalModalOpen, setProposalModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // New Lead Modal states
  const [newLeadModalOpen, setNewLeadModalOpen] = useState(false);
  const [newLeadForm, setNewLeadForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "F&B",
    revenue: "SGD 10,000 - SGD 30,000",
    budget: "SGD 5,000/mo",
    servicesInterested: "Customer Acquisition",
    message: "",
    leadSource: "Website"
  });

  // CSV Import Modal state
  const [csvImportOpen, setCsvImportOpen] = useState(false);
  const [rawCsvText, setRawCsvText] = useState("");

  useEffect(() => {
    setLeads(dbStore.getLeads());
  }, []);

  const refreshLeads = () => {
    setLeads(dbStore.getLeads());
  };

  const handleUpdateStatus = (leadId: string, newStatus: string) => {
    dbStore.updateLead(leadId, { status: newStatus });
    refreshLeads();
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead(prev => ({ ...prev, status: newStatus }));
    }
  };

  const handleSaveNotes = (leadId: string, notes: string) => {
    dbStore.updateLead(leadId, { notes });
    refreshLeads();
  };

  // Delete Lead safeguard
  const [leadToDelete, setLeadToDelete] = useState<any | null>(null);

  const confirmDeleteLead = () => {
    if (!leadToDelete) return;
    dbStore.deleteLead(leadToDelete.id);
    refreshLeads();
    if (selectedLead && selectedLead.id === leadToDelete.id) {
      setSelectedLead(null);
    }
    setLeadToDelete(null);
  };

  const handleOpenProposalGenerator = (lead: any) => {
    setProposalLead(lead);
    setProposalType("Influencer Marketing Proposal");
    setProposalPackage("Creator Launch System");
    setProposalPrice("SGD 2,688");
    setProposalGenerated(true);
    setProposalModalOpen(true);
  };

  // Proposal Email Modal states
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailDraftTo, setEmailDraftTo] = useState("");
  const [emailDraftSubject, setEmailDraftSubject] = useState("");
  const [emailDraftBody, setEmailDraftBody] = useState("");
  const [copiedEmailDraft, setCopiedEmailDraft] = useState(false);
  const [isSendingProposalEmail, setIsSendingProposalEmail] = useState(false);

  // Proposal Download (PDF / Print)
  const handleDownloadProposalPDF = () => {
    if (!proposalLead) return;
    const printUrl = `/admin/leads/proposal/print?lead=${encodeURIComponent(proposalLead.id)}&type=${encodeURIComponent(proposalType)}&package=${encodeURIComponent(proposalPackage)}&price=${encodeURIComponent(proposalPrice)}&name=${encodeURIComponent(proposalLead.name || "")}&company=${encodeURIComponent(proposalLead.company || "")}&email=${encodeURIComponent(proposalLead.email || "")}&phone=${encodeURIComponent(proposalLead.phone || "")}&autoprint=true`;
    window.open(printUrl, "_blank");
  };

  // Open Email Composer
  const handleOpenEmailModal = () => {
    if (!proposalLead) return;
    const deliverables = getDeliverablesForPackage(proposalPackage);
    const deliverablesText = deliverables.map((d, i) => `  ${i + 1}. ${d}`).join("\n");
    const subject = `[NOVAERA] Strategic Proposal: ${proposalPackage} for ${proposalLead.company || proposalLead.name}`;
    
    const body = `Dear ${proposalLead.name},

Thank you for connecting with NOVAERA.

Following our strategic alignment, we have prepared your customized ${proposalType} for ${proposalLead.company}.

==================================================
STRATEGIC GROWTH PROPOSAL SUMMARY
==================================================
Reference: NE-${proposalLead.id ? proposalLead.id.toUpperCase() : "PROPOSAL"}
Client: ${proposalLead.company} (${proposalLead.name})
Proposal Scope: ${proposalType}
System Package: ${proposalPackage}
Investment Calibration: ${proposalPrice}

1. OBJECTIVE COORDINATES
This growth architecture maps the integration of the ${proposalPackage} directly to ${proposalLead.company}'s customer acquisition and pipeline targets. Rather than isolated short-term visibility, this system creates an authoritative brand presence designed to drive measurable conversion volume.

2. CORE DELIVERABLES BLUEPRINT
${deliverablesText}

3. FINANCIAL TERMS
• Retainer / Deployment Budget: ${proposalPrice}
• Deployment Coordinates: Direct execution managed by NOVAERA Strategy & Creative Team.

4. OPERATIONAL COMMITMENTS
• Performance calibration cycle: 3-month testing period to map conversion coefficients.
• Out-of-pocket production and creator rates pre-approved in writing.
• Standard 30-day notice cycle for contract modifications or lifecycle extensions.

==================================================

Please review the strategic roadmap above. We are prepared to initiate deployment upon your confirmation. If you have any questions or would like to adjust parameters, reply directly to this email or reach us on WhatsApp.

Warm regards,
NOVAERA Strategy & Operations Team
novaeracreative@gmail.com | https://novaera.id`;

    setEmailDraftTo(proposalLead.email || "");
    setEmailDraftSubject(subject);
    setEmailDraftBody(body);
    setEmailModalOpen(true);
  };

  // Open in Gmail Compose in a new tab
  const handleOpenGmailProposal = () => {
    if (!proposalLead) return;
    const to = emailDraftTo.trim() || proposalLead.email;
    const subject = emailDraftSubject.trim();
    const body = emailDraftBody.trim();

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank");

    handleUpdateStatus(proposalLead.id, "Proposal Sent");
    setEmailModalOpen(false);
  };

  // Send via System Email (Resend)
  const handleSendProposalEmail = async () => {
    if (!proposalLead || !emailDraftTo.trim() || !emailDraftBody.trim()) {
      alert("Please specify a recipient email and message content.");
      return;
    }

    setIsSendingProposalEmail(true);
    try {
      const res = await fetch("/api/admin/proposals/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: proposalLead.id,
          recipientEmail: emailDraftTo.trim(),
          subject: emailDraftSubject.trim(),
          content: emailDraftBody.trim(),
          proposalType,
          proposalPackage,
          proposalPrice
        })
      });

      const data = await res.json();
      if (data.success) {
        handleUpdateStatus(proposalLead.id, "Proposal Sent");
        setEmailModalOpen(false);
        alert(`Proposal dispatched successfully to ${emailDraftTo.trim()}! Pipeline status updated to 'Proposal Sent'.`);
      } else {
        alert(data.error || "Failed to dispatch proposal email.");
      }
    } catch (err: any) {
      alert("Error sending proposal email: " + err.message);
    } finally {
      setIsSendingProposalEmail(false);
    }
  };

  // Copy Email Draft
  const handleCopyProposalDraft = () => {
    const fullDraft = `To: ${emailDraftTo}\nSubject: ${emailDraftSubject}\n\n${emailDraftBody}`;
    navigator.clipboard.writeText(fullDraft);
    setCopiedEmailDraft(true);
    setTimeout(() => setCopiedEmailDraft(false), 2000);
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: newLeadForm.name,
      email: newLeadForm.email,
      phone: newLeadForm.phone,
      company: newLeadForm.company,
      industry: newLeadForm.industry,
      revenue: newLeadForm.revenue,
      budget: newLeadForm.budget,
      servicesInterested: [newLeadForm.servicesInterested],
      message: newLeadForm.message,
      leadSource: newLeadForm.leadSource
    };

    dbStore.saveLead(payload);
    refreshLeads();
    setNewLeadModalOpen(false);
    setNewLeadForm({
      name: "",
      email: "",
      phone: "",
      company: "",
      industry: "F&B",
      revenue: "SGD 10,000 - SGD 30,000",
      budget: "SGD 5,000/mo",
      servicesInterested: "Customer Acquisition",
      message: "",
      leadSource: "Website"
    });
  };

  // CSV EXPORTER
  const handleExportCSV = () => {
    if (leads.length === 0) return;
    
    const headers = ["Name", "Email", "Phone", "Company", "Industry", "Revenue", "Budget", "Status", "Source", "Created At"];
    const rows = leads.map(l => [
      l.name,
      l.email,
      l.phone || "",
      l.company || "",
      l.industry || "",
      l.revenue || "",
      l.budget || "",
      l.status,
      l.leadSource || "",
      l.createdAt
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.map(val => `"${val.replace(/"/g, '""')}"`).join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `novaera_leads_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // CSV IMPORTER
  const handleImportCSV = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawCsvText.trim()) return;

    try {
      const lines = rawCsvText.split("\n").map(l => l.trim()).filter(Boolean);
      if (lines.length < 2) throw new Error("Missing csv lines");

      const headers = lines[0].split(",").map(h => h.replace(/"/g, "").trim());
      
      let importCount = 0;
      for (let i = 1; i < lines.length; i++) {
        const row = lines[i].split(",").map(cell => cell.replace(/"/g, "").trim());
        if (row.length === 0) continue;

        const record: any = {};
        headers.forEach((header, index) => {
          record[header.toLowerCase().replace(" ", "_")] = row[index] || "";
        });

        // Map fields
        dbStore.saveLead({
          name: record.name || "Unnamed Import",
          email: record.email || "import@company.com",
          phone: record.phone || "",
          company: record.company || "Company Import",
          industry: record.industry || "Other",
          revenue: record.revenue || "Not Provided",
          budget: record.budget || "Not Provided",
          status: record.status || "New Lead",
          leadSource: record.source || "CSV Import",
          servicesInterested: ["Customer Acquisition"]
        });
        importCount++;
      }

      alert(`Successfully imported ${importCount} leads parameters.`);
      refreshLeads();
      setCsvImportOpen(false);
      setRawCsvText("");
    } catch (err: any) {
      alert(`CSV parsing failure. Check headers. Error: ${err.message}`);
    }
  };

  // Filter leads by query search
  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.industry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-10">
      
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-black font-extrabold">Leads Pipeline</h1>
          <p className="text-xs text-zinc-500 font-mono mt-1 uppercase">PIPELINE CONTROL MATRIX</p>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={() => setNewLeadModalOpen(true)}
            className="grow sm:grow-0 bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-6 rounded-none cursor-pointer flex items-center justify-center gap-2 border-0"
          >
            <Plus size={14} className="text-coral" />
            <span>ADD LEAD</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="p-3 bg-white border border-zinc-200 hover:border-coral text-zinc-650 hover:text-coral cursor-pointer flex items-center justify-center"
            title="Export CSV"
          >
            <Download size={14} />
          </button>

          <button
            onClick={() => setCsvImportOpen(true)}
            className="p-3 bg-white border border-zinc-200 hover:border-coral text-zinc-650 hover:text-coral cursor-pointer flex items-center justify-center"
            title="Import CSV"
          >
            <Upload size={14} />
          </button>
        </div>
      </div>

      {/* Filter toolbar */}
      <div className="bg-white border border-zinc-200/80 p-5 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Search */}
        <div className="relative w-full md:max-w-sm text-left">
          <input
            type="text"
            placeholder="Search pipeline leads..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-50 border border-zinc-200 py-2.5 pl-10 pr-4 text-xs text-black focus:outline-none focus:border-black font-mono"
          />
          <Search size={14} className="absolute left-3.5 top-3.5 text-zinc-400" />
        </div>

        {/* View toggler */}
        <div className="flex gap-1 bg-zinc-100 p-1 rounded-none border border-zinc-200/50">
          <button
            onClick={() => setViewMode("kanban")}
            className={`text-[9px] font-mono tracking-widest uppercase py-2 px-4 border-0 cursor-pointer font-bold ${
              viewMode === "kanban" ? "bg-black text-white" : "text-zinc-500 hover:text-black"
            }`}
          >
            Kanban View
          </button>
          <button
            onClick={() => setViewMode("table")}
            className={`text-[9px] font-mono tracking-widest uppercase py-2 px-4 border-0 cursor-pointer font-bold ${
              viewMode === "table" ? "bg-black text-white" : "text-zinc-500 hover:text-black"
            }`}
          >
            Table View
          </button>
        </div>
      </div>

      {/* RENDER VIEWS */}
      {viewMode === "kanban" ? (
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4 items-start overflow-x-auto pb-6">
          {PIPELINE_STAGES.map((stage) => {
            const stageLeads = filteredLeads.filter(l => l.status === stage);
            return (
              <div key={stage} className="bg-zinc-50 border border-zinc-200/80 p-4 shrink-0 w-64 md:w-auto text-left min-h-[500px]">
                <div className="flex justify-between items-center pb-2 border-b border-zinc-200 mb-3">
                  <span className="font-mono text-[9px] text-zinc-800 uppercase font-black tracking-wider truncate max-w-[120px]">{stage}</span>
                  <span className="font-mono text-[9px] bg-zinc-200/60 px-2 py-0.5 rounded-full text-zinc-600 font-bold">{stageLeads.length}</span>
                </div>

                <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className="group bg-white border border-zinc-200 hover:border-coral p-4 space-y-2 cursor-pointer transition-all duration-200 shadow-xs relative"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-bold text-black font-display truncate">{lead.name}</div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLeadToDelete(lead);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1 text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                          title="Delete Lead"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                      <div className="text-[10px] text-zinc-400 font-mono truncate">{lead.company}</div>
                      <div className="text-[9px] text-zinc-500 font-mono uppercase bg-zinc-50 py-1 px-1.5 w-fit border border-zinc-100">{lead.industry}</div>
                      
                      {/* Simple status mover arrows */}
                      <div className="flex justify-between items-center pt-2 border-t border-zinc-100 mt-2 text-[10px] font-mono text-zinc-400">
                        <span>Move:</span>
                        <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
                          <button
                            disabled={PIPELINE_STAGES.indexOf(stage) === 0}
                            onClick={() => handleUpdateStatus(lead.id, PIPELINE_STAGES[PIPELINE_STAGES.indexOf(stage) - 1])}
                            className="p-1 border border-zinc-200 hover:border-coral hover:text-coral disabled:opacity-30 disabled:hover:border-zinc-200 disabled:hover:text-zinc-450 bg-white cursor-pointer"
                          >
                            <ChevronLeft size={10} />
                          </button>
                          <button
                            disabled={PIPELINE_STAGES.indexOf(stage) === PIPELINE_STAGES.length - 1}
                            onClick={() => handleUpdateStatus(lead.id, PIPELINE_STAGES[PIPELINE_STAGES.indexOf(stage) + 1])}
                            className="p-1 border border-zinc-200 hover:border-coral hover:text-coral disabled:opacity-30 disabled:hover:border-zinc-200 disabled:hover:text-zinc-450 bg-white cursor-pointer"
                          >
                            <ChevronRight size={10} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="bg-white border border-zinc-200/80 overflow-x-auto">
          <table className="w-full text-left font-sans text-xs border-collapse">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-200 font-mono text-[9px] text-zinc-400 uppercase tracking-widest">
                <th className="p-4.5">Name</th>
                <th className="p-4.5">Company</th>
                <th className="p-4.5">Industry</th>
                <th className="p-4.5">Revenue Tier</th>
                <th className="p-4.5">Status</th>
                <th className="p-4.5">Source</th>
                <th className="p-4.5">Created At</th>
                <th className="p-4.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className="border-b border-zinc-100 hover:bg-zinc-50/50 cursor-pointer transition-colors"
                >
                  <td className="p-4.5 font-bold text-black">{lead.name}</td>
                  <td className="p-4.5 text-zinc-600 font-medium">{lead.company}</td>
                  <td className="p-4.5 font-mono text-[10px] text-zinc-500">{lead.industry}</td>
                  <td className="p-4.5 text-zinc-500 font-mono">{lead.revenue}</td>
                  <td className="p-4.5">
                    <span className="font-mono text-[9px] bg-zinc-100 border border-zinc-200/50 py-1 px-2 uppercase font-bold text-zinc-700">
                      {lead.status}
                    </span>
                  </td>
                  <td className="p-4.5 text-zinc-500 font-mono">{lead.leadSource}</td>
                  <td className="p-4.5 text-zinc-400 font-mono">{new Date(lead.createdAt).toLocaleDateString()}</td>
                  <td className="p-4.5 text-right" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => setLeadToDelete(lead)}
                      className="p-1.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Delete Lead"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* LEAD DETAIL POPUP */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border border-zinc-200 shadow-2xl max-w-xl w-full p-6 sm:p-8 relative text-left">
            <button
              onClick={() => setSelectedLead(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="border-b border-zinc-100 pb-4 mb-6">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">LEAD DETAILS</span>
              <h3 className="font-display font-extrabold text-xl text-black mt-1">{selectedLead.name}</h3>
              <p className="text-xs text-zinc-550 mt-0.5">{selectedLead.company} • {selectedLead.email}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-mono mb-6">
              <div>
                <span className="text-zinc-400 uppercase text-[9px] block">Telephone:</span>
                <span className="text-black font-semibold">{selectedLead.phone || "Not Provided"}</span>
              </div>
              <div>
                <span className="text-zinc-400 uppercase text-[9px] block">Industry:</span>
                <span className="text-black font-semibold">{selectedLead.industry}</span>
              </div>
              <div>
                <span className="text-zinc-400 uppercase text-[9px] block">Revenue:</span>
                <span className="text-black font-semibold">{selectedLead.revenue}</span>
              </div>
              <div>
                <span className="text-zinc-400 uppercase text-[9px] block">Budget:</span>
                <span className="text-black font-semibold">{selectedLead.budget}</span>
              </div>
              <div>
                <span className="text-zinc-400 uppercase text-[9px] block">Source:</span>
                <span className="text-black font-semibold">{selectedLead.leadSource}</span>
              </div>
              <div>
                <span className="text-zinc-400 uppercase text-[9px] block">Created:</span>
                <span className="text-black font-semibold">{new Date(selectedLead.createdAt).toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <span className="font-mono text-[9px] text-zinc-400 uppercase block">Message:</span>
              <p className="text-xs text-zinc-700 bg-zinc-50 p-3.5 border border-zinc-100 font-sans leading-relaxed">
                {selectedLead.message}
              </p>
            </div>

            {/* Stage Selector */}
            <div className="pt-4 border-t border-zinc-150">
              <div>
                <label className="block font-mono text-[9px] uppercase text-zinc-400 mb-1.5">Update Status:</label>
                <select
                  value={selectedLead.status}
                  onChange={(e) => handleUpdateStatus(selectedLead.id, e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2 text-xs focus:outline-none focus:border-black font-sans cursor-pointer"
                >
                  {PIPELINE_STAGES.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Notes Section */}
            <div className="space-y-1.5 pt-4">
              <label className="block font-mono text-[9px] uppercase text-zinc-400">Internal Notes:</label>
              <textarea
                defaultValue={selectedLead.notes || ""}
                onBlur={(e) => handleSaveNotes(selectedLead.id, e.target.value)}
                placeholder="Log call context summaries or follow-up milestones here. Saves automatically on blur."
                rows={3}
                className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs focus:outline-none focus:border-black font-sans"
              />
            </div>

            {/* Actions Trigger */}
            <div className="pt-6 mt-4 border-t border-zinc-150 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedLead(null);
                  handleOpenProposalGenerator(selectedLead);
                }}
                className="flex-1 bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-6 rounded-none cursor-pointer flex items-center justify-center gap-2 border-0 transition-colors duration-200"
              >
                <span>GENERATE PROPOSAL</span>
              </button>
              <button
                type="button"
                onClick={() => setLeadToDelete(selectedLead)}
                className="bg-white hover:bg-red-50 border border-zinc-200 hover:border-red-300 text-zinc-600 hover:text-red-600 font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-4 rounded-none cursor-pointer flex items-center justify-center gap-2 transition-colors duration-200"
                title="Delete Lead"
              >
                <Trash2 size={14} />
                <span>DELETE</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE LEAD CONFIRMATION MODAL */}
      {leadToDelete && (
        <div className="fixed inset-0 bg-black/60 z-[250] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border border-zinc-200 shadow-2xl max-w-md w-full p-6 text-left space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shrink-0">
                <AlertTriangle size={20} />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-zinc-900">Delete Lead Record</h3>
                <p className="font-mono text-[10px] text-zinc-400">IRREVERSIBLE ACTION</p>
              </div>
            </div>

            <p className="font-sans text-xs text-zinc-600 leading-relaxed">
              Are you sure you want to permanently delete lead <strong className="text-zinc-900">{leadToDelete.name}</strong> ({leadToDelete.company || "No Company"})? This will remove the lead from your pipeline and database.
            </p>

            <div className="flex justify-end gap-3 pt-4 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => setLeadToDelete(null)}
                className="px-4 py-2 font-mono text-xs uppercase text-zinc-600 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteLead}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-mono text-xs uppercase font-bold tracking-wider transition-colors cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSV IMPORT MODAL */}
      {csvImportOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <form onSubmit={handleImportCSV} className="bg-white border border-zinc-200 shadow-2xl max-w-lg w-full p-6 sm:p-8 relative text-left space-y-4">
            <button
              type="button"
              onClick={() => setCsvImportOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="border-b border-zinc-100 pb-3">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">DATA INTEGRATION</span>
              <h3 className="font-display font-extrabold text-xl text-black mt-1">Import Leads CSV</h3>
              <p className="text-xs text-zinc-500 mt-0.5 font-sans">Paste raw comma-separated values matching correct column headers.</p>
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-[9px] uppercase text-zinc-400">Paste CSV Text (Include Headers):</label>
              <textarea
                rows={6}
                value={rawCsvText}
                onChange={(e) => setRawCsvText(e.target.value)}
                placeholder='name,email,company,industry,revenue,budget,status,source&#10;"Rachel Tan","rachel@wellness.sg","Tan Wellness","Beauty","SGD 10,000 - SGD 30,000","SGD 5,000/mo","New Lead","Web Form"'
                className="w-full bg-zinc-50 border border-zinc-200 p-3 font-mono text-xs focus:outline-none focus:border-coral"
              />
            </div>

            <div className="pt-2 flex justify-between items-center">
              <span className="text-[10px] font-mono text-zinc-400">First line must contain headers</span>
              <button
                type="submit"
                className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3 px-6 rounded-none cursor-pointer border-0"
              >
                COMPILE IMPORT
              </button>
            </div>
          </form>
        </div>
      )}

      {/* NEW LEAD MANUAL ENTRY MODAL */}
      {newLeadModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <form onSubmit={handleCreateLead} className="bg-white border border-zinc-200 shadow-2xl max-w-xl w-full p-6 sm:p-8 relative text-left space-y-4 max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setNewLeadModalOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="border-b border-zinc-100 pb-3">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">MANUAL INTAKE</span>
              <h3 className="font-display font-extrabold text-xl text-black mt-1">Add New Lead</h3>
              <p className="text-xs text-zinc-500 mt-0.5 font-sans">Fill in candidate details to index in primary pipeline.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={newLeadForm.name}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, name: e.target.value })}
                  placeholder="Rachel Tan"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={newLeadForm.email}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })}
                  placeholder="rachel@company.com"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Phone *</label>
                <input
                  type="text"
                  value={newLeadForm.phone}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
                  placeholder="+65 9123 4567"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Company *</label>
                <input
                  type="text"
                  required
                  value={newLeadForm.company}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, company: e.target.value })}
                  placeholder="Wellness Clinic"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Industry</label>
                <select
                  value={newLeadForm.industry}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, industry: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="F&B">F&B Concepts</option>
                  <option value="Beauty & Wellness">Beauty & Wellness</option>
                  <option value="Hospitality">Luxury Hospitality</option>
                  <option value="Consumer Lifestyle">Lifestyle Retail</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Services Interested</label>
                <select
                  value={newLeadForm.servicesInterested}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, servicesInterested: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="Brand Visibility">Brand Visibility</option>
                  <option value="Customer Acquisition">Customer Acquisition</option>
                  <option value="Creator & Influencer Systems">Creator & Influencer Systems</option>
                  <option value="Digital Infrastructure">Digital Infrastructure</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Lead Source</label>
                <select
                  value={newLeadForm.leadSource}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, leadSource: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="Website">Website</option>
                  <option value="Referral">Referral</option>
                  <option value="Instagram">Instagram</option>
                  <option value="TikTok">TikTok</option>
                  <option value="Google">Google</option>
                  <option value="KOL Service Inquiry">KOL Service Inquiry</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Networking">Networking</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[9px] text-zinc-400 uppercase">Blocker Message</label>
              <textarea
                rows={3}
                value={newLeadForm.message}
                onChange={(e) => setNewLeadForm({ ...newLeadForm, message: e.target.value })}
                placeholder="Explain their primary business bottleneck coordinates..."
                className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs focus:outline-none focus:border-black font-sans"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-7 rounded-none cursor-pointer border-0 shadow-sm"
              >
                CREATE PIPELINE ENTRY
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PROPOSAL GENERATOR MODAL */}
      {proposalModalOpen && proposalLead && (
        <div className="fixed inset-0 bg-black/70 z-[250] flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white border border-zinc-200 shadow-2xl max-w-6xl w-full h-[90vh] flex flex-col md:flex-row overflow-hidden relative text-left">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => {
                setProposalModalOpen(false);
                setProposalGenerated(false);
              }}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer z-50 animate-fade-in"
            >
              <X size={20} />
            </button>

            {/* Left Panel: Proposal Configuration */}
            <div className="w-full md:w-5/12 p-6 sm:p-8 bg-zinc-50 border-r border-zinc-200 overflow-y-auto flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">SYSTEMS GENERATOR</span>
                  <h3 className="font-display font-extrabold text-xl text-black mt-1">Proposal Builder</h3>
                  <p className="text-xs text-zinc-500 mt-0.5 font-sans">Configure campaign specifications and financial parameters for {proposalLead.name} ({proposalLead.company}).</p>
                </div>

                <div className="space-y-4 font-mono text-xs">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1.5 font-bold">PROPOSAL TYPE</label>
                    <select
                      value={proposalType}
                      onChange={(e) => setProposalType(e.target.value)}
                      className="w-full bg-white border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer text-xs"
                    >
                      <option value="Influencer Marketing Proposal">Influencer Marketing Proposal</option>
                      <option value="Creator Campaign Proposal">Creator Campaign Proposal</option>
                      <option value="Integrated Growth Proposal">Integrated Growth Proposal</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1.5 font-bold">SYSTEM PACKAGE</label>
                    <select
                      value={proposalPackage}
                      onChange={(e) => {
                        const pkg = e.target.value;
                        setProposalPackage(pkg);
                        if (packagePrices[pkg]) {
                          setProposalPrice(packagePrices[pkg]);
                        }
                      }}
                      className="w-full bg-white border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer text-xs"
                    >
                      <option value="Creator Launch System">Creator Launch System (KOL)</option>
                      <option value="Market Expansion System">Market Expansion System (KOL)</option>
                      <option value="Authority Campaign System">Authority Campaign System (KOL)</option>
                      <option value="NOVA STARTER">NOVA STARTER (Growth)</option>
                      <option value="NOVA GROWTH">NOVA GROWTH (Growth)</option>
                      <option value="NOVA DOMINATE">NOVA DOMINATE (Growth)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1.5 font-bold">PRICE CONTEXT</label>
                    <input
                      type="text"
                      value={proposalPrice}
                      onChange={(e) => setProposalPrice(e.target.value)}
                      placeholder="SGD 2,688"
                      className="w-full bg-white border border-zinc-200 p-2.5 font-mono focus:outline-none focus:border-black text-xs"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setProposalGenerated(true)}
                    className="w-full bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-6 rounded-none cursor-pointer flex items-center justify-center gap-2 border-0 transition-colors"
                  >
                    <span>COMPILE PREVIEW</span>
                  </button>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-6 border-t border-zinc-200 mt-6 space-y-2.5">
                <button
                  type="button"
                  disabled={!proposalGenerated}
                  onClick={handleDownloadProposalPDF}
                  className="w-full bg-white border border-zinc-300 hover:border-black hover:bg-zinc-100 text-black font-mono text-xs tracking-widest uppercase font-bold py-3 px-4 rounded-none cursor-pointer flex items-center justify-center gap-2 transition-all shadow-xs disabled:opacity-40 disabled:hover:border-zinc-300 disabled:hover:bg-white"
                  title="Download / Print executive proposal document as PDF"
                >
                  <Download size={14} className="text-coral" />
                  <span>DOWNLOAD PROPOSAL (PDF)</span>
                </button>

                <button
                  type="button"
                  disabled={!proposalGenerated}
                  onClick={handleOpenEmailModal}
                  className="w-full bg-zinc-900 hover:bg-black text-white font-mono text-xs tracking-widest uppercase font-bold py-3 px-4 rounded-none cursor-pointer flex items-center justify-center gap-2 transition-all shadow-xs disabled:opacity-40"
                  title="Draft and send proposal to client email"
                >
                  <Mail size={14} className="text-coral" />
                  <span>SEND TO EMAIL</span>
                </button>

                <button
                  type="button"
                  disabled={!proposalGenerated}
                  onClick={() => {
                    handleUpdateStatus(proposalLead.id, "Proposal Sent");
                    alert(`Pipeline updated: ${proposalLead.name} marked as 'Proposal Sent'.`);
                    setProposalModalOpen(false);
                    setProposalGenerated(false);
                  }}
                  className="w-full bg-coral hover:bg-coral-hover text-white font-mono text-xs tracking-widest uppercase font-bold py-3 px-4 rounded-none cursor-pointer flex items-center justify-center gap-2 border-0 transition-colors disabled:opacity-40"
                >
                  <Check size={14} />
                  <span>MARK AS SENT</span>
                </button>
              </div>
            </div>

            {/* Right Panel: Live Preview Sheet */}
            <div className="w-full md:w-7/12 p-6 sm:p-10 bg-zinc-950 overflow-y-auto flex flex-col justify-between text-white border-l border-zinc-900">
              {proposalGenerated ? (
                <div className="space-y-8 h-full flex flex-col justify-between">
                  {/* Proposal Document Body */}
                  <div className="space-y-6 text-left">
                    {/* Top Action Toolbar in Preview */}
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-3 -mt-2">
                      <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold">LIVE PROPOSAL SHEET</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleDownloadProposalPDF}
                          className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white font-mono text-[10px] tracking-wider uppercase font-bold py-1.5 px-3 border border-zinc-800 hover:border-zinc-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                          title="Open printable document / Save as PDF"
                        >
                          <Download size={11} className="text-coral" />
                          <span>PDF Download</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleOpenEmailModal}
                          className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white font-mono text-[10px] tracking-wider uppercase font-bold py-1.5 px-3 border border-zinc-800 hover:border-zinc-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                          title="Compose and send to client email"
                        >
                          <Mail size={11} className="text-coral" />
                          <span>Send Email</span>
                        </button>
                      </div>
                    </div>

                    {/* Header */}
                    <div className="flex justify-between items-start border-b border-zinc-900 pb-6">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 bg-coral flex items-center justify-center font-mono font-bold text-white tracking-tighter text-xs relative">
                            <span>N</span>
                          </div>
                          <span className="font-display font-extrabold text-sm tracking-widest text-white">
                            NOVAERA
                          </span>
                        </div>
                        <p className="text-[10px] font-mono text-zinc-500">GROWTH ECOSYSTEMS INTEGRATION</p>
                      </div>
                      <div className="text-right font-mono text-[9px] text-zinc-455">
                        <div>REF: NE-{proposalLead.id.toUpperCase()}</div>
                        <div>DATE: {new Date().toLocaleDateString("en-SG")}</div>
                        <div className="text-coral mt-1 uppercase font-bold">{proposalType}</div>
                      </div>
                    </div>

                    {/* Client Context */}
                    <div className="grid grid-cols-2 gap-4 border-b border-zinc-900 pb-6 text-xs font-mono">
                      <div>
                        <span className="text-[9px] text-zinc-600 uppercase block mb-1">PREPARED FOR</span>
                        <div className="text-zinc-200 font-bold">{proposalLead.name}</div>
                        <div className="text-zinc-450">{proposalLead.company}</div>
                        <div className="text-zinc-450">{proposalLead.email}</div>
                      </div>
                      <div>
                        <span className="text-[9px] text-zinc-600 uppercase block mb-1">PREPARED BY</span>
                        <div className="text-zinc-200 font-bold">NOVAERA Strategy Team</div>
                        <div className="text-zinc-450">novaeracreative@gmail.com</div>
                      </div>
                    </div>

                    {/* Executive Summary */}
                    <div className="space-y-2 font-sans">
                      <h4 className="font-display font-bold text-xs tracking-wider uppercase text-coral">1. Objective Coordinates</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        This growth configuration details the integration of a custom {proposalType} mapped to {proposalLead.company}'s customer acquisition targets. Rather than isolated awareness boosts, this system establishes a reliable trust-building loop designed to convert raw creator visibility directly into transactional pipeline revenue.
                      </p>
                    </div>

                    {/* Deliverables Checklist */}
                    <div className="space-y-3">
                      <h4 className="font-display font-bold text-xs tracking-wider uppercase text-coral">2. Deliverables Blueprint ({proposalPackage})</h4>
                      <div className="bg-zinc-900/40 border border-zinc-900/60 p-4 space-y-2.5">
                        <div className="text-xs font-bold font-mono text-white tracking-wide">{proposalPackage} Core Deliverables:</div>
                        <ul className="space-y-2 text-xs font-sans text-zinc-400">
                          {getDeliverablesForPackage(proposalPackage).map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="text-coral shrink-0 mt-1 font-mono text-[10px]">[✓]</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Financial Terms */}
                    <div className="space-y-3">
                      <h4 className="font-display font-bold text-xs tracking-wider uppercase text-coral">3. Budget Calibration</h4>
                      <div className="flex justify-between items-center bg-zinc-900/60 p-4 border border-zinc-900">
                        <div className="font-mono text-xs">
                          <span className="text-zinc-500 text-[10px] block">PROPOSED RETAINER BUDGET</span>
                          <span className="text-zinc-300 font-bold">{proposalPackage}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-lg text-white font-extrabold tracking-tight">{proposalPrice}</span>
                          <span className="text-zinc-550 text-[9px] font-mono block">SGD / month setup</span>
                        </div>
                      </div>
                    </div>

                    {/* Commitments & Terms */}
                    <div className="space-y-2">
                      <h4 className="font-display font-bold text-xs tracking-wider uppercase text-coral">4. Operational Commitments</h4>
                      <ul className="space-y-1 text-[11px] font-mono text-zinc-500 leading-normal">
                        <li>• Minimum 3-month performance testing period required to map conversion coefficients.</li>
                        <li>• Creator rate cards and out-of-pocket production spend will be pre-approved in writing.</li>
                        <li>• Standard 30-day notice cycle for contract modifications or lifecycle extensions.</li>
                      </ul>
                    </div>
                  </div>

                  {/* Signature Section */}
                  <div className="border-t border-zinc-900 pt-6 mt-6 flex justify-between items-center text-[10px] font-mono text-zinc-600">
                    <div>NOVAERA DIRECT DEPLOYMENT SECURE KEY</div>
                    <div className="text-right text-[9px]">CONFIDENTIAL INTELLECTUAL PROPERTY</div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <Sliders className="text-zinc-800 animate-pulse" size={48} />
                  <div>
                    <h4 className="font-display font-bold text-sm text-zinc-400 uppercase tracking-widest">Awaiting Parameter Compilation</h4>
                    <p className="text-xs text-zinc-650 mt-1 max-w-xs font-sans">Modify parameters on the left and click Compile Preview to render the signature-ready document.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PROPOSAL EMAIL COMPOSER MODAL */}
      {emailModalOpen && proposalLead && (
        <div className="fixed inset-0 bg-black/75 z-[300] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white border border-zinc-200 shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col relative text-left animate-in zoom-in-95">
            {/* Modal Header */}
            <div className="p-6 border-b border-zinc-200 flex items-center justify-between bg-zinc-50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-none bg-coral/10 border border-coral/20 flex items-center justify-center text-coral">
                  <Mail size={18} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-base text-black">Send Proposal via Email</h3>
                  <p className="text-xs text-zinc-500 font-sans">
                    Review, customize, and dispatch proposal to {proposalLead.name} ({proposalLead.email})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEmailModalOpen(false)}
                className="text-zinc-400 hover:text-black p-1 border-0 bg-transparent cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-4 font-mono text-xs">
              <div>
                <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">RECIPIENT (TO)</label>
                <input
                  type="email"
                  value={emailDraftTo}
                  onChange={(e) => setEmailDraftTo(e.target.value)}
                  placeholder="client@company.com"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-mono focus:outline-none focus:border-black text-xs"
                />
              </div>

              <div>
                <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">EMAIL SUBJECT</label>
                <input
                  type="text"
                  value={emailDraftSubject}
                  onChange={(e) => setEmailDraftSubject(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black text-xs font-bold"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-zinc-400 uppercase text-[9px] font-bold">PROPOSAL BODY MESSAGE</label>
                  <button
                    type="button"
                    onClick={handleCopyProposalDraft}
                    className="text-[10px] text-coral hover:text-black flex items-center gap-1 border-0 bg-transparent cursor-pointer font-bold uppercase tracking-wider"
                  >
                    <Copy size={11} />
                    <span>{copiedEmailDraft ? "Copied!" : "Copy Text"}</span>
                  </button>
                </div>
                <textarea
                  rows={12}
                  value={emailDraftBody}
                  onChange={(e) => setEmailDraftBody(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 p-3 font-mono text-xs focus:outline-none focus:border-black leading-relaxed whitespace-pre-wrap resize-y"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-zinc-200 bg-zinc-50 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setEmailModalOpen(false)}
                className="w-full sm:w-auto px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-mono text-xs uppercase font-bold tracking-wider cursor-pointer border-0"
              >
                Cancel
              </button>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  disabled={isSendingProposalEmail}
                  onClick={handleSendProposalEmail}
                  className="px-4 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono text-xs uppercase font-bold tracking-wider cursor-pointer border-0 flex items-center gap-1.5 transition-colors disabled:opacity-50"
                  title="Send via system email service (Resend)"
                >
                  <Send size={12} />
                  <span>{isSendingProposalEmail ? "Sending..." : "System Email"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenGmailProposal}
                  className="px-5 py-2.5 bg-coral hover:bg-coral-hover text-white font-mono text-xs uppercase font-bold tracking-wider cursor-pointer border-0 flex items-center gap-2 transition-all shadow-sm"
                  title="Open Gmail Compose in a new tab with pre-filled To, Subject, and Body"
                >
                  <Mail size={14} />
                  <span>Open in Gmail ↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
