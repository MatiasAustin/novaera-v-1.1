/**
 * NOVAERA PRICING ARCHITECTURE & SOURCE OF TRUTH
 * Centralized, typed data structure for all packages and a la carte services.
 * Base currency is IDR. Secondary display currency is SGD calculated via configurable FX rate.
 */

export type Currency = "IDR" | "SGD";

// Configurable FX Rate: IDR per 1 SGD
// Default 11,800 IDR per 1 SGD (Singapore Dollar)
export const DEFAULT_PRICING_FX_RATE = 11800;

export const getPricingFxRate = (): number => {
  if (typeof process !== "undefined" && process.env.NEXT_PUBLIC_PRICING_FX_RATE) {
    const parsed = Number(process.env.NEXT_PUBLIC_PRICING_FX_RATE);
    if (!isNaN(parsed) && parsed > 0) return parsed;
  }
  return DEFAULT_PRICING_FX_RATE;
};

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  priceIDR: number;
  minimumMonths: number;
  bestFor: string;
  includedDeliverables: string[];
  bonusIncluded: string;
  notIncluded: string[];
  featured: boolean;
  ctaText: string;
}

export type ServiceCategory = 
  | "all"
  | "website"
  | "branding"
  | "social"
  | "ads"
  | "crm"
  | "creator";

export interface ALaCarteService {
  id: string;
  name: string;
  category: ServiceCategory;
  priceIDR: number;
  billingType: "One-time" | "Monthly" | "Project" | "Monthly / Project";
  minimumEngagement?: string;
  shortDescription: string;
  deliverables: string[];
  exclusions?: string[];
  bonusIncluded?: string;
  ctaText: string;
  href?: string;
  sortOrder: number;
}

export interface ComparisonRow {
  feature: string;
  novaStart: string;
  novaGrow: string;
  novaPerformance: string;
}

// FORMATTER HELPER
export function formatPrice(
  priceIDR: number,
  currency: Currency,
  options?: {
    isStartingFrom?: boolean;
    isMonthly?: boolean;
    showBillingSuffix?: boolean;
  }
): string {
  const isStarting = options?.isStartingFrom ?? false;
  const isMonthly = options?.isMonthly ?? false;
  const showBilling = options?.showBillingSuffix ?? false;

  let formatted = "";

  if (currency === "IDR") {
    // Indonesian format: Rp 39.000.000
    const parts = priceIDR.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    formatted = `Rp ${parts}`;
  } else {
    // SGD format: converted using fx rate, rounded to nearest 50 for clean presentation
    const fxRate = getPricingFxRate();
    const rawSgd = priceIDR / fxRate;
    // Round smartly: >= 1000 round to nearest 50, otherwise nearest 10
    const roundedSgd = rawSgd >= 1000 
      ? Math.round(rawSgd / 50) * 50 
      : Math.round(rawSgd / 10) * 10;
    
    const formattedNum = roundedSgd.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    formatted = `S$ ${formattedNum}`;
  }

  if (isStarting) {
    formatted = `From ${formatted}`;
  }

  if (showBilling && isMonthly) {
    formatted = `${formatted} / mo`;
  }

  return formatted;
}

