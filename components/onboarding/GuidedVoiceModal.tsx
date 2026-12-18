"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  X, 
  Mic, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Volume2, 
  FileText, 
  ChevronRight, 
  UploadCloud, 
  Check, 
  Paperclip, 
  Link2, 
  Trash2, 
  RotateCcw, 
  ExternalLink, 
  Layers, 
  ListOrdered,
  Building,
  User,
  Mail,
  Phone,
  Globe,
  MapPin,
  AlertCircle,
  Send,
  Loader2
} from "lucide-react";
import { VoiceRecorder } from "./VoiceRecorder";
import { OnboardingAnswers, OnboardingFile } from "@/lib/types";

const INDUSTRIES = [
  "F&B",
  "Beauty & Aesthetics",
  "Hospitality",
  "Lifestyle",
  "Retail",
  "Professional Services",
  "Healthcare",
  "Technology",
  "Education",
  "Real Estate",
  "Other"
];

interface GuidedVoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  answers: OnboardingAnswers;
  onUpdateAnswers: (updates: Partial<OnboardingAnswers>) => void;
  onAddUploadedFile: (file: OnboardingFile) => void;
  uploadedFiles?: OnboardingFile[];
  onRemoveUploadedFile?: (id: string) => void;
  onSaveDraft?: () => void;
  resumeToken?: string;
  onDirectSubmitSuccess?: (submission: any) => void;
}

interface GuidedPrompt {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  guidingQuestions: string[];
  fieldTarget: keyof OnboardingAnswers;
  placeholderPrefix: string;
}

const GUIDED_PROMPTS: GuidedPrompt[] = [
  {
    id: "business",
    stepNumber: 1,
    title: "1. Business & Brand Identity",
    subtitle: "Tell us about what your company does and what makes you unique.",
    guidingQuestions: [
      "What is your core product or service?",
      "What makes your brand different from competitors?",
      "Where is your primary business based?"
    ],
    fieldTarget: "businessDescription",
    placeholderPrefix: "Business Summary: "
  },
  {
    id: "goals",
    stepNumber: 2,
    title: "2. Website Goals & Conversion KPI",
    subtitle: "Define what you want visitors to do when they land on your site.",
    guidingQuestions: [
      "What is the single most important action (e.g. Inquire, Book Call, Purchase)?",
      "What are the top 2 goals this new website must achieve?",
      "What is the biggest limitation of your current situation?"
    ],
    fieldTarget: "currentProblems",
    placeholderPrefix: "Strategic Goal & Pain Points: "
  },
  {
    id: "audience",
    stepNumber: 3,
    title: "3. Target Customer & Positioning",
    subtitle: "Who is buying from you and what matters most to them?",
    guidingQuestions: [
      "Describe your ideal customer persona.",
      "What price tier are you positioned in (Budget, Mid, Premium, Luxury)?",
      "What pain points or hesitation do they have before buying?"
    ],
    fieldTarget: "primaryCustomer",
    placeholderPrefix: "Target Customer Profile: "
  },
  {
    id: "brand",
    stepNumber: 4,
    title: "4. Brand Look, Feel & Aesthetics",
    subtitle: "Describe the visual tone you want for the website.",
    guidingQuestions: [
      "How should the site feel (e.g. High-end minimal, Modern tech, Warm & editorial)?",
      "Do you have brand guidelines, or should NOVAERA define them?",
      "Are there specific visual styles or competitor looks you dislike?"
    ],
    fieldTarget: "brandFeelDescription",
    placeholderPrefix: "Brand Feel & Aesthetic Direction: "
  },
  {
    id: "structure",
    stepNumber: 5,
    title: "5. Key Pages & Required Features",
    subtitle: "Outline the sitemap and functional capabilities needed.",
    guidingQuestions: [
      "What specific pages do you want (e.g. Services, Case Studies, Pricing, About)?",
      "Do you need special features (Booking calendar, E-commerce, Live Chat, CRM sync)?",
      "Do you already have copy/text ready, or need NOVAERA copywriting?"
    ],
    fieldTarget: "additionalPages",
    placeholderPrefix: "Structure & Functional Scope: "
  },
  {
    id: "project",
    stepNumber: 6,
    title: "6. Timeline, Milestones & Approvers",
    subtitle: "Confirm delivery expectations and decision-makers.",
    guidingQuestions: [
      "When is your desired launch date or hard deadline?",
      "Who will be the primary point of contact for feedback?",
      "Are there any external constraints or fixed campaigns coming up?"
    ],
    fieldTarget: "deadlinesOrConstraints",
    placeholderPrefix: "Project Timeline & Approvals: "
  }
];

