"use client";

import React, { useState, useEffect } from "react";
import { 
  Users, 
  Sparkles, 
  DollarSign, 
  Share2, 
  Plus, 
  Trash2, 
  Edit3, 
  Search, 
  CheckCircle, 
  Clock, 
  Archive, 
  TrendingUp, 
  PieChart as PieIcon, 
  Link as LinkIcon, 
  Globe,
  Instagram,
  FileText,
  BarChart3
} from "lucide-react";

interface KOLCampaign {
  id: string;
  name: string;
  client: string;
  status: "Planning" | "Active" | "Completed" | "Archived";
  assignedTo: string;
  budget: number;
  revenue: number;
  creatorCosts: number;
  operationalCosts: number;
  notes: string;
  performanceMetrics: string;
  contentLinks: string[];
}

interface Creator {
  id: string;
  name: string;
  country: string;
  city: string;
  category: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  followers: number;
  engagementRate: number;
  averageReach: number;
  contactDetails: string;
  rateCard: number;
  status: "Available" | "Booked" | "In Negotiation";
  notes: string;
}

const DEFAULT_CREATORS: Creator[] = [];
const DEFAULT_KOL_CAMPAIGNS: KOLCampaign[] = [];

export default function KOLCampaignPage() {
  const [activeTab, setActiveTab] = useState<"campaigns" | "creators" | "tracking" | "finance">("campaigns");
  const [campaigns, setCampaigns] = useState<KOLCampaign[]>([]);
  const [creators, setCreators] = useState<Creator[]>([]);
  
  // Search states
  const [campaignSearch, setCampaignSearch] = useState("");
  const [creatorSearch, setCreatorSearch] = useState("");

  // Modal control states
  const [campaignModalOpen, setCampaignModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<KOLCampaign | null>(null);
  
  const [creatorModalOpen, setCreatorModalOpen] = useState(false);
  const [editingCreator, setEditingCreator] = useState<Creator | null>(null);

  // Form states - Campaign
  const [campName, setCampName] = useState("");
  const [campClient, setCampClient] = useState("");
  const [campStatus, setCampStatus] = useState<"Planning" | "Active" | "Completed" | "Archived">("Planning");
  const [campAssignee, setCampAssignee] = useState("");
  const [campBudget, setCampBudget] = useState(0);
  const [campRevenue, setCampRevenue] = useState(0);
  const [campCreatorCosts, setCampCreatorCosts] = useState(0);
  const [campOpCosts, setCampOpCosts] = useState(0);
  const [campNotes, setCampNotes] = useState("");
  const [campMetrics, setCampMetrics] = useState("");
  const [campLinksText, setCampLinksText] = useState("");

  // Form states - Creator
  const [creatorName, setCreatorName] = useState("");
  const [creatorCountry, setCreatorCountry] = useState("Singapore");
  const [creatorCity, setCreatorCity] = useState("Singapore");
  const [creatorCategory, setCreatorCategory] = useState("F&B & Lifestyle");
  const [creatorInsta, setCreatorInsta] = useState("");
  const [creatorTok, setCreatorTok] = useState("");
  const [creatorYT, setCreatorYT] = useState("");
  const [creatorFollowers, setCreatorFollowers] = useState(0);
  const [creatorER, setCreatorER] = useState(0);
  const [creatorReach, setCreatorReach] = useState(0);
  const [creatorContact, setCreatorContact] = useState("");
  const [creatorRateCard, setCreatorRateCard] = useState(0);
  const [creatorStatus, setCreatorStatus] = useState<"Available" | "Booked" | "In Negotiation">("Available");
  const [creatorNotes, setCreatorNotes] = useState("");

  useEffect(() => {
    // Load database parameters or fallback
    const storedCamps = localStorage.getItem("novaera_kol_campaigns");
    const storedCreators = localStorage.getItem("novaera_kol_creators");

    if (storedCamps) {
      try {
        setCampaigns(JSON.parse(storedCamps));
      } catch {
        setCampaigns([]);
      }
    } else {
      setCampaigns([]);
    }

    if (storedCreators) {
      try {
        setCreators(JSON.parse(storedCreators));
      } catch {
        setCreators([]);
      }
    } else {
      setCreators([]);
    }
  }, []);

  const saveCampaignsList = (updated: KOLCampaign[]) => {
    setCampaigns(updated);
    localStorage.setItem("novaera_kol_campaigns", JSON.stringify(updated));
  };

  const saveCreatorsList = (updated: Creator[]) => {
    setCreators(updated);
    localStorage.setItem("novaera_kol_creators", JSON.stringify(updated));
  };

  // Create or Update Campaign Form Submission
  const handleCampaignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const links = campLinksText.split("\n").map(l => l.trim()).filter(Boolean);

    if (editingCampaign) {
      const updated = campaigns.map(c => c.id === editingCampaign.id ? {
        ...c,
        name: campName,
        client: campClient,
        status: campStatus,
        assignedTo: campAssignee,
        budget: campBudget,
        revenue: campRevenue,
        creatorCosts: campCreatorCosts,
        operationalCosts: campOpCosts,
        notes: campNotes,
        performanceMetrics: campMetrics,
        contentLinks: links
      } : c);
      saveCampaignsList(updated);
    } else {
      const newCamp: KOLCampaign = {
        id: `camp-${Math.random().toString(36).substr(2, 9)}`,
        name: campName,
        client: campClient,
        status: campStatus,
        assignedTo: campAssignee,
        budget: campBudget,
        revenue: campRevenue,
        creatorCosts: campCreatorCosts,
        operationalCosts: campOpCosts,
        notes: campNotes,
        performanceMetrics: campMetrics,
        contentLinks: links
      };
      saveCampaignsList([...campaigns, newCamp]);
    }
    closeCampaignModal();
  };

  const openCampaignEdit = (camp: KOLCampaign) => {
    setEditingCampaign(camp);
    setCampName(camp.name);
    setCampClient(camp.client);
    setCampStatus(camp.status);
    setCampAssignee(camp.assignedTo);
    setCampBudget(camp.budget);
    setCampRevenue(camp.revenue);
    setCampCreatorCosts(camp.creatorCosts);
    setCampOpCosts(camp.operationalCosts);
    setCampNotes(camp.notes);
    setCampMetrics(camp.performanceMetrics);
    setCampLinksText(camp.contentLinks.join("\n"));
    setCampaignModalOpen(true);
  };

  const closeCampaignModal = () => {
    setEditingCampaign(null);
    setCampName("");
    setCampClient("");
    setCampStatus("Planning");
    setCampAssignee("");
    setCampBudget(0);
    setCampRevenue(0);
    setCampCreatorCosts(0);
    setCampOpCosts(0);
    setCampNotes("");
    setCampMetrics("");
    setCampLinksText("");
    setCampaignModalOpen(false);
  };

  const handleArchiveCampaign = (id: string) => {
    const updated = campaigns.map(c => c.id === id ? { ...c, status: "Archived" as const } : c);
    saveCampaignsList(updated);
  };

  const handleDeleteCampaign = (id: string) => {
    if (confirm("Confirm campaign deletion?")) {
      const filtered = campaigns.filter(c => c.id !== id);
      saveCampaignsList(filtered);
    }
  };

  // Create or Update Creator Form Submission
  const handleCreatorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCreator) {
      const updated = creators.map(c => c.id === editingCreator.id ? {
        ...c,
        name: creatorName,
        country: creatorCountry,
        city: creatorCity,
        category: creatorCategory,
        instagram: creatorInsta,
        tiktok: creatorTok,
        youtube: creatorYT,
        followers: creatorFollowers,
        engagementRate: creatorER,
        averageReach: creatorReach,
        contactDetails: creatorContact,
        rateCard: creatorRateCard,
        status: creatorStatus,
        notes: creatorNotes
      } : c);
      saveCreatorsList(updated);
    } else {
      const newCreator: Creator = {
        id: `creator-${Math.random().toString(36).substr(2, 9)}`,
        name: creatorName,
        country: creatorCountry,
        city: creatorCity,
        category: creatorCategory,
        instagram: creatorInsta,
        tiktok: creatorTok,
        youtube: creatorYT,
        followers: creatorFollowers,
        engagementRate: creatorER,
        averageReach: creatorReach,
        contactDetails: creatorContact,
        rateCard: creatorRateCard,
        status: creatorStatus,
        notes: creatorNotes
      };
      saveCreatorsList([...creators, newCreator]);
    }
    closeCreatorModal();
  };

  const openCreatorEdit = (creator: Creator) => {
    setEditingCreator(creator);
    setCreatorName(creator.name);
    setCreatorCountry(creator.country);
    setCreatorCity(creator.city);
    setCreatorCategory(creator.category);
    setCreatorInsta(creator.instagram);
    setCreatorTok(creator.tiktok);
    setCreatorYT(creator.youtube);
    setCreatorFollowers(creator.followers);
    setCreatorER(creator.engagementRate);
    setCreatorReach(creator.averageReach);
    setCreatorContact(creator.contactDetails);
    setCreatorRateCard(creator.rateCard);
    setCreatorStatus(creator.status);
    setCreatorNotes(creator.notes);
    setCreatorModalOpen(true);
  };

  const closeCreatorModal = () => {
    setEditingCreator(null);
    setCreatorName("");
    setCreatorCountry("Singapore");
    setCreatorCity("Singapore");
    setCreatorCategory("F&B & Lifestyle");
    setCreatorInsta("");
    setCreatorTok("");
    setCreatorYT("");
    setCreatorFollowers(0);
    setCreatorER(0);
    setCreatorReach(0);
    setCreatorContact("");
    setCreatorRateCard(0);
    setCreatorStatus("Available");
    setCreatorNotes("");
    setCreatorModalOpen(false);
  };

  const handleDeleteCreator = (id: string) => {
    if (confirm("Confirm creator removal?")) {
      const filtered = creators.filter(c => c.id !== id);
      saveCreatorsList(filtered);
    }
  };

  // Financial Metrics Calculation
  const getFinanceTotals = () => {
    let totalRevenue = 0;
    let totalCosts = 0;
    let totalCreatorCosts = 0;
    let totalOpCosts = 0;
    
    // Sum only non-archived campaigns
    campaigns.filter(c => c.status !== "Archived").forEach(c => {
      totalRevenue += c.revenue;
      totalCreatorCosts += c.creatorCosts;
      totalOpCosts += c.operationalCosts;
      totalCosts += (c.creatorCosts + c.operationalCosts);
    });

    const totalProfit = totalRevenue - totalCosts;
    const agencyMargin = totalRevenue ? Math.round((totalProfit / totalRevenue) * 100) : 0;
    
    // Partner margin represents how much budget actually goes to creators
    const partnerMargin = totalRevenue ? Math.round((totalCreatorCosts / totalRevenue) * 100) : 0;

    return {
      totalRevenue,
      totalCosts,
      totalCreatorCosts,
      totalOpCosts,
      totalProfit,
      agencyMargin,
      partnerMargin
    };
  };

  const fin = getFinanceTotals();

  // Filters search outputs
  const filteredCampaigns = campaigns.filter(c => 
    c.name.toLowerCase().includes(campaignSearch.toLowerCase()) ||
    c.client.toLowerCase().includes(campaignSearch.toLowerCase()) ||
    c.assignedTo.toLowerCase().includes(campaignSearch.toLowerCase())
  );

  const filteredCreators = creators.filter(c => 
    c.name.toLowerCase().includes(creatorSearch.toLowerCase()) ||
    c.category.toLowerCase().includes(creatorSearch.toLowerCase()) ||
    c.city.toLowerCase().includes(creatorSearch.toLowerCase())
  );

  return (
    <div className="space-y-10">
      
      {/* Top Welcome Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-black font-extrabold">KOL Campaign Management</h1>
          <p className="text-xs text-zinc-500 font-mono mt-1 uppercase">INFLUENCER SYSTEMS & CREATOR REGISTRY LEDGER</p>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-1 bg-zinc-100 p-1 rounded-none border border-zinc-200/50 w-full sm:w-auto overflow-x-auto">
          {[
            { id: "campaigns", label: "Campaigns" },
            { id: "creators", label: "Creator Registry" },
            { id: "tracking", label: "Campaign Tracking" },
            { id: "finance", label: "Financial ledger" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`text-[9px] font-mono tracking-widest uppercase py-2 px-3.5 border-0 cursor-pointer font-bold whitespace-nowrap shrink-0 ${
                activeTab === tab.id ? "bg-black text-white" : "text-zinc-550 hover:text-black"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* --- TAB: CAMPAIGNS --- */}
      {activeTab === "campaigns" && (
        <div className="space-y-6 text-left">
          <div className="bg-white border border-zinc-200/80 p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="relative w-full sm:max-w-sm">
              <input
                type="text"
                placeholder="Search campaigns..."
                value={campaignSearch}
                onChange={(e) => setCampaignSearch(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-205 py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-black font-mono"
              />
              <Search size={14} className="absolute left-3.5 top-3.5 text-zinc-400" />
            </div>

            <button
              onClick={() => setCampaignModalOpen(true)}
              className="w-full sm:w-auto bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3 px-6 rounded-none border-0 cursor-pointer flex items-center justify-center gap-2"
            >
              <Plus size={14} className="text-coral" />
              <span>CREATE CAMPAIGN</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCampaigns.map((camp) => (
              <div 
                key={camp.id} 
                className={`bg-white border p-6 flex flex-col justify-between shadow-xs transition-colors duration-300 relative ${
                  camp.status === "Active" 
                    ? "border-coral coral-glow" 
                    : camp.status === "Archived"
                    ? "opacity-60 border-zinc-200"
                    : "border-zinc-200/80 hover:border-coral"
                }`}
              >
                {/* Top info */}
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-coral font-bold">{camp.client}</span>
                    <span className={`font-mono text-[8px] uppercase tracking-wider py-0.5 px-2 font-bold ${
                      camp.status === "Active" ? "bg-coral text-white" 
                      : camp.status === "Completed" ? "bg-zinc-900 text-white" 
                      : camp.status === "Archived" ? "bg-zinc-200 text-zinc-500"
                      : "bg-zinc-100 text-zinc-650"
                    }`}>
                      {camp.status}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-black tracking-tight">{camp.name}</h3>
                  <p className="text-xs text-zinc-500 font-sans line-clamp-2">{camp.notes}</p>
                </div>

                {/* Metrics detail */}
                <div className="py-4 border-y border-zinc-100 my-4 grid grid-cols-3 gap-2 font-mono text-[10px]">
                  <div>
                    <span className="text-zinc-400 block uppercase text-[8px]">Budget</span>
                    <span className="text-black font-semibold">SGD {camp.budget.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block uppercase text-[8px]">Revenue</span>
                    <span className="text-black font-semibold">SGD {camp.revenue.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 block uppercase text-[8px]">Profit</span>
                    <span className="text-coral font-bold">SGD {(camp.revenue - (camp.creatorCosts + camp.operationalCosts)).toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400 pt-1">
                  <span>Owner: {camp.assignedTo || "Unassigned"}</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => openCampaignEdit(camp)}
                      className="p-1 hover:text-black border-0 bg-transparent cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 size={12} />
                    </button>
                    {camp.status !== "Archived" && (
                      <button 
                        onClick={() => handleArchiveCampaign(camp.id)}
                        className="p-1 hover:text-coral border-0 bg-transparent cursor-pointer"
                        title="Archive"
                      >
                        <Archive size={12} />
                      </button>
                    )}
                    <button 
                      onClick={() => handleDeleteCampaign(camp.id)}
                      className="p-1 hover:text-red-600 border-0 bg-transparent cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- TAB: CREATOR REGISTRY --- */}
      {activeTab === "creators" && (
        <div className="space-y-6 text-left">
          <div className="bg-white border border-zinc-200/80 p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="relative w-full sm:max-w-sm">
              <input
                type="text"
                placeholder="Search creators by name, category, location..."
                value={creatorSearch}
                onChange={(e) => setCreatorSearch(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-205 py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-black font-mono"
              />
              <Search size={14} className="absolute left-3.5 top-3.5 text-zinc-400" />
            </div>

            <button
              onClick={() => setCreatorModalOpen(true)}
              className="w-full sm:w-auto bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3 px-6 rounded-none border-0 cursor-pointer flex items-center justify-center gap-2"
            >
              <Plus size={14} className="text-coral" />
              <span>ADD CREATOR</span>
            </button>
          </div>

          <div className="bg-white border border-zinc-200/80 overflow-x-auto">
            <table className="w-full text-left font-sans text-xs border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 font-mono text-[9px] text-zinc-400 uppercase tracking-widest">
                  <th className="p-4.5">Creator Name</th>
                  <th className="p-4.5">Location</th>
                  <th className="p-4.5">Category</th>
                  <th className="p-4.5">Followers</th>
                  <th className="p-4.5">Reach / ER</th>
                  <th className="p-4.5">Rate Card</th>
                  <th className="p-4.5">Status</th>
                  <th className="p-4.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCreators.map((creator) => (
                  <tr key={creator.id} className="border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors">
                    <td className="p-4.5">
                      <div className="font-bold text-black">{creator.name}</div>
                      <div className="font-mono text-[9px] text-zinc-400 mt-0.5">{creator.instagram}</div>
                    </td>
                    <td className="p-4.5 font-mono text-[10px] text-zinc-600">
                      <Globe size={11} className="inline mr-1 text-zinc-400" />
                      {creator.city}, {creator.country}
                    </td>
                    <td className="p-4.5 font-mono text-[10px] text-zinc-500">{creator.category}</td>
                    <td className="p-4.5 font-mono text-[10px] text-black font-semibold">{creator.followers.toLocaleString()}</td>
                    <td className="p-4.5 font-mono text-[10px] text-zinc-600">
                      {creator.averageReach.toLocaleString()} reach ({creator.engagementRate}%)
                    </td>
                    <td className="p-4.5 font-mono text-[10px] text-coral font-bold">SGD {creator.rateCard}</td>
                    <td className="p-4.5">
                      <span className={`font-mono text-[8px] py-0.5 px-2 uppercase font-bold border ${
                        creator.status === "Available" ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : creator.status === "Booked" ? "bg-zinc-900 text-white border-zinc-950"
                        : "bg-amber-50 text-amber-700 border-amber-200"
                      }`}>
                        {creator.status}
                      </span>
                    </td>
                    <td className="p-4.5 text-right">
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => openCreatorEdit(creator)}
                          className="p-1.5 hover:text-black text-zinc-400 border border-zinc-100 hover:border-zinc-300 transition-colors bg-white cursor-pointer"
                          title="Edit"
                        >
                          <Edit3 size={11} />
                        </button>
                        <button
                          onClick={() => handleDeleteCreator(creator.id)}
                          className="p-1.5 hover:text-red-500 text-zinc-400 border border-zinc-100 hover:border-zinc-300 transition-colors bg-white cursor-pointer"
                          title="Remove"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- TAB: CAMPAIGN TRACKING --- */}
      {activeTab === "tracking" && (
        <div className="space-y-6 text-left">
          <div className="bg-white border border-zinc-200/80 p-6 space-y-4">
            <h3 className="font-display font-bold text-sm text-black">Active Campaign Content Tracking</h3>
            <p className="text-xs text-zinc-500 font-sans">Monitor whitelisted content deliverables, active UGC links, and creator performance metrics.</p>
          </div>

          <div className="bg-white border border-zinc-200/80 overflow-x-auto">
            <table className="w-full text-left font-sans text-xs border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 font-mono text-[9px] text-zinc-400 uppercase tracking-widest">
                  <th className="p-4.5">Campaign Name</th>
                  <th className="p-4.5">Client</th>
                  <th className="p-4.5">Tracking Status</th>
                  <th className="p-4.5">Performance Metrics (Reach/CTR)</th>
                  <th className="p-4.5">Creator Deliverable Links</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.filter(c => c.status !== "Archived").map((camp) => (
                  <tr key={camp.id} className="border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors">
                    <td className="p-4.5 font-bold text-black">{camp.name}</td>
                    <td className="p-4.5 text-zinc-600 font-mono text-[10px]">{camp.client}</td>
                    <td className="p-4.5">
                      <span className={`font-mono text-[8px] py-0.5 px-2 uppercase font-bold ${
                        camp.status === "Active" ? "bg-coral text-white animate-pulse" : "bg-zinc-100 text-zinc-600"
                      }`}>
                        {camp.status === "Active" ? "MONITORING ACTIVE" : camp.status}
                      </span>
                    </td>
                    <td className="p-4.5 font-mono text-[10px] text-zinc-700">
                      <BarChart3 size={12} className="inline mr-1 text-coral" />
                      {camp.performanceMetrics || "Pending launch data"}
                    </td>
                    <td className="p-4.5">
                      <div className="space-y-1">
                        {camp.contentLinks && camp.contentLinks.length > 0 ? (
                          camp.contentLinks.map((link, idx) => (
                            <a
                              key={idx}
                              href={link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[10px] font-mono text-coral hover:underline flex items-center gap-1 w-fit"
                            >
                              <LinkIcon size={10} />
                              <span>Deliverable Reel #{idx + 1}</span>
                            </a>
                          ))
                        ) : (
                          <span className="text-[10px] font-mono text-zinc-400 italic">No links registered</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- TAB: FINANCIAL LEDGER --- */}
      {activeTab === "finance" && (
        <div className="space-y-8 text-left animate-in fade-in duration-200">
          
          {/* Financial Totals Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between shadow-xs">
              <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-bold">Total KOL Revenue</span>
              <div className="mt-4">
                <div className="font-display font-black text-3xl text-black font-extrabold">SGD {fin.totalRevenue.toLocaleString()}</div>
                <span className="text-[10px] text-zinc-400 font-mono mt-1 block">Active retained budget pool</span>
              </div>
            </div>

            <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between shadow-xs">
              <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-bold">Total Creator Cost</span>
              <div className="mt-4">
                <div className="font-display font-black text-3xl text-black font-extrabold">SGD {fin.totalCreatorCosts.toLocaleString()}</div>
                <span className="text-[10px] text-zinc-400 font-mono mt-1 block">Paid creator rates index</span>
              </div>
            </div>

            <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between shadow-xs">
              <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-bold">Total KOL Profit</span>
              <div className="mt-4">
                <div className="font-display font-black text-3xl text-coral font-extrabold">SGD {fin.totalProfit.toLocaleString()}</div>
                <span className="text-[10px] text-coral font-mono mt-1 block font-bold">
                  Agency Net Margin: {fin.agencyMargin}%
                </span>
              </div>
            </div>

            <div className="bg-white border border-coral/30 p-6 flex flex-col justify-between shadow-xs coral-glow">
              <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-bold">Partner Cost Share</span>
              <div className="mt-4">
                <div className="font-display font-black text-3xl text-black font-extrabold">{fin.partnerMargin}%</div>
                <span className="text-[10px] text-coral font-mono mt-1 block font-semibold">
                  Budget spent directly on creators
                </span>
              </div>
            </div>

          </div>

          {/* Campaign profitability breakdown list */}
          <div className="bg-white border border-zinc-200/80 p-6 space-y-6">
            <div>
              <h3 className="font-display font-bold text-sm text-black">Campaign Profitability Coordinates</h3>
              <p className="text-xs text-zinc-450 font-sans mt-0.5">Budget, creator payouts, and agency margins for all campaign systems.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs border-collapse">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-200 font-mono text-[9px] text-zinc-400 uppercase tracking-widest">
                    <th className="p-4.5">Campaign System Name</th>
                    <th className="p-4.5">KOL Budget Revenue</th>
                    <th className="p-4.5">Creator Payout Costs</th>
                    <th className="p-4.5">Operational Costs</th>
                    <th className="p-4.5">Net Profit</th>
                    <th className="p-4.5 text-right">Agency Margin</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.filter(c => c.status !== "Archived").map((c) => {
                    const profit = c.revenue - (c.creatorCosts + c.operationalCosts);
                    const margin = c.revenue ? Math.round((profit / c.revenue) * 100) : 0;
                    return (
                      <tr key={c.id} className="border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors">
                        <td className="p-4.5 font-bold text-black">{c.name}</td>
                        <td className="p-4.5 font-mono text-[10px]">SGD {c.revenue.toLocaleString()}</td>
                        <td className="p-4.5 font-mono text-[10px] text-zinc-650">SGD {c.creatorCosts.toLocaleString()}</td>
                        <td className="p-4.5 font-mono text-[10px] text-zinc-600">SGD {c.operationalCosts.toLocaleString()}</td>
                        <td className="p-4.5 font-mono text-[10px] text-coral font-bold">SGD {profit.toLocaleString()}</td>
                        <td className="p-4.5 font-mono text-[10px] text-black font-bold text-right">{margin}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* --- MODAL: CREATE / EDIT CAMPAIGN --- */}
      {campaignModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <form onSubmit={handleCampaignSubmit} className="bg-white border border-zinc-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 relative text-left space-y-4 max-h-[90vh] overflow-y-auto rounded-none">
            <h3 className="font-display font-extrabold text-xl text-black border-b border-zinc-150 pb-3">
              {editingCampaign ? "Edit Campaign System" : "Create KOL Campaign System"}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Campaign Name *</label>
                <input
                  type="text"
                  required
                  value={campName}
                  onChange={(e) => setCampName(e.target.value)}
                  placeholder="e.g. AURA Bistro Launch"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Client Name *</label>
                <input
                  type="text"
                  required
                  value={campClient}
                  onChange={(e) => setCampClient(e.target.value)}
                  placeholder="e.g. AURA Bistro"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Status</label>
                <select
                  value={campStatus}
                  onChange={(e) => setCampStatus(e.target.value as any)}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="Planning">Planning</option>
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Assigned Account Owner</label>
                <input
                  type="text"
                  value={campAssignee}
                  onChange={(e) => setCampAssignee(e.target.value)}
                  placeholder="e.g. Alex Rivers"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Campaign Budget (SGD) *</label>
                <input
                  type="number"
                  required
                  value={campBudget}
                  onChange={(e) => setCampBudget(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Gross Campaign Revenue (SGD) *</label>
                <input
                  type="number"
                  required
                  value={campRevenue}
                  onChange={(e) => setCampRevenue(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Creator Payout Costs (SGD) *</label>
                <input
                  type="number"
                  required
                  value={campCreatorCosts}
                  onChange={(e) => setCampCreatorCosts(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Operational Costs (SGD) *</label>
                <input
                  type="number"
                  required
                  value={campOpCosts}
                  onChange={(e) => setCampOpCosts(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <div className="space-y-1 text-xs font-mono">
              <label className="block text-zinc-450 uppercase text-[9px]">Content Tracking Metrics</label>
              <input
                type="text"
                value={campMetrics}
                onChange={(e) => setCampMetrics(e.target.value)}
                placeholder="e.g. 2.4M Impressions, 92% Table Occupancy"
                className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
              />
            </div>

            <div className="space-y-1 text-xs font-mono">
              <label className="block text-zinc-450 uppercase text-[9px]">Content Deliverable URLs (One per line)</label>
              <textarea
                value={campLinksText}
                onChange={(e) => setCampLinksText(e.target.value)}
                placeholder="https://instagram.com/p/reel-url"
                rows={3}
                className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
              />
            </div>

            <div className="space-y-1 text-xs font-mono">
              <label className="block text-zinc-450 uppercase text-[9px]">Campaign Notes</label>
              <textarea
                value={campNotes}
                onChange={(e) => setCampNotes(e.target.value)}
                placeholder="Campaign details, notes on creators whitelisting..."
                rows={3}
                className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
              />
            </div>

            <div className="pt-4 border-t border-zinc-150 flex justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={closeCampaignModal}
                className="bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-300 py-3.5 px-6 rounded-none cursor-pointer"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="bg-black hover:bg-coral text-white font-mono tracking-widest uppercase font-bold py-3.5 px-7 border-0 cursor-pointer"
              >
                {editingCampaign ? "SAVE CHANGES" : "COMPILE CAMPAIGN"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* --- MODAL: CREATE / EDIT CREATOR --- */}
      {creatorModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <form onSubmit={handleCreatorSubmit} className="bg-white border border-zinc-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 relative text-left space-y-4 max-h-[90vh] overflow-y-auto rounded-none">
            <h3 className="font-display font-extrabold text-xl text-black border-b border-zinc-150 pb-3">
              {editingCreator ? "Edit Creator Profile" : "Register New Creator"}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Creator Name *</label>
                <input
                  type="text"
                  required
                  value={creatorName}
                  onChange={(e) => setCreatorName(e.target.value)}
                  placeholder="Sarah Lim"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Niche Category *</label>
                <input
                  type="text"
                  required
                  value={creatorCategory}
                  onChange={(e) => setCreatorCategory(e.target.value)}
                  placeholder="e.g. F&B & Lifestyle"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Country *</label>
                <select
                  value={creatorCountry}
                  onChange={(e) => setCreatorCountry(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="Singapore">Singapore</option>
                  <option value="Indonesia">Indonesia</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={creatorCity}
                  onChange={(e) => setCreatorCity(e.target.value)}
                  placeholder="Singapore / Jakarta"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Instagram Handle</label>
                <input
                  type="text"
                  value={creatorInsta}
                  onChange={(e) => setCreatorInsta(e.target.value)}
                  placeholder="@handle"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">TikTok Handle</label>
                <input
                  type="text"
                  value={creatorTok}
                  onChange={(e) => setCreatorTok(e.target.value)}
                  placeholder="@handle"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">YouTube Channel</label>
                <input
                  type="text"
                  value={creatorYT}
                  onChange={(e) => setCreatorYT(e.target.value)}
                  placeholder="Channel Name"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Followers Count *</label>
                <input
                  type="number"
                  required
                  value={creatorFollowers}
                  onChange={(e) => setCreatorFollowers(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Engagement Rate (%) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={creatorER}
                  onChange={(e) => setCreatorER(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Average Post Reach *</label>
                <input
                  type="number"
                  required
                  value={creatorReach}
                  onChange={(e) => setCreatorReach(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Rate Card Fee (SGD) *</label>
                <input
                  type="number"
                  required
                  value={creatorRateCard}
                  onChange={(e) => setCreatorRateCard(Number(e.target.value))}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1">Status</label>
                <select
                  value={creatorStatus}
                  onChange={(e) => setCreatorStatus(e.target.value as any)}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="Available">Available</option>
                  <option value="Booked">Booked</option>
                  <option value="In Negotiation">In Negotiation</option>
                </select>
              </div>
            </div>

            <div className="space-y-1 text-xs font-mono">
              <label className="block text-zinc-450 uppercase text-[9px]">Contact Coordinates *</label>
              <input
                type="text"
                required
                value={creatorContact}
                onChange={(e) => setCreatorContact(e.target.value)}
                placeholder="Email address or phone number"
                className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
              />
            </div>

            <div className="space-y-1 text-xs font-mono">
              <label className="block text-zinc-450 uppercase text-[9px]">Creator Internal Notes</label>
              <textarea
                value={creatorNotes}
                onChange={(e) => setCreatorNotes(e.target.value)}
                placeholder="Auditing details: content hook parameters, past whitelisting logs..."
                rows={3}
                className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
              />
            </div>

            <div className="pt-4 border-t border-zinc-150 flex justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={closeCreatorModal}
                className="bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-300 py-3.5 px-6 rounded-none cursor-pointer"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="bg-black hover:bg-coral text-white font-mono tracking-widest uppercase font-bold py-3.5 px-7 border-0 cursor-pointer"
              >
                {editingCreator ? "SAVE CHANGES" : "REGISTER CREATOR"}
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
