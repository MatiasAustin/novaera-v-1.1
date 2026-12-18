"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { 
  ArrowLeft, 
  ArrowRight, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  Upload, 
  X, 
  FileText, 
  Trash2, 
  ExternalLink,
  Clock,
  Sparkles,
  ChevronRight,
  HelpCircle,
  Copy,
  Check,
  Building,
  Target,
  Users,
  Palette,
  Layout,
  FileCheck,
  Settings,
  Compass,
  Search,
  CalendarCheck,
  Award,
  Mic,
  Volume2
} from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { dbStore } from "@/lib/db";
import { OnboardingAnswers, OnboardingFile, CompetitorBenchmark } from "@/lib/types";
import { GuidedVoiceModal } from "@/components/onboarding/GuidedVoiceModal";
import { VoiceRecorder } from "@/components/onboarding/VoiceRecorder";

// STEP DEFINITIONS
const STEPS = [
  { number: 1, id: "business", label: "Business", icon: Building },
  { number: 2, id: "goals", label: "Goals", icon: Target },
  { number: 3, id: "audience", label: "Audience", icon: Users },
  { number: 4, id: "brand", label: "Brand", icon: Palette },
  { number: 5, id: "structure", label: "Structure", icon: Layout },
  { number: 6, id: "content", label: "Content", icon: FileCheck },
  { number: 7, id: "features", label: "Features", icon: Settings },
  { number: 8, id: "competitors", label: "Competitors", icon: Compass },
  { number: 9, id: "seo", label: "SEO", icon: Search },
  { number: 10, id: "project", label: "Project", icon: CalendarCheck },
  { number: 11, id: "review", label: "Review", icon: Award },
];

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

const PRIMARY_GOALS_OPTIONS = [
  "Generate Leads",
  "Get More Bookings",
  "Sell Products",
  "Sell Services",
  "Build Brand Authority",
  "Improve Credibility",
  "Launch a New Business",
  "Replace Existing Website",
  "Generate Direct Inquiries",
  "Drive Calls",
  "Other"
];

const PRIMARY_ACTIONS_OPTIONS = [
  "Book a Call",
  "Submit an Enquiry",
  "Direct Chat",
  "Call",
  "Purchase",
  "Book an Appointment",
  "Visit Physical Location",
  "Other"
];

const CUSTOMER_LOCATIONS_OPTIONS = [
  "Singapore",
  "Indonesia",
  "Malaysia",
  "Australia",
  "Global",
  "Other"
];

const DECISION_FACTORS_OPTIONS = [
  "Price",
  "Quality",
  "Trust",
  "Location",
  "Speed",
  "Experience",
  "Reviews",
  "Brand",
  "Expertise",
  "Other"
];

const BRAND_PERSONALITY_OPTIONS = [
  "Premium",
  "Modern",
  "Minimal",
  "Luxury",
  "Bold",
  "Friendly",
  "Professional",
  "Playful",
  "Elegant",
  "Technical",
  "Trustworthy",
  "Other"
];

const REQUIRED_PAGES_OPTIONS = [
  "Home",
  "About",
  "Services",
  "Portfolio",
  "Case Studies",
  "Products",
  "Pricing",
  "Contact",
  "FAQ",
  "Blog",
  "Testimonials",
  "Careers",
  "Locations",
  "Booking",
  "Other"
];

const ASSET_CATEGORIES = [
  "Logo",
  "Brand Guidelines",
  "Professional Photography",
  "Product Photography",
  "Videos",
  "Testimonials",
  "Case Studies",
  "Service Descriptions",
  "Product Information",
  "Team Information",
  "Company Story",
  "FAQ",
  "Reviews"
];

const FEATURE_OPTIONS = [
  "Lead Form",
  "Messaging Integration",
  "Booking System",
  "Online Payment",
  "E-commerce",
  "Product Catalogue",
  "CMS",
  "Blog",
  "Newsletter",
  "Google Maps",
  "Social Media Integration",
  "CRM Integration",
  "Email Automation",
  "Analytics",
  "Meta Pixel",
  "Google Analytics",
  "Multi-language",
  "Membership",
  "Customer Login",
  "Other"
];

function WebsiteOnboardingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tokenParam = searchParams.get("token");
  const clarifyParam = searchParams.get("clarify") === "true";

  // State Management
  const [currentStep, setCurrentStep] = useState(1);
  const [resumeToken, setResumeToken] = useState(tokenParam || "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<any>(null);
  const [lastSavedTime, setLastSavedTime] = useState<string>("");
  const [copiedToken, setCopiedToken] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploadedFiles, setUploadedFiles] = useState<OnboardingFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const contentFileInputRef = useRef<HTMLInputElement>(null);

  // Guided Voice Recording State
  const [guidedVoiceOpen, setGuidedVoiceOpen] = useState(false);
  const [stepVoiceOpen, setStepVoiceOpen] = useState<number | null>(null);

  // Form State
  const [answers, setAnswers] = useState<OnboardingAnswers>({
    businessName: "",
    industry: "F&B",
    industryOther: "",
    currentWebsiteUrl: "",
    instagramUrl: "",
    tiktokUrl: "",
    facebookUrl: "",
    googleBusinessUrl: "",
    businessEmail: "",
    businessPhone: "",
    businessCountry: "Singapore",
    businessCity: "Singapore",
    additionalLocations: "",
    businessDescription: "",
    primaryGoals: ["Generate Leads"],
    primaryGoalOther: "",
    primaryAction: "Book a Call",
    primaryActionOther: "",
    currentProblems: "",
    successMetrics: "",
    primaryCustomer: "",
    customerLocations: ["Singapore"],
    customerLocationOther: "",
    customerType: "Both",
    pricePositioning: "Premium",
    customerPainPoints: "",
    decisionFactors: ["Trust", "Quality"],
    decisionFactorOther: "",
    hasBrandGuidelines: "No",
    brandPersonality: ["Modern", "Premium"],
    brandPersonalityOther: "",
    brandFeelDescription: "",
    avoidStyles: "",
    hasExistingStructure: "No",
    requiredPages: ["Home", "About", "Services", "Contact"],
    requiredPageOther: "",
    additionalPages: "",
    navigationPreference: "",
    assetAvailability: {},
    hasWebsiteCopy: "Partial",
    features: ["Lead Form", "Messaging Integration", "Analytics"],
    featureOther: "",
    ecommerceProductCount: "",
    ecommercePaymentProvider: "",
    ecommerceShippingRequirements: "",
    ecommerceInventorySystem: "",
    ecommerceOtherIntegrations: "",
    bookingPlatform: "",
    bookingCalendar: "",
    bookingDuration: "",
    bookingLocation: "",
    bookingPaymentRequired: "No",
    crmName: "",
    crmIntegrationRequirements: "",
    competitors: [
      { url: "", like: "", dislike: "" }
    ],
    designReferences: [""],
    benchmarkWebsites: "",
    avoidWebsites: "",
    primaryKeywords: [""],
    targetLocations: ["Singapore"],
    targetLocationOther: "",
    seoGoogleBusinessUrl: "",
    currentlyRanksOnGoogle: "Not Sure",
    usesGoogleSearchConsole: "Not Sure",
    specificTargetFocus: "",
    desiredLaunchDate: "",
    projectPriority: "Standard",
    primaryContactName: "",
    primaryContactEmail: "",
    primaryContactPhone: "",
    primaryContactRole: "",
    decisionMakerName: "",
    decisionMakerEmail: "",
    decisionMakerRole: "",
    approverName: "",
    approverEmail: "",
    feedbackProcess: "Single Decision Maker",
    deadlinesOrConstraints: ""
  });

  const [declarationAccuracy, setDeclarationAccuracy] = useState(false);
  const [declarationScope, setDeclarationScope] = useState(false);

  // Initialize draft / resume token on load
  useEffect(() => {
    // Generate token if not present
    let activeToken = resumeToken;
    if (!activeToken) {
      activeToken = `tok_${Math.random().toString(36).substring(2, 10)}`;
      setResumeToken(activeToken);
    }

    // Try loading existing draft from localStorage or server
    const localDraft = localStorage.getItem(`novaera_onboarding_draft_${activeToken}`);
    if (localDraft) {
      try {
        const parsed = JSON.parse(localDraft);
        if (parsed.answers) setAnswers(parsed.answers);
        if (parsed.uploadedFiles) setUploadedFiles(parsed.uploadedFiles);
        if (parsed.step) setCurrentStep(parsed.step);
        setLastSavedTime(new Date(parsed.updatedAt || Date.now()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      } catch (e) {
        console.error("Failed to parse local draft", e);
      }
    } else if (tokenParam) {
      // Fetch from API
      fetch(`/api/onboarding/draft?token=${tokenParam}`)
        .then(res => res.json())
        .then(data => {
          if (data.draft) {
            setAnswers(prev => ({ ...prev, ...data.draft.answers }));
            if (data.draft.uploadedFiles) setUploadedFiles(data.draft.uploadedFiles);
            if (data.draft.step) setCurrentStep(data.draft.step);
            setLastSavedTime("Just now");
          }
        })
        .catch(err => console.error("Could not fetch remote draft", err));
    }

    // Track analytics event: onboarding_started
    fetch("/api/onboarding/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventName: "onboarding_started",
        step: 1,
        sessionId: activeToken
      })
    }).catch(() => {});
  }, [resumeToken, tokenParam]);

  // Update answer helper
  const setField = <K extends keyof OnboardingAnswers>(key: K, value: OnboardingAnswers[K]) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
    // Clear error for field if exists
    if (errors[key]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  // Toggle multi-select array helper
  const toggleArrayItem = (key: keyof OnboardingAnswers, item: string) => {
    const list = (answers[key] as string[]) || [];
    const next = list.includes(item)
      ? list.filter(x => x !== item)
      : [...list, item];
    setField(key, next as any);
  };

  // Step Validation Logic
  const validateStep = (step: number): boolean => {
    const errs: Record<string, string> = {};

    if (step === 1) {
      if (!answers.businessName.trim()) {
        errs.businessName = "Please enter your business or brand name.";
      }
      if (!answers.businessEmail.trim() || !answers.businessEmail.includes("@")) {
        errs.businessEmail = "Please enter a valid business email address.";
      }
      if (!answers.businessCountry.trim()) {
        errs.businessCountry = "Please specify your primary business country.";
      }
      if (!answers.businessCity.trim()) {
        errs.businessCity = "Please specify your city.";
      }
      if (!answers.businessDescription.trim() || answers.businessDescription.trim().length < 15) {
        errs.businessDescription = "Please provide a brief 2-3 sentence description of your business.";
      }
    } else if (step === 2) {
      if (!answers.primaryGoals || answers.primaryGoals.length === 0) {
        errs.primaryGoals = "Please select at least one primary website goal.";
      }
      if (!answers.primaryAction) {
        errs.primaryAction = "Please select the single most important action for visitors.";
      }
    } else if (step === 3) {
      if (!answers.primaryCustomer.trim()) {
        errs.primaryCustomer = "Please describe your ideal target customer.";
      }
    } else if (step === 4) {
      if (answers.brandPersonality.length > 5) {
        errs.brandPersonality = "Please select a maximum of 5 brand personality traits.";
      }
    } else if (step === 5) {
      if (answers.requiredPages.length === 0) {
        errs.requiredPages = "Please select at least one required page.";
      }
    } else if (step === 10) {
      if (!answers.primaryContactName.trim()) {
        errs.primaryContactName = "Please enter the primary contact's name.";
      }
      if (!answers.primaryContactEmail.trim() || !answers.primaryContactEmail.includes("@")) {
        errs.primaryContactEmail = "Please enter a valid email for the primary contact.";
      }
    } else if (step === 11) {
      if (!declarationAccuracy) {
        errs.declarationAccuracy = "Please confirm that the information provided is accurate.";
      }
      if (!declarationScope) {
        errs.declarationScope = "Please acknowledge that major changes may affect timeline and scope.";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Next / Back Navigation
  const handleNext = () => {
    if (!validateStep(currentStep)) {
      window.scrollTo({ top: 120, behavior: "smooth" });
      return;
    }

    // Auto-save on next
    saveDraft(currentStep + 1);

    // Track step completion analytics
    fetch("/api/onboarding/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventName: "onboarding_step_completed",
        step: currentStep,
        sessionId: resumeToken
      })
    }).catch(() => {});

    setCurrentStep(prev => Math.min(prev + 1, 11));
    window.scrollTo({ top: 80, behavior: "smooth" });
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 80, behavior: "smooth" });
  };

  const jumpToStep = (stepNumber: number) => {
    setCurrentStep(stepNumber);
    window.scrollTo({ top: 80, behavior: "smooth" });
  };

  // Save draft logic
  const saveDraft = async (stepToSave = currentStep) => {
    // Sanitize uploadedFiles for localStorage to omit large data URLs
    const sanitizedFiles = uploadedFiles.map(f => ({
      ...f,
      url: f.url && f.url.startsWith("data:") ? "" : f.url
    }));

    const payload = {
      token: resumeToken,
      service: "Website Development",
      step: stepToSave,
      answers,
      uploadedFiles: sanitizedFiles,
      updatedAt: new Date().toISOString()
    };

    // Save to localStorage immediately
    try {
      localStorage.setItem(`novaera_onboarding_draft_${resumeToken}`, JSON.stringify(payload));
      setLastSavedTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    } catch (err) {
      console.warn("Could not cache draft to localStorage:", err);
    }

    // Sync to API
    try {
      await fetch("/api/onboarding/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.log("Draft saved locally (offline).");
    }
  };

  // File Upload Handler
  const handleFileUpload = async (files: FileList | null, category = "Brand Asset") => {
    if (!files || files.length === 0) return;
    setUploading(true);

    try {
      const formData = new FormData();
      Array.from(files).forEach(f => formData.append("files", f));
      formData.append("category", category);

      const res = await fetch("/api/onboarding/upload", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      if (data.success && data.files) {
        setUploadedFiles(prev => [...prev, ...data.files]);
        // Track file uploaded analytics
        fetch("/api/onboarding/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            eventName: "file_uploaded",
            step: currentStep,
            sessionId: resumeToken,
            metadata: { count: data.files.length }
          })
        }).catch(() => {});
      } else if (data.error) {
        alert(data.error);
      }
    } catch (e: any) {
      alert("Failed to upload file: " + e.message);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
      if (contentFileInputRef.current) contentFileInputRef.current.value = "";
    }
  };

  const removeFile = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  // Inline Voice Recording Handler
  const handleInlineVoiceUpload = async (
    stepNum: number,
    category: string,
    fieldTarget: keyof OnboardingAnswers,
    blob: Blob,
    transcript?: string
  ) => {
    if (transcript && transcript.trim()) {
      const current = (answers[fieldTarget] as string) || "";
      const updated = current ? `${current}\n\n${transcript.trim()}` : transcript.trim();
      setField(fieldTarget, updated);
    }

    try {
      const fileName = `voice-step${stepNum}-${Date.now()}.webm`;
      const file = new File([blob], fileName, { type: blob.type || "audio/webm" });
      const fd = new FormData();
      fd.append("files", file);
      fd.append("category", category);
      const res = await fetch("/api/onboarding/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.files && data.files.length > 0) {
        setUploadedFiles(prev => [...prev, data.files[0]]);
      }
    } catch (e) {
      console.warn("Inline voice upload error:", e);
    }
    setStepVoiceOpen(null);
  };

  // Submission Handler
  const handleSubmit = async () => {
    if (!validateStep(11)) {
      window.scrollTo({ top: 120, behavior: "smooth" });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        businessName: answers.businessName,
        businessEmail: answers.businessEmail,
        businessPhone: answers.businessPhone,
        clientName: answers.primaryContactName || answers.businessName,
        service: "Website Development",
        answers,
        uploadedFiles,
        declarationAccuracy,
        declarationScope,
        resumeToken
      };

      const res = await fetch("/api/onboarding/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await res.json();
      if (result.success && result.submission) {
        // Save into local dbStore as well so admin dashboard in this browser displays it immediately
        try {
          dbStore.saveOnboardingSubmission(result.submission);
        } catch (dbErr) {
          console.warn("LocalStoreAdapter save error:", dbErr);
        }

        setIsSubmitted(true);
        setSubmissionResult(result.submission);
        // Clear local draft
        try {
          localStorage.removeItem(`novaera_onboarding_draft_${resumeToken}`);
        } catch (e) {}
        window.scrollTo({ top: 40, behavior: "smooth" });
      } else {
        alert(result.error || "Failed to submit onboarding brief.");
      }
    } catch (err: any) {
      alert("Submission error: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Copy resume URL
  const copyResumeUrl = () => {
    const url = `${window.location.origin}/onboarding/website?token=${resumeToken}`;
    navigator.clipboard.writeText(url);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2500);
  };

  // SUCCESS STATE VIEW
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-brand-bg-light text-brand-black flex flex-col font-sans">
        <Navigation />

        <main className="grow flex items-center justify-center py-20 px-6 max-w-4xl mx-auto w-full">
          <div className="bg-white border border-brand-border rounded-3xl p-8 sm:p-14 shadow-xl text-center w-full max-w-2xl animate-in zoom-in-95 duration-300">
            {/* Coral Checkmark icon */}
            <div className="w-20 h-20 bg-coral/10 text-coral rounded-full flex items-center justify-center mx-auto mb-8 border-2 border-coral/30">
              <CheckCircle2 size={44} className="text-coral" />
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-coral font-bold mb-4 bg-coral/10 px-3 py-1 rounded-full border border-coral/20">
              <span className="w-1.5 h-1.5 rounded-full bg-coral animate-pulse" />
              Submission Catalogued
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-brand-black mb-4">
              Your Website Brief Is In.
            </h1>

            <p className="text-zinc-600 text-base md:text-lg leading-relaxed max-w-lg mx-auto mb-10">
              We&apos;ve received your strategic requirements for <strong>{submissionResult?.company || answers.businessName}</strong>. Our team will review your brief and use it to prepare the next stage of your website project.
            </p>

            {/* Status cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-10">
              <div className="bg-brand-bg-light border border-zinc-200 rounded-2xl p-5">
                <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 block mb-1 font-semibold">
                  Project Status
                </span>
                <span className="font-display font-bold text-lg text-brand-black flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Brief Submitted
                </span>
                <p className="text-zinc-500 text-xs mt-1">Stored securely in NOVAERA CRM.</p>
              </div>

              <div className="bg-brand-bg-light border border-zinc-200 rounded-2xl p-5">
                <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 block mb-1 font-semibold">
                  Next Step
                </span>
                <span className="font-display font-bold text-lg text-coral">
                  Strategy & Production Planning
                </span>
                <p className="text-zinc-500 text-xs mt-1">Lead engineer & director review.</p>
              </div>
            </div>

            {/* Confirmation note */}
            <div className="bg-zinc-50 border border-zinc-200/80 rounded-xl p-4 text-left text-xs text-zinc-600 mb-8 flex items-start gap-3">
              <Clock size={16} className="text-coral shrink-0 mt-0.5" />
              <div>
                <strong className="text-brand-black block font-semibold mb-0.5">Confirmation Dispatched:</strong>
                A full confirmation copy has been sent to <strong>{answers.businessEmail}</strong>. Expect your scheduled walkthrough call within 2 business days.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="bg-brand-black hover:bg-coral text-white font-mono text-xs uppercase tracking-widest font-bold py-4 px-8 rounded-xl transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                <span>Back To NOVAERA</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  // Active Multi-Step View
  return (
    <div className="min-h-screen bg-brand-bg-light text-brand-black flex flex-col font-sans selection:bg-brand-black selection:text-white">
      <Navigation />

      {/* Sticky Step Progress Header */}
      <div className="sticky top-[69px] z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          
          {/* Mobile Step Indicator */}
          <div className="flex items-center gap-2 sm:hidden">
            <span className="w-7 h-7 rounded-full bg-coral text-white text-xs font-mono font-bold flex items-center justify-center">
              {currentStep}
            </span>
            <div className="text-left">
              <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase block leading-none">
                STEP {currentStep} OF 11
              </span>
              <span className="text-xs font-display font-bold text-brand-black">
                {STEPS[currentStep - 1]?.label}
              </span>
            </div>
          </div>

          {/* Desktop Step Stepper */}
          <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
            {STEPS.map((step) => {
              const isCurrent = currentStep === step.number;
              const isPast = currentStep > step.number;
              const Icon = step.icon;

              return (
                <button
                  key={step.number}
                  onClick={() => jumpToStep(step.number)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all shrink-0 cursor-pointer ${
                    isCurrent 
                      ? "bg-coral text-white font-bold shadow-xs" 
                      : isPast 
                      ? "bg-zinc-100 text-zinc-800 hover:bg-zinc-200/80 font-medium" 
                      : "text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50"
                  }`}
                >
                  {isPast ? (
                    <CheckCircle2 size={12} className="text-emerald-600" />
                  ) : (
                    <span className="text-[10px]">{step.number.toString().padStart(2, "0")}</span>
                  )}
                  <span className="hidden md:inline text-[11px]">{step.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Action: Save & Continue Later */}
          <div className="flex items-center gap-3">
            {lastSavedTime && (
              <span className="hidden lg:inline text-[10px] font-mono text-zinc-400">
                Saved {lastSavedTime}
              </span>
            )}
            <button
              onClick={() => {
                saveDraft();
                setSaveModalOpen(true);
              }}
              className="font-mono text-[11px] uppercase tracking-wider font-bold text-zinc-600 hover:text-coral border border-zinc-200 hover:border-coral bg-white py-1.5 px-3 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Save size={13} className="text-coral" />
              <span className="hidden sm:inline">Save & Continue</span>
              <span className="sm:hidden">Save</span>
            </button>
          </div>
        </div>

        {/* Linear Progress Bar */}
        <div className="w-full bg-zinc-100 h-1">
          <div 
            className="bg-coral h-1 transition-all duration-300"
            style={{ width: `${(currentStep / 11) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Multi-Step Form Container */}
      <main className="grow py-10 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto w-full">
        
        {/* Clarification Alert Banner (if client returned from clarification link) */}
        {clarifyParam && (
          <div className="mb-8 bg-amber-50 border border-amber-300 rounded-2xl p-5 flex items-start gap-4 text-left animate-in fade-in">
            <HelpCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-display font-bold text-sm text-amber-900 mb-1">
                Strategic Clarification Requested
              </h4>
              <p className="text-amber-800 text-xs leading-relaxed">
                NOVAERA&apos;s technical team has requested clarifying inputs on specific sections of your brief. Please review your answers, update the required parameters, and proceed to Submit.
              </p>
            </div>
          </div>
        )}

        {/* GUIDED VOICE ONBOARDING BANNER */}
        <div className="mb-8 p-5 rounded-3xl bg-linear-to-r from-coral/10 via-white to-purple-50 border border-coral/20 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs animate-in fade-in">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-coral text-white flex items-center justify-center shrink-0 shadow-xs">
              <Mic size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-extrabold text-sm sm:text-base text-brand-black">
                  Prefer speaking instead of typing?
                </h3>
                <span className="bg-coral text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Guided Voice
                </span>
              </div>
              <p className="text-zinc-500 text-xs mt-0.5 leading-relaxed">
                Walk through 6 core prompts verbally. We record, transcribe, and attach your voice audio for our production team.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setGuidedVoiceOpen(true)}
            className="font-mono text-xs uppercase tracking-wider font-bold bg-brand-black hover:bg-coral text-white py-2.5 px-5 rounded-xl transition-all shrink-0 flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <Mic size={14} />
            <span>Open Guided Voice Mode</span>
          </button>
        </div>

        {/* FORM CONTAINER CARD */}
        <div className="bg-white border border-brand-border rounded-3xl p-6 sm:p-10 md:p-12 shadow-sm text-left">
          
          {/* ========================================================================= */}
          {/* STEP 1: BUSINESS INFORMATION */}
          {/* ========================================================================= */}
          {currentStep === 1 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-coral font-bold block mb-2">
                  01 // BUSINESS INFORMATION
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight mb-2">
                  Let&apos;s Start With Your Business.
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Help us understand what your business does and where you want the website to take you.
                </p>
              </div>

              <div className="space-y-6">
                {/* Business Name */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Business / Brand Name <span className="text-coral">*</span>
                  </label>
                  <input
                    type="text"
                    value={answers.businessName}
                    onChange={(e) => setField("businessName", e.target.value)}
                    placeholder="e.g. AURA Bistro or DERMO SENS Clinic"
                    className={`w-full bg-brand-bg-light border ${
                      errors.businessName ? "border-coral bg-coral/5" : "border-zinc-200"
                    } focus:border-coral focus:bg-white rounded-xl px-4 py-3.5 text-sm outline-hidden transition-all`}
                  />
                  {errors.businessName && (
                    <p className="text-coral text-xs mt-1.5 flex items-center gap-1 font-mono">
                      <AlertCircle size={12} /> {errors.businessName}
                    </p>
                  )}
                </div>

                {/* Industry Dropdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Industry <span className="text-coral">*</span>
                    </label>
                    <select
                      value={answers.industry}
                      onChange={(e) => setField("industry", e.target.value)}
                      className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral focus:bg-white rounded-xl px-4 py-3.5 text-sm outline-hidden transition-all cursor-pointer"
                    >
                      {INDUSTRIES.map((ind) => (
                        <option key={ind} value={ind}>{ind}</option>
                      ))}
                    </select>
                  </div>

                  {answers.industry === "Other" && (
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                        Specify Industry
                      </label>
                      <input
                        type="text"
                        value={answers.industryOther || ""}
                        onChange={(e) => setField("industryOther", e.target.value)}
                        placeholder="e.g. Clean Energy Tech"
                        className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3.5 text-sm outline-hidden"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Current Website URL (If Any)
                    </label>
                    <input
                      type="url"
                      value={answers.currentWebsiteUrl || ""}
                      onChange={(e) => setField("currentWebsiteUrl", e.target.value)}
                      placeholder="https://example.com"
                      className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral focus:bg-white rounded-xl px-4 py-3.5 text-sm outline-hidden transition-all"
                    />
                  </div>
                </div>

                {/* Social Channels & Google Business Profile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Instagram URL
                    </label>
                    <input
                      type="text"
                      value={answers.instagramUrl || ""}
                      onChange={(e) => setField("instagramUrl", e.target.value)}
                      placeholder="https://instagram.com/yourbrand"
                      className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      TikTok URL
                    </label>
                    <input
                      type="text"
                      value={answers.tiktokUrl || ""}
                      onChange={(e) => setField("tiktokUrl", e.target.value)}
                      placeholder="https://tiktok.com/@yourbrand"
                      className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Facebook URL
                    </label>
                    <input
                      type="text"
                      value={answers.facebookUrl || ""}
                      onChange={(e) => setField("facebookUrl", e.target.value)}
                      placeholder="https://facebook.com/yourbrand"
                      className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Google Business Profile URL
                    </label>
                    <input
                      type="text"
                      value={answers.googleBusinessUrl || ""}
                      onChange={(e) => setField("googleBusinessUrl", e.target.value)}
                      placeholder="https://maps.google.com/?cid=..."
                      className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden"
                    />
                  </div>
                </div>

                {/* Contact Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Business Email <span className="text-coral">*</span>
                    </label>
                    <input
                      type="email"
                      value={answers.businessEmail}
                      onChange={(e) => setField("businessEmail", e.target.value)}
                      placeholder="director@yourcompany.com"
                      className={`w-full bg-brand-bg-light border ${
                        errors.businessEmail ? "border-coral bg-coral/5" : "border-zinc-200"
                      } focus:border-coral focus:bg-white rounded-xl px-4 py-3.5 text-sm outline-hidden transition-all`}
                    />
                    {errors.businessEmail && (
                      <p className="text-coral text-xs mt-1.5 flex items-center gap-1 font-mono">
                        <AlertCircle size={12} /> {errors.businessEmail}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Business Phone / Mobile
                    </label>
                    <input
                      type="tel"
                      value={answers.businessPhone || ""}
                      onChange={(e) => setField("businessPhone", e.target.value)}
                      placeholder="+65 9123 4567"
                      className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3.5 text-sm outline-hidden"
                    />
                  </div>
                </div>

                {/* Business Location */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Country <span className="text-coral">*</span>
                    </label>
                    <input
                      type="text"
                      value={answers.businessCountry}
                      onChange={(e) => setField("businessCountry", e.target.value)}
                      placeholder="e.g. Singapore"
                      className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      City <span className="text-coral">*</span>
                    </label>
                    <input
                      type="text"
                      value={answers.businessCity}
                      onChange={(e) => setField("businessCity", e.target.value)}
                      placeholder="e.g. Singapore"
                      className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Additional Locations
                    </label>
                    <input
                      type="text"
                      value={answers.additionalLocations || ""}
                      onChange={(e) => setField("additionalLocations", e.target.value)}
                      placeholder="e.g. Kuala Lumpur, Sydney"
                      className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold">
                      In 2–3 sentences, what does your business do? <span className="text-coral">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setStepVoiceOpen(prev => prev === 1 ? null : 1)}
                      className="text-coral hover:text-black font-mono text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Mic size={12} />
                      <span>{stepVoiceOpen === 1 ? "Close Voice Input" : "Speak Answer"}</span>
                    </button>
                  </div>

                  {stepVoiceOpen === 1 && (
                    <div className="mb-3">
                      <VoiceRecorder
                        promptTitle="Speak Your Business Overview"
                        promptDescription="Describe your products, audience, and value proposition. We'll transcribe it into the box below and save the audio."
                        onRecordingComplete={(blob, duration, transcript) =>
                          handleInlineVoiceUpload(1, "Voice Note: Business Description", "businessDescription", blob, transcript)
                        }
                        onCancel={() => setStepVoiceOpen(null)}
                      />
                    </div>
                  )}

                  <textarea
                    rows={3}
                    value={answers.businessDescription}
                    onChange={(e) => setField("businessDescription", e.target.value)}
                    placeholder="Describe your core product or service, your primary audience, and the key outcome you deliver."
                    className={`w-full bg-brand-bg-light border ${
                      errors.businessDescription ? "border-coral bg-coral/5" : "border-zinc-200"
                    } focus:border-coral focus:bg-white rounded-xl px-4 py-3.5 text-sm outline-hidden transition-all leading-relaxed`}
                  />
                  {errors.businessDescription && (
                    <p className="text-coral text-xs mt-1.5 flex items-center gap-1 font-mono">
                      <AlertCircle size={12} /> {errors.businessDescription}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 2: WEBSITE GOALS */}
          {/* ========================================================================= */}
          {currentStep === 2 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-coral font-bold block mb-2">
                  02 // WEBSITE GOALS
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight mb-2">
                  What Should This Website Achieve?
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Clarify the exact conversion objective and business milestone for this infrastructure.
                </p>
              </div>

              <div className="space-y-6">
                {/* Primary Goals Multi-Select */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-3">
                    Primary Goals (Select All That Apply) <span className="text-coral">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {PRIMARY_GOALS_OPTIONS.map((goal) => {
                      const isSelected = answers.primaryGoals.includes(goal);
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => toggleArrayItem("primaryGoals", goal)}
                          className={`p-3.5 rounded-xl border text-left text-xs font-mono transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? "bg-brand-black text-white border-brand-black font-bold shadow-xs"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200 hover:border-zinc-300"
                          }`}
                        >
                          <span>{goal}</span>
                          {isSelected && <Check size={14} className="text-coral shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {errors.primaryGoals && (
                    <p className="text-coral text-xs mt-2 flex items-center gap-1 font-mono">
                      <AlertCircle size={12} /> {errors.primaryGoals}
                    </p>
                  )}
                </div>

                {/* Primary Single Action */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-3">
                    What is the single most important action you want visitors to take? <span className="text-coral">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {PRIMARY_ACTIONS_OPTIONS.map((act) => {
                      const isSelected = answers.primaryAction === act;
                      return (
                        <button
                          key={act}
                          type="button"
                          onClick={() => setField("primaryAction", act)}
                          className={`p-3 rounded-xl border text-left text-xs font-mono transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? "bg-coral text-white border-coral font-bold shadow-xs"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200 hover:border-zinc-300"
                          }`}
                        >
                          <span>{act}</span>
                          {isSelected && <Check size={14} className="text-white shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Current Problems */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Current Problem: What is wrong with your current website or online presence?
                  </label>
                  <textarea
                    rows={3}
                    value={answers.currentProblems || ""}
                    onChange={(e) => setField("currentProblems", e.target.value)}
                    placeholder="e.g. Too slow on mobile, doesn't reflect our premium pricing, high bounce rate, confusing navigation, no direct booking system."
                    className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3.5 text-sm outline-hidden leading-relaxed"
                  />
                </div>

                {/* Success Metric */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Success Metric: How will you know this website is successful?
                  </label>
                  <textarea
                    rows={2}
                    value={answers.successMetrics || ""}
                    onChange={(e) => setField("successMetrics", e.target.value)}
                    placeholder="e.g. Generate 30+ qualified consultation bookings/mo, reduce customer acquisition cost by 25%, rank #1 for local search."
                    className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3.5 text-sm outline-hidden leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 3: TARGET AUDIENCE */}
          {/* ========================================================================= */}
          {currentStep === 3 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-coral font-bold block mb-2">
                  03 // TARGET AUDIENCE
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight mb-2">
                  Who Are We Building This For?
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Design decisions are shaped by the psychology and behavior of your highest-value buyer.
                </p>
              </div>

              <div className="space-y-6">
                {/* Primary Customer */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Who is your ideal customer? <span className="text-coral">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={answers.primaryCustomer}
                    onChange={(e) => setField("primaryCustomer", e.target.value)}
                    placeholder="e.g. High-net-worth professionals aged 30-55 in Singapore seeking specialized health and aesthetic clinical treatments."
                    className={`w-full bg-brand-bg-light border ${
                      errors.primaryCustomer ? "border-coral bg-coral/5" : "border-zinc-200"
                    } focus:border-coral focus:bg-white rounded-xl px-4 py-3.5 text-sm outline-hidden transition-all leading-relaxed`}
                  />
                  {errors.primaryCustomer && (
                    <p className="text-coral text-xs mt-1.5 flex items-center gap-1 font-mono">
                      <AlertCircle size={12} /> {errors.primaryCustomer}
                    </p>
                  )}
                </div>

                {/* Customer Location & Type & Price Positioning */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Customer Type
                    </label>
                    <div className="space-y-2">
                      {["B2C", "B2B", "Both"].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setField("customerType", type)}
                          className={`w-full p-2.5 rounded-xl border text-xs font-mono text-left px-3.5 transition-all flex items-center justify-between cursor-pointer ${
                            answers.customerType === type
                              ? "bg-brand-black text-white border-brand-black font-bold"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200"
                          }`}
                        >
                          <span>{type}</span>
                          {answers.customerType === type && <Check size={12} className="text-coral" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Price Positioning
                    </label>
                    <div className="space-y-2">
                      {["Budget", "Mid-Market", "Premium", "Luxury"].map((pos) => (
                        <button
                          key={pos}
                          type="button"
                          onClick={() => setField("pricePositioning", pos)}
                          className={`w-full p-2.5 rounded-xl border text-xs font-mono text-left px-3.5 transition-all flex items-center justify-between cursor-pointer ${
                            answers.pricePositioning === pos
                              ? "bg-brand-black text-white border-brand-black font-bold"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200"
                          }`}
                        >
                          <span>{pos}</span>
                          {answers.pricePositioning === pos && <Check size={12} className="text-coral" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Geographic Reach
                    </label>
                    <div className="space-y-1.5">
                      {CUSTOMER_LOCATIONS_OPTIONS.map((loc) => {
                        const isSel = answers.customerLocations.includes(loc);
                        return (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => toggleArrayItem("customerLocations", loc)}
                            className={`w-full p-2 rounded-lg border text-[11px] font-mono text-left px-3 transition-all flex items-center justify-between cursor-pointer ${
                              isSel
                                ? "bg-coral/10 text-coral border-coral font-bold"
                                : "bg-brand-bg-light text-zinc-600 border-zinc-200"
                            }`}
                          >
                            <span>{loc}</span>
                            {isSel && <Check size={12} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Customer Pain Points */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Customer Pain Points: What problem does your customer want solved?
                  </label>
                  <textarea
                    rows={2}
                    value={answers.customerPainPoints || ""}
                    onChange={(e) => setField("customerPainPoints", e.target.value)}
                    placeholder="e.g. Frustrated with low-quality generic providers; wants transparent pricing and dependable expert execution."
                    className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden leading-relaxed"
                  />
                </div>

                {/* Decision Factors */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Customer Decision Factors: What usually makes someone choose your business?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DECISION_FACTORS_OPTIONS.map((factor) => {
                      const isSel = answers.decisionFactors.includes(factor);
                      return (
                        <button
                          key={factor}
                          type="button"
                          onClick={() => toggleArrayItem("decisionFactors", factor)}
                          className={`py-2 px-3.5 rounded-lg border text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer ${
                            isSel
                              ? "bg-brand-black text-white border-brand-black font-bold"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200 hover:border-zinc-300"
                          }`}
                        >
                          {isSel && <Check size={12} className="text-coral" />}
                          <span>{factor}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 4: BRAND DIRECTION */}
          {/* ========================================================================= */}
          {currentStep === 4 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-coral font-bold block mb-2">
                  04 // BRAND DIRECTION
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight mb-2">
                  Let&apos;s Define The Brand.
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Establish the visual tone, asset availability, and brand personality benchmarks.
                </p>
              </div>

              <div className="space-y-6">
                {/* Guidelines Status */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-3">
                    Do you already have brand guidelines?
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Yes", "Partial", "No"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setField("hasBrandGuidelines", opt)}
                        className={`p-3.5 rounded-xl border text-center font-mono text-xs transition-all font-bold cursor-pointer ${
                          answers.hasBrandGuidelines === opt
                            ? "bg-brand-black text-white border-brand-black"
                            : "bg-brand-bg-light text-zinc-700 border-zinc-200"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Upload Zone */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Upload Brand Assets (Logo, Guidelines, Typography, Palette, ZIP)
                  </label>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleFileUpload(e.dataTransfer.files, "Brand Assets");
                    }}
                    className="border-2 border-dashed border-zinc-300 hover:border-coral bg-brand-bg-light/60 hover:bg-white rounded-2xl p-8 text-center cursor-pointer transition-all duration-200"
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      multiple
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files, "Brand Assets")}
                    />
                    <Upload size={32} className="text-coral mx-auto mb-3" />
                    <span className="font-display font-bold text-sm text-brand-black block mb-1">
                      {uploading ? "Uploading files..." : "Click or Drag & Drop Brand Files Here"}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                      PNG, JPG, SVG, PDF, ZIP • Max 50MB Recommended
                    </span>
                  </div>

                  {/* Uploaded Files List */}
                  {uploadedFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block font-semibold">
                        Uploaded Assets ({uploadedFiles.length}):
                      </span>
                      {uploadedFiles.map((file) => (
                        <div 
                          key={file.id} 
                          className="flex items-center justify-between p-3 bg-zinc-50 border border-zinc-200 rounded-xl text-xs"
                        >
                          <div className="flex items-center gap-2.5 truncate">
                            <FileText size={16} className="text-coral shrink-0" />
                            <span className="font-mono text-zinc-800 truncate">{file.name}</span>
                            <span className="text-[10px] font-mono text-zinc-400">
                              ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(file.id)}
                            className="p-1 text-zinc-400 hover:text-red-500 transition-colors border-0 bg-transparent cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Brand Personality Tags */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-mono text-xs uppercase tracking-wider text-brand-black font-bold">
                      Brand Personality (Select Up To 5)
                    </label>
                    <span className="text-[10px] font-mono text-zinc-400">
                      {answers.brandPersonality.length}/5 Selected
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {BRAND_PERSONALITY_OPTIONS.map((trait) => {
                      const isSel = answers.brandPersonality.includes(trait);
                      return (
                        <button
                          key={trait}
                          type="button"
                          onClick={() => {
                            if (!isSel && answers.brandPersonality.length >= 5) return;
                            toggleArrayItem("brandPersonality", trait);
                          }}
                          className={`py-2 px-3.5 rounded-lg border text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer ${
                            isSel
                              ? "bg-coral text-white border-coral font-bold shadow-xs"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200 hover:border-zinc-300"
                          }`}
                        >
                          {isSel && <Check size={12} />}
                          <span>{trait}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.brandPersonality && (
                    <p className="text-coral text-xs mt-1.5 flex items-center gap-1 font-mono">
                      <AlertCircle size={12} /> {errors.brandPersonality}
                    </p>
                  )}
                </div>

                {/* Brand Feel */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Describe how you want the brand to feel.
                  </label>
                  <textarea
                    rows={2}
                    value={answers.brandFeelDescription || ""}
                    onChange={(e) => setField("brandFeelDescription", e.target.value)}
                    placeholder="e.g. Editorial, calm clinical authority, whisper luxury, minimal clutter, fast and architectural."
                    className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden leading-relaxed"
                  />
                </div>

                {/* Styles to Avoid */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Are there any colors, styles, or visual directions we should avoid?
                  </label>
                  <textarea
                    rows={2}
                    value={answers.avoidStyles || ""}
                    onChange={(e) => setField("avoidStyles", e.target.value)}
                    placeholder="e.g. No dark mode, avoid neon gradients, no generic stock photos of corporate handshakes, no playful rounded fonts."
                    className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 5: WEBSITE STRUCTURE */}
          {/* ========================================================================= */}
          {currentStep === 5 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-coral font-bold block mb-2">
                  05 // WEBSITE STRUCTURE
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight mb-2">
                  What Should We Build?
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Map out the required page architecture and navigation hierarchy.
                </p>
              </div>

              <div className="space-y-6">
                {/* Existing Structure status */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-3">
                    Do you have an existing website structure?
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Yes", "No", "Not Sure"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setField("hasExistingStructure", opt)}
                        className={`p-3.5 rounded-xl border text-center font-mono text-xs transition-all font-bold cursor-pointer ${
                          answers.hasExistingStructure === opt
                            ? "bg-brand-black text-white border-brand-black"
                            : "bg-brand-bg-light text-zinc-700 border-zinc-200"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Required Pages Multi-Select */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-3">
                    Required Pages (Select All Needed) <span className="text-coral">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {REQUIRED_PAGES_OPTIONS.map((pg) => {
                      const isSel = answers.requiredPages.includes(pg);
                      return (
                        <button
                          key={pg}
                          type="button"
                          onClick={() => toggleArrayItem("requiredPages", pg)}
                          className={`p-3 rounded-xl border text-left text-xs font-mono transition-all flex items-center justify-between cursor-pointer ${
                            isSel
                              ? "bg-brand-black text-white border-brand-black font-bold shadow-xs"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200 hover:border-zinc-300"
                          }`}
                        >
                          <span>{pg}</span>
                          {isSel && <Check size={14} className="text-coral" />}
                        </button>
                      );
                    })}
                  </div>
                  {errors.requiredPages && (
                    <p className="text-coral text-xs mt-2 flex items-center gap-1 font-mono">
                      <AlertCircle size={12} /> {errors.requiredPages}
                    </p>
                  )}
                </div>

                {/* Additional Pages */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Do you need additional custom pages?
                  </label>
                  <textarea
                    rows={2}
                    value={answers.additionalPages || ""}
                    onChange={(e) => setField("additionalPages", e.target.value)}
                    placeholder="e.g. VIP Waitlist Landing Page, Executive Doctors Biography, Private Event Inquiries."
                    className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden leading-relaxed"
                  />
                </div>

                {/* Navigation Preference */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Navigation Preference: What should be the primary navigation or menu structure?
                  </label>
                  <textarea
                    rows={2}
                    value={answers.navigationPreference || ""}
                    onChange={(e) => setField("navigationPreference", e.target.value)}
                    placeholder="e.g. Clean header with 4 core links, sticky CTA button 'Book Consultation', minimal mobile drawer."
                    className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 6: CONTENT & ASSETS */}
          {/* ========================================================================= */}
          {currentStep === 6 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-coral font-bold block mb-2">
                  06 // CONTENT & ASSETS
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight mb-2">
                  What Content Do You Already Have?
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Let us know which media and narrative assets are ready vs. what NOVAERA should produce.
                </p>
              </div>

              <div className="space-y-6">
                {/* Asset Availability Matrix */}
                <div className="overflow-x-auto border border-zinc-200 rounded-2xl">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-zinc-100/70 border-b border-zinc-200 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        <th className="p-3.5 font-bold">Category</th>
                        <th className="p-3.5 text-center">Available</th>
                        <th className="p-3.5 text-center">Need NOVAERA</th>
                        <th className="p-3.5 text-center">Provide Later</th>
                        <th className="p-3.5 text-center">N/A</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 font-mono">
                      {ASSET_CATEGORIES.map((cat) => {
                        const currentVal = answers.assetAvailability[cat] || "Will provide later";
                        return (
                          <tr key={cat} className="hover:bg-zinc-50/60 transition-colors">
                            <td className="p-3.5 font-bold text-zinc-800">{cat}</td>
                            {["Available", "Need NOVAERA to create", "Will provide later", "Not applicable"].map((statusOpt) => {
                              const checked = currentVal === statusOpt;
                              return (
                                <td key={statusOpt} className="p-3.5 text-center">
                                  <input
                                    type="radio"
                                    name={`asset_${cat}`}
                                    checked={checked}
                                    onChange={() => {
                                      setField("assetAvailability", {
                                        ...answers.assetAvailability,
                                        [cat]: statusOpt
                                      });
                                    }}
                                    className="accent-coral cursor-pointer"
                                  />
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Content Upload Drag & Drop Area */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Upload Content Files (Photography, Copy, Sitemaps, Presentations, ZIP)
                  </label>
                  <div 
                    onClick={() => contentFileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleFileUpload(e.dataTransfer.files, "Content Asset");
                    }}
                    className="border-2 border-dashed border-zinc-300 hover:border-coral bg-brand-bg-light/60 hover:bg-white rounded-2xl p-6 text-center cursor-pointer transition-all"
                  >
                    <input
                      type="file"
                      ref={contentFileInputRef}
                      multiple
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files, "Content Asset")}
                    />
                    <Upload size={28} className="text-coral mx-auto mb-2" />
                    <span className="font-display font-bold text-xs text-brand-black block mb-1">
                      {uploading ? "Uploading assets..." : "Click or Drop Content Files Here (Images, Videos, PDF, DOCX, PPTX, XLSX, ZIP)"}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                      Max 50MB Per File
                    </span>
                  </div>

                  {uploadedFiles.length > 0 && (
                    <div className="mt-3 space-y-1.5">
                      {uploadedFiles.map((file) => (
                        <div 
                          key={file.id} 
                          className="flex items-center justify-between p-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-xs"
                        >
                          <div className="flex items-center gap-2 truncate">
                            <FileText size={14} className="text-coral shrink-0" />
                            <span className="font-mono text-zinc-800 truncate">{file.name}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(file.id)}
                            className="p-1 text-zinc-400 hover:text-red-500 cursor-pointer border-0 bg-transparent"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Copywriting Option */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-3">
                    Do you already have website copy?
                  </label>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {["Yes", "Partial", "No"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setField("hasWebsiteCopy", opt)}
                        className={`p-3.5 rounded-xl border text-center font-mono text-xs transition-all font-bold cursor-pointer ${
                          answers.hasWebsiteCopy === opt
                            ? "bg-brand-black text-white border-brand-black"
                            : "bg-brand-bg-light text-zinc-700 border-zinc-200"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {answers.hasWebsiteCopy === "No" && (
                    <div className="bg-coral/10 border border-coral/20 rounded-xl p-4 text-xs font-mono text-coral font-semibold">
                      ✨ NOVAERA can develop conversion website copy as part of the project scope.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 7: FEATURES & FUNCTIONALITY */}
          {/* ========================================================================= */}
          {currentStep === 7 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-coral font-bold block mb-2">
                  07 // FEATURES & FUNCTIONALITY
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight mb-2">
                  How Should The Website Work?
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Select integrations and functional modules required for production.
                </p>
              </div>

              <div className="space-y-6">
                {/* Feature Multi-select */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-3">
                    Select Required Features
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {FEATURE_OPTIONS.map((feat) => {
                      const isSel = answers.features.includes(feat);
                      return (
                        <button
                          key={feat}
                          type="button"
                          onClick={() => toggleArrayItem("features", feat)}
                          className={`p-3 rounded-xl border text-left text-xs font-mono transition-all flex items-center justify-between cursor-pointer ${
                            isSel
                              ? "bg-brand-black text-white border-brand-black font-bold shadow-xs"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200 hover:border-zinc-300"
                          }`}
                        >
                          <span>{feat}</span>
                          {isSel && <Check size={14} className="text-coral" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* CONDITIONAL: E-COMMERCE */}
                {answers.features.includes("E-commerce") && (
                  <div className="p-6 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-4 animate-in fade-in duration-200">
                    <h3 className="font-display font-bold text-sm text-brand-black flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      E-Commerce Specification
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                          Estimated Number of Products
                        </label>
                        <input
                          type="text"
                          value={answers.ecommerceProductCount || ""}
                          onChange={(e) => setField("ecommerceProductCount", e.target.value)}
                          placeholder="e.g. 15 SKUs"
                          className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                          Preferred Payment Provider
                        </label>
                        <input
                          type="text"
                          value={answers.ecommercePaymentProvider || ""}
                          onChange={(e) => setField("ecommercePaymentProvider", e.target.value)}
                          placeholder="e.g. Stripe, HitPay, Shopify Payments"
                          className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                          Shipping Requirements
                        </label>
                        <input
                          type="text"
                          value={answers.ecommerceShippingRequirements || ""}
                          onChange={(e) => setField("ecommerceShippingRequirements", e.target.value)}
                          placeholder="e.g. Local Singapore delivery, NinjaVan API"
                          className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                          Inventory & Other Integrations
                        </label>
                        <input
                          type="text"
                          value={answers.ecommerceInventorySystem || ""}
                          onChange={(e) => setField("ecommerceInventorySystem", e.target.value)}
                          placeholder="e.g. Existing POS sync or standalone"
                          className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* CONDITIONAL: BOOKING */}
                {answers.features.includes("Booking System") && (
                  <div className="p-6 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-4 animate-in fade-in duration-200">
                    <h3 className="font-display font-bold text-sm text-brand-black flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      Booking System Specification
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                          Booking Platform Preference
                        </label>
                        <input
                          type="text"
                          value={answers.bookingPlatform || ""}
                          onChange={(e) => setField("bookingPlatform", e.target.value)}
                          placeholder="e.g. Custom Headless, Calendly, Acuity, SevenRooms"
                          className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                          Appointment Duration
                        </label>
                        <input
                          type="text"
                          value={answers.bookingDuration || ""}
                          onChange={(e) => setField("bookingDuration", e.target.value)}
                          placeholder="e.g. 45 min consultation"
                          className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                          Location (Online or Physical)
                        </label>
                        <input
                          type="text"
                          value={answers.bookingLocation || ""}
                          onChange={(e) => setField("bookingLocation", e.target.value)}
                          placeholder="e.g. Clinic Suite in Orchard"
                          className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                          Payment Required at Booking?
                        </label>
                        <select
                          value={answers.bookingPaymentRequired || "No"}
                          onChange={(e) => setField("bookingPaymentRequired", e.target.value)}
                          className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden cursor-pointer"
                        >
                          <option value="No">No (Free consultation)</option>
                          <option value="Yes">Yes (Deposit or full fee)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* CONDITIONAL: CRM */}
                {answers.features.includes("CRM Integration") && (
                  <div className="p-6 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-4 animate-in fade-in duration-200">
                    <h3 className="font-display font-bold text-sm text-brand-black flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      CRM Specification
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                          CRM Platform Name
                        </label>
                        <input
                          type="text"
                          value={answers.crmName || ""}
                          onChange={(e) => setField("crmName", e.target.value)}
                          placeholder="e.g. HubSpot, Salesforce, Pipedrive, ActiveCampaign"
                          className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                          Integration Requirements
                        </label>
                        <input
                          type="text"
                          value={answers.crmIntegrationRequirements || ""}
                          onChange={(e) => setField("crmIntegrationRequirements", e.target.value)}
                          placeholder="e.g. Auto-tag leads by UTM campaign, webhook sync"
                          className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 8: COMPETITORS & REFERENCES */}
          {/* ========================================================================= */}
          {currentStep === 8 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-coral font-bold block mb-2">
                  08 // COMPETITORS & REFERENCES
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight mb-2">
                  Show Us What You Like.
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Benchmark competitor strengths and visual inspirations to guide our art direction.
                </p>
              </div>

              <div className="space-y-6">
                {/* Competitors (Up to 5) */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="font-mono text-xs uppercase tracking-wider text-brand-black font-bold">
                      Competitor Websites (Up to 5)
                    </label>
                    {answers.competitors.length < 5 && (
                      <button
                        type="button"
                        onClick={() => setField("competitors", [...answers.competitors, { url: "", like: "", dislike: "" }])}
                        className="text-[11px] font-mono text-coral hover:underline font-bold cursor-pointer"
                      >
                        + Add Competitor
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {answers.competitors.map((comp, idx) => (
                      <div key={idx} className="p-4 bg-brand-bg-light border border-zinc-200 rounded-2xl space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase text-zinc-400 font-bold">
                            Competitor 0{idx + 1}
                          </span>
                          {answers.competitors.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const copy = answers.competitors.filter((_, i) => i !== idx);
                                setField("competitors", copy);
                              }}
                              className="text-zinc-400 hover:text-red-500 cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          )}
                        </div>

                        <input
                          type="url"
                          value={comp.url}
                          onChange={(e) => {
                            const copy = [...answers.competitors];
                            copy[idx].url = e.target.value;
                            setField("competitors", copy);
                          }}
                          placeholder="Website URL (e.g. https://competitor.com)"
                          className="w-full bg-white border border-zinc-200 rounded-xl p-2.5 text-xs outline-hidden"
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={comp.like}
                            onChange={(e) => {
                              const copy = [...answers.competitors];
                              copy[idx].like = e.target.value;
                              setField("competitors", copy);
                            }}
                            placeholder="What do you like? (e.g. photography, clean layout)"
                            className="w-full bg-white border border-zinc-200 rounded-xl p-2 text-xs outline-hidden"
                          />
                          <input
                            type="text"
                            value={comp.dislike}
                            onChange={(e) => {
                              const copy = [...answers.competitors];
                              copy[idx].dislike = e.target.value;
                              setField("competitors", copy);
                            }}
                            placeholder="What do you dislike? (e.g. slow load speed, dense text)"
                            className="w-full bg-white border border-zinc-200 rounded-xl p-2 text-xs outline-hidden"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Design References */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="font-mono text-xs uppercase tracking-wider text-brand-black font-bold">
                      Design References (Websites, Dribbble, Behance, Instagram)
                    </label>
                    {answers.designReferences.length < 5 && (
                      <button
                        type="button"
                        onClick={() => setField("designReferences", [...answers.designReferences, ""])}
                        className="text-[11px] font-mono text-coral hover:underline font-bold cursor-pointer"
                      >
                        + Add Reference Link
                      </button>
                    )}
                  </div>
                  <div className="space-y-2">
                    {answers.designReferences.map((refUrl, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="url"
                          value={refUrl}
                          onChange={(e) => {
                            const copy = [...answers.designReferences];
                            copy[idx] = e.target.value;
                            setField("designReferences", copy);
                          }}
                          placeholder="https://..."
                          className="w-full bg-brand-bg-light border border-zinc-200 rounded-xl p-2.5 text-xs outline-hidden"
                        />
                        {answers.designReferences.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const copy = answers.designReferences.filter((_, i) => i !== idx);
                              setField("designReferences", copy);
                            }}
                            className="p-2 text-zinc-400 hover:text-red-500 cursor-pointer"
                          >
                            <X size={14} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benchmark Sites & Anti-References */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    What websites best represent the quality or direction you want?
                  </label>
                  <textarea
                    rows={2}
                    value={answers.benchmarkWebsites || ""}
                    onChange={(e) => setField("benchmarkWebsites", e.target.value)}
                    placeholder="e.g. Apple's product showcase clarity with Aesop's typography restraint."
                    className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    What do you absolutely NOT want your website to look like?
                  </label>
                  <textarea
                    rows={2}
                    value={answers.avoidWebsites || ""}
                    onChange={(e) => setField("avoidWebsites", e.target.value)}
                    placeholder="e.g. No template-looking layouts with cheesy illustrations or distracting popup banners."
                    className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 9: SEO & DISCOVERABILITY */}
          {/* ========================================================================= */}
          {currentStep === 9 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-coral font-bold block mb-2">
                  09 // SEO & DISCOVERABILITY
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight mb-2">
                  How Should People Find You?
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Identify target search queries and local ranking objectives.
                </p>
              </div>

              <div className="space-y-6">
                {/* Primary Keywords */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-mono text-xs uppercase tracking-wider text-brand-black font-bold">
                      Primary SEO Target Keywords
                    </label>
                    <button
                      type="button"
                      onClick={() => setField("primaryKeywords", [...answers.primaryKeywords, ""])}
                      className="text-[11px] font-mono text-coral hover:underline font-bold cursor-pointer"
                    >
                      + Add Keyword
                    </button>
                  </div>
                  <div className="space-y-2">
                    {answers.primaryKeywords.map((kw, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={kw}
                          onChange={(e) => {
                            const copy = [...answers.primaryKeywords];
                            copy[idx] = e.target.value;
                            setField("primaryKeywords", copy);
                          }}
                          placeholder="e.g. aesthetic clinic singapore, private dining tanjong pagar"
                          className="w-full bg-brand-bg-light border border-zinc-200 rounded-xl p-2.5 text-xs outline-hidden"
                        />
                        {answers.primaryKeywords.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const copy = answers.primaryKeywords.filter((_, i) => i !== idx);
                              setField("primaryKeywords", copy);
                            }}
                            className="p-2 text-zinc-400 hover:text-red-500 cursor-pointer"
                          >
                            <X size={14} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Target Locations */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Target Geographic Search Regions
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Singapore", "Indonesia", "Malaysia", "Australia", "Global", "Other"].map((loc) => {
                      const isSel = answers.targetLocations.includes(loc);
                      return (
                        <button
                          key={loc}
                          type="button"
                          onClick={() => toggleArrayItem("targetLocations", loc)}
                          className={`py-2 px-3.5 rounded-lg border text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer ${
                            isSel
                              ? "bg-brand-black text-white border-brand-black font-bold"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200"
                          }`}
                        >
                          {isSel && <Check size={12} className="text-coral" />}
                          <span>{loc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Google Ranking & Search Console status */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Do you currently rank on Google?
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Yes", "No", "Not Sure"].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setField("currentlyRanksOnGoogle", opt)}
                          className={`p-2.5 rounded-xl border text-center font-mono text-xs font-bold cursor-pointer ${
                            answers.currentlyRanksOnGoogle === opt
                              ? "bg-coral text-white border-coral"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Google Search Console Active?
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Yes", "No", "Not Sure"].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setField("usesGoogleSearchConsole", opt)}
                          className={`p-2.5 rounded-xl border text-center font-mono text-xs font-bold cursor-pointer ${
                            answers.usesGoogleSearchConsole === opt
                              ? "bg-coral text-white border-coral"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Specific Target Focus */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Are there specific services, locations, or keywords you want to dominate?
                  </label>
                  <textarea
                    rows={2}
                    value={answers.specificTargetFocus || ""}
                    onChange={(e) => setField("specificTargetFocus", e.target.value)}
                    placeholder="e.g. We want to be the #1 recommendation when someone searches 'luxury boutique stay singapore'."
                    className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 10: PROJECT & APPROVAL */}
          {/* ========================================================================= */}
          {currentStep === 10 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-coral font-bold block mb-2">
                  10 // PROJECT & APPROVAL
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight mb-2">
                  Let&apos;s Set Expectations.
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Establish key milestones, contact coordination, and the final review authority.
                </p>
              </div>

              <div className="space-y-6">
                {/* Desired Launch Date & Priority */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Desired Launch Date
                    </label>
                    <input
                      type="date"
                      value={answers.desiredLaunchDate || ""}
                      onChange={(e) => setField("desiredLaunchDate", e.target.value)}
                      className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl p-3.5 text-sm outline-hidden cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                      Project Priority
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Standard", "High Priority", "Urgent"].map((prio) => (
                        <button
                          key={prio}
                          type="button"
                          onClick={() => setField("projectPriority", prio)}
                          className={`p-3 rounded-xl border text-center font-mono text-xs font-bold transition-all cursor-pointer ${
                            answers.projectPriority === prio
                              ? "bg-coral text-white border-coral shadow-xs"
                              : "bg-brand-bg-light text-zinc-700 border-zinc-200"
                          }`}
                        >
                          {prio}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Primary Contact Details */}
                <div className="p-5 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-4">
                  <h3 className="font-display font-bold text-sm text-brand-black">
                    Primary Operational Contact (Day-to-day coordination)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                        Full Name <span className="text-coral">*</span>
                      </label>
                      <input
                        type="text"
                        value={answers.primaryContactName}
                        onChange={(e) => setField("primaryContactName", e.target.value)}
                        placeholder="e.g. Marcus Thorne"
                        className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                      />
                      {errors.primaryContactName && (
                        <p className="text-coral text-xs mt-1 font-mono">{errors.primaryContactName}</p>
                      )}
                    </div>
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                        Email Address <span className="text-coral">*</span>
                      </label>
                      <input
                        type="email"
                        value={answers.primaryContactEmail}
                        onChange={(e) => setField("primaryContactEmail", e.target.value)}
                        placeholder="marcus@company.com"
                        className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                      />
                      {errors.primaryContactEmail && (
                        <p className="text-coral text-xs mt-1 font-mono">{errors.primaryContactEmail}</p>
                      )}
                    </div>
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                        Phone / Mobile
                      </label>
                      <input
                        type="tel"
                        value={answers.primaryContactPhone || ""}
                        onChange={(e) => setField("primaryContactPhone", e.target.value)}
                        placeholder="+65 9123 4567"
                        className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-zinc-700 font-bold mb-1">
                        Role / Title
                      </label>
                      <input
                        type="text"
                        value={answers.primaryContactRole || ""}
                        onChange={(e) => setField("primaryContactRole", e.target.value)}
                        placeholder="e.g. Head of Marketing, Founder"
                        className="w-full bg-white border border-zinc-200 rounded-xl p-3 text-xs outline-hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Decision Maker & Final Approver */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-3">
                    <h4 className="font-display font-bold text-xs text-brand-black">Decision Maker</h4>
                    <input
                      type="text"
                      value={answers.decisionMakerName || ""}
                      onChange={(e) => setField("decisionMakerName", e.target.value)}
                      placeholder="Name (e.g. CEO / Owner)"
                      className="w-full bg-white border border-zinc-200 rounded-xl p-2.5 text-xs outline-hidden"
                    />
                    <input
                      type="email"
                      value={answers.decisionMakerEmail || ""}
                      onChange={(e) => setField("decisionMakerEmail", e.target.value)}
                      placeholder="Email"
                      className="w-full bg-white border border-zinc-200 rounded-xl p-2.5 text-xs outline-hidden"
                    />
                  </div>

                  <div className="p-5 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-3">
                    <h4 className="font-display font-bold text-xs text-brand-black">Website Final Approver</h4>
                    <input
                      type="text"
                      value={answers.approverName || ""}
                      onChange={(e) => setField("approverName", e.target.value)}
                      placeholder="Name"
                      className="w-full bg-white border border-zinc-200 rounded-xl p-2.5 text-xs outline-hidden"
                    />
                    <input
                      type="email"
                      value={answers.approverEmail || ""}
                      onChange={(e) => setField("approverEmail", e.target.value)}
                      placeholder="Email"
                      className="w-full bg-white border border-zinc-200 rounded-xl p-2.5 text-xs outline-hidden"
                    />
                  </div>
                </div>

                {/* Feedback Process */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Feedback Process
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Single Decision Maker", "Multiple Stakeholders", "Not Sure"].map((proc) => (
                      <button
                        key={proc}
                        type="button"
                        onClick={() => setField("feedbackProcess", proc)}
                        className={`p-3 rounded-xl border text-center font-mono text-xs font-bold cursor-pointer ${
                          answers.feedbackProcess === proc
                            ? "bg-brand-black text-white border-brand-black"
                            : "bg-brand-bg-light text-zinc-700 border-zinc-200"
                        }`}
                      >
                        {proc}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hard Deadlines or Constraints */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-brand-black font-bold mb-2">
                    Are there any hard deadlines or events we need to work around?
                  </label>
                  <textarea
                    rows={2}
                    value={answers.deadlinesOrConstraints || ""}
                    onChange={(e) => setField("deadlinesOrConstraints", e.target.value)}
                    placeholder="e.g. Launching product at trade conference on October 15; existing hosting expires next month."
                    className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl px-4 py-3 text-sm outline-hidden leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 11: FINAL REVIEW & SUBMISSION */}
          {/* ========================================================================= */}
          {currentStep === 11 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-coral font-bold block mb-2">
                  11 // FINAL REVIEW & SUBMISSION
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-black tracking-tight mb-2">
                  Review Your Website Brief.
                </h2>
                <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                  Verify the catalogued parameters before submitting to our engineering team. Click &quot;Edit&quot; on any section to modify.
                </p>
              </div>

              {/* SECTION AUDIT CARDS */}
              <div className="space-y-4">
                
                {/* 1. Business */}
                <div className="border border-zinc-200 rounded-2xl p-5 bg-brand-bg-light/40">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-display font-bold text-sm text-brand-black">01 Business Information</span>
                    <button 
                      type="button" 
                      onClick={() => jumpToStep(1)} 
                      className="text-coral font-mono text-xs font-bold hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="text-xs text-zinc-600 space-y-1 font-mono">
                    <div><strong>Brand:</strong> {answers.businessName || "Not Provided"}</div>
                    <div><strong>Industry:</strong> {answers.industry}</div>
                    <div><strong>Email:</strong> {answers.businessEmail}</div>
                    <div><strong>Location:</strong> {answers.businessCity}, {answers.businessCountry}</div>
                    <div className="text-zinc-500 line-clamp-2 mt-1">{answers.businessDescription}</div>
                  </div>
                </div>

                {/* 2. Goals */}
                <div className="border border-zinc-200 rounded-2xl p-5 bg-brand-bg-light/40">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-display font-bold text-sm text-brand-black">02 Website Goals</span>
                    <button 
                      type="button" 
                      onClick={() => jumpToStep(2)} 
                      className="text-coral font-mono text-xs font-bold hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="text-xs text-zinc-600 space-y-1 font-mono">
                    <div><strong>Primary Action:</strong> <span className="text-coral font-bold">{answers.primaryAction}</span></div>
                    <div><strong>Goals:</strong> {answers.primaryGoals.join(", ")}</div>
                    {answers.successMetrics && <div><strong>Success Metric:</strong> {answers.successMetrics}</div>}
                  </div>
                </div>

                {/* 3. Audience */}
                <div className="border border-zinc-200 rounded-2xl p-5 bg-brand-bg-light/40">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-display font-bold text-sm text-brand-black">03 Target Audience</span>
                    <button 
                      type="button" 
                      onClick={() => jumpToStep(3)} 
                      className="text-coral font-mono text-xs font-bold hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="text-xs text-zinc-600 space-y-1 font-mono">
                    <div><strong>Type:</strong> {answers.customerType} • <strong>Positioning:</strong> {answers.pricePositioning}</div>
                    <div><strong>Customer Profile:</strong> {answers.primaryCustomer}</div>
                  </div>
                </div>

                {/* 4. Brand */}
                <div className="border border-zinc-200 rounded-2xl p-5 bg-brand-bg-light/40">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-display font-bold text-sm text-brand-black">04 Brand Direction</span>
                    <button 
                      type="button" 
                      onClick={() => jumpToStep(4)} 
                      className="text-coral font-mono text-xs font-bold hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="text-xs text-zinc-600 space-y-1 font-mono">
                    <div><strong>Guidelines Status:</strong> {answers.hasBrandGuidelines}</div>
                    <div><strong>Personality:</strong> {answers.brandPersonality.join(", ")}</div>
                    {answers.brandFeelDescription && <div><strong>Feel:</strong> {answers.brandFeelDescription}</div>}
                  </div>
                </div>

                {/* 5. Structure */}
                <div className="border border-zinc-200 rounded-2xl p-5 bg-brand-bg-light/40">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-display font-bold text-sm text-brand-black">05 Website Structure</span>
                    <button 
                      type="button" 
                      onClick={() => jumpToStep(5)} 
                      className="text-coral font-mono text-xs font-bold hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="text-xs text-zinc-600 space-y-1 font-mono">
                    <div><strong>Required Pages:</strong> {answers.requiredPages.join(", ")}</div>
                    {answers.additionalPages && <div><strong>Additional:</strong> {answers.additionalPages}</div>}
                  </div>
                </div>

                {/* 6. Content */}
                <div className="border border-zinc-200 rounded-2xl p-5 bg-brand-bg-light/40">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-display font-bold text-sm text-brand-black">06 Content & Assets</span>
                    <button 
                      type="button" 
                      onClick={() => jumpToStep(6)} 
                      className="text-coral font-mono text-xs font-bold hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="text-xs text-zinc-600 space-y-1 font-mono">
                    <div><strong>Website Copy:</strong> {answers.hasWebsiteCopy}</div>
                    <div><strong>Uploaded Assets:</strong> {uploadedFiles.length} files attached</div>
                  </div>
                </div>

                {/* 7. Features */}
                <div className="border border-zinc-200 rounded-2xl p-5 bg-brand-bg-light/40">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-display font-bold text-sm text-brand-black">07 Features & Functionality</span>
                    <button 
                      type="button" 
                      onClick={() => jumpToStep(7)} 
                      className="text-coral font-mono text-xs font-bold hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="text-xs text-zinc-600 space-y-1 font-mono">
                    <div><strong>Selected Features:</strong> {answers.features.join(", ")}</div>
                  </div>
                </div>

                {/* 8. Competitors */}
                <div className="border border-zinc-200 rounded-2xl p-5 bg-brand-bg-light/40">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-display font-bold text-sm text-brand-black">08 Competitors & References</span>
                    <button 
                      type="button" 
                      onClick={() => jumpToStep(8)} 
                      className="text-coral font-mono text-xs font-bold hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="text-xs text-zinc-600 space-y-1 font-mono">
                    <div><strong>Competitors Logged:</strong> {answers.competitors.filter(c => c.url).length} URL(s)</div>
                    <div><strong>Design References:</strong> {answers.designReferences.filter(r => r).length} Link(s)</div>
                  </div>
                </div>

                {/* 9. SEO */}
                <div className="border border-zinc-200 rounded-2xl p-5 bg-brand-bg-light/40">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-display font-bold text-sm text-brand-black">09 SEO & Discoverability</span>
                    <button 
                      type="button" 
                      onClick={() => jumpToStep(9)} 
                      className="text-coral font-mono text-xs font-bold hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="text-xs text-zinc-600 space-y-1 font-mono">
                    <div><strong>Keywords:</strong> {answers.primaryKeywords.filter(k => k).join(", ") || "None specified"}</div>
                    <div><strong>Target Locations:</strong> {answers.targetLocations.join(", ")}</div>
                  </div>
                </div>

                {/* 10. Project Details */}
                <div className="border border-zinc-200 rounded-2xl p-5 bg-brand-bg-light/40">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-display font-bold text-sm text-brand-black">10 Project Details & Contacts</span>
                    <button 
                      type="button" 
                      onClick={() => jumpToStep(10)} 
                      className="text-coral font-mono text-xs font-bold hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="text-xs text-zinc-600 space-y-1 font-mono">
                    <div><strong>Target Launch:</strong> {answers.desiredLaunchDate || "Flexible"} • <strong>Priority:</strong> {answers.projectPriority}</div>
                    <div><strong>Primary Contact:</strong> {answers.primaryContactName} ({answers.primaryContactEmail})</div>
                    <div><strong>Feedback Process:</strong> {answers.feedbackProcess}</div>
                  </div>
                </div>
              </div>

              {/* CLIENT DECLARATION */}
              <div className="p-6 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-3">
                <h3 className="font-display font-bold text-sm text-brand-black">
                  Client Strategic Declaration
                </h3>

                <label className="flex items-start gap-3 text-xs text-zinc-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={declarationAccuracy}
                    onChange={(e) => setDeclarationAccuracy(e.target.checked)}
                    className="accent-coral mt-0.5"
                  />
                  <span>
                    I confirm that the information provided is accurate and represents the current requirements for this website project. <span className="text-coral">*</span>
                  </span>
                </label>
                {errors.declarationAccuracy && (
                  <p className="text-coral text-xs ml-6 font-mono">{errors.declarationAccuracy}</p>
                )}

                <label className="flex items-start gap-3 text-xs text-zinc-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={declarationScope}
                    onChange={(e) => setDeclarationScope(e.target.checked)}
                    className="accent-coral mt-0.5"
                  />
                  <span>
                    I understand that major changes to the approved scope may affect timeline and project cost. <span className="text-coral">*</span>
                  </span>
                </label>
                {errors.declarationScope && (
                  <p className="text-coral text-xs ml-6 font-mono">{errors.declarationScope}</p>
                )}
              </div>

              {/* SUBMIT BUTTON */}
              <div className="text-center pt-4">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleSubmit}
                  className="w-full bg-coral hover:bg-coral-hover text-white font-mono text-sm uppercase tracking-widest font-bold py-5 px-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Submitting Website Brief...</span>
                  ) : (
                    <>
                      <span>SUBMIT WEBSITE BRIEF</span>
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
                <p className="text-zinc-400 text-xs mt-3 font-mono">
                  Once submitted, NOVAERA will review your brief and prepare the website production plan.
                </p>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP CONTROLS FOOTER */}
          {/* ========================================================================= */}
          {currentStep < 11 && (
            <div className="mt-10 pt-6 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="w-full sm:w-auto font-mono text-xs uppercase tracking-wider font-bold text-zinc-600 hover:text-black border border-zinc-200 hover:border-zinc-400 py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={handleNext}
                className="w-full sm:w-auto bg-brand-black hover:bg-coral text-white font-mono text-xs uppercase tracking-widest font-bold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Continue</span>
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>
      </main>

      {/* SAVE & CONTINUE LATER MODAL */}
      {saveModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 text-left shadow-2xl border border-zinc-100 animate-in zoom-in-95">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <CheckCircle2 size={24} />
            </div>

            <h3 className="font-display font-extrabold text-2xl text-brand-black mb-2">
              Progress Saved.
            </h3>
            <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed mb-6">
              Your brief answers and uploaded files have been saved securely. Use this unique link to resume anytime from any device.
            </p>

            <div className="bg-brand-bg-light border border-zinc-200 rounded-xl p-3 flex items-center justify-between gap-2 mb-6">
              <span className="font-mono text-xs text-zinc-600 truncate">
                {typeof window !== "undefined" ? `${window.location.origin}/onboarding/website?token=${resumeToken}` : resumeToken}
              </span>
              <button
                type="button"
                onClick={copyResumeUrl}
                className="shrink-0 bg-white border border-zinc-200 hover:border-coral p-2 rounded-lg text-zinc-600 hover:text-coral transition-colors cursor-pointer"
              >
                {copiedToken ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSaveModalOpen(false)}
              className="w-full bg-brand-black hover:bg-coral text-white font-mono text-xs uppercase tracking-widest font-bold py-3.5 rounded-xl transition-colors cursor-pointer"
            >
              Continue Onboarding
            </button>
          </div>
        </div>
      )}

      {/* GUIDED VOICE ONBOARDING MODAL */}
      <GuidedVoiceModal
        isOpen={guidedVoiceOpen}
        onClose={() => setGuidedVoiceOpen(false)}
        answers={answers}
        onUpdateAnswers={(updates) => setAnswers(prev => ({ ...prev, ...updates }))}
        onAddUploadedFile={(file) => setUploadedFiles(prev => [...prev, file])}
        uploadedFiles={uploadedFiles}
        onRemoveUploadedFile={removeFile}
        onSaveDraft={() => saveDraft()}
        resumeToken={resumeToken}
        onDirectSubmitSuccess={(submission) => {
          setIsSubmitted(true);
          setSubmissionResult(submission);
          setGuidedVoiceOpen(false);
          window.scrollTo({ top: 40, behavior: "smooth" });
        }}
      />

      <Footer />
    </div>
  );
}

export default function WebsiteOnboardingPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-brand-bg-light flex flex-col items-center justify-center font-mono text-xs text-zinc-400 gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-coral border-t-transparent animate-spin" />
          <span>LOADING STRATEGIC ONBOARDING...</span>
        </div>
      }
    >
      <WebsiteOnboardingContent />
    </React.Suspense>
  );
}

