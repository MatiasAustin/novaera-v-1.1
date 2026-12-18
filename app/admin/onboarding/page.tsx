"use client";

import React, { useState, useEffect } from "react";
import { 
  ClipboardCheck, 
  Search, 
  Filter, 
  Calendar, 
  Building, 
  User, 
  Mail, 
  Phone, 
  ExternalLink, 
  Download, 
  FileText, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Trash2, 
  X, 
  Check, 
  Eye, 
  ArrowUpRight, 
  FolderPlus, 
  TrendingUp, 
  BarChart2, 
  HelpCircle,
  Printer,
  ChevronDown,
  Copy,
  Sparkles,
  Mic,
  Volume2,
  Receipt,
  Kanban,
  Upload,
  FileSignature
} from "lucide-react";
import { dbStore } from "@/lib/db";
import { 
  OnboardingSubmission, 
  OnboardingStatus, 
  OnboardingNote, 
  OnboardingStatusHistory, 
  ClarificationRequest,
  OnboardingAgreementConfig
} from "@/lib/types";
import { 
  resolveAgreementConfig, 
  formatIDR, 
  formatSGD, 
  DEFAULT_EXCHANGE_RATE, 
  DEFAULT_DEV_FEE_IDR, 
  DEFAULT_MAINT_STANDARD_IDR, 
  DEFAULT_MAINT_DISCOUNT_IDR, 
  DEFAULT_COMPLIMENTARY_MONTHS 
} from "@/lib/agreement-helper";
import { authSim } from "@/lib/auth-sim";

const STATUS_LIST: OnboardingStatus[] = [
  "New",
  "Negotiate",
  "In Review",
  "Needs Clarification",
  "Approved",
  "On Progress",
  "In Production",
  "Completed",
  "Archived"
];

