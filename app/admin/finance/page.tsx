"use client";

import React, { useState, useEffect } from "react";
import { 
  DollarSign, 
  FileText, 
  CheckCircle2, 
  TrendingUp, 
  AlertTriangle, 
  Plus, 
  X, 
  BarChart,
  Printer,
  Edit2,
  Trash2,
  ExternalLink,
  PlusCircle,
  Clock,
  Send,
  Eye,
  EyeOff,
  RotateCcw
} from "lucide-react";
import { dbStore } from "../../../lib/db";
import { DEFAULT_INVOICE_PAYMENT_DETAILS } from "../../../lib/types";

const NOVAERA_SERVICES = [
  // Influencer & KOL Systems
  { group: "Influencer & KOL Systems", name: "Creator Launch System", rate: 2688, desc: "2 Curated Creators, Campaign Planning, Content Coordination, Reporting" },
  { group: "Influencer & KOL Systems", name: "Market Expansion System", rate: 5000, desc: "3–4 Curated Creators, Cross-Border Scale, Campaign Optimization" },
  { group: "Influencer & KOL Systems", name: "Authority Campaign System", rate: 9288, desc: "3 Premium / 7 Mixed Creators, Strategic Campaign Planning, Licensing & Whitelisting" },

  // Growth Systems
  { group: "Growth Systems", name: "NOVA STARTER", rate: 3000, desc: "Brand Visibility Infrastructure, Organic Content Production, Lead Tracking" },
  { group: "Growth Systems", name: "NOVA GROWTH", rate: 5000, desc: "Content Infrastructure, Performance Marketing, Paid Ads & CRM Funnel" },
  { group: "Growth Systems", name: "NOVA DOMINATE", rate: 9000, desc: "Full Growth Ecosystem, Unlimited Creative Testing, AI Campaigns & Founder Branding" },

  // Digital Infrastructure
  { group: "Digital Infrastructure", name: "Landing System", rate: 3000, desc: "Conversion-focused high-speed landing page architecture" },
  { group: "Digital Infrastructure", name: "Business Website System", rate: 6000, desc: "Executive business website with full headless CMS integration" },
  { group: "Digital Infrastructure", name: "Lead Generation Funnel System", rate: 10000, desc: "Advanced lead capture funnel architecture with CRM automation" },
  { group: "Digital Infrastructure", name: "Client Portal & Custom Systems", rate: 25000, desc: "Custom dashboards, client portal, automated backend workflows" },

  // Add-on Systems
  { group: "Add-on Systems", name: "Founder Personal Branding", rate: 2500, desc: "Executive positioning, authority ghostwriting, profile architecture" },
  { group: "Add-on Systems", name: "AI Avatar & Video Systems", rate: 2000, desc: "Custom AI avatar generation and programmatic video pipelines" },
  { group: "Add-on Systems", name: "AI Creative Production Suite", rate: 2000, desc: "High-volume asset generation, variations, and ad creatives" },
  { group: "Add-on Systems", name: "Google Maps & Local SEO Optimization", rate: 1500, desc: "Local map dominance, review systems, citation networks" },
  { group: "Add-on Systems", name: "Lead Automation & CRM Optimization", rate: 3500, desc: "End-to-end CRM lead pipeline, WhatsApp/Email nurture sequences" }
];

const SUPPORTED_CURRENCIES = [
  { code: "SGD", label: "SGD (S$)", symbol: "S$", name: "Singapore Dollar" },
  { code: "USD", label: "USD ($)", symbol: "$", name: "US Dollar" },
  { code: "IDR", label: "IDR (Rp)", symbol: "Rp", name: "Indonesian Rupiah" }
] as const;

const DEFAULT_EXCHANGE_RATE_IDR_PER_SGD = 13900;
const DEFAULT_EXCHANGE_RATE_IDR_PER_USD = 16000;
const DEFAULT_EXCHANGE_RATE_SGD_PER_USD = 1.34;

const getPresetRate = (baseRateSgd: number, currency: string) => {
  if (currency === "IDR") {
    const raw = baseRateSgd * DEFAULT_EXCHANGE_RATE_IDR_PER_SGD;
    return Math.round(raw / 100000) * 100000;
  }
  if (currency === "USD") {
    const raw = baseRateSgd * 0.75;
    return Math.round(raw / 50) * 50;
  }
  return baseRateSgd;
};