// MONTHLY PACKAGES (MINIMUM 3 MONTHS)
export const PACKAGES: PricingPackage[] = [
  {
    id: "nova-start",
    name: "NOVA START",
    tagline: "Consistent Digital Presence",
    priceIDR: 19000000,
    minimumMonths: 3,
    bestFor: "Businesses building a consistent digital presence.",
    includedDeliverables: [
      "1 social media platform",
      "8 posts / month",
      "2 short-form videos / month",
      "Monthly content strategy",
      "Basic community management",
      "Monthly performance report",
      "Profile optimization",
      "Monthly strategy review"
    ],
    bonusIncluded: "Basic profile optimization",
    notIncluded: [
      "Ad spend",
      "Major production",
      "Large-scale photography",
      "Website development",
      "Creator fees",
      "Advanced community management"
    ],
    featured: false,
    ctaText: "Start with NOVA START"
  },
  {
    id: "nova-grow",
    name: "NOVA GROW",
    tagline: "Visibility & Customer Acquisition",
    priceIDR: 35000000,
    minimumMonths: 3,
    bestFor: "Businesses ready to grow visibility and customer acquisition.",
    includedDeliverables: [
      "Up to 2 social platforms",
      "12 posts / month",
      "4 short-form videos / month",
      "Monthly content calendar",
      "Basic SEO foundation",
      "Analytics / tracking review",
      "Monthly strategy meeting",
      "Growth recommendations",
      "Basic conversion review"
    ],
    bonusIncluded: "Basic website & conversion audit",
    notIncluded: [
      "Ad spend",
      "Creator fees",
      "Major production",
      "Website development unless separately quoted"
    ],
    featured: true,
    ctaText: "Start with NOVA GROW"
  },
  {
    id: "nova-performance",
    name: "NOVA PERFORMANCE",
    tagline: "Integrated Content & Acquisition",
    priceIDR: 56000000,
    minimumMonths: 3,
    bestFor: "Established businesses that want content and acquisition managed together.",
    includedDeliverables: [
      "Up to 2–3 social platforms",
      "16–20 posts / month",
      "6 short-form videos / month",
      "SEO + content optimization",
      "Meta Ads OR Google Ads management",
      "Lead tracking & attribution",
      "Conversion tracking",
      "Monthly performance report",
      "Monthly strategy meeting",
      "Campaign optimization",
      "Quarterly landing-page / conversion review"
    ],
    bonusIncluded: "Initial tracking and conversion review",
    notIncluded: [
      "Ad spend is paid directly to platforms"
    ],
    featured: false,
    ctaText: "Start with NOVA PERFORMANCE"
  }
];

