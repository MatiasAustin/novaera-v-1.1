"use client";

import React, { useState, useEffect } from "react";
import { Database, Plus, X, Edit, Trash, FileText, HelpCircle, Briefcase, Star, Settings } from "lucide-react";
import { dbStore } from "../../../lib/db";
import { SingleImageUploader, MultiImageUploader } from "../../../components/admin/ImageUploader";

type CmsTab = "blogs" | "cases" | "faqs" | "portfolio" | "testimonials" | "homepage" | "services" | "packages" | "infra_projects" | "addons";

export default function ContentCmsPage() {
  const [activeTab, setActiveTab] = useState<CmsTab>("blogs");
  const [items, setItems] = useState<any[]>([]);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Form states based on tab
  const [blogForm, setBlogForm] = useState({
    title: "",
    category: "Customer Acquisition",
    readTime: "5 Min Read",
    date: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    author: "Alex Rivers, Founder",
    summary: "",
    content: ""
  });

  const [caseForm, setCaseForm] = useState({
    title: "",
    client: "",
    category: "Digital Infrastructure",
    industry: "Hospitality",
    market: "Singapore",
    timeline: "12 Weeks",
    engagementScope: "",
    metric: "+200%",
    metricLabel: "Revenue Growth",
    tags: "Singapore, Growth System",
    imageUrl: "",
    galleryImages: [] as string[],
    summary: "",
    challenge: "",
    visibilityItems: "",
    acquisitionItems: "",
    infrastructureItems: "",
    resultsText: "",
    testimonialQuote: "",
    testimonialAuthor: "",
    testimonialRole: ""
  });

  const [faqForm, setFaqForm] = useState({
    question: "",
    answer: ""
  });

  const [portfolioForm, setPortfolioForm] = useState({
    name: "",
    client: "",
    category: "Websites",
    industry: "Hospitality",
    market: "Singapore",
    year: "2026",
    timeline: "6 Weeks",
    liveUrl: "",
    description: "",
    imageUrl: "",
    objectives: "",
    creativeDirection: "",
    deliverables: "",
    techStack: "",
    results: "",
    mediaUrls: [] as string[],
    featured: false,
    status: "Published"
  });

  const [testimonialForm, setTestimonialForm] = useState({
    founderName: "",
    businessName: "",
    industry: "F&B",
    rating: 5,
    review: "",
    videoUrl: "",
    thumbnailUrl: "",
    approved: true,
    featured: true,
    status: "Published"
  });

  const [homepageForm, setHomepageForm] = useState({
    heroHeadline: "",
    heroCopy: "",
    ctaText1: "",
    ctaText2: "",
    metricValue1: "",
    metricLabel1: "",
    metricValue2: "",
    metricLabel2: "",
    metricValue3: "",
    metricLabel3: "",
    finalCtaHeadline: "",
    finalCtaCopy: ""
  });

  const [serviceForm, setServiceForm] = useState({
    label: "",
    headline: "",
    description: "",
    services: "",
    deliverables: "",
    coreCapabilities: "",
    status: "Published"
  });

  const [packageForm, setPackageForm] = useState({
    name: "",
    tagline: "",
    priceRange: "",
    bestFor: "",
    includedSystems: "",
    executionScope: "",
    cta: "Book Discovery Call",
    featured: false,
    status: "Published"
  });

  const [infraProjectForm, setInfraProjectForm] = useState({
    name: "",
    price: "",
    description: "",
    status: "Published"
  });

  const [addonForm, setAddonForm] = useState({
    name: "",
    status: "Published"
  });

  useEffect(() => {
    if (activeTab === "homepage") {
      const config = dbStore.getHomepageConfig();
      setHomepageForm({
        heroHeadline: config.heroHeadline || "",
        heroCopy: config.heroCopy || "",
        ctaText1: config.ctaText1 || "",
        ctaText2: config.ctaText2 || "",
        metricValue1: config.featuredMetrics?.[0]?.value || "",
        metricLabel1: config.featuredMetrics?.[0]?.label || "",
        metricValue2: config.featuredMetrics?.[1]?.value || "",
        metricLabel2: config.featuredMetrics?.[1]?.label || "",
        metricValue3: config.featuredMetrics?.[2]?.value || "",
        metricLabel3: config.featuredMetrics?.[2]?.label || "",
        finalCtaHeadline: config.finalCtaHeadline || "",
        finalCtaCopy: config.finalCtaCopy || ""
      });
      setItems([]);
    } else {
      setItems(dbStore.getContent(activeTab));
    }
  }, [activeTab]);

  const refreshItems = () => {
    if (activeTab !== "homepage") {
      setItems(dbStore.getContent(activeTab));
    }
  };

  const handleOpenNew = () => {
    setEditingItem(null);
    setBlogForm({
      title: "",
      category: "Customer Acquisition",
      readTime: "5 Min Read",
      date: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      author: "Alex Rivers, Founder",
      summary: "",
      content: ""
    });
    setCaseForm({
      title: "",
      client: "",
      category: "Digital Infrastructure",
      industry: "Hospitality",
      market: "Singapore",
      timeline: "12 Weeks",
      engagementScope: "Headless Web Architecture, Meta & Google Ads, CRM Automation",
      metric: "+200%",
      metricLabel: "Revenue Growth",
      tags: "Singapore, Growth System",
      imageUrl: "",
      galleryImages: [],
      summary: "",
      challenge: "",
      visibilityItems: "",
      acquisitionItems: "",
      infrastructureItems: "",
      resultsText: "",
      testimonialQuote: "",
      testimonialAuthor: "",
      testimonialRole: ""
    });
    setFaqForm({ question: "", answer: "" });
    setPortfolioForm({
      name: "",
      client: "",
      category: "Websites",
      industry: "Hospitality",
      market: "Singapore",
      year: "2026",
      timeline: "6 Weeks",
      liveUrl: "",
      description: "",
      imageUrl: "",
      objectives: "",
      creativeDirection: "",
      deliverables: "Editorial Design System, Next.js Conversion Platform, CRM Integration",
      techStack: "Next.js 15, Tailwind CSS, Supabase, Stripe",
      results: "+180% Direct Conversion Lift, Sub-500ms Mobile Load Speed",
      mediaUrls: [],
      featured: true,
      status: "Published"
    });
    setTestimonialForm({
      founderName: "",
      businessName: "",
      industry: "F&B",
      rating: 5,
      review: "",
      videoUrl: "",
      thumbnailUrl: "",
      approved: true,
      featured: true,
      status: "Published"
    });
    setServiceForm({
      label: "",
      headline: "",
      description: "",
      services: "",
      deliverables: "",
      coreCapabilities: "",
      status: "Published"
    });
    setPackageForm({
      name: "",
      tagline: "",
      priceRange: "",
      bestFor: "",
      includedSystems: "",
      executionScope: "",
      cta: "Book Discovery Call",
      featured: false,
      status: "Published"
    });
    setInfraProjectForm({
      name: "",
      price: "",
      description: "",
      status: "Published"
    });
    setAddonForm({
      name: "",
      status: "Published"
    });
    setEditorOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditingItem(item);
    if (activeTab === "blogs") {
      setBlogForm({
        title: item.title,
        category: item.category,
        readTime: item.readTime,
        date: item.date,
        author: item.author || "Alex Rivers, Founder",
        summary: item.summary,
        content: Array.isArray(item.content) ? item.content.join("\n\n") : item.content
      });
    } else if (activeTab === "cases") {
      setCaseForm({
        title: item.title || "",
        client: item.client || "",
        category: item.category || "Digital Infrastructure",
        industry: item.industry || "Hospitality",
        market: item.market || "Singapore",
        timeline: item.timeline || "12 Weeks",
        engagementScope: (item.engagementScope || []).join(", "),
        metric: item.metric || "",
        metricLabel: item.metricLabel || "",
        tags: (item.tags || []).join(", "),
        imageUrl: item.imageUrl || "",
        galleryImages: Array.isArray(item.galleryImages) ? item.galleryImages : item.imageUrl ? [item.imageUrl] : [],
        summary: item.summary || "",
        challenge: item.challenge || "",
        visibilityItems: (item.systemBuilt?.visibility || []).join("\n"),
        acquisitionItems: (item.systemBuilt?.acquisition || []).join("\n"),
        infrastructureItems: (item.systemBuilt?.infrastructure || []).join("\n"),
        resultsText: (item.results || []).join("\n"),
        testimonialQuote: item.testimonial?.quote || "",
        testimonialAuthor: item.testimonial?.author || "",
        testimonialRole: item.testimonial?.role || ""
      });
    } else if (activeTab === "faqs") {
      setFaqForm({ question: item.question, answer: item.answer });
    } else if (activeTab === "portfolio") {
      setPortfolioForm({
        name: item.name || "",
        client: item.client || "",
        category: item.category || "Websites",
        industry: item.industry || "Hospitality",
        market: item.market || "Singapore",
        year: item.year || "2026",
        timeline: item.timeline || "6 Weeks",
        liveUrl: item.liveUrl || "",
        description: item.description || "",
        imageUrl: item.imageUrl || "",
        objectives: item.objectives || "",
        creativeDirection: item.creativeDirection || "",
        deliverables: (item.deliverables || []).join(", "),
        techStack: (item.techStack || []).join(", "),
        results: (item.results || []).join(", "),
        mediaUrls: Array.isArray(item.mediaUrls) ? item.mediaUrls : item.imageUrl ? [item.imageUrl] : [],
        featured: !!item.featured,
        status: item.status || "Published"
      });
    } else if (activeTab === "testimonials") {
      setTestimonialForm({
        founderName: item.founderName || "",
        businessName: item.businessName || "",
        industry: item.industry || "F&B",
        rating: item.rating || 5,
        review: item.review || "",
        videoUrl: item.videoUrl || "",
        thumbnailUrl: item.thumbnailUrl || "",
        approved: !!item.approved,
        featured: !!item.featured,
        status: item.status || "Published"
      });
    } else if (activeTab === "services") {
      setServiceForm({
        label: item.label || "",
        headline: item.headline || "",
        description: item.description || "",
        services: (item.services || []).join(", "),
        deliverables: (item.deliverables || []).join(", "),
        coreCapabilities: (item.coreCapabilities || []).join(", "),
        status: item.status || "Published"
      });
    } else if (activeTab === "packages") {
      setPackageForm({
        name: item.name || "",
        tagline: item.tagline || "",
        priceRange: item.priceRange || "",
        bestFor: item.bestFor || "",
        includedSystems: (item.includedSystems || []).join(", "),
        executionScope: (item.executionScope || []).join(", "),
        cta: item.cta || "Book Discovery Call",
        featured: !!item.featured,
        status: item.status || "Published"
      });
    } else if (activeTab === "infra_projects") {
      setInfraProjectForm({
        name: item.name || "",
        price: item.price || "",
        description: item.description || "",
        status: item.status || "Published"
      });
    } else if (activeTab === "addons") {
      setAddonForm({
        name: item.name || "",
        status: item.status || "Published"
      });
    }
    setEditorOpen(true);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Confirm content delete? This action is permanent.")) return;
    dbStore.deleteContent(activeTab as any, id);
    refreshItems();
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeTab === "blogs") {
      const payload = {
        ...blogForm,
        slug: blogForm.title.toLowerCase().replace(/\s+/g, "-")
      };
      if (editingItem) {
        dbStore.updateContent("blogs", editingItem.id, payload);
      } else {
        dbStore.saveContent("blogs", payload);
      }
    } else if (activeTab === "cases") {
      const splitLines = (txt: string) =>
        txt.split("\n").map((s) => s.trim()).filter(Boolean);
      const cover = caseForm.imageUrl || caseForm.galleryImages[0] || "/showcase/atelier-alba-hero.webp";
      const gallery = caseForm.galleryImages.length > 0 ? caseForm.galleryImages : [cover];
      const payload = {
        ...(editingItem || {}),
        title: caseForm.title,
        client: caseForm.client,
        category: caseForm.category,
        industry: caseForm.industry,
        market: caseForm.market,
        timeline: caseForm.timeline,
        engagementScope: caseForm.engagementScope.split(",").map((t) => t.trim()).filter(Boolean),
        metric: caseForm.metric,
        metricLabel: caseForm.metricLabel,
        tags: caseForm.tags.split(",").map((t) => t.trim()).filter(Boolean),
        imageUrl: cover,
        galleryImages: gallery,
        summary: caseForm.summary,
        challenge: caseForm.challenge,
        systemBuilt: {
          visibility: splitLines(caseForm.visibilityItems),
          acquisition: splitLines(caseForm.acquisitionItems),
          infrastructure: splitLines(caseForm.infrastructureItems),
        },
        results: splitLines(caseForm.resultsText),
        testimonial: caseForm.testimonialQuote.trim()
          ? {
              quote: caseForm.testimonialQuote.trim(),
              author: caseForm.testimonialAuthor.trim() || caseForm.client,
              role: caseForm.testimonialRole.trim() || "Client Executive",
            }
          : editingItem?.testimonial,
      };
      if (editingItem) {
        dbStore.updateContent("cases", editingItem.id, payload);
      } else {
        dbStore.saveContent("cases", payload);
      }
    } else if (activeTab === "faqs") {
      if (editingItem) {
        dbStore.updateContent("faqs", editingItem.id, faqForm);
      } else {
        dbStore.saveContent("faqs", faqForm);
      }
    } else if (activeTab === "portfolio") {
      const cover = portfolioForm.imageUrl || portfolioForm.mediaUrls[0] || "/showcase/atelier-alba-ui.webp";
      const gallery = portfolioForm.mediaUrls.length > 0 ? portfolioForm.mediaUrls : [cover];
      const slugBase = portfolioForm.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const payload = {
        ...(editingItem || {}),
        name: portfolioForm.name,
        client: portfolioForm.client,
        slug: editingItem?.slug || slugBase || `project-${Date.now()}`,
        category: portfolioForm.category,
        industry: portfolioForm.industry,
        market: portfolioForm.market,
        year: portfolioForm.year,
        timeline: portfolioForm.timeline,
        liveUrl: portfolioForm.liveUrl,
        description: portfolioForm.description,
        imageUrl: cover,
        objectives: portfolioForm.objectives,
        creativeDirection: portfolioForm.creativeDirection,
        deliverables: portfolioForm.deliverables.split(",").map((t) => t.trim()).filter(Boolean),
        techStack: portfolioForm.techStack.split(",").map((t) => t.trim()).filter(Boolean),
        results: portfolioForm.results.split(",").map((t) => t.trim()).filter(Boolean),
        mediaUrls: gallery,
        featured: portfolioForm.featured,
        status: portfolioForm.status,
      };
      if (editingItem) {
        dbStore.updateContent("portfolio", editingItem.id, payload);
      } else {
        dbStore.saveContent("portfolio", payload);
      }
    } else if (activeTab === "testimonials") {
      if (editingItem) {
        dbStore.updateContent("testimonials", editingItem.id, testimonialForm);
      } else {
        dbStore.saveContent("testimonials", testimonialForm);
      }
    } else if (activeTab === "services") {
      const payload = {
        label: serviceForm.label,
        headline: serviceForm.headline,
        description: serviceForm.description,
        services: serviceForm.services.split(",").map(t => t.trim()).filter(Boolean),
        deliverables: serviceForm.deliverables.split(",").map(t => t.trim()).filter(Boolean),
        coreCapabilities: serviceForm.coreCapabilities.split(",").map(t => t.trim()).filter(Boolean),
        status: serviceForm.status
      };
      if (editingItem) {
        dbStore.updateContent("services", editingItem.id, payload);
      } else {
        dbStore.saveContent("services", payload);
      }
    } else if (activeTab === "packages") {
      const payload = {
        name: packageForm.name,
        tagline: packageForm.tagline,
        priceRange: packageForm.priceRange,
        bestFor: packageForm.bestFor,
        includedSystems: packageForm.includedSystems.split(",").map(t => t.trim()).filter(Boolean),
        executionScope: packageForm.executionScope.split(",").map(t => t.trim()).filter(Boolean),
        cta: packageForm.cta,
        featured: packageForm.featured,
        status: packageForm.status
      };
      if (editingItem) {
        dbStore.updateContent("packages", editingItem.id, payload);
      } else {
        dbStore.saveContent("packages", payload);
      }
    } else if (activeTab === "infra_projects") {
      if (editingItem) {
        dbStore.updateContent("infra_projects", editingItem.id, infraProjectForm);
      } else {
        dbStore.saveContent("infra_projects", infraProjectForm);
      }
    } else if (activeTab === "addons") {
      if (editingItem) {
        dbStore.updateContent("addons", editingItem.id, addonForm);
      } else {
        dbStore.saveContent("addons", addonForm);
      }
    }

    refreshItems();
    setEditorOpen(false);
  };

  const handleSaveHomepage = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      heroHeadline: homepageForm.heroHeadline,
      heroCopy: homepageForm.heroCopy,
      ctaText1: homepageForm.ctaText1,
      ctaText2: homepageForm.ctaText2,
      featuredMetrics: [
        { value: homepageForm.metricValue1, label: homepageForm.metricLabel1 },
        { value: homepageForm.metricValue2, label: homepageForm.metricLabel2 },
        { value: homepageForm.metricValue3, label: homepageForm.metricLabel3 }
      ],
      partnerLogos: ["AURA Bistro", "DERMO SENS", "THE HAVEN APARTMENTS", "Lume Retail"],
      finalCtaHeadline: homepageForm.finalCtaHeadline,
      finalCtaCopy: homepageForm.finalCtaCopy
    };
    dbStore.saveHomepageConfig(payload);
    alert("Homepage CMS parameters updated successfully.");
  };

  return (
    <div className="space-y-10">
      
      {/* Top Header */}
      <div className="flex justify-between items-center text-left">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-black font-extrabold">CMS Admin</h1>
          <p className="text-xs text-zinc-500 font-mono mt-1 uppercase">CONTENT PARAMETERS CONTROLLERS</p>
        </div>

        {activeTab !== "homepage" && (
          <button
            onClick={handleOpenNew}
            className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-6 rounded-none cursor-pointer flex items-center gap-2 border-0"
          >
            <Plus size={14} className="text-coral" />
            <span>ADD ENTRY</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap border-b border-zinc-200 text-xs font-mono uppercase tracking-widest bg-white">
        {[
          { id: "blogs", label: "Blogs/Articles", icon: FileText },
          { id: "cases", label: "Case Studies", icon: Database },
          { id: "portfolio", label: "Portfolio", icon: Briefcase },
          { id: "testimonials", label: "Testimonials", icon: Star },
          { id: "faqs", label: "FAQ Archive", icon: HelpCircle },
          { id: "homepage", label: "Homepage Copy", icon: Settings },
          { id: "services", label: "Services Pillars", icon: Database },
          { id: "packages", label: "Retainers", icon: Briefcase },
          { id: "infra_projects", label: "Custom Projects", icon: Settings },
          { id: "addons", label: "Strategic Add-ons", icon: Plus }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as CmsTab)}
              className={`py-4 px-6 border-b-2 flex items-center gap-2 cursor-pointer font-bold ${
                isActive 
                  ? "border-coral text-coral bg-zinc-50/20" 
                  : "border-transparent text-zinc-450 hover:text-black"
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main CMS Tab views */}
      {activeTab === "homepage" ? (
        <form onSubmit={handleSaveHomepage} className="bg-white border border-zinc-200 p-8 space-y-6 max-w-3xl text-left shadow-xs">
          <div className="border-b border-zinc-100 pb-3">
            <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">HOMEPAGE GLOBAL STATE</span>
            <h3 className="font-display font-extrabold text-xl text-black mt-1">Homepage Content Editor</h3>
            <p className="text-xs text-zinc-500 font-sans mt-0.5">Edit copy and buttons displayed publicly on the homepage without touching code.</p>
          </div>

          <div className="space-y-4 text-xs font-mono">
            {/* Hero Copy fields */}
            <h4 className="font-bold text-black border-l-2 border-coral pl-2 text-xs uppercase mb-2">1. HERO SECTION</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-zinc-400 uppercase text-[9px] mb-1">Hero Headline</label>
                <input
                  type="text"
                  required
                  value={homepageForm.heroHeadline}
                  onChange={(e) => setHomepageForm({ ...homepageForm, heroHeadline: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-3 font-sans focus:outline-none focus:border-black text-black text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-400 uppercase text-[9px] mb-1">Hero Description Copy</label>
                <textarea
                  rows={3}
                  required
                  value={homepageForm.heroCopy}
                  onChange={(e) => setHomepageForm({ ...homepageForm, heroCopy: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-3 font-sans focus:outline-none focus:border-black text-black text-xs leading-relaxed"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">CTA 1 (Primary Button)</label>
                  <input
                    type="text"
                    required
                    value={homepageForm.ctaText1}
                    onChange={(e) => setHomepageForm({ ...homepageForm, ctaText1: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">CTA 2 (Secondary Button)</label>
                  <input
                    type="text"
                    required
                    value={homepageForm.ctaText2}
                    onChange={(e) => setHomepageForm({ ...homepageForm, ctaText2: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Metrics badges */}
            <h4 className="font-bold text-black border-l-2 border-coral pl-2 text-xs uppercase pt-4 mb-2">2. FEATURED METRICS</h4>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="block text-zinc-400 text-[9px]">METRIC 1 (VALUE / LABEL)</label>
                <input
                  type="text"
                  placeholder="e.g. 3.8X"
                  value={homepageForm.metricValue1}
                  onChange={(e) => setHomepageForm({ ...homepageForm, metricValue1: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2 font-sans focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="e.g. CAMPAIGN ROAS"
                  value={homepageForm.metricLabel1}
                  onChange={(e) => setHomepageForm({ ...homepageForm, metricLabel1: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2 font-sans focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-zinc-400 text-[9px]">METRIC 2 (VALUE / LABEL)</label>
                <input
                  type="text"
                  placeholder="e.g. +245%"
                  value={homepageForm.metricValue2}
                  onChange={(e) => setHomepageForm({ ...homepageForm, metricValue2: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2 font-sans focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="e.g. REACH EXPANSION"
                  value={homepageForm.metricLabel2}
                  onChange={(e) => setHomepageForm({ ...homepageForm, metricLabel2: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2 font-sans focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-zinc-400 text-[9px]">METRIC 3 (VALUE / LABEL)</label>
                <input
                  type="text"
                  placeholder="e.g. 15hr+"
                  value={homepageForm.metricValue3}
                  onChange={(e) => setHomepageForm({ ...homepageForm, metricValue3: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2 font-sans focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="e.g. HOURS SAVED"
                  value={homepageForm.metricLabel3}
                  onChange={(e) => setHomepageForm({ ...homepageForm, metricLabel3: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2 font-sans focus:outline-none"
                />
              </div>
            </div>

            {/* Final CTA settings */}
            <h4 className="font-bold text-black border-l-2 border-coral pl-2 text-xs uppercase pt-4 mb-2">3. FINAL CTA BLOCK</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-zinc-400 uppercase text-[9px] mb-1">Final CTA Headline</label>
                <input
                  type="text"
                  required
                  value={homepageForm.finalCtaHeadline}
                  onChange={(e) => setHomepageForm({ ...homepageForm, finalCtaHeadline: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-zinc-400 uppercase text-[9px] mb-1">Final CTA Subtext</label>
                <textarea
                  rows={2}
                  required
                  value={homepageForm.finalCtaCopy}
                  onChange={(e) => setHomepageForm({ ...homepageForm, finalCtaCopy: e.target.value })}
                  className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none text-xs leading-relaxed"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-150 flex justify-end">
            <button
              type="submit"
              className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-8 rounded-none border-0 cursor-pointer shadow-sm"
            >
              SAVE HOMEPAGE SETTINGS
            </button>
          </div>
        </form>
      ) : (
        /* Standard listings grid for blogs, cases, faqs, portfolio, testimonials, services, packages, projects, addons */
        <div className="grid grid-cols-1 gap-4 text-left">
          {items.map((item) => (
            <div 
              key={item.id}
              className="bg-white border border-zinc-200/80 p-5 flex justify-between items-center gap-4 hover:border-coral duration-200 shadow-xs"
            >
              <div className="space-y-1.5 truncate">
                <span className="font-mono text-[9px] text-coral uppercase font-bold block">
                  {item.category || item.industry || item.label || (item.status === "Published" ? "ACTIVE" : "DRAFT")}
                </span>
                <h3 className="font-display font-bold text-base text-black leading-none truncate font-bold">
                  {item.title || item.name || item.question || item.headline || `${item.founderName} (${item.businessName})`}
                </h3>
                <p className="text-xs text-zinc-500 font-sans truncate max-w-xl">
                  {item.summary || item.description || item.review || item.answer || item.tagline || (item.services || []).join(", ") || item.priceRange || item.price}
                </p>
              </div>

              <div className="flex gap-1.5 shrink-0">
                <button
                  onClick={() => handleOpenEdit(item)}
                  className="p-2.5 border border-zinc-200 hover:border-coral text-zinc-650 hover:text-coral cursor-pointer flex items-center bg-white"
                  title="Edit entry"
                >
                  <Edit size={14} />
                </button>
                
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2.5 border border-zinc-200 hover:border-red-500 text-zinc-650 hover:text-red-500 cursor-pointer flex items-center bg-white"
                  title="Delete entry"
                >
                  <Trash size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* GENERAL CMS EDITOR MODAL FOR CREATION/EDITS */}
      {editorOpen && activeTab !== "homepage" && (
        <div className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <form onSubmit={handleSave} className="bg-white border border-zinc-200 shadow-2xl max-w-xl w-full p-6 sm:p-8 relative text-left space-y-4 max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-black transition-colors p-1 border-0 bg-transparent cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="border-b border-zinc-100 pb-3">
              <span className="font-mono text-[9px] text-coral uppercase tracking-widest font-bold">CMS EDITOR</span>
              <h3 className="font-display font-extrabold text-xl text-black mt-1 font-bold">
                {editingItem ? "Edit Content Entry" : "Create Content Entry"}
              </h3>
              <p className="text-xs text-zinc-550 mt-0.5 font-sans">Publish or update site directories directly.</p>
            </div>

            {/* BLOGS FORM */}
            {activeTab === "blogs" && (
              <div className="space-y-4 text-xs font-mono">
                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Article Title *</label>
                  <input
                    type="text"
                    required
                    value={blogForm.title}
                    onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-black text-black"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Category</label>
                    <select
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans cursor-pointer focus:outline-none"
                    >
                      <option value="Brand Visibility">Brand Visibility</option>
                      <option value="Customer Acquisition">Customer Acquisition</option>
                      <option value="Digital Infrastructure">Digital Infrastructure</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Read Time</label>
                    <input
                      type="text"
                      value={blogForm.readTime}
                      onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Summary *</label>
                  <textarea
                    rows={2}
                    required
                    value={blogForm.summary}
                    onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Body (paragraphs separated by double return) *</label>
                  <textarea
                    rows={6}
                    required
                    value={blogForm.content}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-3 font-sans focus:outline-none text-xs leading-relaxed"
                  />
                </div>
              </div>
            )}

            {/* CASES FORM */}
            {activeTab === "cases" && (
              <div className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Client Name *</label>
                    <input
                      type="text"
                      required
                      value={caseForm.client}
                      onChange={(e) => setCaseForm({ ...caseForm, client: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Primary Pillar / Category</label>
                    <select
                      value={caseForm.category}
                      onChange={(e) => setCaseForm({ ...caseForm, category: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans cursor-pointer focus:outline-none focus:border-coral"
                    >
                      <option value="Digital Infrastructure">Digital Infrastructure</option>
                      <option value="Customer Acquisition">Customer Acquisition</option>
                      <option value="Influencer Campaigns">Influencer Campaigns</option>
                      <option value="Brand Visibility">Brand Visibility</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Industry</label>
                    <input
                      type="text"
                      placeholder="e.g. Hospitality, F&B, Beauty"
                      value={caseForm.industry}
                      onChange={(e) => setCaseForm({ ...caseForm, industry: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Market / Region</label>
                    <input
                      type="text"
                      placeholder="e.g. Singapore & Jakarta"
                      value={caseForm.market}
                      onChange={(e) => setCaseForm({ ...caseForm, market: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Timeline</label>
                    <input
                      type="text"
                      placeholder="e.g. 12 Weeks"
                      value={caseForm.timeline}
                      onChange={(e) => setCaseForm({ ...caseForm, timeline: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Case Study Headline *</label>
                  <input
                    type="text"
                    required
                    value={caseForm.title}
                    onChange={(e) => setCaseForm({ ...caseForm, title: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Hero Metric Value *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. +218%"
                      value={caseForm.metric}
                      onChange={(e) => setCaseForm({ ...caseForm, metric: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Hero Metric Label *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Direct Booking Revenue"
                      value={caseForm.metricLabel}
                      onChange={(e) => setCaseForm({ ...caseForm, metricLabel: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Tags (comma separated)</label>
                    <input
                      type="text"
                      value={caseForm.tags}
                      onChange={(e) => setCaseForm({ ...caseForm, tags: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                </div>

                {/* Auto-Compress Cover Image & Gallery */}
                <SingleImageUploader
                  label="Case Study Cover Image"
                  required
                  value={caseForm.imageUrl}
                  onChange={(url) => setCaseForm({ ...caseForm, imageUrl: url })}
                />

                <MultiImageUploader
                  label="Visual Proof Gallery"
                  maxImages={12}
                  values={caseForm.galleryImages}
                  onChange={(urls) => setCaseForm({ ...caseForm, galleryImages: urls })}
                />

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Engagement Scope (comma separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Headless Web Platform, Meta CAPI Ads, WhatsApp CRM"
                    value={caseForm.engagementScope}
                    onChange={(e) => setCaseForm({ ...caseForm, engagementScope: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Executive Summary *</label>
                  <textarea
                    rows={2}
                    required
                    value={caseForm.summary}
                    onChange={(e) => setCaseForm({ ...caseForm, summary: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Detailed Diagnostic Challenge *</label>
                  <textarea
                    rows={3}
                    required
                    value={caseForm.challenge}
                    onChange={(e) => setCaseForm({ ...caseForm, challenge: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-zinc-200">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">01. Brand Visibility (1 per line)</label>
                    <textarea
                      rows={3}
                      placeholder="Editorial video bank&#10;Creator seeding"
                      value={caseForm.visibilityItems}
                      onChange={(e) => setCaseForm({ ...caseForm, visibilityItems: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2 font-sans text-xs focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">02. Customer Acquisition (1 per line)</label>
                    <textarea
                      rows={3}
                      placeholder="Meta CAPI funnel&#10;Google Search capture"
                      value={caseForm.acquisitionItems}
                      onChange={(e) => setCaseForm({ ...caseForm, acquisitionItems: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2 font-sans text-xs focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">03. Digital Infrastructure (1 per line)</label>
                    <textarea
                      rows={3}
                      placeholder="Next.js booking engine&#10;WhatsApp CRM automation"
                      value={caseForm.infrastructureItems}
                      onChange={(e) => setCaseForm({ ...caseForm, infrastructureItems: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2 font-sans text-xs focus:outline-none focus:border-coral"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Verified Business Outcomes (1 per line)</label>
                  <textarea
                    rows={3}
                    placeholder="+218% direct booking revenue in 90 days&#10;SGD 14,800/mo OTA commission saved"
                    value={caseForm.resultsText}
                    onChange={(e) => setCaseForm({ ...caseForm, resultsText: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                  />
                </div>

                <div className="p-3 bg-zinc-50 border border-zinc-200 space-y-3">
                  <span className="block text-[9px] font-bold uppercase text-zinc-500">Client Testimonial (Optional)</span>
                  <textarea
                    rows={2}
                    placeholder="Direct quote from founder or managing director..."
                    value={caseForm.testimonialQuote}
                    onChange={(e) => setCaseForm({ ...caseForm, testimonialQuote: e.target.value })}
                    className="w-full bg-white border border-zinc-200 p-2 font-sans text-xs focus:outline-none focus:border-coral"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Author Name (e.g. Marcus Lim)"
                      value={caseForm.testimonialAuthor}
                      onChange={(e) => setCaseForm({ ...caseForm, testimonialAuthor: e.target.value })}
                      className="w-full bg-white border border-zinc-200 p-2 font-sans text-xs focus:outline-none focus:border-coral"
                    />
                    <input
                      type="text"
                      placeholder="Role & Company"
                      value={caseForm.testimonialRole}
                      onChange={(e) => setCaseForm({ ...caseForm, testimonialRole: e.target.value })}
                      className="w-full bg-white border border-zinc-200 p-2 font-sans text-xs focus:outline-none focus:border-coral"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* PORTFOLIO FORM */}
            {activeTab === "portfolio" && (
              <div className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Project Title *</label>
                    <input
                      type="text"
                      required
                      value={portfolioForm.name}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, name: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Client Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Atelier Alba"
                      value={portfolioForm.client}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, client: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Category *</label>
                    <select
                      value={portfolioForm.category}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, category: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans cursor-pointer focus:outline-none focus:border-coral"
                    >
                      <option value="Websites">Websites</option>
                      <option value="Branding">Branding</option>
                      <option value="Content">Content</option>
                      <option value="Ads">Ads</option>
                      <option value="Motion Graphics">Motion Graphics</option>
                      <option value="Automation">Automation</option>
                      <option value="Creator Campaigns">Creator Campaigns</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Industry *</label>
                    <select
                      value={portfolioForm.industry}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, industry: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans cursor-pointer focus:outline-none focus:border-coral"
                    >
                      <option value="Hospitality">Hospitality</option>
                      <option value="Beauty">Beauty</option>
                      <option value="F&B">F&B</option>
                      <option value="Lifestyle">Lifestyle</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Market</label>
                    <input
                      type="text"
                      placeholder="Singapore"
                      value={portfolioForm.market}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, market: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Year / Timeline</label>
                    <input
                      type="text"
                      placeholder="2026"
                      value={portfolioForm.year}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, year: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                </div>

                {/* Auto-Compress Cover Image & Multi-Image Gallery */}
                <SingleImageUploader
                  label="Portfolio Cover Image"
                  required
                  value={portfolioForm.imageUrl}
                  onChange={(url) => setPortfolioForm({ ...portfolioForm, imageUrl: url })}
                />

                <MultiImageUploader
                  label="Portfolio Gallery Exhibits"
                  maxImages={12}
                  values={portfolioForm.mediaUrls}
                  onChange={(urls) => setPortfolioForm({ ...portfolioForm, mediaUrls: urls })}
                />

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Short Description *</label>
                  <textarea
                    rows={2}
                    required
                    value={portfolioForm.description}
                    onChange={(e) => setPortfolioForm({ ...portfolioForm, description: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Commercial Objectives *</label>
                    <textarea
                      rows={3}
                      required
                      value={portfolioForm.objectives}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, objectives: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Creative Direction &amp; Concept</label>
                    <textarea
                      rows={3}
                      placeholder="Visual language, typography, UX principles..."
                      value={portfolioForm.creativeDirection}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, creativeDirection: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Deliverables (comma separated) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Next.js Storefront, PMS Sync, Stripe Checkout"
                      value={portfolioForm.deliverables}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, deliverables: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Tech / Creative Stack (comma separated)</label>
                    <input
                      type="text"
                      placeholder="e.g. Next.js 15, Tailwind CSS, Supabase, Meta CAPI"
                      value={portfolioForm.techStack}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, techStack: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Verified Results (comma separated) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. +218% Direct Revenue, 0.42s LCP"
                      value={portfolioForm.results}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, results: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Timeline &amp; Live URL (Optional)</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="6 Weeks"
                        value={portfolioForm.timeline}
                        onChange={(e) => setPortfolioForm({ ...portfolioForm, timeline: e.target.value })}
                        className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                      />
                      <input
                        type="text"
                        placeholder="https://..."
                        value={portfolioForm.liveUrl}
                        onChange={(e) => setPortfolioForm({ ...portfolioForm, liveUrl: e.target.value })}
                        className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none focus:border-coral"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 items-center pt-2 border-t border-zinc-200">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={portfolioForm.featured}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, featured: e.target.checked })}
                      className="rounded border-zinc-350 cursor-pointer"
                    />
                    <span className="text-[10px] text-zinc-800 font-bold font-mono">FEATURED PROJECT</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <label className="text-[9px] text-zinc-450 font-mono">STATUS:</label>
                    <select
                      value={portfolioForm.status}
                      onChange={(e) => setPortfolioForm({ ...portfolioForm, status: e.target.value })}
                      className="bg-zinc-50 border border-zinc-200 p-1.5 cursor-pointer focus:outline-none font-bold"
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* TESTIMONIALS FORM */}
            {activeTab === "testimonials" && (
              <div className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Founder / Client Name *</label>
                    <input
                      type="text"
                      required
                      value={testimonialForm.founderName}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, founderName: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Business Name *</label>
                    <input
                      type="text"
                      required
                      value={testimonialForm.businessName}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, businessName: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Industry Focus *</label>
                    <select
                      value={testimonialForm.industry}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, industry: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans cursor-pointer focus:outline-none"
                    >
                      <option value="F&B">F&B</option>
                      <option value="Beauty">Beauty</option>
                      <option value="Hospitality">Hospitality</option>
                      <option value="Lifestyle">Lifestyle</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Rating *</label>
                    <select
                      value={testimonialForm.rating}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: Number(e.target.value) })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans cursor-pointer focus:outline-none"
                    >
                      <option value={5}>★★★★★ (5 Stars)</option>
                      <option value={4}>★★★★ (4 Stars)</option>
                      <option value={3}>★★★ (3 Stars)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Status</label>
                    <select
                      value={testimonialForm.status}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, status: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans cursor-pointer focus:outline-none font-bold"
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Review Description *</label>
                  <textarea
                    rows={3}
                    required
                    value={testimonialForm.review}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, review: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Video Testimonial URL (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. YouTube, Loom, or raw MP4 URL..."
                      value={testimonialForm.videoUrl}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, videoUrl: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Thumbnail Image URL (Optional)</label>
                    <input
                      type="text"
                      placeholder="Thumbnail link..."
                      value={testimonialForm.thumbnailUrl}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, thumbnailUrl: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="flex gap-6 items-center pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={testimonialForm.approved}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, approved: e.target.checked })}
                      className="rounded border-zinc-350 cursor-pointer"
                    />
                    <span className="text-[10px] text-zinc-800 font-bold font-mono">APPROVED & VERIFIED</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={testimonialForm.featured}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, featured: e.target.checked })}
                      className="rounded border-zinc-350 cursor-pointer"
                    />
                    <span className="text-[10px] text-zinc-800 font-bold font-mono">FEATURE ON HOMEPAGE</span>
                  </label>
                </div>
              </div>
            )}

            {/* FAQS FORM */}
            {activeTab === "faqs" && (
              <div className="space-y-4 text-xs font-mono">
                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">FAQ Question *</label>
                  <input
                    type="text"
                    required
                    value={faqForm.question}
                    onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">FAQ Answer *</label>
                  <textarea
                    rows={4}
                    required
                    value={faqForm.answer}
                    onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-3 font-sans focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* SERVICES FORM */}
            {activeTab === "services" && (
              <div className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Growth Label *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Growth Pillar 01"
                      value={serviceForm.label}
                      onChange={(e) => setServiceForm({ ...serviceForm, label: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Headline *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Brand Visibility"
                      value={serviceForm.headline}
                      onChange={(e) => setServiceForm({ ...serviceForm, headline: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Description *</label>
                  <textarea
                    rows={3}
                    required
                    value={serviceForm.description}
                    onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Services Included (comma separated) *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="e.g. Social Media Management, Photography, Videography"
                    value={serviceForm.services}
                    onChange={(e) => setServiceForm({ ...serviceForm, services: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Strategic Deliverables (comma separated) *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="e.g. Consistent Brand Presence, Authority Building"
                    value={serviceForm.deliverables}
                    onChange={(e) => setServiceForm({ ...serviceForm, deliverables: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Core Capabilities Checklist (comma separated) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Content Systems, Production Planning"
                      value={serviceForm.coreCapabilities}
                      onChange={(e) => setServiceForm({ ...serviceForm, coreCapabilities: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Status</label>
                    <select
                      value={serviceForm.status}
                      onChange={(e) => setServiceForm({ ...serviceForm, status: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans cursor-pointer focus:outline-none font-bold"
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* PACKAGES FORM */}
            {activeTab === "packages" && (
              <div className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Package Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. NOVA STARTER"
                      value={packageForm.name}
                      onChange={(e) => setPackageForm({ ...packageForm, name: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Tagline *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Content Growth System"
                      value={packageForm.tagline}
                      onChange={(e) => setPackageForm({ ...packageForm, tagline: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Price Range *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. SGD 2,500–3,000/month"
                      value={packageForm.priceRange}
                      onChange={(e) => setPackageForm({ ...packageForm, priceRange: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">CTA Text</label>
                    <input
                      type="text"
                      required
                      value={packageForm.cta}
                      onChange={(e) => setPackageForm({ ...packageForm, cta: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Best For *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Businesses establishing market visibility."
                    value={packageForm.bestFor}
                    onChange={(e) => setPackageForm({ ...packageForm, bestFor: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Included Systems (comma separated) *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="e.g. Brand Visibility Infrastructure, Content Production"
                    value={packageForm.includedSystems}
                    onChange={(e) => setPackageForm({ ...packageForm, includedSystems: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Execution Scope (comma separated) *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="e.g. Single Platform, Organic Focus, Foundational Growth"
                    value={packageForm.executionScope}
                    onChange={(e) => setPackageForm({ ...packageForm, executionScope: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>

                <div className="flex gap-6 items-center pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={packageForm.featured}
                      onChange={(e) => setPackageForm({ ...packageForm, featured: e.target.checked })}
                      className="rounded border-zinc-350 cursor-pointer"
                    />
                    <span className="text-[10px] text-zinc-800 font-bold font-mono">RECOMMENDED / FEATURED</span>
                  </label>
                  
                  <div className="flex items-center gap-2 grow">
                    <label className="text-[9px] text-zinc-450 font-mono">STATUS:</label>
                    <select
                      value={packageForm.status}
                      onChange={(e) => setPackageForm({ ...packageForm, status: e.target.value })}
                      className="bg-zinc-50 border border-zinc-200 p-1.5 cursor-pointer focus:outline-none font-bold"
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* CUSTOM PROJECTS FORM */}
            {activeTab === "infra_projects" && (
              <div className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">System Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. LANDING SYSTEM"
                      value={infraProjectForm.name}
                      onChange={(e) => setInfraProjectForm({ ...infraProjectForm, name: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-400 uppercase text-[9px] mb-1">Starting Price *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. SGD 3,000"
                      value={infraProjectForm.price}
                      onChange={(e) => setInfraProjectForm({ ...infraProjectForm, price: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Description *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Conversion-focused landing pages."
                    value={infraProjectForm.description}
                    onChange={(e) => setInfraProjectForm({ ...infraProjectForm, description: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Status</label>
                  <select
                    value={infraProjectForm.status}
                    onChange={(e) => setInfraProjectForm({ ...infraProjectForm, status: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans cursor-pointer focus:outline-none font-bold"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>
            )}

            {/* STRATEGIC ADDONS FORM */}
            {activeTab === "addons" && (
              <div className="space-y-4 text-xs font-mono">
                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Add-on Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Founder Personal Branding Systems"
                    value={addonForm.name}
                    onChange={(e) => setAddonForm({ ...addonForm, name: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 uppercase text-[9px] mb-1">Status</label>
                  <select
                    value={addonForm.status}
                    onChange={(e) => setAddonForm({ ...addonForm, status: e.target.value })}
                    className="w-full bg-zinc-50 border border-zinc-200 p-2.5 font-sans cursor-pointer focus:outline-none font-bold"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-zinc-150 flex justify-end">
              <button
                type="submit"
                className="bg-black hover:bg-coral text-white font-mono text-xs tracking-widest uppercase font-bold py-3.5 px-7 rounded-none cursor-pointer border-0 shadow-sm"
              >
                RELEASE CMS ENTRY
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
