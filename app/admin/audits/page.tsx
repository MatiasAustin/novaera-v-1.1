"use client";

import React, { useState, useEffect } from "react";
import { ClipboardList, AlertTriangle, ShieldCheck, Clock, Check, X, FileText, ChevronDown } from "lucide-react";
import { dbStore } from "../../../lib/db";

export default function AuditsRegistryPage() {
  const [audits, setAudits] = useState<any[]>([]);
  const [selectedAudit, setSelectedAudit] = useState<any | null>(null);

  useEffect(() => {
    setAudits(dbStore.getAudits());
  }, []);

  const refreshAudits = () => {
    setAudits(dbStore.getAudits());
  };

  const handleUpdateStatus = (auditId: string, status: string) => {
    dbStore.updateAudit(auditId, { status });
    refreshAudits();
    if (selectedAudit && selectedAudit.id === auditId) {
      setSelectedAudit(prev => ({ ...prev, status }));
    }
  };

  const handleSaveRecommendations = (auditId: string, recommendations: string) => {
    dbStore.updateAudit(auditId, { recommendations });
    refreshAudits();
  };

  return (
    <div className="space-y-10">
      
      {/* Top Header */}
      <div className="flex justify-between items-center text-left">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-black font-extrabold">Audit Registry</h1>
          <p className="text-xs text-zinc-500 font-mono mt-1 uppercase">DIAGNOSTIC scorecards LEDGER</p>
        </div>
      </div>

      {/* Grid listing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {audits.map((audit) => (
          <div
            key={audit.id}
            onClick={() => setSelectedAudit(audit)}
            className="bg-white border border-zinc-200/80 p-6 space-y-6 hover:border-coral duration-200 cursor-pointer shadow-xs"
          >
            <div className="flex justify-between items-start border-b border-zinc-50 pb-3">
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-coral uppercase font-bold tracking-wider">{audit.industry}</span>
                <h3 className="font-display font-bold text-base text-black leading-none">{audit.businessName || "Confidential"}</h3>
              </div>
              <span className={`font-mono text-[9px] px-2 py-0.5 uppercase font-bold border ${
                audit.status === "Scheduled" 
                  ? "bg-emerald-50 border-emerald-250 text-emerald-600" 
                  : "bg-zinc-50 border-zinc-200 text-zinc-550"
              }`}>
                {audit.status}
              </span>
            </div>

            <div className="space-y-3 font-sans text-xs text-zinc-650">
              <div>Bottleneck: <strong className="text-zinc-800 font-medium italic">"{audit.bottleneck}"</strong></div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-700 bg-zinc-50 p-2 border border-zinc-150">
                <Clock size={11} className="text-coral" />
                <span>{audit.dateLabel || "No slot selected"} @ {audit.timeSlot?.split(" (ST")[0] || "No time"}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-100 font-mono text-[10px] uppercase">
              <div>
                <span className="text-zinc-400 text-[8px] block">Overall Index</span>
                <span className="text-black font-semibold text-sm">{audit.overallScore || 50}%</span>
              </div>
              <div>
                <span className="text-zinc-400 text-[8px] block">Representative</span>
                <span className="text-black font-semibold truncate block">{audit.clientName}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AUDIT DETAILS EDIT MODAL */}
      {selectedAudit && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white border border-zinc-200 shadow-2xl max-w-xl w-full p-6 sm:p-8 relative text-left space-y-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedAudit(null)}
              className="absolute top-4 right-4 text-zinc-450 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="border-b border-zinc-100 pb-4">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">AUDIT REPORT CARD</span>
              <h3 className="font-display font-extrabold text-xl text-black mt-1">{selectedAudit.businessName}</h3>
              <p className="text-xs text-zinc-550 mt-0.5">Submitted by rep: {selectedAudit.clientName} ({selectedAudit.email})</p>
            </div>

            {/* Health Scores */}
            <div className="grid grid-cols-4 gap-3 text-center">
              <div className="bg-zinc-50 border border-zinc-150 p-2.5">
                <span className="font-display font-bold text-xl text-coral block">{selectedAudit.overallScore}%</span>
                <span className="font-mono text-[7px] text-zinc-500 uppercase tracking-wider block mt-1">Health Index</span>
              </div>
              <div className="bg-white border border-zinc-200 p-2.5">
                <span className="font-display font-bold text-lg text-black block">{selectedAudit.visibilityScore || 60}%</span>
                <span className="font-mono text-[7px] text-zinc-500 uppercase tracking-wider block mt-1">Visibility</span>
              </div>
              <div className="bg-white border border-zinc-200 p-2.5">
                <span className="font-display font-bold text-lg text-black block">{selectedAudit.acquisitionScore || 40}%</span>
                <span className="font-mono text-[7px] text-zinc-500 uppercase tracking-wider block mt-1">Acquisition</span>
              </div>
              <div className="bg-white border border-zinc-200 p-2.5">
                <span className="font-display font-bold text-lg text-black block">{selectedAudit.infrastructureScore || 35}%</span>
                <span className="font-mono text-[7px] text-zinc-500 uppercase tracking-wider block mt-1">Software</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <span className="font-mono text-[9px] text-zinc-400 uppercase block">Bottleneck parameter details:</span>
                <p className="text-xs text-zinc-700 bg-zinc-50 p-3 border border-zinc-150 font-sans leading-relaxed">
                  {selectedAudit.bottleneck}
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-[9px] text-zinc-400 uppercase block">Model Opportunity analysis:</span>
                <p className="text-xs text-zinc-700 bg-zinc-50 p-3 border border-zinc-150 font-sans leading-relaxed">
                  {selectedAudit.primaryOpportunity || "Uncoordinated visual systems."}
                </p>
              </div>
            </div>

            {/* Custom operational recommendations */}
            <div className="space-y-2.5 pt-4 border-t border-zinc-150">
              <label className="block font-mono text-[9px] text-zinc-800 uppercase font-black">Operator Recommendations</label>
              <textarea
                rows={3}
                defaultValue={selectedAudit.recommendations || ""}
                onBlur={(e) => handleSaveRecommendations(selectedAudit.id, e.target.value)}
                placeholder="Write specific operational fixes or blueprint recommendations here. Saves automatically on blur."
                className="w-full bg-zinc-50 border border-zinc-200 p-3 text-xs focus:outline-none focus:border-black font-sans leading-relaxed"
              />
            </div>

            {/* Status updates */}
            <div className="pt-4 border-t border-zinc-150">
              <label className="block font-mono text-[9px] uppercase text-zinc-450 mb-1.5">Update Audit Status:</label>
              <select
                value={selectedAudit.status}
                onChange={(e) => handleUpdateStatus(selectedAudit.id, e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 p-2.5 text-xs focus:outline-none focus:border-black font-sans cursor-pointer"
              >
                <option value="Pending Review">Pending Review</option>
                <option value="Scheduled">Scheduled Consultation</option>
                <option value="Completed">Completed Walkthrough</option>
                <option value="Cancelled">Cancelled/Invalid</option>
              </select>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