// A LA CARTE SERVICES
export const A_LA_CARTE_SERVICES: ALaCarteService[] = [
  // 1. PRIMARY ENTRY: WEBSITES & DIGITAL
  {
    id: "landing-page",
    name: "Landing Page",
    category: "website",
    priceIDR: 18500000,
    billingType: "One-time",
    shortDescription: "Conversion-focused landing page for campaigns, launches, and lead generation.",
    deliverables: [
      "1 conversion-focused landing page",
      "Responsive desktop, tablet & mobile design",
      "CTA & inquiry form integration",
      "Basic SEO setup & metadata",
      "Analytics & tracking setup",
      "Basic conversion structure",
      "2–3 revision rounds",
      "Final handover & deployment"
    ],
    bonusIncluded: "Basic SEO & analytics setup",
    ctaText: "Start a Landing Page",
    href: "/services/digital-infrastructure",
    sortOrder: 1
  },
  {
    id: "business-website",
    name: "Business Website",
    category: "website",
    priceIDR: 39000000,
    billingType: "One-time",
    shortDescription: "Professional custom website engineered for modern brand authority and client inquiries.",
    deliverables: [
      "Up to 5–8 core pages",
      "Custom responsive design (no generic templates)",
      "CMS integration for content editing",
      "Basic SEO foundation & schema markup",
      "Analytics & conversion tracking",
      "Contact & inquiry forms",
      "Mobile performance optimization",
      "2–3 revision rounds",
      "Final handover document"
    ],
    bonusIncluded: "Basic SEO & analytics setup",
    ctaText: "Start a Website",
    href: "/services/digital-infrastructure",
    sortOrder: 2
  },
  {
    id: "ecommerce-website",
    name: "Ecommerce Website",
    category: "website",
    priceIDR: 59000000,
    billingType: "One-time",
    shortDescription: "Custom Shopify or ecommerce storefront built to convert shoppers into repeat buyers.",
    deliverables: [
      "Shopify / platform store configuration",
      "Custom storefront styling & layout",
      "Core ecommerce pages (Home, Catalog, Product, Cart)",
      "Product display templates",
      "Mobile shopping optimization",
      "Payment gateway & checkout configuration",
      "Basic SEO & analytics tracking",
      "2–3 revision rounds",
      "Full handover & admin training"
    ],
    exclusions: ["Complex custom integrations quoted separately"],
    bonusIncluded: "Mobile optimization & basic analytics",
    ctaText: "Build My Store",
    href: "/services/digital-infrastructure",
    sortOrder: 3
  },
  {
    id: "website-maintenance",
    name: "Website Maintenance",
    category: "website",
    priceIDR: 1500000,
    billingType: "Monthly",
    shortDescription: "Keep your website secure, running fast, and up to date without technical headaches.",
    deliverables: [
      "Minor website and copy updates",
      "Monthly technical & security checks",
      "Basic bug fixes & monitoring",
      "Minor layout adjustments",
      "Dedicated operator support"
    ],
    ctaText: "Add Maintenance",
    href: "/services/digital-infrastructure",
    sortOrder: 4
  },

  // 2. BRANDING
  {
    id: "branding",
    name: "Branding",
    category: "branding",
    priceIDR: 7000000,
    billingType: "One-time",
    shortDescription: "Brand identity foundation and visual system that commands respect in your market.",
    deliverables: [
      "Strategic brand direction",
      "Logo refinement / logo system",
      "Color palette & typography scale",
      "Basic visual identity system",
      "Brand usage guidance",
      "Final vector and digital brand assets"
    ],
    bonusIncluded: "Brand usage guide & asset exports",
    ctaText: "Start Branding",
    href: "/services/brand-visibility",
    sortOrder: 5
  },

  // 3. SOCIAL & CONTENT
  {
    id: "social-media-management",
    name: "Social Media Management",
    category: "social",
    priceIDR: 11000000,
    billingType: "Monthly",
    minimumEngagement: "Minimum 3 months",
    shortDescription: "Consistent multi-channel publishing, audience engagement, and brand positioning.",
    deliverables: [
      "Platform strategy & content calendar",
      "Post design, copy & publishing",
      "Community interaction & replies",
      "Monthly performance reporting",
      "Quarterly strategy realignment"
    ],
    ctaText: "Start Social Media",
    href: "/services/brand-visibility",
    sortOrder: 6
  },
  {
    id: "content-creation",
    name: "Content Creation",
    category: "social",
    priceIDR: 10000000,
    billingType: "Monthly / Project",
    shortDescription: "High-quality short-form vertical videos, reels, and creative assets designed to stop the scroll.",
    deliverables: [
      "Short-form video ideation & scripting",
      "Vertical video editing & grading",
      "Motion graphics & captions",
      "Optimized for TikTok, Reels & Shorts"
    ],
    ctaText: "Explore Content",
    href: "/services/brand-visibility",
    sortOrder: 7
  },
  {
    id: "seo",
    name: "Search Engine Optimization (SEO)",
    category: "social",
    priceIDR: 8500000,
    billingType: "Monthly",
    minimumEngagement: "Minimum 3 months",
    shortDescription: "Rank on Google for high-intent search queries in Singapore and Indonesia.",
    deliverables: [
      "Technical SEO audit & fixes",
      "Keyword research & mapping",
      "On-page content optimization",
      "Google Search Console tracking",
      "Monthly organic traffic reporting"
    ],
    ctaText: "Start SEO",
    href: "/services/digital-infrastructure",
    sortOrder: 8
  },
  {
    id: "google-business-profile",
    name: "Google Business Profile",
    category: "social",
    priceIDR: 3000000,
    billingType: "Monthly",
    shortDescription: "Local map ranking and profile optimization for clinics, restaurants, and retail spaces.",
    deliverables: [
      "Profile verification & completeness",
      "Category & keyword optimization",
      "Weekly photo & post updates",
      "Review management guidance"
    ],
    ctaText: "Optimize Google Profile",
    href: "/services/brand-visibility",
    sortOrder: 9
  },

  // 4. PERFORMANCE & ADS
  {
    id: "meta-ads-management",
    name: "Meta Ads Management",
    category: "ads",
    priceIDR: 6500000,
    billingType: "Monthly",
    minimumEngagement: "Minimum 3 months",
    shortDescription: "Targeted Facebook & Instagram advertising engineered for measurable customer acquisition.",
    deliverables: [
      "Campaign strategy & account setup",
      "Pixel & Conversions API tracking",
      "Audience targeting & retargeting",
      "Creative testing & copy optimization",
      "Weekly bid & budget management",
      "Ad spend is billed directly to client"
    ],
    bonusIncluded: "Tracking setup & initial account audit",
    ctaText: "Start Meta Ads",
    href: "/services/customer-acquisition",
    sortOrder: 10
  },
  {
    id: "google-ads-management",
    name: "Google Ads Management",
    category: "ads",
    priceIDR: 7500000,
    billingType: "Monthly",
    minimumEngagement: "Minimum 3 months",
    shortDescription: "Capture active buyers searching for your exact services on Google Search.",
    deliverables: [
      "High-intent keyword architecture",
      "Search & Performance Max campaigns",
      "Ad copywriting & extensions",
      "Negative keyword pruning",
      "Conversion tracking integration",
      "Ad spend is billed directly to client"
    ],
    bonusIncluded: "Negative keyword list & conversion tracking",
    ctaText: "Start Google Ads",
    href: "/services/customer-acquisition",
    sortOrder: 11
  },
  {
    id: "lead-generation",
    name: "Lead Generation",
    category: "ads",
    priceIDR: 12500000,
    billingType: "Monthly",
    minimumEngagement: "Minimum 3 months",
    shortDescription: "Full-funnel lead acquisition system designed to deliver qualified prospects to your sales team.",
    deliverables: [
      "High-intent lead funnel setup",
      "Lead qualification forms",
      "Instant notification triggers",
      "Continuous funnel optimization",
      "Cost-per-lead tracking & weekly reports"
    ],
    ctaText: "Start Lead Generation",
    href: "/services/customer-acquisition",
    sortOrder: 12
  },

  // 5. CRM & AUTOMATION
  {
    id: "crm-setup",
    name: "CRM Setup",
    category: "crm",
    priceIDR: 6000000,
    billingType: "One-time",
    shortDescription: "Centralize your leads and organize your sales pipeline so no opportunities slip away.",
    deliverables: [
      "Pipeline stage configuration",
      "Lead source tagging & properties",
      "Contact database import",
      "Staff permissions & roles setup",
      "Handoff training walkthrough"
    ],
    ctaText: "Setup CRM",
    href: "/services/digital-infrastructure",
    sortOrder: 13
  },
  {
    id: "marketing-automation",
    name: "Marketing Automation",
    category: "crm",
    priceIDR: 12500000,
    billingType: "One-time",
    shortDescription: "Automate lead routing, instant automated follow-ups, and calendar booking workflows.",
    deliverables: [
      "Instant response automation (SMS / Messaging / Email)",
      "Lead routing logic to sales reps",
      "Automated follow-up drip sequence",
      "Webhooks & API integrations"
    ],
    ctaText: "Build Automation",
    href: "/services/digital-infrastructure",
    sortOrder: 14
  },
  {
    id: "email-marketing",
    name: "Email Marketing",
    category: "crm",
    priceIDR: 6000000,
    billingType: "Monthly",
    shortDescription: "Turn past customers and subscribers into recurring revenue with targeted email campaigns.",
    deliverables: [
      "Monthly campaign planning",
      "2–4 branded email broadcasts / month",
      "Welcome & abandoned cart flows",
      "List segmentation & hygiene",
      "Open & click rate reporting"
    ],
    ctaText: "Start Email Marketing",
    href: "/services/customer-acquisition",
    sortOrder: 15
  },

  // 6. CREATOR MARKETING
  {
    id: "creator-campaign-management",
    name: "Creator & Influencer Campaign",
    category: "creator",
    priceIDR: 7000000,
    billingType: "Project",
    shortDescription: "Curated creator partnerships to drive authentic social proof, reach, and bookings.",
    deliverables: [
      "Campaign strategy & angle planning",
      "Creator vetting & selection",
      "Briefing, coordination & scheduling",
      "Content review & brand safety check",
      "Performance report & analytics",
      "Creator fees paid separately"
    ],
    ctaText: "Plan Creator Campaign",
    href: "/services/influencer-marketing",
    sortOrder: 16
  }
];