export default function AdminOnboardingDashboardPage() {
  const [submissions, setSubmissions] = useState<OnboardingSubmission[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedSubmission, setSelectedSubmission] = useState<OnboardingSubmission | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [activeDetailSection, setActiveDetailSection] = useState<string>("all");
  
  // Note formulation
  const [noteContent, setNoteContent] = useState("");
  
  // Clarification formulation & Gmail Draft
  const [clarificationModalOpen, setClarificationModalOpen] = useState(false);
  const [selectedClarificationFields, setSelectedClarificationFields] = useState<string[]>([]);
  const [clarificationMessage, setClarificationMessage] = useState("");
  const [draftEmailTo, setDraftEmailTo] = useState("");
  const [draftEmailSubject, setDraftEmailSubject] = useState("");
  const [draftEmailBody, setDraftEmailBody] = useState("");
  const [activeClarificationTab, setActiveClarificationTab] = useState<"fields" | "draft">("fields");
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [isSendingClarification, setIsSendingClarification] = useState(false);

  // Analytics summary
  const [analytics, setAnalytics] = useState<any>(null);

  // Guided dispatch feedback messages
  const [projectCreatedMsg, setProjectCreatedMsg] = useState<string | null>(null);
  const [invoiceCreatedMsg, setInvoiceCreatedMsg] = useState<string | null>(null);

  // Deletion state
  const [submissionToDelete, setSubmissionToDelete] = useState<OnboardingSubmission | null>(null);
  const [isDeletingSubmission, setIsDeletingSubmission] = useState(false);

  // Agreement Configuration & Generation Modal
  const [agreementModalOpen, setAgreementModalOpen] = useState(false);
  const [agreementSub, setAgreementSub] = useState<OnboardingSubmission | null>(null);
  const [agreementConfig, setAgreementConfig] = useState<OnboardingAgreementConfig | null>(null);
  const [isGeneratingAgreementPdf, setIsGeneratingAgreementPdf] = useState(false);
  const [saveAgreementSuccess, setSaveAgreementSuccess] = useState(false);

  // PDF Intake / Import Modal
  const [importPdfModalOpen, setImportPdfModalOpen] = useState(false);
  const [isProcessingPdf, setIsProcessingPdf] = useState(false);
  const [importPdfError, setImportPdfError] = useState<string | null>(null);
  const [importedResult, setImportedResult] = useState<any | null>(null);
  const [pdfDragActive, setPdfDragActive] = useState(false);

  // Load data
  const loadData = async () => {
    // 1. Initial immediate load from local dbStore
    const localList = dbStore.getOnboardingSubmissions();
    setSubmissions(localList);
    setProjects(dbStore.getProjects());
    setAnalytics(dbStore.getOnboardingAnalyticsSummary());

    if (selectedSubmission) {
      const refreshed = localList.find(s => s.id === selectedSubmission.id);
      if (refreshed) setSelectedSubmission(refreshed);
    }

    // 2. Fetch latest submissions from server storage API
    try {
      const res = await fetch("/api/onboarding/submit");
      if (res.ok) {
        const data = await res.json();
        if (data.submissions && Array.isArray(data.submissions)) {
          // Authoritative sync from server without triggering upsert loops
          dbStore.setOnboardingSubmissions(data.submissions);
          setSubmissions(data.submissions);
          setAnalytics(dbStore.getOnboardingAnalyticsSummary());

          if (selectedSubmission) {
            const refreshed = data.submissions.find((s: OnboardingSubmission) => s.id === selectedSubmission.id);
            setSelectedSubmission(refreshed || null);
          }
        }
      }
    } catch (err) {
      console.log("[ADMIN ONBOARDING] Server fetch fallback:", err);
    }
  };

  useEffect(() => {
    loadData();

    const handleSync = () => loadData();
    window.addEventListener("db_synced", handleSync);
    return () => window.removeEventListener("db_synced", handleSync);
  }, []);

  // Filter submissions
  const filteredSubmissions = submissions.filter((sub) => {
    const matchesSearch = 
      sub.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "All" || sub.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Calculate quick metrics
  const statusCounts = {
    total: submissions.length,
    new: submissions.filter(s => s.status === "New").length,
    inReview: submissions.filter(s => s.status === "In Review").length,
    needsClarification: submissions.filter(s => s.status === "Needs Clarification").length,
    approved: submissions.filter(s => s.status === "Approved").length,
    inProduction: submissions.filter(s => s.status === "In Production").length,
    completed: submissions.filter(s => s.status === "Completed").length,
  };

  // Status badge styling helper
  const getStatusBadge = (status: OnboardingStatus) => {
    switch (status) {
      case "New":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Negotiate":
        return "bg-amber-50 text-amber-700 border-amber-300";
      case "In Review":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Needs Clarification":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "Approved":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "On Progress":
      case "In Production":
        return "bg-coral/10 text-coral border-coral/30";
      case "Completed":
      case "Complete":
        return "bg-emerald-50 text-emerald-700 border-emerald-300";
      case "Archived":
        return "bg-zinc-100 text-zinc-500 border-zinc-200";
      default:
        return "bg-zinc-100 text-zinc-700 border-zinc-200";
    }
  };

  // Update Status
  const handleStatusChange = async (newStatus: OnboardingStatus) => {
    if (!selectedSubmission) return;
    const currentUser = authSim.getCurrentUser()?.name || "Admin User";
    const updated = dbStore.updateOnboardingStatus(
      selectedSubmission.id,
      newStatus,
      currentUser,
      `Status updated by ${currentUser}`
    );
    if (updated) {
      setSelectedSubmission(updated);
      loadData();
      try {
        await fetch("/api/onboarding/submit", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: selectedSubmission.id,
            updates: {
              status: newStatus,
              statusHistory: updated.statusHistory
            }
          })
        });
      } catch (err) {
        console.warn("Failed to patch status to server:", err);
      }
    }
  };

  // 1. Guided Action: Put into Project Task
  const handlePutIntoProjectTask = (sub: OnboardingSubmission) => {
    const project = dbStore.createProjectFromOnboarding(sub);
    loadData();
    const refreshed = dbStore.getOnboardingSubmissionById(sub.id);
    if (refreshed) setSelectedSubmission(refreshed);
    setProjectCreatedMsg(`Project "${project.title}" created with 5 scoped tasks.`);
    setTimeout(() => setProjectCreatedMsg(null), 6000);
  };

  // 2. Guided Action: Add to Invoice
  const handleAddToInvoice = (sub: OnboardingSubmission) => {
    const inv = dbStore.createInvoiceFromOnboarding(sub);
    setInvoiceCreatedMsg(`Invoice #${inv.invoiceNumber} (SGD ${Number(inv.amount).toLocaleString()}) generated.`);
    setTimeout(() => setInvoiceCreatedMsg(null), 6000);
  };

  // Assign Project legacy fallback
  const handleAssignProject = async (projectId: string) => {
    if (!selectedSubmission) return;
    const proj = projects.find(p => p.id === projectId);
    const assignedProject = proj ? proj.name : projectId;
    const updated = dbStore.updateOnboardingSubmission(selectedSubmission.id, {
      assignedProject
    });
    if (updated) {
      setSelectedSubmission(updated);
      loadData();
      try {
        await fetch("/api/onboarding/submit", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: selectedSubmission.id,
            updates: { assignedProject }
          })
        });
      } catch (err) {
        console.warn("Failed to patch project assignment to server:", err);
      }
    }
  };

  // Add Internal Note
  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubmission || !noteContent.trim()) return;

    const user = authSim.getCurrentUser();
    const newNote = dbStore.addOnboardingNote(selectedSubmission.id, {
      author: user?.name || "Alex Rivers",
      role: user?.role || "Admin",
      content: noteContent.trim()
    });

    setNoteContent("");
    loadData();

    if (newNote) {
      const refreshed = dbStore.getOnboardingSubmissionById(selectedSubmission.id);
      if (refreshed) {
        try {
          await fetch("/api/onboarding/submit", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id: selectedSubmission.id,
              updates: { notes: refreshed.notes }
            })
          });
        } catch (err) {
          console.warn("Failed to patch note to server:", err);
        }
      }
    }
  };

  // Delete Note
  const handleDeleteNote = async (noteId: string) => {
    if (!selectedSubmission) return;
    dbStore.deleteOnboardingNote(selectedSubmission.id, noteId);
    loadData();
    const refreshed = dbStore.getOnboardingSubmissionById(selectedSubmission.id);
    if (refreshed) {
      try {
        await fetch("/api/onboarding/submit", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: selectedSubmission.id,
            updates: { notes: refreshed.notes }
          })
        });
      } catch (err) {
        console.warn("Failed to patch note deletion to server:", err);
      }
    }
  };

  // Permanently Delete Submission
  const handleDeleteSubmission = async (sub: OnboardingSubmission) => {
    setIsDeletingSubmission(true);
    try {
      // 1. Call server API (both query param and JSON body for proxy safety)
      const res = await fetch(`/api/onboarding/submit?id=${encodeURIComponent(sub.id)}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: sub.id })
      });
      if (!res.ok) {
        console.warn("[ADMIN ONBOARDING] Server DELETE status:", res.status);
      }
    } catch (err) {
      console.warn("[ADMIN ONBOARDING] Server DELETE error, falling back locally:", err);
    }

    // 2. Remove from dbStore (localStorage + Supabase client sync)
    dbStore.deleteOnboardingSubmission(sub.id);

    // 3. Update React local state
    setSubmissions(prev => prev.filter(s => s.id !== sub.id));
    if (selectedSubmission?.id === sub.id) {
      setSelectedSubmission(null);
    }
    setSubmissionToDelete(null);
    setIsDeletingSubmission(false);

    // 4. Update analytics
    setAnalytics(dbStore.getOnboardingAnalyticsSummary());
  };

  // Sync draft email whenever selected submission or clarification fields change
  useEffect(() => {
    if (selectedSubmission) {
      setDraftEmailTo(selectedSubmission.email || "");
      setDraftEmailSubject(`[NOVAERA] Strategic Clarification Required: ${selectedSubmission.company} Website Brief`);

      const origin = typeof window !== "undefined" ? window.location.origin : "https://novaera.id";
      const resumeLink = `${origin}/onboarding/website?token=${selectedSubmission.resumeToken || selectedSubmission.id}&clarify=true`;

      const fieldsText = selectedClarificationFields.length > 0
        ? selectedClarificationFields.map((f, i) => `${i + 1}. ${f}`).join("\n")
        : "1. Strategic Parameters & Content Requirements";

      const noteText = clarificationMessage.trim()
        ? clarificationMessage.trim()
        : "Please review the flagged sections and update the required details so our engineering and creative team can proceed with production.";

      const body = `Dear ${selectedSubmission.clientName},

Thank you for submitting the website onboarding brief for ${selectedSubmission.company}.

Our strategy and engineering team has reviewed your project parameters and identified a few critical items that require clarification before we finalize the production blueprint:

${fieldsText}

Strategic Guidance & Notes:
"${noteText}"

You can review and update these details directly on your secure onboarding portal:
${resumeLink}

If you have any questions or would like to discuss this directly, feel free to reply to this email or reach us on WhatsApp.

Warm regards,
NOVAERA Digital Production Team
https://novaera.id`;

      setDraftEmailBody(body);
    }
  }, [selectedSubmission, selectedClarificationFields, clarificationMessage]);

  // Safe single file download (prevents HTML 404 fake-download corruption)
  const handleDownloadFile = async (file: any) => {
    if (!file.url || file.url.trim() === "" || file.url.startsWith("uploaded://")) {
      alert(`Cannot download "${file.name}": The source file link is empty or was not stored on the server during form intake.\n\nPlease use "Attach / Replace File" below to upload the client's asset.`);
      return;
    }

    try {
      let targetUrl = file.url;
      // Handle legacy relative paths by checking our streaming API
      if (targetUrl.startsWith("/uploads/onboarding/")) {
        const fn = targetUrl.split("/").pop();
        if (fn) {
          targetUrl = `/api/onboarding/files/${encodeURIComponent(fn)}`;
        }
      }

      const res = await fetch(targetUrl);
      if (!res.ok) {
        // Fallback: try filename directly with /api/onboarding/files/
        const rawName = file.name;
        const retryRes = await fetch(`/api/onboarding/files/${encodeURIComponent(rawName)}`);
        if (retryRes.ok) {
          const blob = await retryRes.blob();
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = blobUrl;
          a.download = file.name || "asset";
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
          return;
        }
        throw new Error(`Server returned HTTP ${res.status}: File was not found on server or storage.`);
      }

      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("text/html") && !file.name?.toLowerCase().endsWith(".html")) {
        throw new Error(`Server returned a 404 Webpage instead of a valid binary file. The file is not available on the server.`);
      }

      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = file.name || "asset";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (err: any) {
      console.error("Download failed:", err);
      alert(`Download failed for "${file.name}":\n${err.message}\n\nYou can attach the file directly using the "Attach / Replace File" button.`);
    }
  };

  // 1-Click Download All Attached Assets safely
  const handleDownloadAllAssets = async (sub?: OnboardingSubmission | null) => {
    const target = sub || selectedSubmission;
    if (!target || !target.uploadedFiles || target.uploadedFiles.length === 0) {
      alert("No attached assets found in this submission.");
      return;
    }

    for (let i = 0; i < target.uploadedFiles.length; i++) {
      const file = target.uploadedFiles[i];
      await handleDownloadFile(file);
      await new Promise(r => setTimeout(r, 350));
    }
  };

  // Admin Manual File Attachment / Replacement
  const [isUploadingAdminAsset, setIsUploadingAdminAsset] = useState(false);
  const handleAdminAttachFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !selectedSubmission) return;

    setIsUploadingAdminAsset(true);
    try {
      const formData = new FormData();
      Array.from(files).forEach(f => formData.append("files", f));
      formData.append("category", "Brand Asset");

      const res = await fetch("/api/onboarding/upload", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      if (data.success && data.files) {
        const updatedFiles = [...(selectedSubmission.uploadedFiles || []), ...data.files];
        const updatedSub = dbStore.updateOnboardingSubmission(selectedSubmission.id, {
          uploadedFiles: updatedFiles
        });
        if (updatedSub) {
          setSelectedSubmission(updatedSub);
          loadData();
          // Also persist to server
          await fetch("/api/onboarding/submit", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id: selectedSubmission.id,
              updates: { uploadedFiles: updatedFiles }
            })
          });
          alert(`Successfully attached ${data.files.length} file(s) to ${selectedSubmission.company || "brief"}!`);
        }
      } else {
        alert(data.error || "Failed to upload file.");
      }
    } catch (err: any) {
      alert("Upload error: " + err.message);
    } finally {
      setIsUploadingAdminAsset(false);
      e.target.value = "";
    }
  };

  // Open in Gmail with pre-filled To, Subject, and Body
  const handleOpenGmail = async () => {
    if (!selectedSubmission) return;

    const to = draftEmailTo.trim() || selectedSubmission.email;
    const subject = draftEmailSubject.trim();
    const body = draftEmailBody.trim();

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // 1. Open Gmail Compose in a new tab
    window.open(gmailUrl, "_blank");

    // 2. Automatically update submission status to Needs Clarification
    await handleStatusChange("Needs Clarification");

    // 3. Record clarification in DB
    try {
      await fetch("/api/onboarding/clarification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionId: selectedSubmission.id,
          requestedFields: selectedClarificationFields.length > 0 ? selectedClarificationFields : ["Strategic Requirements"],
          message: clarificationMessage.trim() || "Clarification drafted in Gmail."
        })
      });
    } catch (err) {
      console.warn("Failed to record clarification:", err);
    }

    setClarificationModalOpen(false);
    loadData();
  };

  // Copy email draft to clipboard
  const handleCopyDraft = () => {
    const fullDraft = `To: ${draftEmailTo}\nSubject: ${draftEmailSubject}\n\n${draftEmailBody}`;
    navigator.clipboard.writeText(fullDraft);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2500);
  };

  // Request Clarification (Direct System Email dispatch)
  const handleSendClarification = async () => {
    if (!selectedSubmission || !clarificationMessage.trim() || selectedClarificationFields.length === 0) {
      alert("Please select at least one field and enter your clarification instructions.");
      return;
    }

    setIsSendingClarification(true);
    try {
      const res = await fetch("/api/onboarding/clarification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionId: selectedSubmission.id,
          requestedFields: selectedClarificationFields,
          message: clarificationMessage.trim()
        })
      });

      const data = await res.json();
      if (data.success) {
        setClarificationModalOpen(false);
        setClarificationMessage("");
        setSelectedClarificationFields([]);
        loadData();
        alert("Clarification request sent to client.");
      } else {
        alert(data.error || "Failed to dispatch clarification request.");
      }
    } catch (e: any) {
      alert("Error: " + e.message);
    } finally {
      setIsSendingClarification(false);
    }
  };

  // Export JSON
  const handleExportJSON = () => {
    if (!selectedSubmission) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(selectedSubmission, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `onboarding-brief-${selectedSubmission.company.toLowerCase().replace(/\s+/g, "-")}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Print Executive PDF view
  const handlePrintPDF = (sub?: OnboardingSubmission | null) => {
    const target = sub || selectedSubmission;
    if (!target) return;
    window.open(`/admin/onboarding/print?id=${target.id}&autoprint=true`, "_blank");
  };

  // Agreement Modal Handlers
  const handleOpenAgreementModal = (sub: OnboardingSubmission) => {
    setAgreementSub(sub);
    const resolved = resolveAgreementConfig(sub);
    setAgreementConfig(resolved);
    setAgreementModalOpen(true);
    setSaveAgreementSuccess(false);
  };

  const handleUpdateAgreementConfig = (field: keyof OnboardingAgreementConfig, value: any) => {
    if (!agreementConfig) return;
    const updated = { ...agreementConfig, [field]: value };
    // If dev fee IDR or exchange rate changed, dynamically calculate estimated SGD
    if (field === "developmentFeeIdr" || field === "exchangeRate") {
      const feeIdr = field === "developmentFeeIdr" ? Number(value) : (updated.developmentFeeIdr ?? DEFAULT_DEV_FEE_IDR);
      const exRate = field === "exchangeRate" ? Number(value) : (updated.exchangeRate ?? DEFAULT_EXCHANGE_RATE);
      updated.developmentFeeSgd = Math.round(feeIdr / (exRate || DEFAULT_EXCHANGE_RATE));
    }
    // If maintenance fee IDR or exchange rate changed, dynamically calculate estimated SGD
    if (field === "maintenanceFeeDiscountIdr" || field === "exchangeRate") {
      const maintIdr = field === "maintenanceFeeDiscountIdr" ? Number(value) : (updated.maintenanceFeeDiscountIdr ?? DEFAULT_MAINT_DISCOUNT_IDR);
      const exRate = field === "exchangeRate" ? Number(value) : (updated.exchangeRate ?? DEFAULT_EXCHANGE_RATE);
      updated.maintenanceFeeDiscountSgd = Math.round(maintIdr / (exRate || DEFAULT_EXCHANGE_RATE));
    }
    setAgreementConfig(updated);
  };

  const handleSaveAgreementTerms = async () => {
    if (!agreementSub || !agreementConfig) return;
    const updated = dbStore.updateOnboardingSubmission(agreementSub.id, {
      agreementConfig: agreementConfig
    });
    if (updated) {
      loadData();
      if (selectedSubmission?.id === agreementSub.id) {
        setSelectedSubmission(updated);
      }
      try {
        await fetch("/api/onboarding/submit", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: agreementSub.id,
            updates: { agreementConfig: agreementConfig }
          })
        });
      } catch (err) {
        console.warn("Failed to patch agreement to server:", err);
      }
      setSaveAgreementSuccess(true);
      setTimeout(() => setSaveAgreementSuccess(false), 3000);
    }
  };

  const handlePreviewAgreement = () => {
    if (!agreementSub || !agreementConfig) return;
    sessionStorage.setItem(`novaera_agreement_${agreementSub.id}`, JSON.stringify(agreementConfig));
    window.open(`/admin/onboarding/agreement?id=${agreementSub.id}`, "_blank");
  };

  // Process Uploaded Onboarding PDF Brief
  const handleProcessUploadedPdf = async (file: File) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setImportPdfError("Please select a valid PDF file.");
      return;
    }
    setIsProcessingPdf(true);
    setImportPdfError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("autoSave", "true");

      const res = await fetch("/api/admin/onboarding/parse-pdf", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || data.details || "Failed to parse onboarding PDF.");
      }

      setImportedResult(data);
      // Save locally into dbStore and update dashboard
      dbStore.saveOnboardingSubmission(data.submission);
      loadData();
      setSelectedSubmission(data.submission);
    } catch (err: any) {
      console.error("[PDF IMPORT ERROR]:", err);
      setImportPdfError(err.message || "Failed to process PDF.");
    } finally {
      setIsProcessingPdf(false);
    }
  };

  const handleOpenAgreementForImported = (sub: OnboardingSubmission, cfg?: OnboardingAgreementConfig) => {
    setImportPdfModalOpen(false);
    setAgreementSub(sub);
    setAgreementConfig(cfg || resolveAgreementConfig(sub));
    setAgreementModalOpen(true);
  };

  const handleDownloadAgreementPdf = async () => {
    if (!agreementSub || !agreementConfig) return;
    setIsGeneratingAgreementPdf(true);
    try {
      const res = await fetch("/api/admin/onboarding/agreement-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: agreementSub.id,
          config: agreementConfig
        })
      });
      if (!res.ok) throw new Error("PDF generation failed");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const cleanBrand = (agreementConfig.clientBrand || "Client").replace(/[^a-zA-Z0-9]/g, "_");
      a.download = `NOVAERA_Client_Onboarding_${cleanBrand}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error("PDF download error:", err);
      alert("PDF download failed. Opening high-fidelity print document in a new tab...");
      handlePreviewAgreement();
    } finally {
      setIsGeneratingAgreementPdf(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200/80 pb-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-coral font-bold mb-1">
            <ClipboardCheck size={14} />
            <span>OPERATIONAL MANAGEMENT LEDGER</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl text-brand-black tracking-tight">
            Client Onboarding Hub
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">
            Review incoming strategic website briefs, manage approvals, and dispatch production roadmaps.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setImportedResult(null);
              setImportPdfError(null);
              setImportPdfModalOpen(true);
            }}
            className="font-mono text-xs uppercase tracking-wider font-bold bg-coral hover:bg-coral/90 text-white py-2.5 px-4 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-xs"
            title="Upload Onboarding Brief PDF to automatically generate submission & agreement"
          >
            <Upload size={14} />
            <span>Import PDF Brief</span>
          </button>

          <button
            onClick={() => window.open("/onboarding/website", "_blank")}
            className="font-mono text-xs uppercase tracking-wider font-bold bg-brand-black hover:bg-coral text-white py-2.5 px-4 rounded-xl transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <span>Live Form</span>
            <ExternalLink size={13} />
          </button>
        </div>
      </div>

      {/* METRIC CARDS ROW */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <div 
          onClick={() => setStatusFilter("All")}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === "All" ? "bg-brand-black text-white border-brand-black" : "bg-white border-zinc-200 text-zinc-700 hover:border-zinc-300"
          }`}
        >
          <span className="text-[10px] font-mono tracking-widest uppercase block mb-1 opacity-70">Total</span>
          <span className="font-display font-black text-2xl">{statusCounts.total}</span>
        </div>

        <div 
          onClick={() => setStatusFilter("New")}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === "New" ? "bg-blue-600 text-white border-blue-600" : "bg-white border-zinc-200 text-zinc-700 hover:border-blue-200"
          }`}
        >
          <span className="text-[10px] font-mono tracking-widest uppercase block mb-1 opacity-70">New</span>
          <span className="font-display font-black text-2xl">{statusCounts.new}</span>
        </div>

        <div 
          onClick={() => setStatusFilter("In Review")}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === "In Review" ? "bg-amber-600 text-white border-amber-600" : "bg-white border-zinc-200 text-zinc-700 hover:border-amber-200"
          }`}
        >
          <span className="text-[10px] font-mono tracking-widest uppercase block mb-1 opacity-70">In Review</span>
          <span className="font-display font-black text-2xl">{statusCounts.inReview}</span>
        </div>

        <div 
          onClick={() => setStatusFilter("Needs Clarification")}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === "Needs Clarification" ? "bg-purple-600 text-white border-purple-600" : "bg-white border-zinc-200 text-zinc-700 hover:border-purple-200"
          }`}
        >
          <span className="text-[10px] font-mono tracking-widest uppercase block mb-1 opacity-70">Clarify</span>
          <span className="font-display font-black text-2xl">{statusCounts.needsClarification}</span>
        </div>

        <div 
          onClick={() => setStatusFilter("Approved")}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === "Approved" ? "bg-emerald-600 text-white border-emerald-600" : "bg-white border-zinc-200 text-zinc-700 hover:border-emerald-200"
          }`}
        >
          <span className="text-[10px] font-mono tracking-widest uppercase block mb-1 opacity-70">Approved</span>
          <span className="font-display font-black text-2xl">{statusCounts.approved}</span>
        </div>

        <div 
          onClick={() => setStatusFilter("In Production")}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === "In Production" ? "bg-coral text-white border-coral" : "bg-white border-zinc-200 text-zinc-700 hover:border-coral"
          }`}
        >
          <span className="text-[10px] font-mono tracking-widest uppercase block mb-1 opacity-70">Production</span>
          <span className="font-display font-black text-2xl">{statusCounts.inProduction}</span>
        </div>

        <div 
          onClick={() => setStatusFilter("Completed")}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            statusFilter === "Completed" ? "bg-zinc-800 text-white border-zinc-800" : "bg-white border-zinc-200 text-zinc-700 hover:border-zinc-300"
          }`}
        >
          <span className="text-[10px] font-mono tracking-widest uppercase block mb-1 opacity-70">Completed</span>
          <span className="font-display font-black text-2xl">{statusCounts.completed}</span>
        </div>
      </div>

      {/* ANALYTICS KPIs */}
      {analytics && (
        <div className="bg-white border border-zinc-200 rounded-2xl p-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="border-r border-zinc-100 last:border-0 pr-4">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">
              Completion Rate
            </span>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-xl text-brand-black">{analytics.completionRate || 0}%</span>
              <TrendingUp size={14} className={analytics.completionRate > 0 ? "text-emerald-500" : "text-zinc-300"} />
            </div>
            <span className="text-[10px] font-mono text-zinc-400 mt-0.5 block">
              {submissions.length > 0 ? "Started vs Submitted" : "No submissions yet"}
            </span>
          </div>

          <div className="border-r border-zinc-100 last:border-0 pr-4">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">
              Avg. Completion Time
            </span>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-xl text-brand-black">{analytics.avgCompletionTime || "--"}</span>
              <Clock size={14} className={submissions.length > 0 ? "text-coral" : "text-zinc-300"} />
            </div>
            <span className="text-[10px] font-mono text-zinc-400 mt-0.5 block">
              {submissions.length > 0 ? "Estimated duration" : "No timing recorded"}
            </span>
          </div>

          <div className="border-r border-zinc-100 last:border-0 pr-4">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">
              Most Abandoned Step
            </span>
            <div className="font-display font-bold text-sm text-zinc-700 truncate mt-1">
              {analytics.mostAbandonedStep || "None"}
            </div>
            <span className="text-[10px] font-mono text-zinc-400 mt-0.5 block">
              {analytics.mostAbandonedStep && analytics.mostAbandonedStep !== "None" ? "Drop-off telemetry" : "No drop-offs detected"}
            </span>
          </div>

          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">
              Active Production Ratio
            </span>
            <div className="font-display font-bold text-xl text-coral">
              {submissions.length > 0 ? Math.round((statusCounts.inProduction / submissions.length) * 100) : 0}%
            </div>
            <span className="text-[10px] font-mono text-zinc-400 mt-0.5 block">
              {submissions.length > 0 ? `${statusCounts.inProduction} in development` : "0 in development"}
            </span>
          </div>
        </div>
      )}

      {/* SEARCH AND FILTERS BAR */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-zinc-200 p-3 rounded-2xl">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search client, brand, email, ID..."
            className="w-full bg-brand-bg-light border border-zinc-200 focus:border-coral rounded-xl pl-9.5 pr-4 py-2 text-xs outline-hidden font-mono"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {["All", ...STATUS_LIST].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`py-1.5 px-3 rounded-lg text-[11px] font-mono uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                statusFilter === st
                  ? "bg-brand-black text-white font-bold"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* SUBMISSIONS TABLE */}
      <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-200 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                <th className="p-4 font-bold">Client / Company</th>
                <th className="p-4 font-bold">Service</th>
                <th className="p-4 font-bold">Submission Date</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold">Project Task Status</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 font-mono">
              {filteredSubmissions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-zinc-400">
                    No onboarding briefs found matching this filter.
                  </td>
                </tr>
              ) : (
                filteredSubmissions.map((sub) => (
                  <tr 
                    key={sub.id}
                    onClick={() => setSelectedSubmission(sub)}
                    className="hover:bg-zinc-50/70 transition-colors cursor-pointer group"
                  >
                    <td className="p-4">
                      <div className="font-display font-bold text-sm text-brand-black group-hover:text-coral transition-colors">
                        {sub.company || "Unnamed Company"}
                      </div>
                      <div className="text-[11px] text-zinc-500 font-sans mt-0.5">
                        {sub.clientName || "Unnamed Client"} • {sub.email} {sub.phone ? `• ${sub.phone}` : ""}
                      </div>
                      {/* Voice Brief indicator if files have audio */}
                      {sub.uploadedFiles && sub.uploadedFiles.some((f: any) => 
                        f.category?.toLowerCase().includes("voice") || 
                        f.type?.startsWith("audio/") || 
                        f.name?.toLowerCase().endsWith(".webm") || 
                        f.name?.toLowerCase().endsWith(".mp3") || 
                        f.name?.toLowerCase().endsWith(".wav") || 
                        f.name?.toLowerCase().endsWith(".m4a")
                      ) && (
                        <div className="mt-1 flex items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 text-[9px] font-mono text-coral font-bold bg-coral/10 border border-coral/20 px-2 py-0.5 rounded-full">
                            <Mic size={10} />
                            <span>Voice Brief ({sub.uploadedFiles.filter((f: any) => 
                              f.category?.toLowerCase().includes("voice") || 
                              f.type?.startsWith("audio/") || 
                              f.name?.toLowerCase().endsWith(".webm") || 
                              f.name?.toLowerCase().endsWith(".mp3") || 
                              f.name?.toLowerCase().endsWith(".wav") || 
                              f.name?.toLowerCase().endsWith(".m4a")
                            ).length} Audio)</span>
                          </span>
                        </div>
                      )}
                    </td>

                    <td className="p-4 text-zinc-700">
                      <span className="inline-block bg-zinc-100 px-2 py-0.5 rounded text-[10px] font-semibold">
                        {sub.service}
                      </span>
                    </td>

                    <td className="p-4 text-zinc-500 text-[11px]">
                      {new Date(sub.createdAt).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}
                    </td>

                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusBadge(sub.status)}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {sub.status}
                      </span>
                    </td>

                    <td className="p-4 text-xs">
                      {(() => {
                        const linkedProj = projects.find(
                          (p) => p.name === sub.assignedProject || p.title === sub.assignedProject ||
                                 (sub.company && p.clientName?.toLowerCase() === sub.company.toLowerCase()) ||
                                 (sub.clientName && p.clientName?.toLowerCase() === sub.clientName.toLowerCase()) ||
                                 p.clientId === `client-${sub.id}`
                        );
                        const displayStatus = (sub.status === "In Production" ? "On Progress" : sub.status === "Completed" ? "Complete" : sub.status);

                        return (
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-1.5">
                              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono border ${
                                displayStatus === "On Progress"
                                  ? "bg-coral/10 text-coral border-coral/30"
                                  : displayStatus === "Negotiate"
                                  ? "bg-amber-50 text-amber-700 border-amber-300"
                                  : displayStatus === "Complete"
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                                  : "bg-zinc-100 text-zinc-700 border-zinc-200"
                              }`}>
                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                {displayStatus}
                              </span>
                            </div>
                            {linkedProj ? (
                              <div className="text-[10px] font-mono text-zinc-500 flex items-center gap-1">
                                <span className="font-semibold text-zinc-700 truncate max-w-[130px]">{linkedProj.name || linkedProj.title}</span>
                                <span className="text-coral font-bold">
                                  ({linkedProj.tasks?.filter((t: any) => t.completed).length || 0}/{linkedProj.tasks?.length || 0} tasks)
                                </span>
                              </div>
                            ) : (
                              <span className="text-[10px] font-mono text-zinc-400">No project task yet</span>
                            )}
                          </div>
                        );
                      })()}
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* Quick Download Audio Button if Voice files exist */}
                        {sub.uploadedFiles && sub.uploadedFiles.some((f: any) => 
                          f.category?.toLowerCase().includes("voice") || 
                          f.type?.startsWith("audio/") || 
                          f.name?.toLowerCase().endsWith(".webm") || 
                          f.name?.toLowerCase().endsWith(".mp3") || 
                          f.name?.toLowerCase().endsWith(".wav") || 
                          f.name?.toLowerCase().endsWith(".m4a")
                        ) && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const voiceFiles = sub.uploadedFiles.filter((f: any) => 
                                f.category?.toLowerCase().includes("voice") || 
                                f.type?.startsWith("audio/") || 
                                f.name?.toLowerCase().endsWith(".webm") || 
                                f.name?.toLowerCase().endsWith(".mp3") || 
                                f.name?.toLowerCase().endsWith(".wav") || 
                                f.name?.toLowerCase().endsWith(".m4a")
                              );
                              voiceFiles.forEach((file: any, index: number) => {
                                setTimeout(() => {
                                  const a = document.createElement("a");
                                  a.href = file.url;
                                  a.download = file.name || `voice-${index + 1}.webm`;
                                  a.target = "_blank";
                                  document.body.appendChild(a);
                                  a.click();
                                  a.remove();
                                }, index * 300);
                              });
                            }}
                            className="p-1.5 text-coral hover:bg-coral/10 rounded-lg transition-colors border border-coral/20 cursor-pointer"
                            title="Download All Voice Recordings for this Client"
                          >
                            <Volume2 size={14} />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenAgreementModal(sub);
                          }}
                          className="p-1.5 text-zinc-400 hover:text-coral hover:bg-coral/10 rounded-lg transition-colors border-0 bg-transparent cursor-pointer"
                          title="Generate & Customize Client Onboarding Agreement"
                        >
                          <FileSignature size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSubmission(sub);
                          }}
                          className="p-1.5 text-zinc-400 hover:text-coral transition-colors border-0 bg-transparent cursor-pointer"
                          title="View Submission Details"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSubmissionToDelete(sub);
                          }}
                          className="p-1.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border-0 bg-transparent cursor-pointer"
                          title="Delete Onboarding Submission"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL MODAL / DRAWER */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-zinc-200 animate-in zoom-in-95">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-zinc-50/50 rounded-t-3xl">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-coral font-bold bg-coral/10 px-2 py-0.5 rounded">
                    {selectedSubmission.id}
                  </span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(selectedSubmission.status)}`}>
                    {selectedSubmission.status}
                  </span>
                </div>
                <h2 className="font-display font-extrabold text-2xl text-brand-black">
                  {selectedSubmission.company}
                </h2>
                <div className="text-xs text-zinc-500 flex items-center gap-4 mt-1 font-mono">
                  <span>Contact: {selectedSubmission.clientName} ({selectedSubmission.email})</span>
                  <span>Submitted: {new Date(selectedSubmission.createdAt).toLocaleString()}</span>
                </div>
              </div>

              {/* Status Switcher and Quick Actions */}
              <div className="flex items-center gap-2 flex-wrap">
                <select
                  value={selectedSubmission.status}
                  onChange={(e) => handleStatusChange(e.target.value as OnboardingStatus)}
                  className="bg-white border border-zinc-300 font-mono text-xs font-bold py-2 px-3 rounded-xl outline-hidden cursor-pointer"
                >
                  {STATUS_LIST.map((st) => (
                    <option key={st} value={st}>Status: {st}</option>
                  ))}
                </select>

                <button
                  onClick={() => setClarificationModalOpen(true)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-mono text-xs font-bold py-2 px-3.5 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <MessageSquare size={13} />
                  <span>Clarify</span>
                </button>

                {selectedSubmission.uploadedFiles && selectedSubmission.uploadedFiles.length > 0 && (
                  <button
                    onClick={() => handleDownloadAllAssets(selectedSubmission)}
                    className="bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-mono text-xs font-bold py-2 px-3 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                    title="Download all attached assets in 1 click"
                  >
                    <Download size={13} />
                    <span>Assets ({selectedSubmission.uploadedFiles.length})</span>
                  </button>
                )}

                <button
                  onClick={handleExportJSON}
                  className="bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-mono text-xs font-bold py-2 px-3 rounded-xl transition-colors cursor-pointer"
                  title="Export Brief JSON"
                >
                  <FileText size={14} />
                </button>

                <button
                  type="button"
                  onClick={() => handlePrintPDF(selectedSubmission)}
                  className="bg-coral/10 hover:bg-coral hover:text-white text-coral font-mono text-xs font-bold py-2 px-3 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="Export / Print Executive PDF Brief"
                >
                  <Printer size={13} />
                  <span>Export PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenAgreementModal(selectedSubmission)}
                  className="bg-brand-black hover:bg-coral text-white font-mono text-xs font-bold py-2 px-3 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                  title="Generate Onboarding Agreement & Adjust Terms"
                >
                  <FileSignature size={13} />
                  <span>Agreement & Terms</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubmissionToDelete(selectedSubmission)}
                  className="bg-red-50 hover:bg-red-600 hover:text-white text-red-600 font-mono text-xs font-bold py-2 px-3 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer border border-red-200 hover:border-red-600"
                  title="Permanently Delete Submission"
                >
                  <Trash2 size={13} />
                  <span>Delete</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedSubmission(null)}
                  className="p-2 text-zinc-400 hover:text-black border-0 bg-transparent cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Modal Body with Two Columns */}
            <div className="grow overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left 2 Cols: Form Answers Breakdown */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Section filter tabs */}
                <div className="flex items-center gap-1 overflow-x-auto pb-2 border-b border-zinc-100 text-xs font-mono">
                  {["all", "business", "goals", "audience", "brand", "structure", "content", "features", "competitors", "seo", "project"].map((sec) => (
                    <button
                      key={sec}
                      onClick={() => setActiveDetailSection(sec)}
                      className={`px-3 py-1.5 rounded-lg uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                        activeDetailSection === sec
                          ? "bg-brand-black text-white font-bold"
                          : "text-zinc-500 hover:bg-zinc-100"
                      }`}
                    >
                      {sec}
                    </button>
                  ))}
                </div>

                {/* DEDICATED VOICE BRIEFS & RECORDINGS PLAYER */}
                {selectedSubmission.uploadedFiles && selectedSubmission.uploadedFiles.some(f => 
                  f.category?.toLowerCase().includes("voice") || 
                  f.type?.startsWith("audio/") || 
                  f.name.toLowerCase().endsWith(".webm") || 
                  f.name.toLowerCase().endsWith(".mp3") || 
                  f.name.toLowerCase().endsWith(".wav") || 
                  f.name.toLowerCase().endsWith(".m4a")
                ) && (
                  <div className="border-2 border-coral/30 rounded-2xl p-5 bg-gradient-to-r from-coral/5 via-white to-purple-50/40 space-y-4 shadow-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-coral text-white flex items-center justify-center shrink-0 shadow-xs">
                          <Mic size={18} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-display font-extrabold text-sm text-brand-black">
                              Client Voice Briefs &amp; Audio Recordings
                            </h3>
                            <span className="bg-coral text-white text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full uppercase">
                              Spoken Brief
                            </span>
                          </div>
                          <span className="text-[11px] font-mono text-zinc-500">
                            The client recorded spoken requirements for this project.
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const voiceFiles = selectedSubmission.uploadedFiles.filter(f => 
                            f.category?.toLowerCase().includes("voice") || 
                            f.type?.startsWith("audio/") || 
                            f.name.toLowerCase().endsWith(".webm") || 
                            f.name.toLowerCase().endsWith(".mp3") || 
                            f.name.toLowerCase().endsWith(".wav") || 
                            f.name.toLowerCase().endsWith(".m4a")
                          );
                          voiceFiles.forEach((file, index) => {
                            setTimeout(() => {
                              const a = document.createElement("a");
                              a.href = file.url;
                              a.download = file.name || `voice-recording-${index + 1}.webm`;
                              a.target = "_blank";
                              document.body.appendChild(a);
                              a.click();
                              a.remove();
                            }, index * 350);
                          });
                        }}
                        className="bg-brand-black hover:bg-coral text-white font-mono text-xs uppercase tracking-wider font-bold py-1.5 px-3 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shadow-xs"
                      >
                        <Download size={12} />
                        <span>Download All Audio</span>
                      </button>
                    </div>

                    {/* Audio Players Grid */}
                    <div className="space-y-3">
                      {selectedSubmission.uploadedFiles.filter(f => 
                        f.category?.toLowerCase().includes("voice") || 
                        f.type?.startsWith("audio/") || 
                        f.name.toLowerCase().endsWith(".webm") || 
                        f.name.toLowerCase().endsWith(".mp3") || 
                        f.name.toLowerCase().endsWith(".wav") || 
                        f.name.toLowerCase().endsWith(".m4a")
                      ).map((vf, idx) => (
                        <div key={vf.id || idx} className="bg-white border border-zinc-200/80 p-3.5 rounded-xl space-y-2 shadow-xs">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 truncate pr-2">
                              <Volume2 size={15} className="text-coral shrink-0" />
                              <span className="font-mono text-xs font-bold text-zinc-900 truncate">
                                {vf.category || vf.name}
                              </span>
                              <span className="text-[10px] font-mono text-zinc-400">
                                ({Math.round((vf.size || 0) / 1024)} KB)
                              </span>
                            </div>
                            <a
                              href={vf.url}
                              download={vf.name}
                              target="_blank"
                              rel="noreferrer"
                              className="text-coral hover:underline font-mono text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                            >
                              <Download size={12} />
                              <span>Download Recording</span>
                            </a>
                          </div>

                          {/* HTML5 Audio Player */}
                          <audio
                            src={vf.url}
                            controls
                            className="w-full h-9 rounded-lg outline-hidden"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 1. Business */}
                {(activeDetailSection === "all" || activeDetailSection === "business") && (
                  <div className="border border-zinc-200 rounded-2xl p-5 bg-zinc-50/50">
                    <h3 className="font-display font-bold text-sm text-brand-black mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      01 Business Information
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="text-zinc-400 block text-[10px]">BRAND NAME</span>
                        <span className="font-bold text-zinc-800">{selectedSubmission.answers.businessName}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px]">INDUSTRY</span>
                        <span className="font-bold text-zinc-800">{selectedSubmission.answers.industry}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px]">EMAIL</span>
                        <span className="text-zinc-800">{selectedSubmission.answers.businessEmail}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px]">PHONE</span>
                        <span className="text-zinc-800">{selectedSubmission.answers.businessPhone || "N/A"}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px]">LOCATION</span>
                        <span className="text-zinc-800">{selectedSubmission.answers.businessCity}, {selectedSubmission.answers.businessCountry}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px]">CURRENT WEBSITE</span>
                        <span className="text-zinc-800 truncate">{selectedSubmission.answers.currentWebsiteUrl || "None"}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-zinc-400 block text-[10px]">BUSINESS DESCRIPTION</span>
                        <p className="text-zinc-700 font-sans text-xs mt-1 leading-relaxed">
                          {selectedSubmission.answers.businessDescription}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Goals */}
                {(activeDetailSection === "all" || activeDetailSection === "goals") && (
                  <div className="border border-zinc-200 rounded-2xl p-5 bg-zinc-50/50">
                    <h3 className="font-display font-bold text-sm text-brand-black mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      02 Website Goals
                    </h3>
                    <div className="space-y-3 text-xs font-mono">
                      <div>
                        <span className="text-zinc-400 block text-[10px]">PRIMARY CONVERSION ACTION</span>
                        <span className="font-bold text-coral text-sm">{selectedSubmission.answers.primaryAction}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px]">PRIMARY GOALS</span>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {selectedSubmission.answers.primaryGoals.map((g, i) => (
                            <span key={i} className="bg-white border border-zinc-200 px-2 py-0.5 rounded text-[11px]">
                              {g}
                            </span>
                          ))}
                        </div>
                      </div>
                      {selectedSubmission.answers.currentProblems && (
                        <div>
                          <span className="text-zinc-400 block text-[10px]">CURRENT PROBLEMS</span>
                          <p className="font-sans text-zinc-700 mt-0.5">{selectedSubmission.answers.currentProblems}</p>
                        </div>
                      )}
                      {selectedSubmission.answers.successMetrics && (
                        <div>
                          <span className="text-zinc-400 block text-[10px]">SUCCESS METRICS</span>
                          <p className="font-sans text-zinc-700 mt-0.5">{selectedSubmission.answers.successMetrics}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 3. Audience */}
                {(activeDetailSection === "all" || activeDetailSection === "audience") && (
                  <div className="border border-zinc-200 rounded-2xl p-5 bg-zinc-50/50">
                    <h3 className="font-display font-bold text-sm text-brand-black mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      03 Target Audience
                    </h3>
                    <div className="space-y-3 text-xs font-mono">
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <span className="text-zinc-400 block text-[10px]">TYPE</span>
                          <span className="font-bold text-zinc-800">{selectedSubmission.answers.customerType}</span>
                        </div>
                        <div>
                          <span className="text-zinc-400 block text-[10px]">POSITIONING</span>
                          <span className="font-bold text-zinc-800">{selectedSubmission.answers.pricePositioning}</span>
                        </div>
                        <div>
                          <span className="text-zinc-400 block text-[10px]">LOCATIONS</span>
                          <span className="font-bold text-zinc-800">{selectedSubmission.answers.customerLocations.join(", ")}</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px]">CUSTOMER PERSONA</span>
                        <p className="font-sans text-zinc-700 mt-0.5">{selectedSubmission.answers.primaryCustomer}</p>
                      </div>
                      {selectedSubmission.answers.decisionFactors && (
                        <div>
                          <span className="text-zinc-400 block text-[10px]">DECISION FACTORS</span>
                          <span className="text-zinc-800">{selectedSubmission.answers.decisionFactors.join(", ")}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 4. Brand */}
                {(activeDetailSection === "all" || activeDetailSection === "brand") && (
                  <div className="border border-zinc-200 rounded-2xl p-5 bg-zinc-50/50">
                    <h3 className="font-display font-bold text-sm text-brand-black mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      04 Brand Direction
                    </h3>
                    <div className="space-y-3 text-xs font-mono">
                      <div>
                        <span className="text-zinc-400 block text-[10px]">GUIDELINES STATUS</span>
                        <span className="font-bold text-zinc-800">{selectedSubmission.answers.hasBrandGuidelines}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px]">PERSONALITY TRAITS</span>
                        <span className="font-bold text-zinc-800">{selectedSubmission.answers.brandPersonality.join(", ")}</span>
                      </div>
                      {selectedSubmission.answers.brandFeelDescription && (
                        <div>
                          <span className="text-zinc-400 block text-[10px]">DESIRED FEEL</span>
                          <p className="font-sans text-zinc-700 mt-0.5">{selectedSubmission.answers.brandFeelDescription}</p>
                        </div>
                      )}
                      {selectedSubmission.answers.avoidStyles && (
                        <div>
                          <span className="text-zinc-400 block text-[10px]">STYLES TO AVOID</span>
                          <p className="font-sans text-zinc-700 mt-0.5">{selectedSubmission.answers.avoidStyles}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 5. Structure */}
                {(activeDetailSection === "all" || activeDetailSection === "structure") && (
                  <div className="border border-zinc-200 rounded-2xl p-5 bg-zinc-50/50">
                    <h3 className="font-display font-bold text-sm text-brand-black mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      05 Website Structure
                    </h3>
                    <div className="space-y-3 text-xs font-mono">
                      <div>
                        <span className="text-zinc-400 block text-[10px]">REQUIRED PAGES</span>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {selectedSubmission.answers.requiredPages.map((p, i) => (
                            <span key={i} className="bg-white border border-zinc-200 px-2.5 py-1 rounded text-zinc-800 font-bold">
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                      {selectedSubmission.answers.additionalPages && (
                        <div>
                          <span className="text-zinc-400 block text-[10px]">ADDITIONAL PAGES</span>
                          <p className="font-sans text-zinc-700 mt-0.5">{selectedSubmission.answers.additionalPages}</p>
                        </div>
                      )}
                      {selectedSubmission.answers.navigationPreference && (
                        <div>
                          <span className="text-zinc-400 block text-[10px]">NAVIGATION PREFERENCE</span>
                          <p className="font-sans text-zinc-700 mt-0.5">{selectedSubmission.answers.navigationPreference}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 6. Content */}
                {(activeDetailSection === "all" || activeDetailSection === "content") && (
                  <div className="border border-zinc-200 rounded-2xl p-5 bg-zinc-50/50">
                    <h3 className="font-display font-bold text-sm text-brand-black mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      06 Content & Uploaded Assets
                    </h3>
                    <div className="space-y-4 text-xs font-mono">
                      <div>
                        <span className="text-zinc-400 block text-[10px]">WEBSITE COPY</span>
                        <span className="font-bold text-zinc-800">{selectedSubmission.answers.hasWebsiteCopy}</span>
                      </div>

                      {/* Asset status grid */}
                      <div>
                        <span className="text-zinc-400 block text-[10px] mb-1">ASSET AVAILABILITY MATRIX</span>
                        <div className="grid grid-cols-2 gap-2">
                          {Object.entries(selectedSubmission.answers.assetAvailability || {}).map(([key, val]) => (
                            <div key={key} className="bg-white border border-zinc-200 p-2 rounded-lg flex justify-between">
                              <span className="text-zinc-700">{key}:</span>
                              <span className={`font-bold ${val === "Need NOVAERA to create" ? "text-coral" : "text-zinc-900"}`}>
                                {val}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Uploaded Files */}
                      <div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                          <span className="text-zinc-400 block text-[10px]">
                            ATTACHED FILES ({selectedSubmission.uploadedFiles?.length || 0})
                          </span>
                          <div className="flex items-center gap-2">
                            {/* Attach or Replace File Button */}
                            <label className="text-zinc-700 hover:bg-zinc-100 border border-zinc-300 px-2.5 py-1 rounded-lg font-bold text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer">
                              <Upload size={12} className="text-coral" />
                              <span>{isUploadingAdminAsset ? "Uploading..." : "Attach / Replace File"}</span>
                              <input
                                type="file"
                                multiple
                                onChange={handleAdminAttachFile}
                                disabled={isUploadingAdminAsset}
                                className="hidden"
                              />
                            </label>

                            {selectedSubmission.uploadedFiles && selectedSubmission.uploadedFiles.length > 0 && (
                              <button
                                type="button"
                                onClick={() => handleDownloadAllAssets(selectedSubmission)}
                                className="text-coral hover:bg-coral hover:text-white border border-coral/30 px-2.5 py-1 rounded-lg font-bold text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer"
                                title="Download all files safely"
                              >
                                <Download size={12} />
                                <span>Download All (1-Click)</span>
                              </button>
                            )}
                          </div>
                        </div>
                        {selectedSubmission.uploadedFiles && selectedSubmission.uploadedFiles.length > 0 ? (
                          <div className="space-y-2">
                            {selectedSubmission.uploadedFiles.map((file) => {
                              const isVoice = file.category?.toLowerCase().includes("voice") || 
                                file.type?.startsWith("audio/") || 
                                file.name.toLowerCase().endsWith(".webm") || 
                                file.name.toLowerCase().endsWith(".mp3") || 
                                file.name.toLowerCase().endsWith(".wav") || 
                                file.name.toLowerCase().endsWith(".m4a");

                              const isMissingUrl = !file.url || file.url.trim() === "" || file.url.startsWith("uploaded://");

                              return (
                                <div key={file.id} className="bg-white border border-zinc-200 p-3 rounded-xl space-y-2">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 truncate pr-2">
                                      {isVoice ? (
                                        <Mic size={16} className="text-coral shrink-0" />
                                      ) : (
                                        <FileText size={16} className="text-coral shrink-0" />
                                      )}
                                      <span className="truncate font-bold text-zinc-800 text-xs">
                                        {file.category || file.name}
                                      </span>
                                      <span className="text-[10px] font-mono text-zinc-400">
                                        ({Math.round((file.size || 0) / 1024)} KB)
                                      </span>
                                      {isMissingUrl && (
                                        <span className="text-[9px] font-mono text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded font-bold">
                                          Link Missing
                                        </span>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                      <button
                                        type="button"
                                        onClick={() => handleDownloadFile(file)}
                                        className="text-coral hover:underline font-bold text-xs flex items-center gap-1 cursor-pointer border-0 bg-transparent p-0"
                                      >
                                        <span>Download</span>
                                        <Download size={12} />
                                      </button>
                                    </div>
                                  </div>

                                  {/* If voice audio, render compact audio player */}
                                  {isVoice && (
                                    <audio
                                      src={file.url}
                                      controls
                                      className="w-full h-8 rounded-lg outline-hidden"
                                    />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <span className="text-zinc-400 italic">No files attached</span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* 7. Features */}
                {(activeDetailSection === "all" || activeDetailSection === "features") && (
                  <div className="border border-zinc-200 rounded-2xl p-5 bg-zinc-50/50">
                    <h3 className="font-display font-bold text-sm text-brand-black mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      07 Features & Functionality
                    </h3>
                    <div className="space-y-3 text-xs font-mono">
                      <div>
                        <span className="text-zinc-400 block text-[10px]">SELECTED FEATURES</span>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {selectedSubmission.answers.features.map((f, i) => (
                            <span key={i} className="bg-white border border-zinc-200 px-2 py-0.5 rounded text-zinc-800">
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>

                      {selectedSubmission.answers.ecommerceProductCount && (
                        <div className="p-3 bg-white border border-zinc-200 rounded-xl space-y-1">
                          <strong className="text-coral block">E-commerce Scope:</strong>
                          <div>Products: {selectedSubmission.answers.ecommerceProductCount}</div>
                          <div>Gateway: {selectedSubmission.answers.ecommercePaymentProvider || "TBD"}</div>
                          <div>Shipping: {selectedSubmission.answers.ecommerceShippingRequirements || "TBD"}</div>
                        </div>
                      )}

                      {selectedSubmission.answers.bookingPlatform && (
                        <div className="p-3 bg-white border border-zinc-200 rounded-xl space-y-1">
                          <strong className="text-coral block">Booking Scope:</strong>
                          <div>Platform: {selectedSubmission.answers.bookingPlatform}</div>
                          <div>Duration: {selectedSubmission.answers.bookingDuration || "N/A"}</div>
                          <div>Payment Required: {selectedSubmission.answers.bookingPaymentRequired || "No"}</div>
                        </div>
                      )}

                      {selectedSubmission.answers.crmName && (
                        <div className="p-3 bg-white border border-zinc-200 rounded-xl space-y-1">
                          <strong className="text-coral block">CRM Scope:</strong>
                          <div>Platform: {selectedSubmission.answers.crmName}</div>
                          <div>Integrations: {selectedSubmission.answers.crmIntegrationRequirements || "Standard"}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 8. Competitors */}
                {(activeDetailSection === "all" || activeDetailSection === "competitors") && (
                  <div className="border border-zinc-200 rounded-2xl p-5 bg-zinc-50/50">
                    <h3 className="font-display font-bold text-sm text-brand-black mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      08 Competitors & Design References
                    </h3>
                    <div className="space-y-3 text-xs font-mono">
                      <div>
                        <span className="text-zinc-400 block text-[10px] mb-1">COMPETITORS</span>
                        {selectedSubmission.answers.competitors.filter(c => c.url).map((c, i) => (
                          <div key={i} className="bg-white border border-zinc-200 p-2.5 rounded-xl mb-2">
                            <a href={c.url} target="_blank" rel="noreferrer" className="text-coral font-bold hover:underline flex items-center gap-1">
                              <span>{c.url}</span>
                              <ExternalLink size={12} />
                            </a>
                            <div className="text-zinc-600 mt-1"><strong>Like:</strong> {c.like}</div>
                            <div className="text-zinc-600"><strong>Dislike:</strong> {c.dislike}</div>
                          </div>
                        ))}
                      </div>

                      {selectedSubmission.answers.designReferences && selectedSubmission.answers.designReferences.filter(r => r).length > 0 && (
                        <div>
                          <span className="text-zinc-400 block text-[10px] mb-1">DESIGN INSPIRATIONS</span>
                          {selectedSubmission.answers.designReferences.filter(r => r).map((refUrl, i) => (
                            <a key={i} href={refUrl} target="_blank" rel="noreferrer" className="block text-zinc-700 hover:text-coral truncate mb-1">
                              ↗ {refUrl}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 9. SEO */}
                {(activeDetailSection === "all" || activeDetailSection === "seo") && (
                  <div className="border border-zinc-200 rounded-2xl p-5 bg-zinc-50/50">
                    <h3 className="font-display font-bold text-sm text-brand-black mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      09 SEO & Discoverability
                    </h3>
                    <div className="space-y-3 text-xs font-mono">
                      <div>
                        <span className="text-zinc-400 block text-[10px]">KEYWORDS</span>
                        <span className="text-zinc-800 font-bold">{selectedSubmission.answers.primaryKeywords.filter(k => k).join(", ") || "None specified"}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-zinc-400 block text-[10px]">CURRENT GOOGLE RANK</span>
                          <span className="text-zinc-800">{selectedSubmission.answers.currentlyRanksOnGoogle}</span>
                        </div>
                        <div>
                          <span className="text-zinc-400 block text-[10px]">SEARCH CONSOLE</span>
                          <span className="text-zinc-800">{selectedSubmission.answers.usesGoogleSearchConsole}</span>
                        </div>
                      </div>
                      {selectedSubmission.answers.specificTargetFocus && (
                        <div>
                          <span className="text-zinc-400 block text-[10px]">TARGET FOCUS</span>
                          <p className="font-sans text-zinc-700 mt-0.5">{selectedSubmission.answers.specificTargetFocus}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 10. Project */}
                {(activeDetailSection === "all" || activeDetailSection === "project") && (
                  <div className="border border-zinc-200 rounded-2xl p-5 bg-zinc-50/50">
                    <h3 className="font-display font-bold text-sm text-brand-black mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-coral" />
                      10 Project & Approval Expectations
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="text-zinc-400 block text-[10px]">TARGET LAUNCH</span>
                        <span className="font-bold text-zinc-800">{selectedSubmission.answers.desiredLaunchDate || "Flexible"}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px]">PRIORITY</span>
                        <span className="font-bold text-coral">{selectedSubmission.answers.projectPriority}</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px]">PRIMARY CONTACT</span>
                        <span className="text-zinc-800">{selectedSubmission.answers.primaryContactName} ({selectedSubmission.answers.primaryContactRole || "Lead"})</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 block text-[10px]">FEEDBACK PROCESS</span>
                        <span className="text-zinc-800">{selectedSubmission.answers.feedbackProcess}</span>
                      </div>
                      {selectedSubmission.answers.deadlinesOrConstraints && (
                        <div className="col-span-2">
                          <span className="text-zinc-400 block text-[10px]">HARD DEADLINES</span>
                          <p className="font-sans text-zinc-700 mt-0.5">{selectedSubmission.answers.deadlinesOrConstraints}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Col: Admin Actions, Notes, Project Assignment & Status History */}
              <div className="space-y-6">
                
                {/* CLIENT & PROJECT EXECUTION STATUS & GUIDED DISPATCH */}
                <div className="bg-zinc-50 border border-zinc-200 p-5 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold block">
                      CLIENT &amp; PROJECT STATUS
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadge(selectedSubmission.status)}`}>
                      {selectedSubmission.status === "In Production" ? "On Progress" : selectedSubmission.status === "Completed" ? "Complete" : selectedSubmission.status}
                    </span>
                  </div>

                  {/* 1-Click Status Switcher: Negotiate, On Progress, Complete */}
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleStatusChange("Negotiate")}
                      className={`py-2 px-1 text-center rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                        selectedSubmission.status === "Negotiate"
                          ? "bg-amber-500 text-white border-amber-600 shadow-xs"
                          : "bg-white text-zinc-700 border-zinc-200 hover:border-amber-400 hover:bg-amber-50/50"
                      }`}
                    >
                      Negotiate
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange("On Progress")}
                      className={`py-2 px-1 text-center rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                        selectedSubmission.status === "On Progress" || selectedSubmission.status === "In Production"
                          ? "bg-coral text-white border-coral shadow-xs"
                          : "bg-white text-zinc-700 border-zinc-200 hover:border-coral hover:bg-coral/5"
                      }`}
                    >
                      On Progress
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange("Complete")}
                      className={`py-2 px-1 text-center rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                        selectedSubmission.status === "Complete" || selectedSubmission.status === "Completed"
                          ? "bg-emerald-600 text-white border-emerald-700 shadow-xs"
                          : "bg-white text-zinc-700 border-zinc-200 hover:border-emerald-500 hover:bg-emerald-50/50"
                      }`}
                    >
                      Complete
                    </button>
                  </div>

                  {/* Guided Admin Dispatch Actions */}
                  <div className="pt-2 border-t border-zinc-200/80 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold flex items-center gap-1.5">
                        <Sparkles size={12} className="text-coral" />
                        <span>Guided Admin Actions</span>
                      </span>
                      {(selectedSubmission.status === "On Progress" || selectedSubmission.status === "In Production") && (
                        <span className="text-[9px] font-mono font-bold text-coral bg-coral/10 px-1.5 py-0.5 rounded">
                          Recommended
                        </span>
                      )}
                    </div>

                    {/* Feedback notices */}
                    {projectCreatedMsg && (
                      <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono rounded-xl flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                        <span>{projectCreatedMsg}</span>
                      </div>
                    )}
                    {invoiceCreatedMsg && (
                      <div className="p-2.5 bg-coral/10 border border-coral/20 text-coral text-xs font-mono rounded-xl flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-coral shrink-0" />
                        <span>{invoiceCreatedMsg}</span>
                      </div>
                    )}

                    {/* Action 1: Put into Project Task */}
                    {(() => {
                      const linkedProj = projects.find(
                        (p) => p.name === selectedSubmission.assignedProject || p.title === selectedSubmission.assignedProject ||
                               (selectedSubmission.company && p.clientName?.toLowerCase() === selectedSubmission.company.toLowerCase()) ||
                               (selectedSubmission.clientName && p.clientName?.toLowerCase() === selectedSubmission.clientName.toLowerCase()) ||
                               p.clientId === `client-${selectedSubmission.id}`
                      );

                      return (
                        <div className="bg-white border border-zinc-200 p-3 rounded-xl space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-700">
                                <Kanban size={13} />
                              </div>
                              <span className="font-mono text-xs font-bold text-zinc-900">Project Tasks</span>
                            </div>
                            {linkedProj && (
                              <span className="text-[10px] font-mono text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                                {linkedProj.tasks?.filter((t: any) => t.completed).length || 0}/{linkedProj.tasks?.length || 0} Done
                              </span>
                            )}
                          </div>
                          
                          {linkedProj ? (
                            <div className="space-y-1.5">
                              <p className="text-[11px] font-sans text-zinc-600">
                                Linked to <strong>{linkedProj.name || linkedProj.title}</strong> with {linkedProj.tasks?.length || 0} scoped tasks.
                              </p>
                              <a
                                href="/admin/projects"
                                className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-coral hover:underline"
                              >
                                <span>Open in Projects</span>
                                <ArrowUpRight size={11} />
                              </a>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handlePutIntoProjectTask(selectedSubmission)}
                              className="w-full bg-brand-black hover:bg-coral text-white font-mono text-xs font-bold py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                            >
                              <Kanban size={13} />
                              <span>Put into Project Task</span>
                            </button>
                          )}
                        </div>
                      );
                    })()}

                    {/* Action 2: Add to Invoice */}
                    <div className="bg-white border border-zinc-200 p-3 rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-700">
                            <Receipt size={13} />
                          </div>
                          <span className="font-mono text-xs font-bold text-zinc-900">Finance &amp; Invoice</span>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500 font-semibold">
                          {selectedSubmission.service}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToInvoice(selectedSubmission)}
                        className="w-full bg-zinc-100 hover:bg-coral hover:text-white text-zinc-800 font-mono text-xs font-bold py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer border border-zinc-200 hover:border-coral"
                      >
                        <Receipt size={13} />
                        <span>Add / Generate Invoice</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Internal Notes Ledger */}
                <div className="bg-zinc-50 border border-zinc-200 p-5 rounded-2xl space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold">
                      INTERNAL ADMIN NOTES
                    </span>
                    <span className="text-[10px] font-mono text-coral font-semibold">Admin-Only</span>
                  </div>

                  {/* Add note form */}
                  <form onSubmit={handleAddNote} className="space-y-2">
                    <textarea
                      rows={2}
                      value={noteContent}
                      onChange={(e) => setNoteContent(e.target.value)}
                      placeholder="Add strategic internal note..."
                      className="w-full bg-white border border-zinc-200 rounded-xl p-2.5 text-xs outline-hidden leading-relaxed"
                    />
                    <button
                      type="submit"
                      disabled={!noteContent.trim()}
                      className="w-full bg-brand-black hover:bg-coral text-white font-mono text-[11px] uppercase tracking-wider font-bold py-2 rounded-xl transition-colors cursor-pointer disabled:opacity-40"
                    >
                      Add Note
                    </button>
                  </form>

                  {/* Notes list */}
                  <div className="space-y-2.5 max-h-52 overflow-y-auto">
                    {selectedSubmission.notes && selectedSubmission.notes.length > 0 ? (
                      selectedSubmission.notes.map((note) => (
                        <div key={note.id} className="p-3 bg-white border border-zinc-200 rounded-xl text-xs space-y-1">
                          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400">
                            <span><strong>{note.author}</strong> ({note.role})</span>
                            <button
                              type="button"
                              onClick={() => handleDeleteNote(note.id)}
                              className="text-zinc-300 hover:text-red-500 border-0 bg-transparent cursor-pointer"
                            >
                              <Trash2 size={11} />
                            </button>
                          </div>
                          <p className="text-zinc-700 leading-relaxed">{note.content}</p>
                        </div>
                      ))
                    ) : (
                      <span className="text-zinc-400 text-xs italic block text-center py-2">No internal notes yet.</span>
                    )}
                  </div>
                </div>

                {/* Status History Log */}
                <div className="bg-zinc-50 border border-zinc-200 p-5 rounded-2xl space-y-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold block">
                    STATUS HISTORY
                  </span>
                  <div className="space-y-2 max-h-40 overflow-y-auto font-mono text-[11px]">
                    {selectedSubmission.statusHistory && selectedSubmission.statusHistory.length > 0 ? (
                      selectedSubmission.statusHistory.map((hist) => (
                        <div key={hist.id} className="border-l-2 border-coral pl-3 py-1 space-y-0.5">
                          <div className="flex justify-between text-zinc-400 text-[10px]">
                            <span>{hist.author}</span>
                            <span>{new Date(hist.timestamp).toLocaleDateString([], { month: "short", day: "numeric" })}</span>
                          </div>
                          <div className="font-bold text-zinc-800">
                            {hist.fromStatus} → {hist.toStatus}
                          </div>
                          {hist.note && <div className="text-zinc-500 text-[10px]">{hist.note}</div>}
                        </div>
                      ))
                    ) : (
                      <span className="text-zinc-400 text-xs italic">No status transitions logged.</span>
                    )}
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

      {/* REQUEST STRATEGIC CLARIFICATION MODAL WITH EMAIL DRAFT & GMAIL INTEGRATION */}
      {clarificationModalOpen && selectedSubmission && (
        <div className="fixed inset-0 z-60 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 text-left shadow-2xl border border-zinc-200 animate-in zoom-in-95 flex flex-col max-h-[92vh]">
            
            {/* Header */}
            <div className="flex justify-between items-start mb-4 pb-3 border-b border-zinc-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-xl text-brand-black">
                    Request Strategic Clarification
                  </h3>
                  <p className="text-zinc-500 text-xs mt-0.5">
                    For <span className="font-bold text-zinc-800">{selectedSubmission.company}</span> • {selectedSubmission.clientName}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setClarificationModalOpen(false)}
                className="text-zinc-400 hover:text-black p-1.5 rounded-xl hover:bg-zinc-100 border-0 bg-transparent cursor-pointer transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Step / Tab Switcher */}
            <div className="flex border-b border-zinc-200 mb-4 font-mono text-xs">
              <button
                type="button"
                onClick={() => setActiveClarificationTab("fields")}
                className={`py-2 px-4 border-b-2 font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  activeClarificationTab === "fields"
                    ? "border-purple-600 text-purple-700 bg-purple-50/50"
                    : "border-transparent text-zinc-500 hover:text-zinc-900"
                }`}
              >
                <span>1. Flag Parameters & Notes</span>
                {selectedClarificationFields.length > 0 && (
                  <span className="bg-purple-600 text-white text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                    {selectedClarificationFields.length}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveClarificationTab("draft")}
                className={`py-2 px-4 border-b-2 font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  activeClarificationTab === "draft"
                    ? "border-purple-600 text-purple-700 bg-purple-50/50"
                    : "border-transparent text-zinc-500 hover:text-zinc-900"
                }`}
              >
                <Mail size={13} />
                <span>2. Review & Edit Email Draft</span>
                <span className="text-[10px] text-coral font-bold uppercase tracking-wider bg-coral/10 px-1.5 py-0.5 rounded">
                  Gmail Ready
                </span>
              </button>
            </div>

            {/* Tab 1 Content: Field Selector & Notes */}
            {activeClarificationTab === "fields" && (
              <div className="grow overflow-y-auto space-y-4 pr-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 font-bold">
                    Select Areas Requiring Client Attention:
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const allFields = [
                        "Primary Conversion Action & Goals",
                        "Target Audience & Price Positioning",
                        "Brand Guidelines & Visual Assets",
                        "Website Required Pages & Sitemaps",
                        "Website Copywriting Details",
                        "E-Commerce & Product Specs",
                        "Booking System & Calendar Rules",
                        "CRM & Webhook Integration Specs",
                        "Competitor Benchmarks & Likes/Dislikes",
                        "Target SEO Keywords",
                        "Desired Launch Date & Approver Authority"
                      ];
                      setSelectedClarificationFields(prev => 
                        prev.length === allFields.length ? [] : allFields
                      );
                    }}
                    className="text-purple-600 hover:underline font-mono text-[11px] font-bold cursor-pointer"
                  >
                    {selectedClarificationFields.length > 0 ? "Deselect All" : "Select All"}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto p-1 border border-zinc-100 rounded-2xl bg-zinc-50/50">
                  {[
                    "Primary Conversion Action & Goals",
                    "Target Audience & Price Positioning",
                    "Brand Guidelines & Visual Assets",
                    "Website Required Pages & Sitemaps",
                    "Website Copywriting Details",
                    "E-Commerce & Product Specs",
                    "Booking System & Calendar Rules",
                    "CRM & Webhook Integration Specs",
                    "Competitor Benchmarks & Likes/Dislikes",
                    "Target SEO Keywords",
                    "Desired Launch Date & Approver Authority"
                  ].map((field) => {
                    const isSelected = selectedClarificationFields.includes(field);
                    return (
                      <label 
                        key={field} 
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl text-xs transition-all cursor-pointer border ${
                          isSelected 
                            ? "bg-purple-50 border-purple-200 text-purple-900 font-bold" 
                            : "bg-white border-zinc-200 text-zinc-700 hover:border-zinc-300"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {
                            setSelectedClarificationFields(prev => 
                              isSelected ? prev.filter(f => f !== field) : [...prev, field]
                            );
                          }}
                          className="accent-purple-600 rounded cursor-pointer"
                        />
                        <span className="truncate">{field}</span>
                      </label>
                    );
                  })}
                </div>

                {/* Admin Note Input */}
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500 font-bold mb-1.5">
                    Admin Guidance & Strategic Instructions
                  </label>
                  <textarea
                    rows={3}
                    value={clarificationMessage}
                    onChange={(e) => setClarificationMessage(e.target.value)}
                    placeholder="e.g. Please clarify your preferred primary CTA (e.g. WhatsApp vs. Book Call) and provide high-resolution SVG/vector format logos."
                    className="w-full bg-white border border-zinc-200 focus:border-purple-600 focus:ring-2 focus:ring-purple-100 rounded-xl p-3 text-xs outline-hidden leading-relaxed text-zinc-800 transition-all font-sans"
                  />
                  <p className="text-[11px] text-zinc-400 mt-1">
                    This note will be automatically integrated into the email draft and recorded in the audit log.
                  </p>
                </div>
              </div>
            )}

            {/* Tab 2 Content: Full Live Email Draft */}
            {activeClarificationTab === "draft" && (
              <div className="grow overflow-y-auto space-y-3 pr-1">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-1">
                      Recipient Email (To):
                    </label>
                    <input
                      type="email"
                      value={draftEmailTo}
                      onChange={(e) => setDraftEmailTo(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-xl px-3 py-2 text-xs font-mono text-zinc-800 focus:border-purple-600 outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-1">
                      Email Subject:
                    </label>
                    <input
                      type="text"
                      value={draftEmailSubject}
                      onChange={(e) => setDraftEmailSubject(e.target.value)}
                      className="w-full bg-white border border-zinc-200 rounded-xl px-3 py-2 text-xs font-mono text-zinc-800 focus:border-purple-600 outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
                      Email Body Preview (Editable):
                    </label>
                    <span className="text-[10px] font-mono text-zinc-400">
                      Pre-filled with flagged sections & client link
                    </span>
                  </div>
                  <textarea
                    rows={10}
                    value={draftEmailBody}
                    onChange={(e) => setDraftEmailBody(e.target.value)}
                    className="w-full bg-zinc-50/70 border border-zinc-200 rounded-xl p-3 text-xs font-mono leading-relaxed text-zinc-800 focus:bg-white focus:border-purple-600 outline-hidden transition-all"
                  />
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-start gap-2">
                  <Sparkles size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">1-Click Gmail Dispatch:</span>
                    <span>
                      Clicking <strong>&ldquo;Open &amp; Draft in Gmail&rdquo;</strong> will launch Gmail in a new tab with To, Subject, and Body pre-filled so you can review and click send. It will also immediately update this onboarding submission status to <strong>&ldquo;Needs Clarification&rdquo;</strong>.
                    </span>
                  </div>
                </div>

              </div>
            )}

            {/* Modal Actions Footer */}
            <div className="pt-4 mt-4 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="w-full sm:w-auto font-mono text-xs font-bold text-zinc-700 bg-zinc-100 hover:bg-zinc-200 py-2.5 px-3.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  title="Copy full email text to clipboard"
                >
                  {copiedDraft ? (
                    <>
                      <Check size={13} className="text-emerald-600" />
                      <span className="text-emerald-700">Draft Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy Draft</span>
                    </>
                  )}
                </button>

                {activeClarificationTab === "fields" ? (
                  <button
                    type="button"
                    onClick={() => setActiveClarificationTab("draft")}
                    className="w-full sm:w-auto font-mono text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 py-2.5 px-3.5 rounded-xl transition-colors cursor-pointer"
                  >
                    Next: View Draft →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveClarificationTab("fields")}
                    className="w-full sm:w-auto font-mono text-xs font-bold text-zinc-600 hover:text-black py-2.5 px-3.5 rounded-xl cursor-pointer"
                  >
                    ← Edit Fields
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={() => setClarificationModalOpen(false)}
                  className="font-mono text-xs text-zinc-500 hover:text-black py-2.5 px-3 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>

                {/* Direct system send button */}
                <button
                  type="button"
                  disabled={isSendingClarification || selectedClarificationFields.length === 0}
                  onClick={handleSendClarification}
                  className="bg-zinc-800 hover:bg-zinc-900 text-white font-mono text-xs font-bold py-2.5 px-3.5 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                  title="Dispatch via system backend Resend API"
                >
                  <Send size={12} />
                  <span>{isSendingClarification ? "Sending..." : "System Email"}</span>
                </button>

                {/* Primary Action: Open in Gmail */}
                <button
                  type="button"
                  onClick={handleOpenGmail}
                  className="bg-coral hover:bg-coral/90 text-white font-mono text-xs uppercase tracking-wider font-bold py-2.5 px-4 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-sm hover:shadow-md"
                  title="Open Gmail compose window with drafted email and update status"
                >
                  <Mail size={14} />
                  <span>Open in Gmail ↗</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* SUBMISSION DELETE CONFIRMATION MODAL */}
      {submissionToDelete && (
        <div className="fixed inset-0 bg-black/60 z-[220] flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white border border-red-200 shadow-2xl max-w-md w-full p-6 relative text-left space-y-4 animate-in zoom-in-95">
            <div className="flex items-center gap-3 border-b border-zinc-100 pb-3">
              <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <Trash2 size={20} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-base text-zinc-950">Delete Onboarding Brief</h3>
                <p className="text-xs text-zinc-500 font-sans">This action permanently wipes all brief data & audio.</p>
              </div>
            </div>

            <div className="bg-zinc-50 border border-zinc-200 p-3.5 rounded-none font-mono text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-zinc-500 uppercase text-[10px]">Client / Company:</span>
                <span className="font-bold text-zinc-900">{submissionToDelete.company || "Unnamed Company"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500 uppercase text-[10px]">Contact Person:</span>
                <span className="text-zinc-700">{submissionToDelete.clientName || "Unnamed Client"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500 uppercase text-[10px]">Email:</span>
                <span className="text-zinc-700">{submissionToDelete.email || "--"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500 uppercase text-[10px]">Submission Date:</span>
                <span className="text-zinc-700">{new Date(submissionToDelete.createdAt).toLocaleDateString()}</span>
              </div>
              {submissionToDelete.uploadedFiles && submissionToDelete.uploadedFiles.length > 0 && (
                <div className="flex justify-between text-coral">
                  <span className="uppercase text-[10px]">Attached Files / Audio:</span>
                  <span className="font-bold">{submissionToDelete.uploadedFiles.length} file(s)</span>
                </div>
              )}

      {/* ONBOARDING AGREEMENT GENERATION & TERMS CONFIGURATION MODAL */}
      {agreementModalOpen && agreementSub && agreementConfig && (
        <div className="fixed inset-0 bg-black/70 z-[210] flex items-center justify-center p-3 sm:p-6 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white border border-zinc-200 shadow-2xl rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-zinc-200 bg-zinc-50/70 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5 font-mono text-[10px]">
                  <span className="font-bold text-coral bg-coral/10 border border-coral/20 px-2 py-0.5 rounded uppercase">
                    {agreementConfig.docRef}
                  </span>
                  <span className="text-zinc-400">|</span>
                  <span className="text-zinc-600 font-bold">
                    CLIENT: {agreementConfig.clientBrand?.toUpperCase()}
                  </span>
                  <span className="text-zinc-400">|</span>
                  <span className="text-zinc-500">
                    EXCHANGE: IDR {(agreementConfig.exchangeRate || DEFAULT_EXCHANGE_RATE).toLocaleString()} / SGD
                  </span>
                </div>
                <h2 className="font-display font-extrabold text-2xl text-brand-black flex items-center gap-2">
                  <span>Client Onboarding Agreement & Terms</span>
                </h2>
                <p className="text-xs text-zinc-500 font-sans mt-0.5">
                  Adjust commercial pricing, timeline milestones, and scope specifications before generating the official executive PDF.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAgreementModalOpen(false)}
                className="p-2 text-zinc-400 hover:text-zinc-800 rounded-xl hover:bg-zinc-100 transition-colors border-0 bg-transparent cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Form Scroll Area */}
            <div className="grow overflow-y-auto p-6 space-y-6 font-mono text-xs">
              
              {/* SECTION 1: COMMERCIAL & FINANCIAL PARAMETERS */}
              <div className="bg-linear-to-br from-zinc-950 to-zinc-900 text-white rounded-2xl p-5 border border-zinc-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-coral inline-block" />
                    <span className="font-display font-bold text-sm tracking-wide text-white uppercase">
                      01. Commercial Investment & Continuity Rates
                    </span>
                  </div>
                  <span className="text-[10px] text-coral font-bold bg-coral/10 border border-coral/20 px-2 py-0.5 rounded">
                    OFFICIAL IDR INVESTMENT
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="text-zinc-400 text-[10px] uppercase font-bold block mb-1.5">
                      Website Development Fee (IDR)
                    </label>
                    <input
                      type="number"
                      value={agreementConfig.developmentFeeIdr ?? DEFAULT_DEV_FEE_IDR}
                      onChange={(e) => handleUpdateAgreementConfig("developmentFeeIdr", Number(e.target.value))}
                      className="w-full bg-zinc-900 border border-zinc-700 focus:border-coral rounded-xl px-3.5 py-2.5 text-white font-bold text-sm outline-hidden"
                    />
                    <div className="text-[11px] text-coral font-bold mt-1">
                      {formatIDR(agreementConfig.developmentFeeIdr ?? DEFAULT_DEV_FEE_IDR)} (Agreed)
                    </div>
                  </div>

                  <div>
                    <label className="text-zinc-400 text-[10px] uppercase font-bold block mb-1.5">
                      Complimentary Maintenance
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={agreementConfig.complimentaryMonths ?? DEFAULT_COMPLIMENTARY_MONTHS}
                        onChange={(e) => handleUpdateAgreementConfig("complimentaryMonths", Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-700 focus:border-coral rounded-xl px-3.5 py-2.5 text-white text-sm outline-hidden"
                      />
                      <span className="text-zinc-400 text-xs shrink-0">Months Free</span>
                    </div>
                    <div className="text-[10px] text-zinc-400 mt-1">Standard: 3 Months 100% Free</div>
                  </div>

                  <div>
                    <label className="text-zinc-400 text-[10px] uppercase font-bold block mb-1.5">
                      Target Launch Window
                    </label>
                    <input
                      type="text"
                      value={agreementConfig.targetLaunchDate || ""}
                      onChange={(e) => handleUpdateAgreementConfig("targetLaunchDate", e.target.value)}
                      placeholder="e.g. First week of November"
                      className="w-full bg-zinc-900 border border-zinc-700 focus:border-coral rounded-xl px-3.5 py-2.5 text-white text-sm outline-hidden"
                    />
                    <div className="text-[10px] text-zinc-400 mt-1">Client target milestone</div>
                  </div>

                  <div>
                    <label className="text-zinc-400 text-[10px] uppercase font-bold block mb-1.5">
                      Standard Maintenance Fee (IDR/mo)
                    </label>
                    <input
                      type="number"
                      value={agreementConfig.maintenanceFeeStandardIdr ?? DEFAULT_MAINT_STANDARD_IDR}
                      onChange={(e) => handleUpdateAgreementConfig("maintenanceFeeStandardIdr", Number(e.target.value))}
                      className="w-full bg-zinc-900 border border-zinc-700 focus:border-coral rounded-xl px-3.5 py-2.5 text-white text-sm outline-hidden"
                    />
                    <div className="text-[10px] text-zinc-400 mt-1">
                      {formatIDR(agreementConfig.maintenanceFeeStandardIdr ?? DEFAULT_MAINT_STANDARD_IDR)}/mo (Listed standard)
                    </div>
                  </div>

                  <div>
                    <label className="text-zinc-400 text-[10px] uppercase font-bold block mb-1.5">
                      Active Client Continuity Rate (IDR/mo)
                    </label>
                    <input
                      type="number"
                      value={agreementConfig.maintenanceFeeDiscountIdr ?? DEFAULT_MAINT_DISCOUNT_IDR}
                      onChange={(e) => handleUpdateAgreementConfig("maintenanceFeeDiscountIdr", Number(e.target.value))}
                      className="w-full bg-zinc-900 border border-coral rounded-xl px-3.5 py-2.5 text-coral font-bold text-sm outline-hidden"
                    />
                    <div className="text-[11px] text-coral font-bold mt-1">
                      {formatIDR(agreementConfig.maintenanceFeeDiscountIdr ?? DEFAULT_MAINT_DISCOUNT_IDR)}/mo (50% Client Savings)
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 2: CLIENT & SCOPE PARAMETERS */}
              <div className="bg-white rounded-2xl p-5 border border-zinc-200 shadow-xs space-y-4">
                <div className="flex items-center gap-2 border-b border-zinc-100 pb-2">
                  <span className="w-2 h-2 rounded-full bg-coral inline-block" />
                  <span className="font-display font-bold text-sm tracking-wide text-zinc-950 uppercase">
                    02. Client Profile & Strategic Deliverables
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div>
                    <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Client / Brand</label>
                    <input
                      type="text"
                      value={agreementConfig.clientBrand || ""}
                      onChange={(e) => handleUpdateAgreementConfig("clientBrand", e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-300 focus:border-coral rounded-xl px-3 py-2 text-zinc-900 outline-hidden font-sans font-bold text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Location</label>
                    <input
                      type="text"
                      value={agreementConfig.clientLocation || ""}
                      onChange={(e) => handleUpdateAgreementConfig("clientLocation", e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-300 focus:border-coral rounded-xl px-3 py-2 text-zinc-900 outline-hidden font-sans text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Project Type</label>
                    <input
                      type="text"
                      value={agreementConfig.projectType || ""}
                      onChange={(e) => handleUpdateAgreementConfig("projectType", e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-300 focus:border-coral rounded-xl px-3 py-2 text-zinc-900 outline-hidden font-sans text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Reference Website</label>
                    <input
                      type="text"
                      value={agreementConfig.referenceWebsite || ""}
                      onChange={(e) => handleUpdateAgreementConfig("referenceWebsite", e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-300 focus:border-coral rounded-xl px-3 py-2 text-coral font-bold outline-hidden font-mono text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Primary Strategic Goal</label>
                    <textarea
                      rows={2}
                      value={agreementConfig.primaryGoal || ""}
                      onChange={(e) => handleUpdateAgreementConfig("primaryGoal", e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-300 focus:border-coral rounded-xl p-3 text-zinc-800 outline-hidden font-sans text-xs leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">Target Audience Profile</label>
                    <textarea
                      rows={2}
                      value={agreementConfig.targetAudience || ""}
                      onChange={(e) => handleUpdateAgreementConfig("targetAudience", e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-300 focus:border-coral rounded-xl p-3 text-zinc-800 outline-hidden font-sans text-xs leading-relaxed"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-zinc-500 text-[10px] uppercase font-bold block mb-1">
                    Special Client Notes / Custom Terms
                  </label>
                  <input
                    type="text"
                    value={agreementConfig.notes || ""}
                    onChange={(e) => handleUpdateAgreementConfig("notes", e.target.value)}
                    placeholder="e.g. Complimentary maintenance period extended, custom domain migration included."
                    className="w-full bg-zinc-50 border border-zinc-300 focus:border-coral rounded-xl px-3 py-2 text-zinc-900 outline-hidden font-sans text-xs"
                  />
                </div>
              </div>

              {/* SCOPE FEATURES PREVIEW */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                  Agreed Technical & Functional Scope ({agreementConfig.features?.length || 9} Modules)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-sans">
                  {(agreementConfig.features || [
                    "E-commerce Functionality",
                    "Product Catalogue",
                    "Online Payment Integration",
                    "Shipping Configuration",
                    "Analytics & Tracking",
                    "Social Media Integration",
                    "Newsletter / Email Functionality",
                    "Customer Account Functionality",
                    "Product & Content Management"
                  ]).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-zinc-800">
                      <span className="text-coral font-bold">✓</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Actions Footer */}
            <div className="p-5 border-t border-zinc-200 bg-zinc-50 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {saveAgreementSuccess ? (
                  <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5">
                    <Check size={14} />
                    <span>Terms Successfully Saved!</span>
                  </span>
                ) : (
                  <span className="text-zinc-400 text-xs font-mono">
                    Ready to generate executive onboarding document.
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={() => setAgreementModalOpen(false)}
                  className="font-mono text-xs text-zinc-500 hover:text-black py-2.5 px-3 rounded-xl cursor-pointer"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={handleSaveAgreementTerms}
                  className="font-mono text-xs font-bold text-zinc-800 bg-zinc-200 hover:bg-zinc-300 py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
                >
                  Save Terms
                </button>

                <button
                  type="button"
                  onClick={handlePreviewAgreement}
                  className="font-mono text-xs font-bold text-coral bg-coral/10 hover:bg-coral hover:text-white border border-coral/20 py-2.5 px-4 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                  title="Open full 4-page A4 document view with live print support"
                >
                  <Printer size={13} />
                  <span>Preview &amp; Print</span>
                </button>

                <button
                  type="button"
                  disabled={isGeneratingAgreementPdf}
                  onClick={handleDownloadAgreementPdf}
                  className="bg-brand-black hover:bg-coral text-white font-mono text-xs uppercase tracking-wider font-bold py-2.5 px-4 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-sm hover:shadow-md disabled:opacity-50"
                  title="Generate official executive PDF directly"
                >
                  {isGeneratingAgreementPdf ? (
                    <>
                      <Clock size={14} className="animate-spin" />
                      <span>Generating PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download size={14} />
                      <span>Download Official PDF</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

            </div>

            <p className="text-xs text-zinc-600 font-sans leading-relaxed">
              Are you sure you want to permanently delete this onboarding brief? This will purge all questionnaire answers, voice recordings, attachments, and internal notes from both the server and database.
            </p>

            <div className="flex justify-end items-center gap-3 pt-2">
              <button
                type="button"
                disabled={isDeletingSubmission}
                onClick={() => setSubmissionToDelete(null)}
                className="px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-mono text-xs uppercase font-bold tracking-wider cursor-pointer border-0 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeletingSubmission}
                onClick={() => handleDeleteSubmission(submissionToDelete)}
                className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-mono text-xs uppercase font-bold tracking-wider cursor-pointer border-0 flex items-center gap-2 transition-colors shadow-xs"
              >
                {isDeletingSubmission ? (
                  <>
                    <Clock size={13} className="animate-spin" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 size={13} />
                    <span>Permanently Delete</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* IMPORT ONBOARDING PDF BRIEF MODAL */}
      {importPdfModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border border-zinc-200 shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            
            {/* Header */}
            <div className="p-6 border-b border-zinc-200 flex justify-between items-center bg-zinc-50/70">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-coral/10 text-coral flex items-center justify-center font-bold">
                  <Upload size={20} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-lg text-zinc-950">
                    Import Onboarding PDF Brief
                  </h3>
                  <p className="text-zinc-500 text-xs font-sans">
                    Ingest onboarding brief or intake documents to auto-populate submissions and generate agreements.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setImportPdfModalOpen(false);
                  setImportedResult(null);
                  setImportPdfError(null);
                }}
                className="text-zinc-400 hover:text-zinc-700 p-2 rounded-xl hover:bg-zinc-100 transition-colors cursor-pointer border-0 bg-transparent"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 font-sans">
              
              {!importedResult ? (
                <div>
                  {/* Drag & Drop Box */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setPdfDragActive(true);
                    }}
                    onDragLeave={() => setPdfDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setPdfDragActive(false);
                      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                        handleProcessUploadedPdf(e.dataTransfer.files[0]);
                      }
                    }}
                    className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer ${
                      pdfDragActive 
                        ? "border-coral bg-coral/5 scale-[0.99]" 
                        : "border-zinc-300 hover:border-coral/60 bg-zinc-50/50 hover:bg-zinc-50"
                    }`}
                    onClick={() => {
                      const input = document.createElement("input");
                      input.type = "file";
                      input.accept = ".pdf";
                      input.onchange = (e: any) => {
                        if (e.target.files && e.target.files[0]) {
                          handleProcessUploadedPdf(e.target.files[0]);
                        }
                      };
                      input.click();
                    }}
                  >
                    <div className="mx-auto w-14 h-14 rounded-2xl bg-coral/10 text-coral flex items-center justify-center mb-4">
                      {isProcessingPdf ? (
                        <Clock className="animate-spin" size={26} />
                      ) : (
                        <FileText size={28} />
                      )}
                    </div>

                    {isProcessingPdf ? (
                      <div className="space-y-2">
                        <div className="font-display font-bold text-zinc-900 text-base">
                          Extracting Client & Strategic Parameters...
                        </div>
                        <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                          Analyzing brief sections, brand direction, goals, and commercial terms with Python PDF engine.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="font-display font-bold text-zinc-900 text-base">
                          Click to select or drag & drop Onboarding PDF
                        </div>
                        <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                          Supports Executive Brief PDFs, Onboarding Intake forms, or existing agreement documents (.pdf).
                        </p>
                        <div className="pt-2">
                          <span className="font-mono text-[10px] text-zinc-400 bg-zinc-200/60 px-3 py-1 rounded-full uppercase tracking-wider font-semibold">
                            PDF Format Only • Up to 50MB
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {importPdfError && (
                    <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2.5 text-red-700 text-xs font-mono">
                      <AlertCircle size={15} className="shrink-0" />
                      <span>{importPdfError}</span>
                    </div>
                  )}
                </div>
              ) : (
                /* Parsed Results Summary */
                <div className="space-y-5 animate-in fade-in duration-150">
                  <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-2xl text-xs font-mono">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                    <span>
                      Brief successfully parsed! Onboarding submission <strong>{importedResult.submission.id}</strong> has been registered.
                    </span>
                  </div>

                  <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-5 space-y-4 font-mono text-xs">
                    <div className="flex justify-between items-start border-b border-zinc-200 pb-3">
                      <div>
                        <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">Client / Brand</span>
                        <div className="font-display font-black text-lg text-zinc-950">
                          {importedResult.submission.company}
                        </div>
                        <div className="text-zinc-600 font-sans text-xs">
                          {importedResult.submission.clientName} • {importedResult.submission.email}
                        </div>
                      </div>
                      <span className="bg-coral text-white font-bold px-2.5 py-1 rounded-lg text-[10px] tracking-wider uppercase">
                        {importedResult.submission.service}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div>
                        <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">Location</span>
                        <span className="font-bold text-zinc-800">{importedResult.submission.agreementConfig?.clientLocation || "Singapore"}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-coral font-bold uppercase tracking-wider block">Agreed Development Fee</span>
                        <span className="font-extrabold text-coral text-sm font-sans">{formatIDR(importedResult.submission.agreementConfig?.developmentFeeIdr || 20000000)}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">Target Launch</span>
                        <span className="font-bold text-zinc-800">{importedResult.submission.agreementConfig?.targetLaunchDate || "November"}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-zinc-200">
                      <span className="text-[10px] text-zinc-400 uppercase tracking-wider block mb-1">Primary Strategic Goal</span>
                      <p className="font-sans text-xs text-zinc-700 leading-relaxed">
                        {importedResult.submission.agreementConfig?.primaryGoal}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-zinc-200">
                      <span className="text-[10px] text-zinc-400 uppercase tracking-wider block mb-1">Target Audience</span>
                      <p className="font-sans text-xs text-zinc-700 leading-relaxed">
                        {importedResult.submission.agreementConfig?.targetAudience}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-zinc-200 flex flex-wrap gap-1.5 items-center">
                      <span className="text-[10px] text-zinc-400 uppercase tracking-wider mr-2">Brand Traits:</span>
                      {importedResult.submission.agreementConfig?.brandDirection?.map((tag: string, i: number) => (
                        <span key={i} className="bg-white border border-zinc-300 text-zinc-800 px-2 py-0.5 rounded text-[10px] font-bold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="p-5 border-t border-zinc-200 bg-zinc-50 flex items-center justify-between gap-3 font-mono text-xs">
              <button
                type="button"
                onClick={() => {
                  setImportPdfModalOpen(false);
                  setImportedResult(null);
                  setImportPdfError(null);
                }}
                className="px-4 py-2.5 rounded-xl border border-zinc-300 text-zinc-700 hover:bg-zinc-100 font-bold cursor-pointer transition-colors bg-white"
              >
                Close
              </button>

              {importedResult && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setImportPdfModalOpen(false);
                      setSelectedSubmission(importedResult.submission);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-zinc-200 hover:bg-zinc-300 text-zinc-800 font-bold cursor-pointer transition-colors"
                  >
                    View in Dashboard
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenAgreementForImported(importedResult.submission, importedResult.agreementConfig)}
                    className="px-4 py-2.5 rounded-xl bg-coral hover:bg-coral/90 text-white font-bold cursor-pointer transition-colors flex items-center gap-2 shadow-xs"
                  >
                    <FileSignature size={14} />
                    <span>Generate Agreement Document</span>
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
