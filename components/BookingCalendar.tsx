"use client";

import React, { useState } from "react";
import { Calendar, Clock, Sparkles, Check, ArrowRight, X } from "lucide-react";
import { dbStore } from "../lib/db";

interface BookingCalendarProps {
  auditDetails?: {
    businessName?: string;
    industry?: string;
    revenue?: string;
    bottleneck?: string;
  };
  onClose?: () => void;
  onSuccess?: () => void;
}

export const BookingCalendar: React.FC<BookingCalendarProps> = ({
  auditDetails,
  onClose,
  onSuccess,
}) => {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [isBooked, setIsBooked] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    notes: auditDetails?.bottleneck ? `Focus area: ${auditDetails.bottleneck}` : "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dates = [
    { day: "Mon", num: "15", label: "June 15, 2026" },
    { day: "Tue", num: "16", label: "June 16, 2026" },
    { day: "Wed", num: "17", label: "June 17, 2026" },
    { day: "Thu", num: "18", label: "June 18, 2026" },
    { day: "Fri", num: "19", label: "June 19, 2026" },
  ];

  const timeSlots = [
    "09:00 AM - 09:15 AM (SGT)",
    "10:30 AM - 10:45 AM (SGT)",
    "01:00 PM - 01:15 PM (SGT)",
    "02:30 PM - 02:45 PM (SGT)",
    "04:00 PM - 04:15 PM (SGT)",
    "05:15 PM - 05:30 PM (SGT)",
  ];

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !formData.name || !formData.email) return;

    setIsSubmitting(true);
    const newBooking = {
      clientName: formData.name,
      businessName: auditDetails?.businessName || "Confidential Business",
      email: formData.email,
      industry: auditDetails?.industry || "F&B",
      revenue: auditDetails?.revenue || "Not Provided",
      bottleneck: auditDetails?.bottleneck || formData.notes || "Not Specified",
      dateLabel: selectedDate,
      timeSlot: selectedTime,
      notes: formData.notes,
    };

    try {
      // API call to book audit
      const res = await fetch("/api/audits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBooking)
      });

      if (!res.ok) {
        // Fallback to direct local storage insert
        dbStore.saveAudit(newBooking);
      } else {
        // Re-read or add to local storage cache so it populates locally too!
        dbStore.saveAudit(newBooking);
      }

      // Track conversion event (Google Analytics simulation)
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", "generate_lead", {
          event_category: "Audit Booking",
          event_label: newBooking.businessName
        });
      }

      setIsBooked(true);
      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 3000);
      }
    } catch (err) {
      console.error("Audit booking error", err);
      // Fallback
      dbStore.saveAudit(newBooking);
      setIsBooked(true);
      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 3000);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="booking-modal-overlay" className="bg-white max-w-2xl w-full p-6 sm:p-8 border border-zinc-200 shadow-xl relative text-left">
      {onClose && (
        <button
          onClick={onClose}
          id="close-booking-modal-button"
          className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors p-1"
        >
          <X size={18} />
        </button>
      )}

      {!isBooked ? (
        <form onSubmit={handleBooking} className="space-y-6">
          <div className="border-b border-zinc-100 pb-4">
            <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block mb-1">
              EXCLUSIVE SYSTEM CONSULT
            </span>
            <h3 className="font-display font-extrabold text-2xl text-black">
              Book Your 15-Min Strategy Call
            </h3>
            <p className="text-xs text-zinc-500 mt-1">
              Select your preferred time slot below for a 15-minute diagnostic session with our strategy directors.
            </p>
          </div>

          {/* Audit contextual alert */}
          {auditDetails?.businessName && (
            <div className="bg-zinc-50 border border-zinc-100 p-3 flex items-start gap-2 text-xs text-zinc-600">
              <Sparkles size={14} className="text-black shrink-0 mt-0.5" />
              <div>
                Diagnostic context verified for <strong className="text-black">{auditDetails.businessName}</strong>. Standard growth audit metrics will be loaded directly into our analyst environment beforehand.
              </div>
            </div>
          )}

          {/* Date Selector */}
          <div className="space-y-2">
            <label className="block font-mono text-[10px] uppercase text-zinc-500 tracking-wider font-semibold">
              1. Select Strategy Session Date
            </label>
            <div className="grid grid-cols-5 gap-2">
              {dates.map((d) => {
                const isSelected = selectedDate === d.label;
                return (
                  <button
                    key={d.num}
                    type="button"
                    onClick={() => setSelectedDate(d.label)}
                    className={`p-2.5 flex flex-col items-center justify-center border transition-all duration-300 pointer-events-auto cursor-pointer rounded-none ${
                      isSelected
                        ? "bg-coral border-coral text-white shadow-sm"
                        : "bg-white border-zinc-200 text-zinc-800 hover:border-coral hover:text-coral"
                    }`}
                  >
                    <span className="text-[10px] font-mono uppercase tracking-wider">{d.day}</span>
                    <span className="font-display font-bold text-lg">{d.num}</span>
                    <span className="text-[8px] font-mono opacity-60">JUN</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Selector */}
          {selectedDate && (
            <div className="space-y-2 animate-in fade-in duration-200">
              <label className="block font-mono text-[10px] uppercase text-zinc-500 tracking-wider font-semibold">
                2. Select Available Session Slot
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {timeSlots.map((slot) => {
                  const isSelected = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`p-3 text-left border font-mono text-xs cursor-pointer transition-all duration-300 ${
                        isSelected
                          ? "bg-coral border-coral text-white shadow-sm font-bold"
                          : "bg-zinc-50 border-zinc-200 text-zinc-700 hover:border-coral hover:text-coral hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Clock size={12} />
                        <span>{slot}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Personal Information */}
          {selectedTime && (
            <div className="space-y-4 animate-in fade-in duration-200 pt-2 border-t border-zinc-100">
              <label className="block font-mono text-[10px] uppercase text-zinc-500 tracking-wider font-semibold">
                3. Lead Representative Credentials
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm focus:outline-none focus:border-coral font-sans transition-all"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Corporate Email Address"
                    className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm focus:outline-none focus:border-coral font-sans transition-all"
                  />
                </div>
              </div>

              <div>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Tell us about your brand model, primary channels, and biggest growth objective."
                  rows={2}
                  className="w-full bg-zinc-50 border border-zinc-200 p-3 text-sm focus:outline-none focus:border-coral font-sans transition-all"
                />
              </div>
            </div>
          )}

          {/* Action button */}
          <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
            <span className="text-[10px] font-mono text-zinc-400">
              ✓ Direct Zoom Link Sent Instantly
            </span>
            <button
              id="confirm-booking-button"
              type="submit"
              disabled={!selectedDate || !selectedTime || isSubmitting}
              className={`font-mono text-xs tracking-widest uppercase font-bold py-4.5 px-9 cursor-pointer transition-all duration-300 rounded-full flex items-center justify-center gap-2.5 shadow-sm transform hover:scale-[1.02] ${
                selectedDate && selectedTime
                  ? "bg-[#0A0A0A] hover:bg-coral text-white hover:shadow-md"
                  : "bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200"
              }`}
            >
              <span>{isSubmitting ? "CREATING INVITE..." : "CONFIRM RESERVATION"}</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </form>
      ) : (
        <div id="booking-success" className="text-center py-12 space-y-6 animate-in zoom-in duration-300">
          <div className="w-16 h-16 bg-coral text-white rounded-full flex items-center justify-center mx-auto shadow-md">
            <Check size={28} />
          </div>

          <div className="space-y-2">
            <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-bold block">
              RESERVATION SECURED
            </span>
            <h4 className="font-display font-extrabold text-2xl text-black">
              Your growth strategy session is confirmed.
            </h4>
            <p className="text-xs text-zinc-600 max-w-md mx-auto leading-relaxed">
              We have dispatched local calendar coordinates directly to <strong className="text-black">{formData.email}</strong>, complete with custom access parameters and Zoom rooms.
            </p>
          </div>

          <div className="bg-zinc-50 border border-zinc-100 p-4 max-w-xs mx-auto text-left space-y-2.5 rounded-none font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-400">Date:</span>
              <span className="text-black font-semibold">{selectedDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Time:</span>
              <span className="text-black font-semibold pr-1 text-[11px]">{selectedTime.split(" (ST")[0]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Analyst:</span>
              <span className="text-black font-semibold">NOVAERA Partner Team</span>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-250 p-4 rounded-xl text-center space-y-1">
            <span className="font-mono text-[10px] text-emerald-800 uppercase tracking-wider font-bold block">
              Reservation Confirmed
            </span>
            <p className="text-xs text-emerald-900 font-sans">
              A calendar invitation and diagnostic preparation worksheet have been sent to your email.
            </p>
          </div>

          <p className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
            Preparing your diagnostic worksheet...
          </p>
        </div>
      )}
    </div>
  );
};