// PACKAGE COMPARISON MATRIX
export const PACKAGE_COMPARISON: ComparisonRow[] = [
  {
    feature: "Social Platforms",
    novaStart: "1 Platform",
    novaGrow: "Up to 2 Platforms",
    novaPerformance: "Up to 3 Platforms"
  },
  {
    feature: "Posts / Month",
    novaStart: "8 Posts",
    novaGrow: "12 Posts",
    novaPerformance: "16–20 Posts"
  },
  {
    feature: "Short-form Videos",
    novaStart: "2 Videos",
    novaGrow: "4 Videos",
    novaPerformance: "6 Videos"
  },
  {
    feature: "Content Strategy & Calendar",
    novaStart: "Included",
    novaGrow: "Included",
    novaPerformance: "Included"
  },
  {
    feature: "SEO Foundation",
    novaStart: "—",
    novaGrow: "Included",
    novaPerformance: "Included (Advanced)"
  },
  {
    feature: "Analytics & Tracking",
    novaStart: "Monthly Report",
    novaGrow: "Advanced Review",
    novaPerformance: "Full Attribution & Tracking"
  },
  {
    feature: "Paid Advertising Management",
    novaStart: "—",
    novaGrow: "Optional Add-on",
    novaPerformance: "Meta Ads or Google Ads Included"
  },
  {
    feature: "Lead & Conversion Tracking",
    novaStart: "—",
    novaGrow: "Basic Audit",
    novaPerformance: "Included"
  },
  {
    feature: "Conversion Optimization",
    novaStart: "—",
    novaGrow: "Quarterly Review",
    novaPerformance: "Ongoing + Quarterly Landing Audit"
  },
  {
    feature: "Strategy Meetings",
    novaStart: "Monthly Review",
    novaGrow: "Monthly Meeting",
    novaPerformance: "Monthly Meeting + Ad-hoc Support"
  },
  {
    feature: "Reporting Frequency",
    novaStart: "Monthly Report",
    novaGrow: "Monthly Detailed Report",
    novaPerformance: "Bi-weekly / Monthly Deep Dive"
  }
];