export function GuidedVoiceModal({
  isOpen,
  onClose,
  answers,
  onUpdateAnswers,
  onAddUploadedFile,
  uploadedFiles = [],
  onRemoveUploadedFile,
  onSaveDraft,
  resumeToken,
  onDirectSubmitSuccess
}: GuidedVoiceModalProps) {
  // Navigation tab: "client_info" (Step 0) | "voice" | "assets" | "links"
  const [activeTab, setActiveTab] = useState<"client_info" | "voice" | "assets" | "links">("voice");

  // Initial Client & Business Information State
  const [clientForm, setClientForm] = useState({
    businessName: answers.businessName || "",
    primaryContactName: answers.primaryContactName || "",
    businessEmail: answers.businessEmail || "",
    businessPhone: answers.businessPhone || "",
    industry: answers.industry || "F&B",
    currentWebsiteUrl: answers.currentWebsiteUrl || "",
    businessCountry: answers.businessCountry || "Singapore",
    businessCity: answers.businessCity || "Singapore"
  });
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});

  // Mode selection: "oneshot" (all questions in 1 take) or "steps" (6 individual question recordings)
  const [recordingMode, setRecordingMode] = useState<"oneshot" | "steps">("oneshot");
  
  // Step-by-step state (Mode 2)
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [recordedPrompts, setRecordedPrompts] = useState<Record<string, { duration: number; url: string; category: string }>>({});
  const [reRecordingPromptId, setReRecordingPromptId] = useState<string | null>(null);

  // One-shot state (Mode 1)
  const [oneShotRecorded, setOneShotRecorded] = useState<{ duration: number; url: string } | null>(null);
  const [isReRecordingOneShot, setIsReRecordingOneShot] = useState(false);

  // Status & Uploads
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [isSubmittingBrief, setIsSubmittingBrief] = useState(false);
  const [submitSuccessData, setSubmitSuccessData] = useState<any | null>(null);

  // Attachments & Links drawer state
  const [linkInput, setLinkInput] = useState("");
  const [linkType, setLinkType] = useState("Reference Website");
  const fileUploadInputRef = useRef<HTMLInputElement>(null);

  // Check if basic client info is already provided
  const hasValidBasicData = Boolean(
    (answers.businessName?.trim() || clientForm.businessName?.trim()) && 
    (answers.businessEmail?.trim() || clientForm.businessEmail?.trim()) && 
    (answers.primaryContactName?.trim() || clientForm.primaryContactName?.trim() || answers.businessPhone?.trim() || clientForm.businessPhone?.trim())
  );

  // Sync client form when answers change or modal opens
  useEffect(() => {
    if (isOpen) {
      setClientForm({
        businessName: answers.businessName || "",
        primaryContactName: answers.primaryContactName || "",
        businessEmail: answers.businessEmail || "",
        businessPhone: answers.businessPhone || "",
        industry: answers.industry || "F&B",
        currentWebsiteUrl: answers.currentWebsiteUrl || "",
        businessCountry: answers.businessCountry || "Singapore",
        businessCity: answers.businessCity || "Singapore"
      });

      const hasInfo = Boolean(
        answers.businessName?.trim() && 
        answers.businessEmail?.trim() && 
        (answers.primaryContactName?.trim() || answers.businessPhone?.trim())
      );

      // If client info is missing, mandate the initial client info screen first
      if (!hasInfo) {
        setActiveTab("client_info");
      }
    }
  }, [isOpen, answers.businessName, answers.businessEmail, answers.primaryContactName, answers.businessPhone]);

  // Validate initial client form
  const validateClientForm = (): boolean => {
    const errs: Record<string, string> = {};
    if (!clientForm.businessName.trim()) {
      errs.businessName = "Please enter your business or brand name.";
    }
    if (!clientForm.primaryContactName.trim()) {
      errs.primaryContactName = "Please enter your contact person full name.";
    }
    if (!clientForm.businessEmail.trim() || !clientForm.businessEmail.includes("@")) {
      errs.businessEmail = "Please enter a valid business email address.";
    }
    if (!clientForm.businessPhone.trim()) {
      errs.businessPhone = "Please enter your business phone number.";
    }
    setClientErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Save initial client form & proceed to recording
  const handleSaveClientInfo = (proceedToVoice = true) => {
    if (!validateClientForm()) return;

    onUpdateAnswers({
      businessName: clientForm.businessName.trim(),
      primaryContactName: clientForm.primaryContactName.trim(),
      businessEmail: clientForm.businessEmail.trim(),
      businessPhone: clientForm.businessPhone.trim(),
      primaryContactEmail: clientForm.businessEmail.trim(),
      primaryContactPhone: clientForm.businessPhone.trim(),
      industry: clientForm.industry,
      currentWebsiteUrl: clientForm.currentWebsiteUrl.trim(),
      businessCountry: clientForm.businessCountry.trim(),
      businessCity: clientForm.businessCity.trim()
    });

    if (onSaveDraft) {
      onSaveDraft();
    }

    setUploadStatus("Client identity saved! Now proceed to voice recording.");
    setTimeout(() => setUploadStatus(null), 2500);

    if (proceedToVoice) {
      setActiveTab("voice");
    }
  };

  // Direct Submission of Voice Brief
  const handleSubmitVoiceBrief = async () => {
    if (!validateClientForm()) {
      setActiveTab("client_info");
      return;
    }

    setIsSubmittingBrief(true);
    try {
      const finalAnswers = {
        ...answers,
        businessName: clientForm.businessName.trim(),
        primaryContactName: clientForm.primaryContactName.trim(),
        businessEmail: clientForm.businessEmail.trim(),
        businessPhone: clientForm.businessPhone.trim(),
        primaryContactEmail: clientForm.businessEmail.trim(),
        primaryContactPhone: clientForm.businessPhone.trim(),
        industry: clientForm.industry,
        currentWebsiteUrl: clientForm.currentWebsiteUrl.trim(),
        businessCountry: clientForm.businessCountry.trim(),
        businessCity: clientForm.businessCity.trim()
      };

      const payload = {
        businessName: finalAnswers.businessName,
        clientName: finalAnswers.primaryContactName,
        businessEmail: finalAnswers.businessEmail,
        businessPhone: finalAnswers.businessPhone,
        service: "Website Development",
        answers: finalAnswers,
        uploadedFiles: uploadedFiles,
        declarationAccuracy: true,
        declarationScope: true,
        resumeToken: resumeToken || `tok_${Math.random().toString(36).substring(2, 10)}`
      };

      const res = await fetch("/api/onboarding/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await res.json();
      if (result.success && result.submission) {
        // Save to local dbStore so admin immediately sees it
        try {
          const { dbStore } = await import("@/lib/db");
          dbStore.saveOnboardingSubmission(result.submission);
        } catch (e) {
          console.warn("Could not save to dbStore:", e);
        }

        setSubmitSuccessData(result.submission);
        if (onDirectSubmitSuccess) {
          onDirectSubmitSuccess(result.submission);
        }
      } else {
        alert(result.error || "Failed to submit voice brief.");
      }
    } catch (err: any) {
      alert("Submission error: " + err.message);
    } finally {
      setIsSubmittingBrief(false);
    }
  };

  if (!isOpen) return null;

  const currentPrompt = GUIDED_PROMPTS[currentPromptIndex];
  const progressPercent = Math.round(((currentPromptIndex + 1) / GUIDED_PROMPTS.length) * 100);

  // Handle Step-by-Step Recording Completion (Mode 2)
  const handleStepRecordingComplete = async (blob: Blob, durationSeconds: number, transcript?: string) => {
    setIsUploading(true);
    setUploadStatus(`Uploading voice response for ${currentPrompt.title}...`);

    try {
      const fileName = `voice-step-${currentPrompt.id}-${Date.now()}.webm`;
      const file = new File([blob], fileName, { type: blob.type || "audio/webm" });

      const formData = new FormData();
      formData.append("files", file);
      formData.append("category", `Voice Brief: ${currentPrompt.title}`);

      const res = await fetch("/api/onboarding/upload", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      if (res.ok && data.files && data.files.length > 0) {
        const uploadedFile = data.files[0] as OnboardingFile;
        onAddUploadedFile(uploadedFile);

        setRecordedPrompts(prev => ({
          ...prev,
          [currentPrompt.id]: {
            duration: durationSeconds,
            url: uploadedFile.url,
            category: uploadedFile.category || currentPrompt.title
          }
        }));
        setReRecordingPromptId(null);

        // Pre-fill transcript into form answers
        if (transcript && transcript.trim()) {
          const currentVal = (answers[currentPrompt.fieldTarget] as string) || "";
          const newVal = currentVal 
            ? `${currentVal}\n\n[Voice Transcript]: ${transcript.trim()}`
            : transcript.trim();
          
          onUpdateAnswers({
            [currentPrompt.fieldTarget]: newVal
          });
        }

        setUploadStatus(`Voice response for Question ${currentPrompt.stepNumber} saved!`);
        setTimeout(() => setUploadStatus(null), 2500);
      } else {
        throw new Error(data.error || "Failed to upload voice recording.");
      }
    } catch (err: any) {
      console.error("[VOICE BRIEF] Upload error:", err);
      alert(`Upload error: ${err.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  // Handle One-Shot Recording Completion (Mode 1)
  const handleOneShotRecordingComplete = async (blob: Blob, durationSeconds: number, transcript?: string) => {
    setIsUploading(true);
    setUploadStatus("Uploading complete one-shot strategic voice brief...");

    try {
      const fileName = `voice-brief-full-oneshot-${Date.now()}.webm`;
      const file = new File([blob], fileName, { type: blob.type || "audio/webm" });

      const formData = new FormData();
      formData.append("files", file);
      formData.append("category", "Voice Brief: Full One-Shot Strategic Brief");

      const res = await fetch("/api/onboarding/upload", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      if (res.ok && data.files && data.files.length > 0) {
        const uploadedFile = data.files[0] as OnboardingFile;
        onAddUploadedFile(uploadedFile);

        setOneShotRecorded({
          duration: durationSeconds,
          url: uploadedFile.url
        });
        setIsReRecordingOneShot(false);

        // Append transcript to general business description
        if (transcript && transcript.trim()) {
          const currentVal = answers.businessDescription || "";
          const newVal = currentVal 
            ? `${currentVal}\n\n[Full Voice Brief Transcript]:\n${transcript.trim()}`
            : `[Full Voice Brief Transcript]:\n${transcript.trim()}`;
          
          onUpdateAnswers({
            businessDescription: newVal
          });
        }

        setUploadStatus("Full one-shot voice brief attached successfully!");
        setTimeout(() => setUploadStatus(null), 3000);
      } else {
        throw new Error(data.error || "Failed to upload full voice brief.");
      }
    } catch (err: any) {
      console.error("[ONE SHOT VOICE] Upload error:", err);
      alert(`Upload error: ${err.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  // Handle File Upload from within the Modal
  const handleModalFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsUploading(true);
    setUploadStatus("Uploading attached asset...");

    try {
      const formData = new FormData();
      Array.from(files).forEach(f => formData.append("files", f));
      formData.append("category", "Voice Brief Asset");

      const res = await fetch("/api/onboarding/upload", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      if (res.ok && data.files) {
        data.files.forEach((file: OnboardingFile) => {
          onAddUploadedFile(file);
        });
        setUploadStatus("Asset attached successfully!");
        setTimeout(() => setUploadStatus(null), 2000);
      } else {
        throw new Error(data.error || "Failed to upload file.");
      }
    } catch (err: any) {
      alert(`Asset upload error: ${err.message}`);
    } finally {
      setIsUploading(false);
      if (fileUploadInputRef.current) fileUploadInputRef.current.value = "";
    }
  };

  // Handle Reference Link Addition
  const handleAddLink = () => {
    if (!linkInput.trim()) return;

    let url = linkInput.trim();
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = "https://" + url;
    }

    const formatted = `${linkType}: ${url}`;
    const currentRefs = answers.designReferences || [];
    
    onUpdateAnswers({
      designReferences: [...currentRefs, formatted]
    });

    setLinkInput("");
    setUploadStatus("Link added to brief!");
    setTimeout(() => setUploadStatus(null), 2000);
  };

  const handleRemoveLink = (index: number) => {
    const currentRefs = answers.designReferences || [];
    const updated = currentRefs.filter((_, i) => i !== index);
    onUpdateAnswers({ designReferences: updated });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full flex flex-col shadow-2xl border border-zinc-200 animate-in zoom-in-95 max-h-[94vh]">
        
        {/* MODAL TOP HEADER */}
        <div className="p-5 sm:p-6 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/70 rounded-t-3xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-coral text-white flex items-center justify-center shrink-0 shadow-xs">
              <Mic size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-extrabold text-lg text-brand-black">
                  NOVAERA Voice Onboarding
                </h3>
                <span className="bg-coral text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Audio Brief
                </span>
              </div>
              <p className="text-zinc-500 text-xs mt-0.5 font-mono">
                Speak your requirements naturally. We record, transcribe, and attach the audio for our engineers.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-black p-1.5 rounded-xl hover:bg-zinc-100 border-0 bg-transparent cursor-pointer transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* MODE & SECTION NAVIGATION BAR */}
        <div className="border-b border-zinc-200 px-5 sm:px-6 py-2.5 bg-white flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Step 0: Initial Client Info Tab */}
            <button
              type="button"
              onClick={() => setActiveTab("client_info")}
              className={`px-3 py-1.5 rounded-lg border font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "client_info"
                  ? "bg-brand-black text-white border-brand-black shadow-xs"
                  : hasValidBasicData
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-300"
                  : "bg-coral/10 text-coral border-coral/30 hover:border-coral"
              }`}
            >
              <Building size={13} />
              <span>00 Client Info</span>
              {hasValidBasicData ? (
                <Check size={12} className="text-emerald-600" />
              ) : (
                <span className="w-2 h-2 rounded-full bg-coral animate-ping" />
              )}
            </button>

            {/* Mode Switcher: One-Shot vs Question-by-Question */}
            <div className="flex items-center gap-1 bg-zinc-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  if (!hasValidBasicData) {
                    setActiveTab("client_info");
                  } else {
                    setActiveTab("voice");
                    setRecordingMode("oneshot");
                  }
                }}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "voice" && recordingMode === "oneshot"
                    ? "bg-white text-coral shadow-xs"
                    : "text-zinc-600 hover:text-black"
                }`}
              >
                <Layers size={13} />
                <span>One-Shot (1 Recording)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!hasValidBasicData) {
                    setActiveTab("client_info");
                  } else {
                    setActiveTab("voice");
                    setRecordingMode("steps");
                  }
                }}
                className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "voice" && recordingMode === "steps"
                    ? "bg-white text-coral shadow-xs"
                    : "text-zinc-600 hover:text-black"
                }`}
              >
                <ListOrdered size={13} />
                <span>By Question (6 Sessions)</span>
              </button>
            </div>
          </div>

          {/* Quick Assets & Links Tabs */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("assets")}
              className={`px-3 py-1.5 rounded-lg border font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "assets"
                  ? "bg-brand-black text-white border-brand-black"
                  : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300"
              }`}
            >
              <Paperclip size={13} />
              <span>Assets ({uploadedFiles.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("links")}
              className={`px-3 py-1.5 rounded-lg border font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === "links"
                  ? "bg-brand-black text-white border-brand-black"
                  : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300"
              }`}
            >
              <Link2 size={13} />
              <span>Links ({answers.designReferences?.length || 0})</span>
            </button>
          </div>

        </div>

        {/* FEEDBACK STATUS ALERT */}
        {uploadStatus && (
          <div className="mx-6 mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2 animate-in fade-in font-mono">
            <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
            <span>{uploadStatus}</span>
          </div>
        )}

        {/* ========================================================================= */}
        {/* SUBMIT SUCCESS CELEBRATION MODAL OVERLAY */}
        {/* ========================================================================= */}
        {submitSuccessData ? (
          <div className="grow overflow-y-auto p-8 sm:p-12 text-center space-y-6 flex flex-col items-center justify-center animate-in zoom-in-95">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border-2 border-emerald-200">
              <CheckCircle2 size={36} />
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-coral font-bold bg-coral/10 px-3 py-1 rounded-full border border-coral/20">
                VOICE BRIEF CATALOGUED
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-black mt-3">
                Voice Brief Submitted Successfully!
              </h2>
              <p className="text-zinc-600 text-xs sm:text-sm max-w-md mx-auto mt-2 leading-relaxed font-sans">
                We have registered your project for <strong>{submitSuccessData.company}</strong> with all attached voice audio recordings. Our engineering team can now listen to and review your requirements directly in the admin dashboard.
              </p>
            </div>

            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 max-w-sm w-full text-left font-mono text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-400 uppercase text-[10px]">Client / Contact:</span>
                <span className="font-bold text-zinc-800">{submitSuccessData.clientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400 uppercase text-[10px]">Company:</span>
                <span className="font-bold text-zinc-800">{submitSuccessData.company}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400 uppercase text-[10px]">Email:</span>
                <span className="font-bold text-zinc-800">{submitSuccessData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400 uppercase text-[10px]">Audio Recordings:</span>
                <span className="font-bold text-coral">{uploadedFiles.length} files attached</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="bg-brand-black hover:bg-coral text-white font-mono text-xs uppercase tracking-wider font-bold py-3.5 px-8 rounded-xl transition-all cursor-pointer shadow-sm"
            >
              Finish &amp; Close
            </button>
          </div>
        ) : (
          <>
            {/* ========================================================================= */}
            {/* TAB CONTENT 0: INITIAL CLIENT BASIC DATA (STEP 0) */}
            {/* ========================================================================= */}
            {activeTab === "client_info" && (
              <div className="grow overflow-y-auto p-5 sm:p-7 space-y-6 animate-in fade-in">
                
                {/* Intro Banner */}
                <div className="bg-linear-to-r from-coral/10 via-white to-purple-50/50 border border-coral/20 rounded-2xl p-5 text-left">
                  <div className="flex items-center gap-2 font-mono text-[10px] text-coral uppercase font-bold tracking-wider mb-1">
                    <User size={13} />
                    <span>00 // Initial Client Identity</span>
                  </div>
                  <h4 className="font-display font-extrabold text-lg text-brand-black">
                    Let&apos;s Start With Your Business Details
                  </h4>
                  <p className="text-zinc-600 text-xs mt-1 leading-relaxed font-sans">
                    Before starting voice recording, please record your company and contact information. This ensures our engineering team can identify your brief, catalog your audio recordings, and contact you directly in the admin dashboard.
                  </p>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left font-sans">
                  
                  {/* Business / Brand Name */}
                  <div className="sm:col-span-2">
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-1.5">
                      Business / Brand Name <span className="text-coral">*</span>
                    </label>
                    <input
                      type="text"
                      value={clientForm.businessName}
                      onChange={(e) => {
                        setClientForm({ ...clientForm, businessName: e.target.value });
                        if (clientErrors.businessName) setClientErrors({ ...clientErrors, businessName: "" });
                      }}
                      placeholder="e.g. AURA Bistro or DERMO SENS Clinic"
                      className={`w-full bg-zinc-50 border ${
                        clientErrors.businessName ? "border-coral bg-coral/5" : "border-zinc-200"
                      } focus:border-coral focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm outline-hidden transition-all`}
                    />
                    {clientErrors.businessName && (
                      <p className="text-coral text-xs mt-1 font-mono flex items-center gap-1">
                        <AlertCircle size={12} /> {clientErrors.businessName}
                      </p>
                    )}
                  </div>

                  {/* Contact Person Name */}
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-1.5">
                      Your Full Name (Contact Person) <span className="text-coral">*</span>
                    </label>
                    <input
                      type="text"
                      value={clientForm.primaryContactName}
                      onChange={(e) => {
                        setClientForm({ ...clientForm, primaryContactName: e.target.value });
                        if (clientErrors.primaryContactName) setClientErrors({ ...clientErrors, primaryContactName: "" });
                      }}
                      placeholder="e.g. Alex Tan"
                      className={`w-full bg-zinc-50 border ${
                        clientErrors.primaryContactName ? "border-coral bg-coral/5" : "border-zinc-200"
                      } focus:border-coral focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm outline-hidden transition-all`}
                    />
                    {clientErrors.primaryContactName && (
                      <p className="text-coral text-xs mt-1 font-mono flex items-center gap-1">
                        <AlertCircle size={12} /> {clientErrors.primaryContactName}
                      </p>
                    )}
                  </div>

                  {/* Industry */}
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-1.5">
                      Industry <span className="text-coral">*</span>
                    </label>
                    <select
                      value={clientForm.industry}
                      onChange={(e) => setClientForm({ ...clientForm, industry: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 focus:border-coral focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm outline-hidden transition-all cursor-pointer font-sans"
                    >
                      {INDUSTRIES.map((ind) => (
                        <option key={ind} value={ind}>{ind}</option>
                      ))}
                    </select>
                  </div>

                  {/* Business Email */}
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-1.5">
                      Business Email Address <span className="text-coral">*</span>
                    </label>
                    <input
                      type="email"
                      value={clientForm.businessEmail}
                      onChange={(e) => {
                        setClientForm({ ...clientForm, businessEmail: e.target.value });
                        if (clientErrors.businessEmail) setClientErrors({ ...clientErrors, businessEmail: "" });
                      }}
                      placeholder="director@yourcompany.com"
                      className={`w-full bg-zinc-50 border ${
                        clientErrors.businessEmail ? "border-coral bg-coral/5" : "border-zinc-200"
                      } focus:border-coral focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm outline-hidden transition-all font-mono`}
                    />
                    {clientErrors.businessEmail && (
                      <p className="text-coral text-xs mt-1 font-mono flex items-center gap-1">
                        <AlertCircle size={12} /> {clientErrors.businessEmail}
                      </p>
                    )}
                  </div>

                  {/* Business Phone / WhatsApp */}
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-1.5">
                      Business Phone / Mobile <span className="text-coral">*</span>
                    </label>
                    <input
                      type="tel"
                      value={clientForm.businessPhone}
                      onChange={(e) => {
                        setClientForm({ ...clientForm, businessPhone: e.target.value });
                        if (clientErrors.businessPhone) setClientErrors({ ...clientErrors, businessPhone: "" });
                      }}
                      placeholder="+65 9123 4567"
                      className={`w-full bg-zinc-50 border ${
                        clientErrors.businessPhone ? "border-coral bg-coral/5" : "border-zinc-200"
                      } focus:border-coral focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm outline-hidden transition-all font-mono`}
                    />
                    {clientErrors.businessPhone && (
                      <p className="text-coral text-xs mt-1 font-mono flex items-center gap-1">
                        <AlertCircle size={12} /> {clientErrors.businessPhone}
                      </p>
                    )}
                  </div>

                  {/* Current Website */}
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-1.5">
                      Current Website URL (If Any)
                    </label>
                    <input
                      type="url"
                      value={clientForm.currentWebsiteUrl}
                      onChange={(e) => setClientForm({ ...clientForm, currentWebsiteUrl: e.target.value })}
                      placeholder="https://yourbrand.com"
                      className="w-full bg-zinc-50 border border-zinc-200 focus:border-coral focus:bg-white rounded-xl px-4 py-3 text-xs sm:text-sm outline-hidden transition-all font-mono"
                    />
                  </div>

                  {/* City & Country */}
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-1.5">
                      City &amp; Country
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={clientForm.businessCity}
                        onChange={(e) => setClientForm({ ...clientForm, businessCity: e.target.value })}
                        placeholder="Singapore"
                        className="w-full bg-zinc-50 border border-zinc-200 focus:border-coral focus:bg-white rounded-xl px-3 py-3 text-xs sm:text-sm outline-hidden transition-all"
                      />
                      <input
                        type="text"
                        value={clientForm.businessCountry}
                        onChange={(e) => setClientForm({ ...clientForm, businessCountry: e.target.value })}
                        placeholder="Singapore"
                        className="w-full bg-zinc-50 border border-zinc-200 focus:border-coral focus:bg-white rounded-xl px-3 py-3 text-xs sm:text-sm outline-hidden transition-all"
                      />
                    </div>
                  </div>

                </div>

                {/* Save & Proceed button inside Form */}
                <div className="pt-4 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-zinc-400">
                    * Required so audio files can be cataloged under your name in the admin dashboard.
                  </span>

                  <button
                    type="button"
                    onClick={() => handleSaveClientInfo(true)}
                    className="w-full sm:w-auto bg-brand-black hover:bg-coral text-white font-mono text-xs uppercase tracking-wider font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <span>Save &amp; Continue to Voice Recording</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

              </div>
            )}

            {/* ========================================================================= */}
            {/* TAB CONTENT 1: VOICE MODE */}
            {/* ========================================================================= */}
            {activeTab === "voice" && (
              <div className="grow overflow-y-auto p-5 sm:p-6 space-y-6">
                
                {/* Client Identity Header Banner */}
                <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-3 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-coral/10 text-coral flex items-center justify-center shrink-0">
                      <Building size={16} />
                    </div>
                    <div className="truncate text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-zinc-900 font-display truncate">
                          {answers.businessName || clientForm.businessName || "Unnamed Business"}
                        </span>
                        <span className="text-[10px] font-mono bg-zinc-200 text-zinc-700 px-1.5 py-0.2 rounded">
                          {answers.industry || clientForm.industry}
                        </span>
                      </div>
                      <div className="text-[11px] text-zinc-500 font-mono truncate mt-0.5">
                        {answers.primaryContactName || clientForm.primaryContactName || "Client"} • {answers.businessEmail || clientForm.businessEmail || "No Email"} • {answers.businessPhone || clientForm.businessPhone || "No Phone"}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("client_info")}
                    className="text-[10px] font-mono uppercase tracking-wider text-coral hover:underline font-bold self-start sm:self-auto shrink-0 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Edit Client Info</span>
                  </button>
                </div>
            
            {/* ------------------------------------------------------------- */}
            {/* OPTION 1: ONE-SHOT FULL BRIEF MODE (ALL QUESTIONS IN 1 TAKE) */}
            {/* ------------------------------------------------------------- */}
            {recordingMode === "oneshot" && (
              <div className="space-y-6">
                
                {/* One-Shot Overview Header */}
                <div className="bg-coral/5 border border-coral/20 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] text-coral uppercase font-bold tracking-wider">
                      <Sparkles size={13} />
                      <span>One-Shot Continuous Recording</span>
                    </div>
                    <h4 className="font-display font-black text-base text-brand-black mt-0.5">
                      Answer All 6 Strategic Pillars In 1 Take
                    </h4>
                    <p className="text-zinc-600 text-xs mt-1 leading-relaxed">
                      Start recording below, scroll through the guided checklist at your own pace, speak naturally, and click finish when complete.
                    </p>
                  </div>
                </div>

                {/* One-Shot Audio Recorder Widget */}
                {oneShotRecorded && !isReRecordingOneShot ? (
                  <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-emerald-600" />
                        <span className="font-mono text-xs font-bold text-emerald-900">
                          Full One-Shot Audio Brief Attached ({oneShotRecorded.duration}s)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsReRecordingOneShot(true)}
                        className="text-zinc-500 hover:text-coral font-mono text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <RotateCcw size={12} />
                        <span>Record Again</span>
                      </button>
                    </div>

                    <audio
                      src={oneShotRecorded.url}
                      controls
                      className="w-full h-9 rounded-lg outline-hidden"
                    />
                  </div>
                ) : (
                  <VoiceRecorder
                    key="voice-recorder-oneshot"
                    promptTitle="Record Full Strategic Brief"
                    promptDescription="Click Start Speaking, scroll down the checklist below, cover your answers verbally, and click finish."
                    onRecordingComplete={handleOneShotRecordingComplete}
                    onCancel={oneShotRecorded ? () => setIsReRecordingOneShot(false) : undefined}
                  />
                )}

                {/* All Questions Lined Up In A Scrollable View */}
                <div className="space-y-4 pt-2 border-t border-zinc-200">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 font-bold">
                      Strategic Talking Points Checklist (Scroll &amp; Answer):
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">
                      6 Key Topics
                    </span>
                  </div>

                  <div className="space-y-3">
                    {GUIDED_PROMPTS.map((prompt) => (
                      <div 
                        key={prompt.id} 
                        className="bg-zinc-50 border border-zinc-200/80 rounded-2xl p-4 text-left space-y-2 hover:border-zinc-300 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <h5 className="font-display font-bold text-sm text-brand-black flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-coral" />
                            {prompt.title}
                          </h5>
                          <span className="text-[10px] font-mono text-zinc-400">
                            Pillar 0{prompt.stepNumber}
                          </span>
                        </div>
                        <p className="text-zinc-600 text-xs leading-relaxed">
                          {prompt.subtitle}
                        </p>
                        
                        <div className="bg-white p-2.5 rounded-xl border border-zinc-100 text-xs space-y-1">
                          {prompt.guidingQuestions.map((q, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-zinc-700">
                              <span className="text-coral font-bold">•</span>
                              <span>{q}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* ------------------------------------------------------------------- */}
            {/* OPTION 2: QUESTION-BY-QUESTION MODE (6 INDEPENDENT RECORDING SESSIONS) */}
            {/* ------------------------------------------------------------------- */}
            {recordingMode === "steps" && (
              <div className="space-y-6">
                
                {/* Step Stepper Header */}
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-zinc-400 uppercase tracking-wider">
                      QUESTION {currentPrompt.stepNumber} OF {GUIDED_PROMPTS.length}
                    </span>
                    {recordedPrompts[currentPrompt.id] && (
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.2 rounded-full">
                        Recorded
                      </span>
                    )}
                  </div>
                  <span className="font-bold text-coral">
                    {progressPercent}% Complete
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-zinc-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-coral h-1.5 transition-all duration-300 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* Current Question Talking Points Card */}
                <div className="bg-zinc-50 border border-zinc-200/80 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center gap-2 text-coral font-mono text-[10px] uppercase font-bold tracking-wider">
                    <Volume2 size={13} />
                    <span>Focus for this recording session</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-brand-black">
                    {currentPrompt.title}
                  </h3>
                  <p className="text-zinc-600 text-xs leading-relaxed">
                    {currentPrompt.subtitle}
                  </p>

                  <div className="pt-2 border-t border-zinc-200/60 space-y-1.5">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                      Recommended Talking Points:
                    </span>
                    <ul className="space-y-1 text-xs text-zinc-700">
                      {currentPrompt.guidingQuestions.map((q, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-coral font-bold">•</span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Question Audio Recording Widget */}
                {recordedPrompts[currentPrompt.id] && reRecordingPromptId !== currentPrompt.id ? (
                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-3 animate-in fade-in">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-emerald-900 font-mono text-xs font-bold">
                        <CheckCircle2 size={15} className="text-emerald-600" />
                        <span>Question {currentPrompt.stepNumber} Recorded ({recordedPrompts[currentPrompt.id].duration}s)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setReRecordingPromptId(currentPrompt.id)}
                        className="text-zinc-600 hover:text-coral font-mono text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <RotateCcw size={12} />
                        <span>Record Again for Question {currentPrompt.stepNumber}</span>
                      </button>
                    </div>

                    <audio
                      src={recordedPrompts[currentPrompt.id].url}
                      controls
                      className="w-full h-9 rounded-lg outline-hidden"
                    />
                  </div>
                ) : (
                  <VoiceRecorder
                    key={`voice-recorder-step-${currentPrompt.id}`}
                    promptTitle={`Record Audio for Question ${currentPrompt.stepNumber}`}
                    promptDescription="Explain your response verbally. We record, transcribe, and save this session."
                    onRecordingComplete={handleStepRecordingComplete}
                    onCancel={
                      recordedPrompts[currentPrompt.id] 
                        ? () => setReRecordingPromptId(null) 
                        : undefined
                    }
                  />
                )}

                {/* Session Steps Tracker Bar */}
                <div className="pt-2 border-t border-zinc-100 flex items-center gap-1.5 overflow-x-auto py-1">
                  {/* Step 0: Initial Client Info Pill */}
                  <button
                    type="button"
                    onClick={() => setActiveTab("client_info")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
                      hasValidBasicData
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium"
                        : "bg-coral/20 text-coral border border-coral font-bold"
                    }`}
                    title="Edit initial client details"
                  >
                    <Building size={11} className={hasValidBasicData ? "text-emerald-600" : "text-coral"} />
                    <span>00 Info</span>
                  </button>

                  {GUIDED_PROMPTS.map((p, idx) => {
                    const isDone = !!recordedPrompts[p.id];
                    const isCur = currentPromptIndex === idx;

                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setCurrentPromptIndex(idx);
                          setReRecordingPromptId(null);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
                          isCur
                            ? "bg-brand-black text-white font-bold"
                            : isDone
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium"
                            : "bg-zinc-100 text-zinc-500 hover:text-black"
                        }`}
                      >
                        {isDone ? <Check size={11} className="text-emerald-600" /> : <span>0{p.stepNumber}</span>}
                        <span>Q{p.stepNumber}</span>
                      </button>
                    );
                  })}
                </div>

              </div>
            )}

          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB CONTENT 2: ATTACH ASSETS */}
        {/* ========================================================================= */}
        {activeTab === "assets" && (
          <div className="grow overflow-y-auto p-5 sm:p-6 space-y-5 animate-in fade-in">
            <div>
              <h4 className="font-display font-bold text-base text-brand-black">
                Attach Project Assets &amp; Brand Files
              </h4>
              <p className="text-zinc-500 text-xs mt-0.5 leading-relaxed">
                Upload your logo (SVG/PNG), brand guidelines (PDF), photography, product lists, or reference presentations.
              </p>
            </div>

            {/* File Upload Box */}
            <div 
              onClick={() => fileUploadInputRef.current?.click()}
              className="border-2 border-dashed border-zinc-300 hover:border-coral rounded-2xl p-6 text-center cursor-pointer transition-colors bg-zinc-50/50 hover:bg-coral/5"
            >
              <input
                ref={fileUploadInputRef}
                type="file"
                multiple
                onChange={(e) => handleModalFileUpload(e.target.files)}
                className="hidden"
                accept=".png,.jpg,.jpeg,.svg,.webp,.pdf,.zip,.docx,.pptx,.xlsx,.mp4"
              />
              <UploadCloud size={32} className="text-coral mx-auto mb-2" />
              <span className="font-display font-bold text-sm text-brand-black block">
                Click to browse or drop brand files here
              </span>
              <span className="text-[11px] font-mono text-zinc-400 block mt-1">
                PNG, SVG, PDF, DOCX, ZIP up to 50MB
              </span>
            </div>

            {/* Uploaded Files List */}
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 font-bold block">
                Attached Files ({uploadedFiles.length}):
              </span>

              {uploadedFiles.length > 0 ? (
                <div className="border border-zinc-200 rounded-xl divide-y divide-zinc-100 max-h-56 overflow-y-auto">
                  {uploadedFiles.map((f) => (
                    <div key={f.id} className="p-3 flex items-center justify-between text-xs bg-white">
                      <div className="flex items-center gap-2 truncate pr-2">
                        {f.category?.toLowerCase().includes("voice") ? (
                          <Mic size={15} className="text-coral shrink-0" />
                        ) : (
                          <FileText size={15} className="text-coral shrink-0" />
                        )}
                        <span className="font-bold text-zinc-800 truncate">{f.name}</span>
                        <span className="text-zinc-400 text-[10px]">
                          ({Math.round((f.size || 0) / 1024)} KB)
                        </span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <a
                          href={f.url}
                          download={f.name}
                          target="_blank"
                          rel="noreferrer"
                          className="text-coral hover:underline font-mono text-[11px] font-bold"
                        >
                          View
                        </a>
                        {onRemoveUploadedFile && (
                          <button
                            type="button"
                            onClick={() => onRemoveUploadedFile(f.id)}
                            className="text-zinc-400 hover:text-red-600 transition-colors cursor-pointer"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-zinc-400 text-xs italic">
                  No assets attached yet. You can upload brand assets anytime.
                </p>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB CONTENT 3: REFERENCE LINKS */}
        {/* ========================================================================= */}
        {activeTab === "links" && (
          <div className="grow overflow-y-auto p-5 sm:p-6 space-y-5 animate-in fade-in">
            <div>
              <h4 className="font-display font-bold text-base text-brand-black">
                Add Reference Links &amp; Cloud Folders
              </h4>
              <p className="text-zinc-500 text-xs mt-0.5 leading-relaxed">
                Provide links to your existing website, Google Drive / Dropbox folders, Figma boards, or competitor benchmarks.
              </p>
            </div>

            {/* Link Input Form */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 font-bold mb-1">
                    Link Category
                  </label>
                  <select
                    value={linkType}
                    onChange={(e) => setLinkType(e.target.value)}
                    className="w-full bg-white border border-zinc-200 rounded-xl px-3 py-2 text-xs font-mono text-zinc-800 outline-hidden cursor-pointer"
                  >
                    <option value="Existing Website">Existing Website</option>
                    <option value="Google Drive / Dropbox">Google Drive / Dropbox</option>
                    <option value="Competitor Benchmark">Competitor Benchmark</option>
                    <option value="Figma / Design Moodboard">Figma / Design Moodboard</option>
                    <option value="Instagram / Social">Instagram / Social</option>
                    <option value="Other Reference">Other Reference</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 font-bold mb-1">
                    URL / Web Link
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={linkInput}
                      onChange={(e) => setLinkInput(e.target.value)}
                      placeholder="e.g. drive.google.com/drive/folders/..."
                      className="w-full bg-white border border-zinc-200 focus:border-coral rounded-xl px-3 py-2 text-xs font-mono text-zinc-800 outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={handleAddLink}
                      className="bg-brand-black hover:bg-coral text-white font-mono text-xs uppercase font-bold py-2 px-4 rounded-xl transition-colors shrink-0 cursor-pointer shadow-xs"
                    >
                      Add Link
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Added Links List */}
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 font-bold block">
                Saved Reference Links ({answers.designReferences?.length || 0}):
              </span>

              {answers.designReferences && answers.designReferences.length > 0 ? (
                <div className="border border-zinc-200 rounded-xl divide-y divide-zinc-100 max-h-56 overflow-y-auto">
                  {answers.designReferences.map((link, idx) => (
                    <div key={idx} className="p-3 flex items-center justify-between text-xs bg-white">
                      <div className="flex items-center gap-2 truncate pr-2">
                        <Link2 size={14} className="text-coral shrink-0" />
                        <span className="font-mono text-zinc-800 truncate">{link}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveLink(idx)}
                        className="text-zinc-400 hover:text-red-600 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-zinc-400 text-xs italic">
                  No reference links added yet.
                </p>
              )}
            </div>
          </div>
        )}

        {/* MODAL BOTTOM ACTION FOOTER */}
        <div className="p-4 sm:p-5 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-50/70 rounded-b-3xl">
          
          {/* Left Action */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            {activeTab === "client_info" ? (
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-mono text-zinc-500 hover:text-black py-2 px-3 rounded-xl cursor-pointer"
              >
                Return to Typed Form
              </button>
            ) : activeTab === "voice" && recordingMode === "steps" ? (
              <button
                type="button"
                onClick={() => {
                  if (currentPromptIndex > 0) {
                    setCurrentPromptIndex(prev => prev - 1);
                    setReRecordingPromptId(null);
                  } else {
                    setActiveTab("client_info");
                  }
                }}
                className="flex items-center gap-1.5 text-xs font-mono font-bold text-zinc-600 hover:text-black py-2 px-3 rounded-xl cursor-pointer transition-colors"
              >
                <ArrowLeft size={13} />
                <span>{currentPromptIndex === 0 ? "Edit Client Info" : "Previous Question"}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActiveTab("voice")}
                className={`text-xs font-mono font-bold transition-colors cursor-pointer ${
                  activeTab !== "voice" ? "text-coral hover:underline" : "text-zinc-500 hover:text-black"
                }`}
              >
                {activeTab !== "voice" ? "← Back to Voice Recorder" : "Return to Form"}
              </button>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto justify-end">
            {activeTab === "client_info" ? (
              <button
                type="button"
                onClick={() => handleSaveClientInfo(true)}
                className="w-full sm:w-auto bg-brand-black hover:bg-coral text-white font-mono text-xs uppercase tracking-wider font-bold py-2.5 px-5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <span>Proceed to Voice Recording</span>
                <ArrowRight size={13} />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-mono text-zinc-500 hover:text-black py-2.5 px-3 rounded-xl cursor-pointer"
                >
                  Save &amp; Return
                </button>

                {activeTab === "voice" && recordingMode === "steps" && currentPromptIndex < GUIDED_PROMPTS.length - 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentPromptIndex(prev => prev + 1);
                      setReRecordingPromptId(null);
                    }}
                    className="bg-zinc-800 hover:bg-black text-white font-mono text-xs uppercase tracking-wider font-bold py-2.5 px-4 rounded-xl flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <span>Next Question</span>
                    <ArrowRight size={13} />
                  </button>
                )}

                {/* Direct Submit Voice Brief Button */}
                <button
                  type="button"
                  onClick={handleSubmitVoiceBrief}
                  disabled={isSubmittingBrief}
                  className="bg-coral hover:bg-coral/90 text-white font-mono text-xs uppercase tracking-wider font-bold py-2.5 px-5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-xs disabled:opacity-50"
                  title="Submit voice brief directly so admin can review in dashboard"
                >
                  {isSubmittingBrief ? (
                    <>
                      <Loader2 size={13} className="animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send size={13} />
                      <span>Submit Voice Brief</span>
                    </>
                  )}
                </button>
              </>
            )}
          </div>

        </div>
      </>
    )}

      </div>
    </div>
  );
}