const formatCurrencyAmount = (amount: number, currency: string = "SGD", includeDecimals: boolean = false) => {
  const num = Number(amount) || 0;
  if (currency === "IDR") {
    return `IDR ${num.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  }
  if (currency === "USD") {
    return includeDecimals 
      ? `$${num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` 
      : `$${num.toLocaleString("en-US")}`;
  }
  return includeDecimals 
    ? `S$${num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` 
    : `S$${num.toLocaleString("en-US")}`;
};

interface InvoiceItem {
  name: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export default function FinanceLedgerPage() {
  const [finance, setFinance] = useState<any>({ mrr: 0, projectRevenue: 0, invoices: [], expenses: [] });
  const [clients, setClients] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);

  // Invoice Modal (Create / Edit)
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [editingInvoiceId, setEditingInvoiceId] = useState<string | null>(null);
  const [conversionSuggestion, setConversionSuggestion] = useState<{
    fromCurrency: string;
    toCurrency: string;
  } | null>(null);
  const [invoiceForm, setInvoiceForm] = useState({
    id: "",
    invoiceNumber: "",
    client: "",
    clientCompany: "",
    clientEmail: "",
    clientAddress: "",
    amount: 2688,
    type: "Creator Launch System",
    date: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    status: "Sent",
    currency: "SGD",
    items: [
      {
        name: "Creator Launch System",
        description: "2 Curated Creators, Campaign Planning, Content Coordination, Reporting",
        quantity: 1,
        rate: 2688,
        amount: 2688
      }
    ] as InvoiceItem[],
    notes: "Payment due within 14 days of invoice issuance. Remit to DBS Account 072-903821-4.",
    showPaymentDetails: true,
    paymentDetails: {
      beneficiary: DEFAULT_INVOICE_PAYMENT_DETAILS.beneficiary || "NOVAERA GLOBAL SYSTEMS PTE LTD",
      bankName: DEFAULT_INVOICE_PAYMENT_DETAILS.bankName || "DBS Bank Ltd Singapore",
      accountNo: DEFAULT_INVOICE_PAYMENT_DETAILS.accountNo || "072-903821-4",
      swiftBic: DEFAULT_INVOICE_PAYMENT_DETAILS.swiftBic || "DBSSSGSG",
      payNowUen: DEFAULT_INVOICE_PAYMENT_DETAILS.payNowUen || "202489211K"
    }
  });

  // Delete Invoice Modal State
  const [invoiceToDelete, setInvoiceToDelete] = useState<any | null>(null);

  // New Expense Modal
  const [newExpenseOpen, setNewExpenseOpen] = useState(false);
  const [newExpenseForm, setNewExpenseForm] = useState({
    category: "Software & SaaS",
    amount: 150,
    merchant: "",
    date: new Date().toISOString().split("T")[0]
  });

  useEffect(() => {
    setMounted(true);
    setFinance(dbStore.getFinanceData());
    setClients(dbStore.getClients());
  }, []);

  if (!mounted) return null;

  const refreshFinance = () => {
    setFinance(dbStore.getFinanceData());
  };

  // Open Create Invoice Modal
  const handleOpenCreateInvoice = () => {
    setEditingInvoiceId(null);
    setConversionSuggestion(null);
    setInvoiceForm({
      id: "",
      invoiceNumber: `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      client: "",
      clientCompany: "",
      clientEmail: "",
      clientAddress: "",
      amount: 2688,
      type: "Creator Launch System",
      date: new Date().toISOString().split("T")[0],
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      status: "Sent",
      currency: "SGD",
      items: [
        {
          name: "Creator Launch System",
          description: "2 Curated Creators, Campaign Planning, Content Coordination, Reporting",
          quantity: 1,
          rate: 2688,
          amount: 2688
        }
      ],
      notes: "Payment due within 14 days of invoice issuance. Remit to DBS Account 072-903821-4.",
      showPaymentDetails: true,
      paymentDetails: {
        beneficiary: DEFAULT_INVOICE_PAYMENT_DETAILS.beneficiary || "NOVAERA GLOBAL SYSTEMS PTE LTD",
        bankName: DEFAULT_INVOICE_PAYMENT_DETAILS.bankName || "DBS Bank Ltd Singapore",
        accountNo: DEFAULT_INVOICE_PAYMENT_DETAILS.accountNo || "072-903821-4",
        swiftBic: DEFAULT_INVOICE_PAYMENT_DETAILS.swiftBic || "DBSSSGSG",
        payNowUen: DEFAULT_INVOICE_PAYMENT_DETAILS.payNowUen || "202489211K"
      }
    });
    setInvoiceModalOpen(true);
  };

  // Open Edit Invoice Modal
  const handleOpenEditInvoice = (inv: any) => {
    setEditingInvoiceId(inv.id);
    setConversionSuggestion(null);
    const defaultItems: InvoiceItem[] = (inv.items && inv.items.length > 0)
      ? inv.items
      : [
          {
            name: inv.type || "Professional Services Retainer",
            description: "Full service deployment, execution management, and performance tracking.",
            quantity: 1,
            rate: Number(inv.amount) || 0,
            amount: Number(inv.amount) || 0
          }
        ];

    setInvoiceForm({
      id: inv.id,
      invoiceNumber: inv.invoiceNumber || inv.id,
      client: inv.client || "",
      clientCompany: inv.clientCompany || inv.client || "",
      clientEmail: inv.clientEmail || "",
      clientAddress: inv.clientAddress || "",
      amount: Number(inv.amount) || 0,
      type: inv.type || "Professional Services Retainer",
      date: inv.date || new Date().toISOString().split("T")[0],
      dueDate: inv.dueDate || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      status: inv.status || "Sent",
      currency: inv.currency || "SGD",
      items: defaultItems,
      notes: inv.notes || "Payment due within 14 days of invoice issuance. Remit to DBS Account 072-903821-4.",
      showPaymentDetails: inv.showPaymentDetails !== false,
      paymentDetails: {
        beneficiary: inv.paymentDetails?.beneficiary ?? DEFAULT_INVOICE_PAYMENT_DETAILS.beneficiary ?? "NOVAERA GLOBAL SYSTEMS PTE LTD",
        bankName: inv.paymentDetails?.bankName ?? DEFAULT_INVOICE_PAYMENT_DETAILS.bankName ?? "DBS Bank Ltd Singapore",
        accountNo: inv.paymentDetails?.accountNo ?? DEFAULT_INVOICE_PAYMENT_DETAILS.accountNo ?? "072-903821-4",
        swiftBic: inv.paymentDetails?.swiftBic ?? DEFAULT_INVOICE_PAYMENT_DETAILS.swiftBic ?? "DBSSSGSG",
        payNowUen: inv.paymentDetails?.payNowUen ?? DEFAULT_INVOICE_PAYMENT_DETAILS.payNowUen ?? "202489211K"
      }
    });
    setInvoiceModalOpen(true);
  };

  // Switch Currency in Invoice Form
  const handleCurrencyChange = (newCurrency: string) => {
    const oldCurrency = invoiceForm.currency;
    if (oldCurrency === newCurrency) return;

    const hasNonZeroRates = invoiceForm.items.some((it) => it.rate > 0);
    if (hasNonZeroRates) {
      setConversionSuggestion({ fromCurrency: oldCurrency, toCurrency: newCurrency });
    } else {
      setConversionSuggestion(null);
    }

    setInvoiceForm((prev) => ({
      ...prev,
      currency: newCurrency
    }));
  };

  // Convert Existing Line Item Amounts on Currency Switch
  const handleApplyConversion = () => {
    if (!conversionSuggestion) return;
    const { fromCurrency, toCurrency } = conversionSuggestion;

    let multiplier = 1;
    if (fromCurrency === "SGD" && toCurrency === "IDR") multiplier = DEFAULT_EXCHANGE_RATE_IDR_PER_SGD;
    else if (fromCurrency === "USD" && toCurrency === "IDR") multiplier = DEFAULT_EXCHANGE_RATE_IDR_PER_USD;
    else if (fromCurrency === "IDR" && toCurrency === "SGD") multiplier = 1 / DEFAULT_EXCHANGE_RATE_IDR_PER_SGD;
    else if (fromCurrency === "IDR" && toCurrency === "USD") multiplier = 1 / DEFAULT_EXCHANGE_RATE_IDR_PER_USD;
    else if (fromCurrency === "SGD" && toCurrency === "USD") multiplier = 0.75;
    else if (fromCurrency === "USD" && toCurrency === "SGD") multiplier = DEFAULT_EXCHANGE_RATE_SGD_PER_USD;

    const convertedItems = invoiceForm.items.map((it) => {
      let newRate = it.rate * multiplier;
      if (toCurrency === "IDR") {
        newRate = Math.round(newRate / 10000) * 10000;
      } else {
        newRate = Math.round(newRate);
      }
      return {
        ...it,
        rate: newRate,
        amount: it.quantity * newRate
      };
    });

    const newTotal = convertedItems.reduce((acc, it) => acc + it.amount, 0);

    setInvoiceForm((prev) => ({
      ...prev,
      items: convertedItems,
      amount: newTotal
    }));
    setConversionSuggestion(null);
  };

  // Save (Create or Update) Invoice
  const handleSaveInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invoiceForm.client && !invoiceForm.clientCompany) return;

    // Calculate total amount from line items
    const calculatedAmount = invoiceForm.items.reduce((acc, item) => acc + (Number(item.amount) || (Number(item.quantity || 1) * Number(item.rate || 0))), 0);
    const finalAmount = calculatedAmount > 0 ? calculatedAmount : Number(invoiceForm.amount);

    const primaryType = invoiceForm.items.length > 0 ? invoiceForm.items[0].name : invoiceForm.type;

    const payload = {
      invoiceNumber: invoiceForm.invoiceNumber,
      client: invoiceForm.client || invoiceForm.clientCompany,
      clientCompany: invoiceForm.clientCompany || invoiceForm.client,
      clientEmail: invoiceForm.clientEmail,
      clientAddress: invoiceForm.clientAddress,
      amount: finalAmount,
      type: primaryType,
      date: invoiceForm.date,
      dueDate: invoiceForm.dueDate,
      status: invoiceForm.status,
      currency: invoiceForm.currency || "SGD",
      items: invoiceForm.items,
      notes: invoiceForm.notes,
      showPaymentDetails: invoiceForm.showPaymentDetails,
      paymentDetails: invoiceForm.paymentDetails
    };

    if (editingInvoiceId) {
      dbStore.updateInvoice(editingInvoiceId, payload);
    } else {
      dbStore.saveInvoice(payload);
    }

    refreshFinance();
    setInvoiceModalOpen(false);
  };

  // Quick Toggle Paid / Sent Status
  const handleToggleStatus = (inv: any, e: React.MouseEvent) => {
    e.stopPropagation();
    const newStatus = inv.status === "Paid" ? "Sent" : "Paid";
    dbStore.updateInvoice(inv.id, { status: newStatus });
    refreshFinance();
  };

  // Confirm Delete Invoice
  const confirmDeleteInvoice = () => {
    if (!invoiceToDelete) return;
    dbStore.deleteInvoice(invoiceToDelete.id);
    refreshFinance();
    setInvoiceToDelete(null);
  };

  // Add Item Line
  const handleAddItem = (preset?: { name: string; desc?: string; description?: string; rate: number }) => {
    const isIdr = invoiceForm.currency === "IDR";
    const defaultRate = isIdr ? 10000000 : 1000;
    const newItem: InvoiceItem = preset
      ? {
          name: preset.name,
          description: preset.desc || preset.description || "",
          quantity: 1,
          rate: preset.rate,
          amount: preset.rate
        }
      : {
          name: "Custom Service System",
          description: "Tailored execution scope as agreed.",
          quantity: 1,
          rate: defaultRate,
          amount: defaultRate
        };

    const updatedItems = [...invoiceForm.items, newItem];
    const newTotal = updatedItems.reduce((acc, item) => acc + item.amount, 0);

    setInvoiceForm({
      ...invoiceForm,
      items: updatedItems,
      amount: newTotal
    });
  };

  // Update Item Line
  const handleUpdateItem = (index: number, field: keyof InvoiceItem, value: any) => {
    const updatedItems = [...invoiceForm.items];
    const current = { ...updatedItems[index], [field]: value };
    
    if (field === "quantity" || field === "rate") {
      const q = field === "quantity" ? Number(value) : current.quantity;
      const r = field === "rate" ? Number(value) : current.rate;
      current.amount = q * r;
    }

    updatedItems[index] = current;
    const newTotal = updatedItems.reduce((acc, item) => acc + item.amount, 0);

    setInvoiceForm({
      ...invoiceForm,
      items: updatedItems,
      amount: newTotal
    });
  };

  // Remove Item Line
  const handleRemoveItem = (index: number) => {
    if (invoiceForm.items.length <= 1) return;
    const updatedItems = invoiceForm.items.filter((_, i) => i !== index);
    const newTotal = updatedItems.reduce((acc, item) => acc + item.amount, 0);
    setInvoiceForm({
      ...invoiceForm,
      items: updatedItems,
      amount: newTotal
    });
  };

  // Expense Handlers
  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExpenseForm.merchant || !newExpenseForm.amount) return;

    dbStore.saveExpense({
      category: newExpenseForm.category,
      amount: Number(newExpenseForm.amount),
      merchant: newExpenseForm.merchant,
      date: newExpenseForm.date
    });

    refreshFinance();
    setNewExpenseOpen(false);
    setNewExpenseForm({
      category: "Software & SaaS",
      amount: 150,
      merchant: "",
      date: new Date().toISOString().split("T")[0]
    });
  };

  const convertToSgd = (amt: number, curr: string) => {
    if (curr === "IDR") return amt / DEFAULT_EXCHANGE_RATE_IDR_PER_SGD;
    if (curr === "USD") return amt * DEFAULT_EXCHANGE_RATE_SGD_PER_USD;
    return amt;
  };

  const totalInvoiced = finance.invoices.reduce((acc: number, curr: any) => acc + convertToSgd(Number(curr.amount || 0), curr.currency || "SGD"), 0);
  const totalPaid = finance.invoices.filter((i: any) => i.status === "Paid").reduce((acc: number, curr: any) => acc + convertToSgd(Number(curr.amount || 0), curr.currency || "SGD"), 0);
  const totalExpenses = finance.expenses.reduce((acc: number, curr: any) => acc + Number(curr.amount || 0), 0);
  const netProfit = totalPaid - totalExpenses;

  return (
    <div className="space-y-10">
      
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-black">Finance Ledger</h1>
          <p className="text-xs text-zinc-500 font-mono mt-1 uppercase">EXECUTIVE INVOICING &amp; REVENUE LEDGER</p>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={handleOpenCreateInvoice}
            className="grow sm:grow-0 bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-6 rounded-none cursor-pointer flex items-center justify-center gap-2 border-0 transition-colors"
          >
            <Plus size={14} className="text-coral" />
            <span>GENERATE INVOICE</span>
          </button>
          
          <button
            onClick={() => setNewExpenseOpen(true)}
            className="grow sm:grow-0 bg-zinc-900 hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-6 rounded-none cursor-pointer flex items-center justify-center gap-2 border-0 transition-colors"
          >
            <Plus size={14} className="text-coral" />
            <span>LOG EXPENSE</span>
          </button>
        </div>
      </div>

      {/* Finance Overview scorecards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-left">
        <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between shadow-xs">
          <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-bold">Total Invoiced</span>
          <div className="mt-4">
            <div className="font-display font-black text-2xl sm:text-3xl text-black">SGD {totalInvoiced.toLocaleString()}</div>
            <span className="text-[9px] text-zinc-400 font-mono mt-1 block">Accumulated billing pipeline</span>
          </div>
        </div>

        <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between shadow-xs">
          <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-bold">Collected Cash</span>
          <div className="mt-4">
            <div className="font-display font-black text-2xl sm:text-3xl text-emerald-600">SGD {totalPaid.toLocaleString()}</div>
            <span className="text-[9px] text-emerald-500 font-mono mt-1 block">Reconciled &amp; received payments</span>
          </div>
        </div>

        <div className="bg-white border border-zinc-200/80 p-6 flex flex-col justify-between shadow-xs">
          <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest font-bold">Total Expenses</span>
          <div className="mt-4">
            <div className="font-display font-black text-2xl sm:text-3xl text-red-500">SGD {totalExpenses.toLocaleString()}</div>
            <span className="text-[9px] text-red-400 font-mono mt-1 block">Ad platforms &amp; contractor fees</span>
          </div>
        </div>

        <div className="bg-white border border-coral/30 p-6 flex flex-col justify-between shadow-xs">
          <span className="font-mono text-[9px] text-zinc-450 uppercase tracking-widest font-bold">Net Profit</span>
          <div className="mt-4">
            <div className="font-display font-black text-2xl sm:text-3xl text-coral">SGD {netProfit.toLocaleString()}</div>
            <span className="text-[9px] text-coral font-mono mt-1 block">Net cash operating coordinates</span>
          </div>
        </div>
      </div>

      {/* Main ledger list split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        
        {/* Invoices panel */}
        <div className="lg:col-span-8 bg-white border border-zinc-200/80 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-zinc-100 pb-4">
            <div>
              <h3 className="font-display font-bold text-base text-black">Invoices Registry</h3>
              <p className="text-[10px] text-zinc-450 font-mono uppercase mt-0.5">Billing logs, printable templates &amp; execution states</p>
            </div>
            <button
              onClick={handleOpenCreateInvoice}
              className="text-xs font-mono text-zinc-600 hover:text-coral flex items-center gap-1.5 cursor-pointer uppercase transition-colors"
            >
              <Plus size={13} />
              <span>New Invoice</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs border-collapse">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 font-mono text-[9px] text-zinc-400 uppercase tracking-wider">
                  <th className="p-3">Invoice #</th>
                  <th className="p-3">Client Entity</th>
                  <th className="p-3">System / Scope</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {finance.invoices.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-zinc-400 font-mono text-xs">
                      No invoices recorded yet. Click &ldquo;GENERATE INVOICE&rdquo; to draft your first invoice.
                    </td>
                  </tr>
                ) : (
                  finance.invoices.map((inv: any) => {
                    const invNumber = inv.invoiceNumber || inv.id;
                    const isPaid = inv.status === "Paid";
                    return (
                      <tr 
                        key={inv.id} 
                        className="border-b border-zinc-50 hover:bg-zinc-50/50 transition-colors"
                      >
                        <td className="p-3 font-mono font-bold text-black whitespace-nowrap">
                          {invNumber}
                        </td>
                        <td className="p-3">
                          <div className="font-bold text-zinc-900 font-display">{inv.clientCompany || inv.client}</div>
                          {inv.client && inv.clientCompany && inv.client !== inv.clientCompany && (
                            <div className="text-[10px] text-zinc-400 font-mono">{inv.client}</div>
                          )}
                        </td>
                        <td className="p-3 text-zinc-500 font-mono truncate max-w-[140px]" title={inv.type}>
                          {inv.type}
                        </td>
                        <td className="p-3 font-mono font-bold text-black whitespace-nowrap">
                          {inv.currency || "SGD"} {Number(inv.amount || 0).toLocaleString()}
                        </td>
                        <td className="p-3 text-zinc-500 font-mono text-[11px] whitespace-nowrap">
                          {new Date(inv.date).toLocaleDateString()}
                        </td>
                        <td className="p-3">
                          <button
                            type="button"
                            onClick={(e) => handleToggleStatus(inv, e)}
                            title="Click to toggle Paid/Sent status"
                            className={`font-mono text-[9px] px-2 py-0.5 uppercase font-bold border cursor-pointer transition-all ${
                              isPaid 
                                ? "bg-emerald-50 border-emerald-300 text-emerald-600 hover:bg-emerald-100" 
                                : "bg-amber-50 border-amber-300 text-amber-600 hover:bg-amber-100"
                            }`}
                          >
                            {inv.status}
                          </button>
                        </td>
                        <td className="p-3 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-1.5">
                            {/* Print / Download PDF */}
                            <button
                              type="button"
                              onClick={() => window.open(`/admin/finance/invoice/print?id=${encodeURIComponent(inv.id)}&autoprint=true`, "_blank")}
                              className="p-1.5 text-zinc-500 hover:text-black hover:bg-zinc-100 transition-colors cursor-pointer"
                              title="Print / Download PDF"
                            >
                              <Printer size={13} />
                            </button>

                            {/* Edit Invoice */}
                            <button
                              type="button"
                              onClick={() => handleOpenEditInvoice(inv)}
                              className="p-1.5 text-zinc-500 hover:text-black hover:bg-zinc-100 transition-colors cursor-pointer"
                              title="Edit Invoice"
                            >
                              <Edit2 size={13} />
                            </button>

                            {/* Delete Invoice */}
                            <button
                              type="button"
                              onClick={() => setInvoiceToDelete(inv)}
                              className="p-1.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                              title="Delete Invoice"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Expenses panel */}
        <div className="lg:col-span-4 bg-white border border-zinc-200/80 p-6 space-y-6">
          <div className="flex justify-between items-center border-b border-zinc-100 pb-4">
            <div>
              <h3 className="font-display font-bold text-base text-black">Operating Expenses</h3>
              <p className="text-[10px] text-zinc-450 font-mono uppercase mt-0.5">Disbursed transaction nodes</p>
            </div>
            <button
              onClick={() => setNewExpenseOpen(true)}
              className="text-xs font-mono text-zinc-600 hover:text-coral flex items-center gap-1 cursor-pointer uppercase transition-colors"
            >
              <Plus size={13} />
              <span>Log</span>
            </button>
          </div>

          <div className="space-y-4">
            {finance.expenses.length === 0 ? (
              <div className="p-6 text-center text-zinc-400 font-mono text-xs">
                No disbursements recorded.
              </div>
            ) : (
              finance.expenses.map((exp: any) => (
                <div key={exp.id} className="flex justify-between items-center border-b border-zinc-50 pb-3 last:border-0 last:pb-0">
                  <div className="space-y-0.5 text-left">
                    <div className="text-xs font-bold text-black font-display">{exp.merchant}</div>
                    <div className="text-[10px] text-zinc-400 font-mono uppercase">{exp.category}</div>
                  </div>
                  <div className="text-right space-y-0.5 font-mono">
                    <div className="text-xs font-bold text-red-500">-SGD {exp.amount}</div>
                    <div className="text-[9px] text-zinc-400">{new Date(exp.date).toLocaleDateString()}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* CREATE / EDIT INVOICE MODAL */}
      {invoiceModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs overflow-y-auto">
          <form 
            onSubmit={handleSaveInvoice} 
            className="bg-white border border-zinc-200 shadow-2xl max-w-3xl w-full p-6 sm:p-8 relative text-left space-y-6 my-8 max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setInvoiceModalOpen(false)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Modal Header */}
            <div className="border-b border-zinc-150 pb-4">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">
                {editingInvoiceId ? "UPDATE RECORD" : "OFFICIAL TEMPLATE"}
              </span>
              <h3 className="font-display font-black text-2xl text-black mt-1">
                {editingInvoiceId ? "Edit Invoice Details" : "Generate NOVAERA Tax Invoice"}
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5 font-sans">
                Build an executive invoice linked to NOVAERA systems. Print or download as PDF.
              </p>
            </div>

            {/* Client & Meta Coordinates */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                <div>
                  <label className="block text-zinc-500 uppercase text-[9px] mb-1 font-bold">Invoice Number *</label>
                  <input
                    type="text"
                    required
                    value={invoiceForm.invoiceNumber}
                    onChange={(e) => setInvoiceForm({ ...invoiceForm, invoiceNumber: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-mono focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-zinc-500 uppercase text-[9px] mb-1 font-bold">Issue Date *</label>
                  <input
                    type="date"
                    required
                    value={invoiceForm.date}
                    onChange={(e) => setInvoiceForm({ ...invoiceForm, date: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-zinc-500 uppercase text-[9px] mb-1 font-bold">Due Date *</label>
                  <input
                    type="date"
                    required
                    value={invoiceForm.dueDate}
                    onChange={(e) => setInvoiceForm({ ...invoiceForm, dueDate: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              {/* Client Auto-select / Entry */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-zinc-500 uppercase text-[9px] font-bold">Client Company / Entity *</label>
                    {clients.length > 0 && (
                      <select
                        onChange={(e) => {
                          const found = clients.find(c => c.id === e.target.value);
                          if (found) {
                            setInvoiceForm({
                              ...invoiceForm,
                              client: found.name,
                              clientCompany: found.name,
                              clientEmail: found.email || ""
                            });
                          }
                        }}
                        className="text-[9px] font-mono text-zinc-500 bg-transparent border-none cursor-pointer underline focus:outline-none"
                      >
                        <option value="">Auto-fill from client...</option>
                        {clients.map(c => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    )}
                  </div>
                  <input
                    type="text"
                    required
                    value={invoiceForm.clientCompany}
                    onChange={(e) => setInvoiceForm({ ...invoiceForm, clientCompany: e.target.value, client: e.target.value })}
                    placeholder="e.g. Aura Bistro SG"
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-zinc-500 uppercase text-[9px] mb-1 font-bold">Client Email</label>
                  <input
                    type="email"
                    value={invoiceForm.clientEmail}
                    onChange={(e) => setInvoiceForm({ ...invoiceForm, clientEmail: e.target.value })}
                    placeholder="billing@client.com"
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 text-xs font-mono">
                <div className="sm:col-span-5">
                  <label className="block text-zinc-500 uppercase text-[9px] mb-1 font-bold">Billing Address</label>
                  <input
                    type="text"
                    value={invoiceForm.clientAddress}
                    onChange={(e) => setInvoiceForm({ ...invoiceForm, clientAddress: e.target.value })}
                    placeholder="e.g. 12 Orchard Road, Singapore"
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label className="block text-zinc-500 uppercase text-[9px] mb-1 font-bold">Billing Currency *</label>
                  <div className="grid grid-cols-3 gap-1 bg-zinc-100 p-1 border border-zinc-200">
                    {SUPPORTED_CURRENCIES.map((curr) => (
                      <button
                        key={curr.code}
                        type="button"
                        onClick={() => handleCurrencyChange(curr.code)}
                        className={`py-1.5 px-1 text-[10px] font-mono font-bold uppercase transition-all cursor-pointer text-center ${
                          invoiceForm.currency === curr.code
                            ? "bg-black text-white shadow-xs"
                            : "text-zinc-600 hover:text-black hover:bg-zinc-200/70"
                        }`}
                        title={curr.name}
                      >
                        {curr.code}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <label className="block text-zinc-500 uppercase text-[9px] mb-1 font-bold">Payment Status *</label>
                  <select
                    value={invoiceForm.status}
                    onChange={(e) => setInvoiceForm({ ...invoiceForm, status: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer"
                  >
                    <option value="Sent">Sent (Unpaid)</option>
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Quick Presets for NOVAERA Services */}
            <div className="space-y-2 pt-2 border-t border-zinc-150">
              <div className="flex justify-between items-center">
                <label className="block font-mono text-[9px] uppercase tracking-wider text-zinc-400 font-bold">
                  1-CLICK PRESETS (NOVAERA SERVICE SUITES):
                </label>
                <span className="font-mono text-[9px] text-zinc-400">
                  Calculated in <strong className="text-black">{invoiceForm.currency}</strong>
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {NOVAERA_SERVICES.map((s, idx) => {
                  const currentRate = getPresetRate(s.rate, invoiceForm.currency);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAddItem({ name: s.name, desc: s.desc, rate: currentRate })}
                      className="font-mono text-[10px] bg-zinc-50 hover:bg-black hover:text-white border border-zinc-200 py-1 px-2 transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <Plus size={10} />
                      <span>{s.name} ({invoiceForm.currency} {currentRate.toLocaleString()})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Line Items Table */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-600 font-bold">
                    INVOICE LINE ITEMS
                  </span>

                  {/* Currency Switcher Tabs */}
                  <div className="inline-flex items-center bg-zinc-100 p-0.5 border border-zinc-200">
                    {SUPPORTED_CURRENCIES.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => handleCurrencyChange(c.code)}
                        className={`px-2 py-0.5 text-[9px] font-mono uppercase font-bold transition-all cursor-pointer ${
                          invoiceForm.currency === c.code
                            ? "bg-black text-white shadow-xs"
                            : "text-zinc-500 hover:text-black"
                        }`}
                        title={`Switch invoice currency to ${c.name} (${c.code})`}
                      >
                        {c.code}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddItem()}
                  className="font-mono text-[10px] text-coral hover:underline flex items-center gap-1 cursor-pointer font-bold self-start sm:self-auto"
                >
                  <PlusCircle size={12} /> Add Custom Line
                </button>
              </div>

              {/* Optional Rate Conversion Notification */}
              {conversionSuggestion && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-amber-50 border border-amber-200 p-2.5 text-xs font-mono">
                  <div className="text-amber-900 text-[11px] flex items-center gap-1.5">
                    <span className="font-bold">Currency changed to {conversionSuggestion.toCurrency}.</span>
                    <span className="text-amber-700">
                      Convert existing line item rates automatically?
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleApplyConversion}
                      className="bg-amber-600 hover:bg-amber-700 text-white px-2.5 py-1 text-[10px] font-bold uppercase transition-colors cursor-pointer"
                    >
                      Convert Rates
                    </button>
                    <button
                      type="button"
                      onClick={() => setConversionSuggestion(null)}
                      className="text-amber-800 hover:text-black px-2 py-1 text-[10px] uppercase font-semibold cursor-pointer"
                    >
                      Keep Current Values
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {invoiceForm.items.map((item, idx) => (
                  <div key={idx} className="bg-zinc-50 border border-zinc-200 p-3 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
                      <div className="sm:col-span-5">
                        <label className="block font-mono text-[9px] text-zinc-400 uppercase mb-1">Service / System Title</label>
                        <input
                          type="text"
                          required
                          value={item.name}
                          onChange={(e) => handleUpdateItem(idx, "name", e.target.value)}
                          className="w-full bg-white border border-zinc-200 p-2 font-display font-bold text-xs focus:outline-none focus:border-black"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-mono text-[9px] text-zinc-400 uppercase mb-1">Qty</label>
                        <input
                          type="number"
                          min="1"
                          required
                          value={item.quantity}
                          onChange={(e) => handleUpdateItem(idx, "quantity", e.target.value)}
                          className="w-full bg-white border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-mono text-[9px] text-zinc-400 uppercase mb-1">
                          Rate ({invoiceForm.currency})
                        </label>
                        <input
                          type="number"
                          min="0"
                          required
                          value={item.rate}
                          onChange={(e) => handleUpdateItem(idx, "rate", e.target.value)}
                          className="w-full bg-white border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-mono text-[9px] text-zinc-400 uppercase mb-1">
                          Total ({invoiceForm.currency})
                        </label>
                        <div className="p-2 font-mono text-xs font-bold text-black bg-zinc-100 border border-zinc-200 text-right truncate">
                          {formatCurrencyAmount(item.quantity * item.rate, invoiceForm.currency)}
                        </div>
                      </div>
                      <div className="sm:col-span-1 flex items-end justify-end pb-1">
                        <button
                          type="button"
                          disabled={invoiceForm.items.length <= 1}
                          onClick={() => handleRemoveItem(idx)}
                          className="p-1.5 text-zinc-400 hover:text-red-600 disabled:opacity-20 cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[9px] text-zinc-400 uppercase mb-1">Scope Details / Deliverables Specification</label>
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => handleUpdateItem(idx, "description", e.target.value)}
                        placeholder="e.g. 2 Curated Creators, Campaign Planning, Content Coordination, Reporting"
                        className="w-full bg-white border border-zinc-200 p-2 text-xs font-sans focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Total Calculation Display */}
              <div className="flex justify-end pt-2">
                <div className="bg-zinc-100 p-4 border border-zinc-200 w-full sm:w-80 space-y-1 font-mono text-xs text-right">
                  <div className="text-zinc-500 text-[10px]">TOTAL INVOICE VALUE ({invoiceForm.currency})</div>
                  <div className="font-display font-black text-xl text-black">
                    {invoiceForm.currency} {invoiceForm.items.reduce((acc, it) => acc + (it.quantity * it.rate), 0).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Payment & Remittance Coordinates Section */}
            <div className="pt-3 border-t border-zinc-150 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-zinc-50 p-3 border border-zinc-200">
                <div>
                  <div className="font-mono text-[10px] uppercase font-bold text-zinc-800 flex items-center gap-2">
                    <span>WIRE &amp; FAST REMITTANCE COORDINATES</span>
                    <span className={`px-1.5 py-0.5 text-[9px] font-mono uppercase font-semibold ${
                      invoiceForm.showPaymentDetails 
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-300" 
                        : "bg-zinc-200 text-zinc-600"
                    }`}>
                      {invoiceForm.showPaymentDetails ? "Visible on Invoice" : "Hidden"}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Toggle to show or hide the bank remittance box on the printed invoice and PDF.
                  </p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <label className="flex items-center gap-2 cursor-pointer font-mono text-xs select-none">
                    <input
                      type="checkbox"
                      checked={invoiceForm.showPaymentDetails}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, showPaymentDetails: e.target.checked })}
                      className="w-4 h-4 accent-black cursor-pointer rounded-none"
                    />
                    <span className="font-semibold text-zinc-900 text-xs">
                      {invoiceForm.showPaymentDetails ? "Show Coordinates" : "Hide Coordinates"}
                    </span>
                  </label>
                </div>
              </div>

              {invoiceForm.showPaymentDetails ? (
                <div className="bg-zinc-50/60 border border-zinc-200 p-3.5 space-y-3">
                  <div className="flex justify-between items-center pb-1 border-b border-zinc-200">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-400 font-bold">
                      CUSTOMIZE RECIPIENT BANK &amp; WIRE DETAILS:
                    </span>
                    <button
                      type="button"
                      onClick={() => setInvoiceForm({
                        ...invoiceForm,
                        paymentDetails: {
                          beneficiary: DEFAULT_INVOICE_PAYMENT_DETAILS.beneficiary || "NOVAERA GLOBAL SYSTEMS PTE LTD",
                          bankName: DEFAULT_INVOICE_PAYMENT_DETAILS.bankName || "DBS Bank Ltd Singapore",
                          accountNo: DEFAULT_INVOICE_PAYMENT_DETAILS.accountNo || "072-903821-4",
                          swiftBic: DEFAULT_INVOICE_PAYMENT_DETAILS.swiftBic || "DBSSSGSG",
                          payNowUen: DEFAULT_INVOICE_PAYMENT_DETAILS.payNowUen || "202489211K"
                        }
                      })}
                      className="font-mono text-[10px] text-zinc-500 hover:text-black flex items-center gap-1 cursor-pointer transition-colors"
                      title="Reset coordinates to standard NOVAERA Singapore DBS account"
                    >
                      <RotateCcw size={10} /> Reset Defaults
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                    <div className="sm:col-span-2">
                      <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">Beneficiary Name</label>
                      <input
                        type="text"
                        value={invoiceForm.paymentDetails.beneficiary || ""}
                        onChange={(e) => setInvoiceForm({
                          ...invoiceForm,
                          paymentDetails: { ...invoiceForm.paymentDetails, beneficiary: e.target.value }
                        })}
                        placeholder="e.g. NOVAERA GLOBAL SYSTEMS PTE LTD"
                        className="w-full bg-white border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">Bank Name</label>
                      <input
                        type="text"
                        value={invoiceForm.paymentDetails.bankName || ""}
                        onChange={(e) => setInvoiceForm({
                          ...invoiceForm,
                          paymentDetails: { ...invoiceForm.paymentDetails, bankName: e.target.value }
                        })}
                        placeholder="e.g. DBS Bank Ltd Singapore"
                        className="w-full bg-white border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">Account Number</label>
                      <input
                        type="text"
                        value={invoiceForm.paymentDetails.accountNo || ""}
                        onChange={(e) => setInvoiceForm({
                          ...invoiceForm,
                          paymentDetails: { ...invoiceForm.paymentDetails, accountNo: e.target.value }
                        })}
                        placeholder="e.g. 072-903821-4"
                        className="w-full bg-white border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">SWIFT / BIC Code</label>
                      <input
                        type="text"
                        value={invoiceForm.paymentDetails.swiftBic || ""}
                        onChange={(e) => setInvoiceForm({
                          ...invoiceForm,
                          paymentDetails: { ...invoiceForm.paymentDetails, swiftBic: e.target.value }
                        })}
                        placeholder="e.g. DBSSSGSG"
                        className="w-full bg-white border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">PayNow UEN / Handle</label>
                      <input
                        type="text"
                        value={invoiceForm.paymentDetails.payNowUen || ""}
                        onChange={(e) => setInvoiceForm({
                          ...invoiceForm,
                          paymentDetails: { ...invoiceForm.paymentDetails, payNowUen: e.target.value }
                        })}
                        placeholder="e.g. 202489211K"
                        className="w-full bg-white border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-amber-50 border border-amber-200/60 text-[11px] text-amber-800 font-sans flex items-center gap-2">
                  <EyeOff size={14} className="text-amber-600 shrink-0" />
                  <span>Wire &amp; Fast Remittance Coordinates will be hidden on the printable invoice and PDF export.</span>
                </div>
              )}
            </div>

            {/* Remittance / Internal Notes */}
            <div className="space-y-1.5 pt-2 border-t border-zinc-150">
              <label className="block font-mono text-[9px] uppercase text-zinc-400 font-bold">
                Payment Instructions / Notes:
              </label>
              <textarea
                rows={2}
                value={invoiceForm.notes}
                onChange={(e) => setInvoiceForm({ ...invoiceForm, notes: e.target.value })}
                className="w-full bg-zinc-50 border border-zinc-200 p-2.5 text-xs font-sans focus:outline-none focus:border-black"
              />
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-zinc-150 flex flex-col sm:flex-row justify-between items-center gap-3">
              <button
                type="button"
                onClick={() => setInvoiceModalOpen(false)}
                className="w-full sm:w-auto px-5 py-3 font-mono text-xs uppercase text-zinc-600 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-8 rounded-none cursor-pointer border-0 transition-colors"
                >
                  {editingInvoiceId ? "SAVE INVOICE CHANGES" : "GENERATE & SAVE INVOICE"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* DELETE INVOICE CONFIRMATION MODAL */}
      {invoiceToDelete && (
        <div className="fixed inset-0 bg-black/60 z-[250] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border border-zinc-200 shadow-2xl max-w-md w-full p-6 text-left space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shrink-0">
                <AlertTriangle size={20} />
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-zinc-900">Delete Invoice Record</h3>
                <p className="font-mono text-[10px] text-zinc-400">IRREVERSIBLE ACTION</p>
              </div>
            </div>

            <p className="font-sans text-xs text-zinc-600 leading-relaxed">
              Are you sure you want to permanently delete invoice <strong className="text-zinc-900">{invoiceToDelete.invoiceNumber || invoiceToDelete.id}</strong> for <strong className="text-zinc-900">{invoiceToDelete.clientCompany || invoiceToDelete.client}</strong>? This will remove the transaction from your finance ledger and records.
            </p>

            <div className="flex justify-end gap-3 pt-4 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => setInvoiceToDelete(null)}
                className="px-4 py-2 font-mono text-xs uppercase text-zinc-600 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteInvoice}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-mono text-xs uppercase font-bold tracking-wider transition-colors cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NEW EXPENSE MODAL */}
      {newExpenseOpen && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <form onSubmit={handleCreateExpense} className="bg-white border border-zinc-200 shadow-2xl max-w-lg w-full p-6 sm:p-8 relative text-left space-y-4">
            <button
              type="button"
              onClick={() => setNewExpenseOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="border-b border-zinc-100 pb-3">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">DISBURSEMENT LOG</span>
              <h3 className="font-display font-extrabold text-xl text-black mt-1">Log Operating Expense</h3>
              <p className="text-xs text-zinc-500 mt-0.5 font-sans">Reconcile payments made to contractors or ad systems.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1 font-bold">Merchant / Recipient Name *</label>
                <input
                  type="text"
                  required
                  value={newExpenseForm.merchant}
                  onChange={(e) => setNewExpenseForm({ ...newExpenseForm, merchant: e.target.value })}
                  placeholder="e.g. Meta Ads Platform"
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1 font-bold">Expense Category *</label>
                <select
                  value={newExpenseForm.category}
                  onChange={(e) => setNewExpenseForm({ ...newExpenseForm, category: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="Advertising">Paid Media Advertising</option>
                  <option value="Software & SaaS">Software &amp; SaaS</option>
                  <option value="Contractors">Contractor Labor</option>
                  <option value="Office & Admin">Office &amp; Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1 font-bold">Expense Amount (SGD) *</label>
                <input
                  type="number"
                  required
                  value={newExpenseForm.amount}
                  onChange={(e) => setNewExpenseForm({ ...newExpenseForm, amount: Number(e.target.value) })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-zinc-450 uppercase text-[9px] mb-1 font-bold">Expense Date *</label>
                <input
                  type="date"
                  required
                  value={newExpenseForm.date}
                  onChange={(e) => setNewExpenseForm({ ...newExpenseForm, date: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-7 rounded-none cursor-pointer border-0 shadow-sm transition-colors"
              >
                RECORD EXPENSE DISBURSEMENT
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