// UPSELL & EXPANSION PATHWAYS
export const UPSELL_RECOMMENDATIONS: Record<string, { title: string; desc: string; href: string }[]> = {
  website: [
    {
      title: "Website Maintenance",
      desc: "Ensure your site stays secure, updated, and fast with ongoing technical support.",
      href: "/services/digital-infrastructure"
    },
    {
      title: "SEO Optimization",
      desc: "Rank on Google for high-intent search queries across Singapore and Indonesia.",
      href: "/services/digital-infrastructure"
    },
    {
      title: "Paid Ads & Lead Generation",
      desc: "Turn your new website into a consistent client acquisition engine.",
      href: "/services/customer-acquisition"
    }
  ],
  branding: [
    {
      title: "Business Website",
      desc: "Bring your visual identity to life on a high-converting digital platform.",
      href: "/services/digital-infrastructure"
    },
    {
      title: "Social Media Management",
      desc: "Apply your brand consistently across social platforms every month.",
      href: "/services/brand-visibility"
    }
  ],
  social: [
    {
      title: "Meta Ads Management",
      desc: "Amplify your best-performing organic content to targeted local audiences.",
      href: "/services/customer-acquisition"
    },
    {
      title: "Lead Generation",
      desc: "Convert social engagement directly into booked consultations.",
      href: "/services/customer-acquisition"
    }
  ],
  ads: [
    {
      title: "Landing Page Optimization",
      desc: "Increase ad ROI with high-converting dedicated campaign landing pages.",
      href: "/services/digital-infrastructure"
    },
    {
      title: "CRM & Automation",
      desc: "Never lose a lead with automated instant replies and pipeline tracking.",
      href: "/services/digital-infrastructure"
    }
  ]
};
