"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { 
  Printer, 
  ArrowLeft, 
  Download, 
  Check, 
  Shield, 
  FileText,
  Eye,
  EyeOff,
  Edit2,
  X,
  RotateCcw,
  Maximize2
} from "lucide-react";
import { dbStore } from "@/lib/db";
import { DEFAULT_INVOICE_PAYMENT_DETAILS } from "@/lib/types";

function PrintInvoiceContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const invoiceId = searchParams.get("id") || "";
  const autoPrint = searchParams.get("autoprint");

  const [invoice, setInvoice] = useState<any | null>(null);
  const [loaded, setLoaded] = useState(false);

  // Layout Fit Mode: true = compact 1-page fit (prevents slicing & overflow), false = standard flow
  const [fitSinglePage, setFitSinglePage] = useState<boolean>(true);

  // Payment Remittance State
  const [showPaymentDetails, setShowPaymentDetails] = useState<boolean>(true);
  const [paymentDetails, setPaymentDetails] = useState({
    beneficiary: DEFAULT_INVOICE_PAYMENT_DETAILS.beneficiary || "NOVAERA GLOBAL SYSTEMS PTE LTD",
    bankName: DEFAULT_INVOICE_PAYMENT_DETAILS.bankName || "DBS Bank Ltd Singapore",
    accountNo: DEFAULT_INVOICE_PAYMENT_DETAILS.accountNo || "072-903821-4",
    swiftBic: DEFAULT_INVOICE_PAYMENT_DETAILS.swiftBic || "DBSSSGSG",
    payNowUen: DEFAULT_INVOICE_PAYMENT_DETAILS.payNowUen || "202489211K"
  });

  // Edit Coordinates Modal State
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    beneficiary: "",
    bankName: "",
    accountNo: "",
    swiftBic: "",
    payNowUen: "",
    showPaymentDetails: true
  });

  useEffect(() => {
    if (invoiceId) {
      const inv = dbStore.getInvoiceById(invoiceId);
      const targetInv = inv || dbStore.getFinanceData().invoices?.find((i: any) => i.id === invoiceId || i.invoiceNumber === invoiceId) || null;
      if (targetInv) {
        setInvoice(targetInv);
        setShowPaymentDetails(targetInv.showPaymentDetails !== false);
        setPaymentDetails({
          beneficiary: targetInv.paymentDetails?.beneficiary ?? DEFAULT_INVOICE_PAYMENT_DETAILS.beneficiary ?? "NOVAERA GLOBAL SYSTEMS PTE LTD",
          bankName: targetInv.paymentDetails?.bankName ?? DEFAULT_INVOICE_PAYMENT_DETAILS.bankName ?? "DBS Bank Ltd Singapore",
          accountNo: targetInv.paymentDetails?.accountNo ?? DEFAULT_INVOICE_PAYMENT_DETAILS.accountNo ?? "072-903821-4",
          swiftBic: targetInv.paymentDetails?.swiftBic ?? DEFAULT_INVOICE_PAYMENT_DETAILS.swiftBic ?? "DBSSSGSG",
          payNowUen: targetInv.paymentDetails?.payNowUen ?? DEFAULT_INVOICE_PAYMENT_DETAILS.payNowUen ?? "202489211K"
        });
      }
    }
    setLoaded(true);
  }, [invoiceId]);

  const handleTogglePaymentDetails = () => {
    const nextVal = !showPaymentDetails;
    setShowPaymentDetails(nextVal);
    if (invoice?.id) {
      dbStore.updateInvoice(invoice.id, { showPaymentDetails: nextVal });
    }
  };

  const handleOpenEditCoords = () => {
    setEditForm({
      beneficiary: paymentDetails.beneficiary,
      bankName: paymentDetails.bankName,
      accountNo: paymentDetails.accountNo,
      swiftBic: paymentDetails.swiftBic,
      payNowUen: paymentDetails.payNowUen,
      showPaymentDetails: showPaymentDetails
    });
    setEditModalOpen(true);
  };

  const handleSaveCoords = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedDetails = {
      beneficiary: editForm.beneficiary,
      bankName: editForm.bankName,
      accountNo: editForm.accountNo,
      swiftBic: editForm.swiftBic,
      payNowUen: editForm.payNowUen
    };
    setPaymentDetails(updatedDetails);
    setShowPaymentDetails(editForm.showPaymentDetails);

    if (invoice?.id) {
      dbStore.updateInvoice(invoice.id, {
        showPaymentDetails: editForm.showPaymentDetails,
        paymentDetails: updatedDetails
      });
      setInvoice((prev: any) => prev ? {
        ...prev,
        showPaymentDetails: editForm.showPaymentDetails,
        paymentDetails: updatedDetails
      } : prev);
    }
    setEditModalOpen(false);
  };

  const handleQuickChangeCurrency = (newCurr: string) => {
    if (!invoice?.id || (invoice.currency || "SGD") === newCurr) return;
    dbStore.updateInvoice(invoice.id, { currency: newCurr });
    setInvoice((prev: any) => prev ? { ...prev, currency: newCurr } : prev);
  };

  useEffect(() => {
    if (loaded && invoice && autoPrint === "true") {
      const timer = setTimeout(() => {
        window.print();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [loaded, invoice, autoPrint]);

  if (!loaded) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center font-mono text-xs text-zinc-400">
        Loading invoice document...
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center font-mono text-xs text-zinc-400 p-6 space-y-4 text-center">
        <div className="text-coral text-lg font-bold">Invoice Not Found</div>
        <p className="max-w-md text-zinc-500">
          The requested invoice identifier &ldquo;{invoiceId}&rdquo; was not found in the NOVAERA finance ledger.
        </p>
        <button
          onClick={() => router.push("/admin/finance")}
          className="bg-white text-black font-bold uppercase text-[11px] px-5 py-2.5 hover:bg-zinc-200 transition-colors"
        >
          Return to Finance Ledger
        </button>
      </div>
    );
  }

  const invoiceNumber = invoice.invoiceNumber || invoice.id || `INV-${new Date().getFullYear()}-001`;
  const invoiceDate = invoice.date ? new Date(invoice.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const dueDate = invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "Due Upon Receipt";
  const currency = invoice.currency || "SGD";
  const status = invoice.status || "Sent";

  const getCurrencyPrefix = (curr: string) => {
    if (curr === "IDR") return "IDR ";
    if (curr === "USD") return "$";
    return "S$";
  };

  const formatPrintAmount = (amount: number, curr: string, showDecimals: boolean = false) => {
    const num = Number(amount) || 0;
    if (curr === "IDR") {
      return num.toLocaleString("en-US", { maximumFractionDigits: 0 });
    }
    if (showDecimals) {
      return num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return num.toLocaleString("en-US");
  };

  // Line items
  const items = (invoice.items && invoice.items.length > 0)
    ? invoice.items
    : [
        {
          name: invoice.type || "Growth & Creative Systems Retainer",
          description: "Full service deployment, execution management, and performance tracking.",
          quantity: 1,
          rate: Number(invoice.amount) || 0,
          amount: Number(invoice.amount) || 0
        }
      ];

  const subtotal = items.reduce((acc: number, item: any) => acc + (Number(item.amount) || (Number(item.quantity || 1) * Number(item.rate || 0))), 0);
  const totalAmount = invoice.amount ? Number(invoice.amount) : subtotal;

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 py-8 px-4 sm:px-6 print:p-0 print:bg-white print:text-black">
      {/* Top Floating Control Bar - Hidden on Print */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden bg-zinc-900 text-white p-4 border border-zinc-800 shadow-xl">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/admin/finance")}
            className="flex items-center gap-1.5 font-mono text-xs text-zinc-400 hover:text-white uppercase transition-colors"
          >
            <ArrowLeft size={14} /> Back to Ledger
          </button>
          <span className="text-zinc-700">|</span>
          <span className="font-mono text-xs text-zinc-300 font-semibold">{invoiceNumber}</span>
          <span className={`px-2 py-0.5 text-[10px] font-mono uppercase font-bold tracking-wider ${
            status.toLowerCase() === "paid" 
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40" 
              : status.toLowerCase() === "overdue"
              ? "bg-red-500/20 text-red-400 border border-red-500/40"
              : "bg-coral/20 text-coral border border-coral/40"
          }`}>
            {status}
          </span>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          {/* Quick Currency Switcher */}
          <div className="flex items-center bg-zinc-800 p-0.5 border border-zinc-700">
            {["SGD", "USD", "IDR"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => handleQuickChangeCurrency(c)}
                className={`px-2 py-1 text-[10px] font-mono uppercase font-bold transition-all cursor-pointer ${
                  currency === c
                    ? "bg-coral text-white shadow-xs"
                    : "text-zinc-400 hover:text-white"
                }`}
                title={`Switch billing currency to ${c}`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Quick Toggle Coordinates */}
          <button
            onClick={handleTogglePaymentDetails}
            className={`flex items-center gap-1.5 font-mono text-xs uppercase px-3 py-2 border transition-colors cursor-pointer ${
              showPaymentDetails 
                ? "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700" 
                : "bg-amber-950/40 hover:bg-amber-900/40 text-amber-300 border-amber-700/50"
            }`}
            title={showPaymentDetails ? "Click to hide bank details from invoice" : "Click to show bank details on invoice"}
          >
            {showPaymentDetails ? <Eye size={14} className="text-emerald-400" /> : <EyeOff size={14} className="text-amber-400" />}
            <span>Bank Coordinates: {showPaymentDetails ? "Shown" : "Hidden"}</span>
          </button>

          {/* Edit Coordinates */}
          <button
            onClick={handleOpenEditCoords}
            className="flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-mono text-xs uppercase px-3 py-2 border border-zinc-700 transition-colors cursor-pointer"
            title="Edit bank remittance details"
          >
            <Edit2 size={14} /> Edit Bank Info
          </button>

          {/* Layout Fit Mode Toggle */}
          <button
            onClick={() => setFitSinglePage(!fitSinglePage)}
            className={`flex items-center gap-1.5 font-mono text-xs uppercase px-3 py-2 border transition-colors cursor-pointer ${
              fitSinglePage 
                ? "bg-zinc-800 hover:bg-zinc-700 text-emerald-400 border-zinc-700" 
                : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border-zinc-700"
            }`}
            title="Auto-adjust page size and scale to prevent awkward multi-page cropping"
          >
            <Maximize2 size={14} className={fitSinglePage ? "text-emerald-400" : "text-zinc-400"} />
            <span>Layout: {fitSinglePage ? "Auto 1-Page Fit" : "Natural Flow"}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-coral hover:bg-[#d85542] text-white font-mono text-xs uppercase font-bold px-4 py-2 transition-colors cursor-pointer"
          >
            <Printer size={14} /> Print / Download PDF
          </button>
        </div>
      </div>

      {/* INVOICE PAPER CONTAINER */}
      <main className={`max-w-4xl mx-auto bg-white border border-zinc-200 shadow-2xl p-8 sm:p-14 print:p-0 print:shadow-none print:border-none print:max-w-none print:w-full ${fitSinglePage ? "print-fit-single" : ""}`}>
        
        {/* Header Section */}
        <header className="flex flex-col sm:flex-row justify-between items-start gap-6 print:gap-3 border-b-2 border-black pb-8 print:pb-4 print-avoid-break">
          <div>
            <div className="font-display font-black text-2xl sm:text-3xl tracking-tighter text-black uppercase">
              NOVAERA<span className="text-coral">.</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 mt-1">
              Creative &amp; Growth Systems Agency
            </p>
            <div className="mt-4 print:mt-2 text-[11px] font-sans text-zinc-600 space-y-0.5 leading-relaxed">
              <p className="font-semibold text-zinc-900">NOVAERA Systems Directorate</p>
              <p>Marina Bay Financial Centre, Tower 1</p>
              <p>Singapore 018981</p>
              <p className="font-mono text-[10px] text-zinc-500 pt-1 print:pt-0.5">UEN: 202489211K • billing@novaera.agency</p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <div className="inline-block bg-black text-white font-mono text-[10px] uppercase font-bold px-3 py-1 tracking-widest mb-3 print:mb-1.5">
              OFFICIAL TAX INVOICE
            </div>
            <div className="font-mono text-lg sm:text-xl font-black text-black">
              {invoiceNumber}
            </div>
            <div className="mt-3 print:mt-1.5 text-xs font-mono space-y-1 text-zinc-600">
              <div>
                <span className="text-zinc-400 uppercase text-[10px]">Issue Date: </span>
                <span className="font-semibold text-black">{invoiceDate}</span>
              </div>
              <div>
                <span className="text-zinc-400 uppercase text-[10px]">Due Date: </span>
                <span className="font-semibold text-coral">{dueDate}</span>
              </div>
              <div>
                <span className="text-zinc-400 uppercase text-[10px]">Status: </span>
                <span className="font-bold text-black uppercase">{status}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Bill To & Remit Info */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-8 print:gap-4 py-8 print:py-4 border-b border-zinc-200 text-xs print-avoid-break">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block mb-2 font-bold">
              BILLED TO / CLIENT ENTITY:
            </span>
            <div className="font-display font-bold text-base text-black">
              {invoice.clientCompany || invoice.client || "Client Entity"}
            </div>
            {invoice.client && invoice.clientCompany && (
              <div className="text-zinc-700 font-medium text-xs mt-0.5">
                Attn: {invoice.client}
              </div>
            )}
            {invoice.clientEmail && (
              <div className="font-mono text-[11px] text-zinc-600 mt-1">
                {invoice.clientEmail}
              </div>
            )}
            {invoice.clientAddress && (
              <div className="text-zinc-600 text-[11px] mt-1 whitespace-pre-line leading-relaxed">
                {invoice.clientAddress}
              </div>
            )}
          </div>

          <div className="sm:text-right font-sans">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block mb-2 font-bold">
              PAYMENT SPECIFICATIONS:
            </span>
            <div className="text-xs text-zinc-700 space-y-1 leading-relaxed">
              <p><span className="font-mono text-[10px] text-zinc-400 uppercase">Billing Currency:</span> <strong className="font-mono text-black">{currency}</strong></p>
              <p><span className="font-mono text-[10px] text-zinc-400 uppercase">Payment Terms:</span> Net 14 Days</p>
              <p><span className="font-mono text-[10px] text-zinc-400 uppercase">Classification:</span> {invoice.type || "Professional Services"}</p>
            </div>
          </div>
        </section>

        {/* Line Items Table */}
        <section className="py-8 print:py-3.5">
          <table className="w-full text-left font-sans text-xs border-collapse">
            <thead>
              <tr className="border-b-2 border-black font-mono text-[9px] uppercase tracking-widest text-zinc-500 print:text-[8.5px]">
                <th className="py-3 px-2 w-10">#</th>
                <th className="py-3 px-2">Description &amp; System Scope</th>
                <th className="py-3 px-2 text-center w-16">Qty</th>
                <th className="py-3 px-2 text-right w-28">Rate ({currency})</th>
                <th className="py-3 px-2 text-right w-32">Amount ({currency})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {items.map((item: any, idx: number) => {
                const qty = Number(item.quantity) || 1;
                const rate = Number(item.rate) || Number(item.amount) || 0;
                const amt = Number(item.amount) || (qty * rate);
                return (
                  <tr key={idx} className="align-top print-avoid-break">
                    <td className="py-4 px-2 print:py-2 font-mono text-zinc-400 text-[11px]">
                      {String(idx + 1).padStart(2, "0")}
                    </td>
                    <td className="py-4 px-2 print:py-2">
                      <div className="font-bold text-zinc-950 font-display text-sm">
                        {item.name || item.description || "Service Deliverable"}
                      </div>
                      {item.description && item.name && (
                        <p className="text-zinc-600 text-[11px] mt-1 print:mt-0.5 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </td>
                    <td className="py-4 px-2 print:py-2 text-center font-mono text-zinc-700">
                      {qty}
                    </td>
                    <td className="py-4 px-2 print:py-2 text-right font-mono text-zinc-700">
                      {getCurrencyPrefix(currency)}{formatPrintAmount(rate, currency, currency !== "IDR")}
                    </td>
                    <td className="py-4 px-2 print:py-2 text-right font-mono font-bold text-black">
                      {getCurrencyPrefix(currency)}{formatPrintAmount(amt, currency, currency !== "IDR")}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Financial Calculation Block */}
          <div className="mt-6 pt-6 print:mt-3 print:pt-3 border-t-2 border-black flex justify-end print-avoid-break">
            <div className="w-full sm:w-72 space-y-2 print:space-y-1 text-xs font-mono">
              <div className="flex justify-between text-zinc-600">
                <span>SUBTOTAL:</span>
                <span>{getCurrencyPrefix(currency)}{formatPrintAmount(subtotal, currency, currency !== "IDR")}</span>
              </div>
              <div className="flex justify-between text-zinc-500 text-[11px]">
                <span>TAX / GST (0% Export / Scope):</span>
                <span>{currency === "IDR" ? "IDR 0" : "$0.00"}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-bold text-black pt-3 border-t border-zinc-200">
                <span className="font-mono text-xs uppercase tracking-wider">TOTAL AMOUNT DUE:</span>
                <span className="font-display text-lg text-coral">
                  {currency === "IDR"
                    ? `IDR ${formatPrintAmount(totalAmount, currency, false)}`
                    : `${currency} $${formatPrintAmount(totalAmount, currency, true)}`}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Remittance & Wire Instructions */}
        <section className="border-t border-zinc-200 pt-8 pb-4 print:pt-4 print:pb-2 text-xs font-sans print-avoid-break">
          {showPaymentDetails ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 print:gap-4 print-avoid-break">
              <div className="bg-zinc-50 border border-zinc-200/80 p-5 print:p-3 space-y-2 print-avoid-break">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold block">
                    WIRE &amp; FAST REMITTANCE COORDINATES
                  </span>
                  <button
                    onClick={handleOpenEditCoords}
                    className="print:hidden text-zinc-400 hover:text-coral transition-colors p-0.5"
                    title="Edit payment coordinates"
                  >
                    <Edit2 size={12} />
                  </button>
                </div>
                <div className="space-y-1 font-mono text-[11px] text-zinc-700">
                  {paymentDetails.beneficiary && (
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Beneficiary:</span>
                      <span className="font-bold text-black">{paymentDetails.beneficiary}</span>
                    </div>
                  )}
                  {paymentDetails.bankName && (
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Bank Name:</span>
                      <span className="text-black">{paymentDetails.bankName}</span>
                    </div>
                  )}
                  {paymentDetails.accountNo && (
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Account No ({currency}):</span>
                      <span className="font-bold text-black">{paymentDetails.accountNo}</span>
                    </div>
                  )}
                  {paymentDetails.swiftBic && (
                    <div className="flex justify-between">
                      <span className="text-zinc-400">SWIFT / BIC:</span>
                      <span className="text-black">{paymentDetails.swiftBic}</span>
                    </div>
                  )}
                  {paymentDetails.payNowUen && (
                    <div className="flex justify-between">
                      <span className="text-zinc-400">PayNow UEN:</span>
                      <span className="font-bold text-coral">{paymentDetails.payNowUen}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3 print:space-y-1.5 print-avoid-break">
                <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold block">
                  PAYMENT TERMS &amp; REMITTANCE NOTICE
                </span>
                <ul className="text-[11px] print:text-[10px] text-zinc-600 space-y-1.5 print:space-y-1 leading-relaxed">
                  <li>• Please indicate invoice number <strong className="text-black font-mono">{invoiceNumber}</strong> in your wire remittance reference.</li>
                  <li>• Remittances must arrive in full net amount without deduction of intermediary bank charges.</li>
                  <li>• Retainer systems commence production upon confirmation of received remittance.</li>
                </ul>
                {invoice.notes && (
                  <div className="mt-3 print:mt-2 bg-zinc-50 p-3 print:p-2.5 border-l-2 border-coral text-[11px] print:text-[10px] text-zinc-700 italic print-avoid-break leading-relaxed">
                    &ldquo;{invoice.notes}&rdquo;
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-zinc-50/60 border border-zinc-200/70 p-5 print:p-3 space-y-3 print:space-y-1.5 print-avoid-break">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold block">
                  PAYMENT TERMS &amp; REMITTANCE NOTICE
                </span>
                <button
                  onClick={handleTogglePaymentDetails}
                  className="print:hidden font-mono text-[10px] text-zinc-500 hover:text-black flex items-center gap-1 cursor-pointer transition-colors"
                  title="Show remittance coordinates"
                >
                  <Eye size={12} /> Show Bank Coordinates
                </button>
              </div>
              <ul className="text-[11px] print:text-[10px] text-zinc-600 space-y-1.5 print:space-y-1 leading-relaxed max-w-2xl">
                <li>• Please indicate invoice number <strong className="text-black font-mono">{invoiceNumber}</strong> in your remittance reference.</li>
                <li>• Remittances must arrive in full net amount without deduction of intermediary bank charges.</li>
                <li>• Retainer systems commence production upon confirmation of received remittance.</li>
              </ul>
              {invoice.notes && (
                <div className="mt-3 print:mt-2 bg-white p-3 print:p-2.5 border-l-2 border-coral text-[11px] print:text-[10px] text-zinc-700 italic print-avoid-break leading-relaxed">
                  &ldquo;{invoice.notes}&rdquo;
                </div>
              )}
            </div>
          )}
        </section>

        {/* Executive Directorate Sign-off Seal */}
        <section className="border-t border-zinc-200 mt-8 pt-8 print:mt-4 print:pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 print:gap-2 print-avoid-break">
          <div>
            <div className="font-mono text-[10px] uppercase text-zinc-400">AUTHORIZED EXECUTIVE ISSUANCE</div>
            <div className="font-display font-bold text-xs uppercase text-zinc-800 mt-1">NOVAERA Operations &amp; Finance Group</div>
            <div className="font-mono text-[9px] text-zinc-400 mt-0.5">Secure Transaction Reference • {invoice.id}</div>
          </div>

          <div className="border-b border-black w-48 text-center pb-1">
            <span className="font-mono text-[10px] text-zinc-500 uppercase">Directorate Sign-off</span>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-zinc-200 mt-10 pt-4 print:mt-4 print:pt-2 flex justify-between items-center text-[9px] print:text-[8px] font-mono text-zinc-400 print-avoid-break">
          <div>NOVAERA SECURE FINANCIAL ARCHITECTURE • MBFC TOWER 1, SINGAPORE</div>
          <div>CONFIDENTIAL &amp; PROPRIETARY</div>
        </footer>

      </main>

      {/* Edit Coordinates Modal (print:hidden) */}
      {editModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 print:hidden">
          <div className="bg-white border border-zinc-200 max-w-lg w-full p-6 space-y-4 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center border-b border-zinc-150 pb-3">
              <div>
                <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">
                  INVOICE REMITTANCE SETTINGS
                </span>
                <h3 className="font-display font-black text-lg text-black mt-0.5">
                  Edit Payment Coordinates
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="text-zinc-400 hover:text-black transition-colors p-1 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveCoords} className="space-y-4 text-xs font-mono">
              <div className="flex items-center justify-between p-3 bg-zinc-50 border border-zinc-200">
                <span className="font-bold text-zinc-800">Show Coordinates on Invoice</span>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editForm.showPaymentDetails}
                    onChange={(e) => setEditForm({ ...editForm, showPaymentDetails: e.target.checked })}
                    className="w-4 h-4 accent-black rounded-none cursor-pointer"
                  />
                  <span className="text-[11px] text-zinc-600">
                    {editForm.showPaymentDetails ? "Visible" : "Hidden"}
                  </span>
                </label>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">Beneficiary Name</label>
                  <input
                    type="text"
                    value={editForm.beneficiary}
                    onChange={(e) => setEditForm({ ...editForm, beneficiary: e.target.value })}
                    placeholder="e.g. NOVAERA GLOBAL SYSTEMS PTE LTD"
                    className="w-full bg-zinc-50 border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">Bank Name</label>
                    <input
                      type="text"
                      value={editForm.bankName}
                      onChange={(e) => setEditForm({ ...editForm, bankName: e.target.value })}
                      placeholder="e.g. DBS Bank Ltd Singapore"
                      className="w-full bg-zinc-50 border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">Account Number</label>
                    <input
                      type="text"
                      value={editForm.accountNo}
                      onChange={(e) => setEditForm({ ...editForm, accountNo: e.target.value })}
                      placeholder="e.g. 072-903821-4"
                      className="w-full bg-zinc-50 border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">SWIFT / BIC Code</label>
                    <input
                      type="text"
                      value={editForm.swiftBic}
                      onChange={(e) => setEditForm({ ...editForm, swiftBic: e.target.value })}
                      placeholder="e.g. DBSSSGSG"
                      className="w-full bg-zinc-50 border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1 font-bold">PayNow UEN</label>
                    <input
                      type="text"
                      value={editForm.payNowUen}
                      onChange={(e) => setEditForm({ ...editForm, payNowUen: e.target.value })}
                      placeholder="e.g. 202489211K"
                      className="w-full bg-zinc-50 border border-zinc-200 p-2 font-mono text-xs focus:outline-none focus:border-black"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-zinc-150">
                <button
                  type="button"
                  onClick={() => setEditForm({
                    beneficiary: DEFAULT_INVOICE_PAYMENT_DETAILS.beneficiary || "NOVAERA GLOBAL SYSTEMS PTE LTD",
                    bankName: DEFAULT_INVOICE_PAYMENT_DETAILS.bankName || "DBS Bank Ltd Singapore",
                    accountNo: DEFAULT_INVOICE_PAYMENT_DETAILS.accountNo || "072-903821-4",
                    swiftBic: DEFAULT_INVOICE_PAYMENT_DETAILS.swiftBic || "DBSSSGSG",
                    payNowUen: DEFAULT_INVOICE_PAYMENT_DETAILS.payNowUen || "202489211K",
                    showPaymentDetails: true
                  })}
                  className="font-mono text-[10px] text-zinc-500 hover:text-black flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw size={11} /> Reset Defaults
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditModalOpen(false)}
                    className="px-3 py-2 font-mono text-xs text-zinc-600 hover:bg-zinc-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-black hover:bg-coral text-white font-mono text-xs uppercase font-bold px-4 py-2 cursor-pointer transition-colors"
                  >
                    Apply &amp; Save
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DYNAMIC PRINT ENGINE STYLES - PREVENTS TEXT CROPPING & AUTO-ADJUSTS PAGE SIZE */}
      <style dangerouslySetInnerHTML={{ __html: `
        @page {
          size: auto;
          margin: 8mm 10mm;
        }
        @media print {
          html, body {
            background-color: #ffffff !important;
            color: #000000 !important;
            height: auto !important;
            min-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            overflow: visible !important;
          }
          main {
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
            height: auto !important;
            min-height: 0 !important;
            overflow: visible !important;
          }
          .print-avoid-break {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .print-fit-single {
            zoom: 0.94;
          }
          table {
            page-break-inside: auto;
          }
          tr {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
        }
      `}} />
    </div>
  );
}

export default function PrintInvoicePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center font-mono text-xs text-zinc-400">
        Loading printable invoice...
      </div>
    }>
      <PrintInvoiceContent />
    </Suspense>
  );
}
