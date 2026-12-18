import { createClient } from "@supabase/supabase-js";
import { 
  OnboardingSubmission, 
  OnboardingStatus, 
  OnboardingNote, 
  OnboardingDraft, 
  OnboardingAnalyticsEvent, 
  ClarificationRequest,
  InvoicePaymentDetails,
  DEFAULT_INVOICE_PAYMENT_DETAILS,
  Invoice,
  AppSettings,
  DEFAULT_APP_SETTINGS
} from "./types";

// Initialize Supabase if environment variables are present
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const supabase = supabaseUrl && (supabaseAnonKey || supabaseServiceKey)
  ? createClient(
      supabaseUrl, 
      (typeof window === "undefined" && supabaseServiceKey) ? supabaseServiceKey : (supabaseAnonKey || supabaseServiceKey)!
    )
  : null;

// V6 ORGANIC MULTI-DISCIPLINE VISUAL EXHIBITS (VARIED COUNTS: 12, 11, 14, 13 = 50 TOTAL)
const CRUMB_CAROUSEL = [
  "/showcase/v5/carousels/crumb/slide-1.webp",
  "/showcase/v5/carousels/crumb/slide-2.webp",
  "/showcase/v5/carousels/crumb/slide-3.webp",
  "/showcase/v5/carousels/crumb/slide-4.webp",
];
const CRUMB_EXHIBITS = [
  {
    url: "/showcase/v5/crumb-brandkit.webp",
    category: "Brand Identity",
    title: "Bubbly Cobalt & Oatmeal Boulangerie Identity",
    caption: "Fredoka chunky display wordmark, C& monogram, cobalt & cultured butter palette, and stamped kraft takeout packaging."
  },
  {
    url: "/showcase/v5/crumb-packaging-menu.webp",
    category: "Packaging & Print",
    title: "In-Store Counter Menu Board, Pastry Sleeve & QR Insert",
    caption: "Tactile morning menu board, printed Box of 6 sleeve, and GrabFood-to-Direct QR conversion card."
  },
  {
    url: "/showcase/v5/crumb-website.webp",
    category: "Web Storefront",
    title: "Warm Bakery E-Commerce & Box of 6 Builder",
    caption: "Friendly rounded bakery storefront with clean pastry cards, instant box builder, and zero delivery-app markups."
  },
  {
    url: "/showcase/v5/crumb-mobile-checkout.webp",
    category: "Mobile UX",
    title: "3-Step Mobile QRIS Checkout & Oven Batch Picker",
    caption: "Frictionless mobile pre-order flow letting customers lock 7:30 AM or 10:00 AM oven slots and pay via QRIS or Apple Pay."
  },
  {
    url: "/showcase/v5/crumb-whatsapp-drop.webp",
    category: "CRM & Retention",
    title: "6:45 AM WhatsApp Morning Bake Club Broadcasts",
    caption: "Automated Friday & Saturday pastry drop alerts to 6,840 neighborhood regulars achieving a 78% open rate."
  },
  {
    url: "/showcase/v5/crumb-ig-grid.webp",
    category: "Social Media",
    title: "@crumbandco.id Authentic Instagram 3×3 Grid",
    caption: "Cohesive organic feed alternating natural-light crust photography with bold cobalt Fredoka graphic tiles."
  },
  {
    url: "/showcase/v5/carousels/crumb/slide-1.webp",
    category: "Social Media",
    title: "Carousel Slide 01 — Butter Is a Morning Ritual",
    caption: "High-contrast cobalt and golden croissant cover slide engineered for organic saves and shares."
  },
  {
    url: "/showcase/v5/carousels/crumb/slide-2.webp",
    category: "Social Media",
    title: "Carousel Slide 02 — 27 Flaky Layers Craft",
    caption: "Editorial split showcasing Normandy Isigny butter lamination and 48-hour cold-fermented levain."
  },
  {
    url: "/showcase/v5/carousels/crumb/slide-3.webp",
    category: "Social Media",
    title: "Carousel Slide 03 — Saturday Box of 6 Menu",
    caption: "Transparent direct pricing card contrasting zero-markup bakery prices against third-party apps."
  },
  {
    url: "/showcase/v5/crumb-erp.webp",
    category: "Bakehouse ERP",
    title: "Central Kitchen Oven Schedule & 48h Dough ERP",
    caption: "Live deck-oven batch tracking, butter lamination forecasts, and real-time waste reduction down to 2.1%."
  },
  {
    url: "/showcase/v5/crumb-strategy.webp",
    category: "Growth Strategy",
    title: "30% Delivery App Escape & Margin Recovery Plan",
    caption: "Commercial roadmap shifting 74% GrabFood/GoFood volume into owned direct pre-orders and office boxes."
  },
  {
    url: "/showcase/v5/crumb-photo.webp",
    category: "Photography",
    title: "Morning Counter Croissants — Kodak Portra 400",
    caption: "Natural window-light counter photography capturing golden laminated crusts with unretouched café warmth."
  },
  {
    url: "/showcase/v5/crumb-photo-2.webp",
    category: "Photography",
    title: "Overhead Morning Coffee Ritual — Candid Table Shoot",
    caption: "Documentary overhead frame of hands clinking iced coffee and oat lattes over weathered oak tables."
  },
  {
    url: "/showcase/v5/crumb-photo-3.webp",
    category: "Photography",
    title: "48-Hour Levain Boule — Tactile Crust Detail",
    caption: "Tight editorial still life of flour-dusted sourdough on raw kraft paper matching the morning shoot grade."
  }
];

const VELA_CAROUSEL = [
  "/showcase/v5/carousels/vela/slide-1.webp",
  "/showcase/v5/carousels/vela/slide-2.webp",
  "/showcase/v5/carousels/vela/slide-3.webp",
  "/showcase/v5/carousels/vela/slide-4.webp",
];
const VELA_EXHIBITS = [
  {
    url: "/showcase/v5/vela-brandkit.webp",
    category: "Brand Identity",
    title: "Luminous Obsidian, Ultraviolet & Sparkle Mark Identity",
    caption: "Lowercase geometric wordmark, iridescent violet palette, and precision fintech typography system."
  },
  {
    url: "/showcase/v5/vela-card-unboxing.webp",
    category: "Card & Packaging",
    title: "18g Anodized Metal Corporate Card & Spot-UV Box",
    caption: "Executive unboxing touchpoint with ultraviolet edge-painting and instant tap-to-activate NFC onboarding."
  },
  {
    url: "/showcase/v5/vela-website.webp",
    category: "Product UI",
    title: "4-Panel Dark-Mode Mobile Treasury Experience",
    caption: "Obsidian light-beam mobile UI pairing monochrome founder portraiture, live SGD liquidity, and virtual card controls."
  },
  {
    url: "/showcase/v5/vela-fx-calculator.webp",
    category: "Conversion Funnel",
    title: "Interactive 30-Sec SWIFT vs. VelaPay FX Calculator",
    caption: "Real-time fee comparator that replaced static demo forms and lifted CFO conversion from 0.9% to 4.4%."
  },
  {
    url: "/showcase/v5/vela-erp.webp",
    category: "Enterprise OS",
    title: "Cross-Border Treasury OS & FX Settlement Ledger",
    caption: "Enterprise web dashboard monitoring S$ 48.2M monthly B2B settlement volume across SGD, IDR, and USD corridors."
  },
  {
    url: "/showcase/v5/vela-api-docs.webp",
    category: "Developer Docs",
    title: "Dark-Mode Settlement API & Webhook Portal",
    caption: "Readable developer documentation enabling enterprise CTOs to test sandbox SGD → IDR payouts in under 10 minutes."
  },
  {
    url: "/showcase/v5/vela-strategy.webp",
    category: "Growth Strategy",
    title: "Series-A B2B Fintech Repositioning Blueprint",
    caption: "Full-funnel demand architecture combining category-defining dark-mode UI with LinkedIn CFO ABM."
  },
  {
    url: "/showcase/v5/vela-editorial-portrait.webp",
    category: "Brand Photography",
    title: "Luminous Ultraviolet Founder Portrait — Leica M11 Editorial",
    caption: "Unretouched editorial portraiture pairing natural skin texture with velapay's signature cobalt-violet light wash."
  },
  {
    url: "/showcase/v5/carousels/vela/slide-1.webp",
    category: "LinkedIn Carousel",
    title: "LinkedIn Carousel 01 — Fast. Secure. Borderless.",
    caption: "Luminous radial starburst cover built to stop Singapore and Jakarta CFOs mid-scroll."
  },
  {
    url: "/showcase/v5/carousels/vela/slide-2.webp",
    category: "LinkedIn Carousel",
    title: "LinkedIn Carousel 02 — Legacy SWIFT vs. VelaPay",
    caption: "Side-by-side comparison exposing 2.4% hidden bank FX spreads against 42-second VelaPay settlement."
  },
  {
    url: "/showcase/v5/carousels/vela/slide-3.webp",
    category: "LinkedIn Carousel",
    title: "LinkedIn Carousel 03 — Instant Corporate Virtual Cards",
    caption: "Product spotlight highlighting 1-tap department cards auto-reconciled to Xero and NetSuite."
  },
  {
    url: "/showcase/v5/carousels/vela/slide-4.webp",
    category: "LinkedIn Carousel",
    title: "LinkedIn Carousel 04 — 30-Second FX Savings CTA",
    caption: "Direct conversion slide routing finance directors straight into the live FX Savings Calculator."
  }
];

const KOR_CAROUSEL = [
  "/showcase/v5/carousels/kor/slide-1.webp",
  "/showcase/v5/carousels/kor/slide-2.webp",
  "/showcase/v5/carousels/kor/slide-3.webp",
  "/showcase/v5/carousels/kor/slide-4.webp",
];
const KOR_EXHIBITS = [
  {
    url: "/showcase/v5/kor-brandkit.webp",
    category: "Brand Identity",
    title: "Kinetic Condensed Italic & Signal Amber Identity",
    caption: "Barlow Condensed italic wordmark over motion-blurred running photography and signal burnt-orange palette."
  },
  {
    url: "/showcase/v5/kor-garment-tags.webp",
    category: "Garment & Packaging",
    title: "Reflective Garment Hangtags & Reusable Ripstop Pouch",
    caption: "Zero single-use plastic packaging—every shell ships in a reusable wet-gear ripstop dry pouch."
  },
  {
    url: "/showcase/v5/kor-website.webp",
    category: "DTC Storefront",
    title: "Drop 04 — Full-Bleed Kinetic Apparel Storefront",
    caption: "High-velocity running storefront showcasing the 68g Monsoon Pace Shell with clean floating product cards."
  },
  {
    url: "/showcase/v5/kor-mobile-drop.webp",
    category: "Mobile Drop UX",
    title: "Mobile PDP, Gated SMS Early Access & Checkout Flow",
    caption: "Mobile-first drop experience supporting a 2-hour gated SMS window that sold 62% of inventory in hour one."
  },
  {
    url: "/showcase/v5/kor-runclub-poster.webp",
    category: "Community Events",
    title: "5AM Marina Bay & Senayan Run Club Event Poster",
    caption: "Offline-to-online tempo run identity attracting 420+ runners to wear-test Drop 04 before launch."
  },
  {
    url: "/showcase/v5/kor-pacer-whitelisting.webp",
    category: "Creator Whitelisting",
    title: "30-Pacer Creator Whitelisting & 5.2x ROAS Breakdown",
    caption: "Top-performing Meta Partnership ads run natively from respected Singapore, Jakarta, and Tokyo marathon pacers."
  },
  {
    url: "/showcase/v5/kor-erp.webp",
    category: "Operations ERP",
    title: "Drop Velocity & Regional SG/JKT/TYO Inventory ERP",
    caption: "Shopify Plus + custom ERP monitoring 97% shell sell-through and 9,400 SMS early-access members."
  },
  {
    url: "/showcase/v5/kor-strategy.webp",
    category: "Growth Strategy",
    title: "Community-Led 72-Hour Apparel Sell-Out Blueprint",
    caption: "End-to-end launch strategy scaling Drop 04 revenue by +310% (S$ 76K → S$ 312K) at full retail margin."
  },
  {
    url: "/showcase/v5/kor-photo.webp",
    category: "Campaign Lookbook",
    title: "5AM Urban Run Crew Motion-Blur Frame 01",
    caption: "Twilight shutter-drag photography capturing raw running speed across Marina Bay."
  },
  {
    url: "/showcase/v5/kor-lookbook-2.webp",
    category: "Campaign Lookbook",
    title: "Hybrid Strength & Tempo Field-Test Frame 02",
    caption: "Editorial training campaign photography bridging marathon running and hybrid gym conditioning."
  },
  {
    url: "/showcase/v5/kor-lookbook-3.webp",
    category: "Campaign Lookbook",
    title: "Monsoon Asphalt Stride Editorial Frame 03",
    caption: "High-contrast outdoor campaign shot highlighting tropical rain durability and zero-clinging fit."
  },
  {
    url: "/showcase/v5/carousels/kor/slide-1.webp",
    category: "Social Carousel",
    title: "Campaign Carousel 01 — Built for the 5AM Pace",
    caption: "Kinetic cover frame pairing directional motion blur with razor-sharp white italic display type."
  },
  {
    url: "/showcase/v5/carousels/kor/slide-2.webp",
    category: "Social Carousel",
    title: "Campaign Carousel 02 — 68 Grams of Japanese Ripstop",
    caption: "Technical fabric callout detailing laser-perforated ventilation for 85% tropical humidity."
  },
  {
    url: "/showcase/v5/carousels/kor/slide-3.webp",
    category: "Social Carousel",
    title: "Campaign Carousel 03 — 14,000 KM Field Proof",
    caption: "Bold signal-amber proof slide highlighting wear-testing by 30 marathon pacers across 3 cities."
  },
  {
    url: "/showcase/v5/carousels/kor/slide-4.webp",
    category: "Social Carousel",
    title: "Campaign Carousel 04 — Drop 04 Early Access CTA",
    caption: "High-urgency waitlist conversion frame routing runners into SMS & WhatsApp VIP drop alerts."
  }
];

const MONO_CAROUSEL = [
  "/showcase/v5/carousels/mono/slide-1.webp",
  "/showcase/v5/carousels/mono/slide-2.webp",
  "/showcase/v5/carousels/mono/slide-3.webp",
  "/showcase/v5/carousels/mono/slide-4.webp",
];
const MONO_EXHIBITS = [
  {
    url: "/showcase/v5/mono-brandkit.webp",
    category: "Brand Identity",
    title: "Oxblood, Warm Greige & Architectural Identity System",
    caption: "Split charcoal-and-greige studio presentation, Cormorant Garamond serif typography, and M monogram."
  },
  {
    url: "/showcase/v5/mono-stationery.webp",
    category: "Print & Monograph",
    title: "Linen-Bound Room Monograph, Keycard Folio & Letter",
    caption: "600gsm blind-debossed pearl cotton welcome letters, wooden NFC keycard folios, and architectural guest books."
  },
  {
    url: "/showcase/v5/mono-website.webp",
    category: "Web Storefront",
    title: "50/50 Split Quiet-Luxury Direct-Booking Site",
    caption: "Calm editorial storefront pairing pearl cotton whitespace, deep oxblood conversion cues, and 0.42s load speed."
  },
  {
    url: "/showcase/v5/mono-mobile-booking.webp",
    category: "Mobile Booking UX",
    title: "3-Step Mobile Direct Suite Reservation Flow",
    caption: "Frictionless mobile checkout lifting direct booking conversion from 1.1% to 3.9% with Apple Pay."
  },
  {
    url: "/showcase/v5/mono-whatsapp-concierge.webp",
    category: "Guest Concierge",
    title: "90-Second Private WhatsApp House Concierge",
    caption: "Automated yet personal WhatsApp host confirming pavilion availability, transfers, and private chef dinners."
  },
  {
    url: "/showcase/v5/mono-erp.webp",
    category: "Hospitality ERP",
    title: "Direct Reservations & OTA Margin Ledger ERP",
    caption: "Operations suite tracking 64% direct booking share, S$ 16,400/mo recaptured OTA commissions, and 91.4% occupancy."
  },
  {
    url: "/showcase/v5/mono-strategy.webp",
    category: "Growth Strategy",
    title: "45% OTA Commission Recovery Architecture",
    caption: "Luxury hospitality roadmap combining monograph-grade web speed, design-editor stays, and repeat VIP privileges."
  },
  {
    url: "/showcase/v5/mono-photo.webp",
    category: "Architecture",
    title: "Courtyard Pavilion Exterior Architecture 01",
    caption: "Restrained architectural twilight photography highlighting warm timber, stone, and quiet spatial proportion."
  },
  {
    url: "/showcase/v5/mono-arch-2.webp",
    category: "Architecture",
    title: "Minimalist Interior Sanctuary Suite 02",
    caption: "Editorial interior photography emphasizing natural lime plaster, travertine textures, and filtered daylight."
  },
  {
    url: "/showcase/v5/mono-arch-3.webp",
    category: "Architecture",
    title: "Private Pool & Courtyard Perspective 03",
    caption: "Gallery-grade architectural framing used across Google Hotel Ads, press monographs, and direct landing pages."
  },
  {
    url: "/showcase/v5/carousels/mono/slide-1.webp",
    category: "Social Carousel",
    title: "Monograph Carousel 01 — Stone & Stillness",
    caption: "Deep oxblood cover frame introducing twelve private architectural pavilions in Ubud and Singapore."
  },
  {
    url: "/showcase/v5/carousels/mono/slide-2.webp",
    category: "Social Carousel",
    title: "Monograph Carousel 02 — Unhurried Mornings",
    caption: "Pearl cotton editorial slide detailing natural materials and calm residential proportion."
  },
  {
    url: "/showcase/v5/carousels/mono/slide-3.webp",
    category: "Social Carousel",
    title: "Monograph Carousel 03 — Why 64% Reserve Direct",
    caption: "Warm greige breakdown of direct-stay privileges: best rate parity, airport transfer, and 2 PM late departure."
  }
];

// STATIC MOCK DATA PRE-POPULATORS
const DEFAULT_CASE_STUDIES = [
  {
    id: "crumb-co-bakery-direct-preorder",
    title: "Escaping 30% Delivery App Fees & Growing Direct Bakery Sales by +194% via Box-Builder WebApp",
    client: "Crumb & Co. — Artisanal Bakery",
    category: "Digital Infrastructure",
    industry: "F&B & Bakery",
    market: "Jakarta (Kemang) & Singapore (Tiong Bahru)",
    timeline: "10-Week Transformation Sprint",
    engagementScope: [
      "Playful Cobalt & Oatmeal Brand Identity",
      "Custom Bakery Box-Builder WebApp",
      "Bakehouse Oven Batch ERP",
      "WhatsApp Morning Club & 4-Slide Carousels"
    ],
    metric: "+194%",
    metricLabel: "Direct Online Revenue",
    kpiHighlights: [
      { value: "+194%", label: "Direct Online Revenue", context: "Achieved within 90 days of launch" },
      { value: "3.8x", label: "Repeat Order Rate", context: "Powered by 6:45 AM WhatsApp Drops" },
      { value: "+42%", label: "Net Margin Per Box", context: "Rp 174k app net → Rp 248k direct" },
      { value: "2.1%", label: "Daily Unsold Waste", context: "Reduced from 14.5% via pre-orders" }
    ],
    tags: ["Bakery", "F&B", "Brand Identity", "Direct E-Commerce", "Jakarta & Singapore"],
    imageUrl: "/showcase/v5/crumb-website.webp",
    galleryImages: CRUMB_EXHIBITS.map((e) => e.url),
    visualExhibits: CRUMB_EXHIBITS,
    carouselSlides: CRUMB_CAROUSEL,
    summary: "How artisanal viennoiserie bakery Crumb & Co. broke free from 30% GrabFood/GoFood commissions using a warm cobalt-and-oatmeal rebrand, a friendly Box of 6 pre-order storefront, and live deck-oven batch ERP.",
    challenge: "Crumb & Co. baked 48-hour cold-fermented croissants that consistently sold out before noon, yet 74% of online orders came through third-party delivery apps taking 28–30% commissions and hiding customer contact data. Unpredictable daily demand also caused 14.5% unsold waste on slow weekdays while weekend batches ran out by 9:30 AM.",
    systemBuilt: {
      visibility: [
        "Bubbly Fredoka display identity, C& monogram, cobalt-blue stamped kraft bags, and warm oatmeal menu cards",
        "Playful 4-slide Instagram carousels & natural-light morning pastry photography driving organic neighborhood buzz",
        "QR packaging inserts inside every GrabFood/GoFood bag rewarding direct switchers with a complimentary croissant"
      ],
      acquisition: [
        "Localized morning Instagram Story & carousel campaigns targeting Kemang, SCBD, and Tiong Bahru commuters",
        "WhatsApp 6:45 AM Morning Bake Club broadcasting live batch drops to 6,840 opted-in pastry lovers",
        "Corporate Monday Breakfast subscription funnel selling recurring 24-piece office boxes"
      ],
      infrastructure: [
        "Friendly mobile-first 'Build Your Box of 6' WebApp with one-tap QRIS, Stripe, and express courier booking",
        "Central Kitchen Bakehouse ERP syncing live oven batches (7:30 AM / 10:00 AM) with 48h butter lamination forecasts",
        "Automated VIP repeat-order triggers and pickup slot locking"
      ]
    },
    executionPhases: [
      {
        phase: "Phase 01 — Tactile Rebrand & Box-Builder Storefront",
        duration: "Weeks 1–3",
        details: "Crafted the cobalt & oatmeal visual system, printed QR bag inserts, and launched the direct Box of 6 WebApp."
      },
      {
        phase: "Phase 02 — Bakehouse ERP & Morning Drop Club",
        duration: "Weeks 4–7",
        details: "Synced deck-oven schedules to storefront stock, grew the WhatsApp club to 6,840 members, and slashed unsold waste to 2.1%."
      },
      {
        phase: "Phase 03 — Office Subscriptions & Multi-Outlet Scale",
        duration: "Weeks 8–10",
        details: "Rolled out recurring 24-piece boardroom boxes across SCBD & Singapore CBD, lifting average order value by +82%."
      }
    ],
    beforeAfter: [
      { metric: "Direct Online Order Share", before: "26%", after: "74%", delta: "+48 pts" },
      { metric: "Net Margin Per Box of 6", before: "Rp 174K", after: "Rp 248K", delta: "+42%" },
      { metric: "Daily Unsold Pastry Waste", before: "14.5%", after: "2.1%", delta: "-85%" },
      { metric: "Owned VIP Customer List", before: "0", after: "6,840 VIPs", delta: "New Asset" }
    ],
    results: [
      "Grew direct online bakery revenue by +194% within 90 days while cutting delivery app reliance from 74% to 26%",
      "Added Rp 74,000 net profit per Box of 6 by eliminating 30% platform commissions",
      "Pre-sold 94% of morning 7:30 AM croissant batches before unlocking the doors",
      "Reduced daily unsold pastry waste from 14.5% down to 2.1%"
    ],
    testimonial: {
      quote: "Our identity finally feels as warm and joyful as our bakery—and our customers love building their morning box directly on our site instead of paying inflated app prices.",
      author: "Camille Laurent & Nadia Putri",
      role: "Co-Founders, Crumb & Co."
    }
  },
  {
    id: "velapay-fintech-cfo-acquisition",
    title: "Scaling Enterprise CFO Demos by +284% with a Dark Luminous Rebrand & Interactive FX Calculator",
    client: "velapay✦ — Cross-Border Treasury",
    category: "Customer Acquisition",
    industry: "Fintech & B2B SaaS",
    market: "Singapore & Indonesia",
    timeline: "12-Week Series A Growth Sprint",
    engagementScope: [
      "Dark-Mode Luminous Brand & Metal Card Design",
      "4-Panel Mobile App & Web Product UI",
      "Interactive 30-Sec FX Savings Calculator",
      "LinkedIn CFO ABM & Product Carousels"
    ],
    metric: "+284%",
    metricLabel: "Qualified CFO Demos",
    kpiHighlights: [
      { value: "+284%", label: "Qualified CFO Demos", context: "214 verified enterprise finance leads" },
      { value: "-51%", label: "Cost Per Qualified SQL", context: "Via interactive FX Savings Calculator" },
      { value: "S$ 48.2M", label: "Monthly TPV Onboarded", context: "Across SGD, IDR & USD rails" },
      { value: "4.4%", label: "Calculator Conversion", context: "Up from 0.9% static demo form" }
    ],
    tags: ["Fintech", "B2B SaaS", "Dark-Mode UI", "Lead Generation", "Singapore"],
    imageUrl: "/showcase/v5/vela-website.webp",
    galleryImages: VELA_EXHIBITS.map((e) => e.url),
    visualExhibits: VELA_EXHIBITS,
    carouselSlides: VELA_CAROUSEL,
    summary: "How Singapore B2B treasury platform velapay✦ shed its generic corporate-bank look for a dark-mode luminous identity, quadrupled enterprise CFO demo conversion, and onboarded S$ 48.2M in monthly cross-border volume.",
    challenge: "Despite offering 42-second SGD-IDR-USD settlements at 0.2% FX spread, velapay✦ looked indistinguishable from legacy corporate banks. Their static 'Book a Demo' page converted at just 0.9%, LinkedIn ads burned budget on non-decision-makers, and enterprise CFOs questioned platform maturity during early sales calls.",
    systemBuilt: {
      visibility: [
        "Obsidian, electric ultraviolet & ice-cyan luminous identity system with lowercase geometric wordmark and radial starburst",
        "Anodized matte-black corporate metal card & spot-UV rigid welcome box designed for executive unboxing",
        "Dark-mode LinkedIn & Instagram product carousels contrasting 2.4% SWIFT fees against 42-second VelaPay rails"
      ],
      acquisition: [
        "Interactive 30-second 'SWIFT vs. VelaPay FX Savings Calculator' capturing live monthly transfer volume before booking",
        "Account-Based LinkedIn campaigns targeting 1,400 CFOs & Finance Directors across Singapore and Jakarta",
        "Retargeting sequence showcasing Xero/NetSuite auto-reconciliation and 14-minute digital KYB onboarding"
      ],
      infrastructure: [
        "Sleek 4-panel dark mobile treasury interface & enterprise web settlement OS",
        "Automated CRM lead scoring routing S$ 500K+/mo FX volume straight to senior enterprise AEs",
        "Real-time attribution pipeline connecting LinkedIn spend to closed monthly TPV"
      ]
    },
    executionPhases: [
      {
        phase: "Phase 01 — Luminous Brand & Product UI Overhaul",
        duration: "Weeks 1–4",
        details: "Rebuilt visual identity, corporate metal card system, and 4-panel dark-mode mobile & web treasury showcase."
      },
      {
        phase: "Phase 02 — FX Savings Calculator Funnel Launch",
        duration: "Weeks 5–8",
        details: "Replaced static lead forms with an interactive FX fee comparator, lifting landing page conversion from 0.9% to 4.4%."
      },
      {
        phase: "Phase 03 — CFO ABM & Pipeline Scaling",
        duration: "Weeks 9–12",
        details: "Scaled LinkedIn ABM carousels across SG & JKT, cutting cost per qualified CFO demo by 51%."
      }
    ],
    beforeAfter: [
      { metric: "Landing Page Demo CVR", before: "0.9%", after: "4.4%", delta: "+388%" },
      { metric: "Qualified CFO Demos / Qtr", before: "56", after: "214", delta: "+284%" },
      { metric: "Cost Per Enterprise SQL", before: "S$ 410", after: "S$ 201", delta: "-51%" },
      { metric: "Monthly Settled Volume", before: "S$ 14.1M", after: "S$ 48.2M", delta: "+241%" }
    ],
    results: [
      "Increased qualified enterprise CFO demos by +284% within 90 days",
      "Lifted landing page conversion rate from 0.9% to 4.4% using the interactive FX Savings Calculator",
      "Cut cost per enterprise SQL by 51% across Singapore and Indonesia LinkedIn ABM",
      "Contributed to S$ 48.2M in active monthly cross-border B2B settlement volume"
    ],
    testimonial: {
      quote: "CFOs immediately treat us like a category leader the moment they see our product UI and metal card kit. The FX calculator alone transformed our inbound pipeline quality.",
      author: "Daniel Tan",
      role: "VP of Growth, velapay✦"
    }
  },
  {
    id: "kor-athletics-community-drop-engine",
    title: "Turning 5AM Run Clubs into a S$ 312K 72-Hour Apparel Sell-Out with Kinetic Campaigns",
    client: "KŌR® Athletics",
    category: "Influencer Campaigns",
    industry: "Performance Apparel & DTC",
    market: "Singapore, Jakarta & Tokyo",
    timeline: "8-Week Drop Launch + Retainer",
    engagementScope: [
      "Kinetic Condensed Brand & Garment Identity",
      "Full-Bleed DTC Drop Storefront",
      "30-Pacer Seeding & Whitelisted Reels",
      "Gated 2-Hour SMS Early Access Engine"
    ],
    metric: "S$ 312K",
    metricLabel: "First-Week Drop Sales",
    kpiHighlights: [
      { value: "S$ 312K", label: "Drop 04 Week-1 Sales", context: "+310% vs previous Drop 03" },
      { value: "5.2x", label: "Blended Creator ROAS", context: "Whitelisted pacer wear-test reels" },
      { value: "9,400", label: "SMS Drop Waitlist", context: "62% sold in first 60 minutes" },
      { value: "97%", label: "Flagship Shell Sell-Out", context: "Zero wholesale discounting" }
    ],
    tags: ["Apparel DTC", "KOL Marketing", "Kinetic Branding", "E-Commerce", "SG & JKT"],
    imageUrl: "/showcase/v5/kor-website.webp",
    galleryImages: KOR_EXHIBITS.map((e) => e.url),
    visualExhibits: KOR_EXHIBITS,
    carouselSlides: KOR_CAROUSEL,
    summary: "How technical running brand KŌR® Athletics grew Drop 04 sales by +310% to S$ 312K in 72 hours using motion-blur kinetic campaigns, 30 marathon pacer wear-tests, and a 9,400-runner SMS early-access waitlist.",
    challenge: "KŌR® engineered ultralight 68g Japanese ripstop shells built specifically for humid tropical running, yet Drop 03 plateaued at S$ 76K because generic studio product photos failed to communicate technical performance or community credibility against global giants.",
    systemBuilt: {
      visibility: [
        "Bold Barlow Condensed Italic identity paired with signal burnt-orange accents and shutter-drag 5AM run photography",
        "High-velocity 4-slide Instagram campaign carousels ('BUILT FOR THE 5AM PACE') highlighting 14,000 KM field testing",
        "Reflective heat-transfer garment detailing and custom ripstop reusable packaging"
      ],
      acquisition: [
        "30-pacer seeding program across Marina Bay, Senayan, and Yoyogi Park run crews 3 weeks prior to launch",
        "Whitelisted Meta Partnership ads running directly from top pacer handles (5.2x blended ROAS)",
        "Pre-drop waitlist lead ads capturing 9,400 runners for a gated 2-hour early-access window"
      ],
      infrastructure: [
        "Full-bleed kinetic DTC storefront built for sudden drop traffic spikes without checkout lag",
        "Automated SMS early-access code release selling 62% of inventory in the first hour",
        "Regional multi-hub Shopify Plus + custom inventory ERP across Singapore, Jakarta, and Tokyo"
      ]
    },
    executionPhases: [
      {
        phase: "Phase 01 — Kinetic Campaign Shoot & Storefront",
        duration: "Weeks 1–3",
        details: "Shot 5AM twilight motion-blur campaign imagery and rebuilt the DTC storefront for high-velocity drop conversion."
      },
      {
        phase: "Phase 02 — 30-Pacer Seeding & Waitlist Build",
        duration: "Weeks 4–6",
        details: "Equipped 30 influential pacers across SG, JKT & Tokyo and built a 9,400-runner SMS early-access waitlist."
      },
      {
        phase: "Phase 03 — Gated SMS Drop & Whitelisted Scaling",
        duration: "Weeks 7–8",
        details: "Triggered the 2-hour SMS early drop (62% instant sell-through) and scaled whitelisted pacer reels to S$ 312K."
      }
    ],
    beforeAfter: [
      { metric: "First-Week Drop Revenue", before: "S$ 76K", after: "S$ 312K", delta: "+310%" },
      { metric: "Blended Paid ROAS", before: "2.1x", after: "5.2x", delta: "+148%" },
      { metric: "SMS Early-Access List", before: "1,100", after: "9,400", delta: "+754%" },
      { metric: "Customer Acquisition Cost", before: "S$ 54", after: "S$ 33", delta: "-39%" }
    ],
    results: [
      "Scaled Drop 04 first-week DTC revenue by +310% from S$ 76K to S$ 312K at full retail price",
      "Achieved 97% sell-through on the flagship Monsoon Pace Shell within 72 hours",
      "Built an owned 9,400-runner SMS waitlist that drove 62% of drop volume in hour one",
      "Delivered 5.2x blended ROAS while reducing customer acquisition cost by 39%"
    ],
    testimonial: {
      quote: "NOVAERA gave KŌR® a visual language that actually feels like running at 5AM in the rain. Our community showed up in force and wiped out our flagship shell in a weekend.",
      author: "Ryohei Sato",
      role: "Founder, KŌR® Athletics"
    }
  },
  {
    id: "atelier-mono-direct-hospitality",
    title: "Replacing 45% OTA Commission Leakage with a Quiet-Luxury Direct Booking Ecosystem",
    client: "Atelier Mono — Residences & Sanctuary",
    category: "Brand Visibility",
    industry: "Architectural Hospitality",
    market: "Ubud, Bali & Singapore",
    timeline: "12 Weeks (Ongoing Retainer)",
    engagementScope: [
      "Oxblood & Greige Brand Identity & Print Monograph",
      "50/50 Editorial Direct-Booking Storefront",
      "Direct Hospitality & OTA Margin ERP",
      "Architectural Creator Stays & Monograph Carousels"
    ],
    metric: "+224%",
    metricLabel: "Direct Booking Revenue",
    kpiHighlights: [
      { value: "+224%", label: "Direct Booking Revenue", context: "Within 90 days of relaunch" },
      { value: "64%", label: "Direct Booking Share", context: "Up from 19% pre-NOVAERA" },
      { value: "S$ 16.4K", label: "Monthly OTA Fees Saved", context: "Recaptured gross room margin" },
      { value: "0.42s", label: "Direct Checkout Speed", context: "3.9% mobile booking CVR" }
    ],
    tags: ["Hospitality", "Quiet Luxury", "Editorial Web", "Direct Booking", "Bali & Singapore"],
    imageUrl: "/showcase/v5/mono-website.webp",
    galleryImages: MONO_EXHIBITS.map((e) => e.url),
    visualExhibits: MONO_EXHIBITS,
    carouselSlides: MONO_CAROUSEL,
    summary: "How architectural boutique sanctuary Atelier Mono moved from 81% OTA dependence to 64% direct reservations using an oxblood-and-greige monograph identity, a sub-500ms direct booking site, and curated design-editor stays.",
    challenge: "Atelier Mono's twelve architectural pavilions commanded S$ 640+/night, yet 81% of stays arrived via Booking.com and Airbnb—bleeding S$ 16,400+ every month in commissions. Their legacy template loaded in 4.8 seconds on mobile and failed to reflect the calm, gallery-grade architecture of the property.",
    systemBuilt: {
      visibility: [
        "Deep oxblood, warm greige & pearl-cotton brand identity paired with Cormorant Garamond editorial typography",
        "600gsm blind-debossed guest stationery, linen room monographs, and restrained architectural photography",
        "4-slide quiet-luxury Instagram monograph carousels detailing direct-stay privileges over OTAs"
      ],
      acquisition: [
        "Curated stays for 10 architectural photographers and design editors from Singapore, Sydney, and Tokyo",
        "High-intent Google Search & Meta CAPI retargeting highlighting Best Rate Parity and complimentary airport transfer",
        "Private VIP repeat-guest portal lifting return stays by 3.1x"
      ],
      infrastructure: [
        "50/50 split editorial Next.js direct-booking storefront loading in 0.42s with 3.9% mobile conversion",
        "Direct Hospitality ERP tracking real-time villa occupancy (91.4%) and recaptured OTA margin",
        "Private WhatsApp house concierge answering custom stay inquiries in under 90 seconds"
      ]
    },
    executionPhases: [
      {
        phase: "Phase 01 — Monograph Identity & Direct Web Rebuild",
        duration: "Weeks 1–4",
        details: "Crafted the oxblood & greige visual system, tactile cotton print collateral, and sub-500ms direct booking site."
      },
      {
        phase: "Phase 02 — Architectural Creator Stays & Search Capture",
        duration: "Weeks 5–8",
        details: "Hosted 10 regional design editors and launched high-intent Google Search + Meta CAPI direct-privilege campaigns."
      },
      {
        phase: "Phase 03 — Concierge Automation & VIP Retention",
        duration: "Weeks 9–12",
        details: "Activated automated WhatsApp concierge and post-stay return privileges, pushing direct share to 64%."
      }
    ],
    beforeAfter: [
      { metric: "Direct Booking Share", before: "19%", after: "64%", delta: "+45 pts" },
      { metric: "Mobile Checkout Conversion", before: "1.1%", after: "3.9%", delta: "+254%" },
      { metric: "Monthly OTA Commissions", before: "S$ 23.8K", after: "S$ 7.4K", delta: "-69%" },
      { metric: "Owned Guest Database", before: "310", after: "2,650", delta: "+754%" }
    ],
    results: [
      "Increased direct pavilion booking revenue by +224% within 90 days",
      "Recaptured S$ 16,400/month in direct margin previously lost to OTA platforms",
      "Lifted mobile reservation conversion rate from 1.1% to 3.9% via 0.42s editorial checkout",
      "Maintained 91.4% average occupancy across all 12 architectural pavilions"
    ],
    testimonial: {
      quote: "NOVAERA understood that true luxury doesn't shout with badges and pop-ups. The calm editorial redesign tripled our direct bookings while elevating how discerning travelers perceive our architecture.",
      author: "Elena Vance-Lim",
      role: "Managing Partner, Atelier Mono"
    }
  }
];

const DEFAULT_ARTICLES = [
  {
    id: "meta-ads-scale",
    title: "How Local Brands Scale With Meta Ads",
    slug: "meta-ads-scale",
    category: "Customer Acquisition",
    readTime: "6 Min Read",
    date: "June 2026",
    author: "Alex Rivers, Founder",
    summary: "Stop wasting money boosting posts. Learn the explicit system formula to structure high-converting campaign offers that validate clinical and consumer intent directly.",
    content: "The 'boosting posts' button is essentially a donation pathway to Meta's treasury. It is optimized for 'engagement' (meaningless likes, random scrolls, and accidental clicks) rather than measurable transactions. To build a system that commands premium SGD 5,000+ client relationships, your ad architecture must shift from 'broad awareness' to structured 'high-intent filtration'. First: Craft a compelling hook-offer rather than general brand announcements. For lifestyle or aesthetic services, this could be a complimentary treatment catalog or an interactive matching consultation. For F&B, it is a limited private preview table waitlist. Second: Design multi-step lead forms that do not merely demand an email address. Add qualification questions: 'Are you looking to begin within 30 days?', 'What is your primary wellness goal?'. This weeds out low-ticket browsers and conditions highly motivated buyers. Third: Incorporate direct instant follow-ups. If a prospect inputs their mobile layout, your automated CRM must text them within 4 minutes. A delay of 30 minutes decreases conversion probability by over 80%. System automation is the bridge between ad spend and direct revenue."
  },
  {
    id: "websites-dont-convert",
    title: "Why Most Business Websites Don't Convert",
    slug: "websites-dont-convert",
    category: "Digital Infrastructure",
    readTime: "5 Min Read",
    date: "May 2026",
    author: "Sara Tan, Lead Engineer",
    summary: "Your website is not an art gallery or a digital dusty brochure. It is a sales machine. Here are the 4 fundamental gaps bleeding your direct potential revenue.",
    content: "Most corporate websites look like expensive brochures designed by graphic artists who have never read a book on direct-response conversion copy. They are full of vague slogans like 'Innovating the Future of Modern Brands' which mean absolutely nothing to the target user. When a premium buyer lands on your page, you have exactly 2.8 seconds to satisfy three crucial subconscious questions: 1. What do you actually do? 2. How does this solve my direct growth/wellness/lifestyle problem? 3. What do I click next? Here is how you repair your conversion leaky buckets: 1. Clarify the Value Hero: Use simple, literal display headlines that explain your core value. Instead of 'Next-Gen Experience Design', use 'Growth Architecture For Modern Consumer Brands'. 2. Limit the Navigation Noise: Standard menus with 15 pages (Services, Careers, History, Values, Gallery) confuse users. Limit your core paths and funnel all visual focus to one master outcome: Booking a strategy consultation. 3. Demolish Stock Clutter: Stock photos of smiling models in crisp suits immediately signal a generic vendor. Replace them with high-fidelity, photography representing real client focus, physical systems, or clean minimalist interfaces. 4. Load Speed Optimization: For every second your website takes to load, you lose 10% of mobile traffic. Demolish uncompressed heavy videos, remove unused tracker script layers, and deploy lightweight modern framework code structures."
  }
];

const DEFAULT_FAQ = [
  { id: "faq-1", question: "How does the SGD 15,000 retainer efficiency work?", answer: "Instead of hiring a full-time SMM agency, a media buyer, a website developer, and a CRM consultant separately, NOVAERA bundles all three pillars under a unified retainer structure, saving you significant coordination overhead and overhead costs." },
  { id: "faq-2", question: "When will we see initial lead acquisition metrics?", answer: "Paid traffic pipelines are usually activated in week 3 after the digital infrastructure audit and brand assets setup are completed. Leads flow into your CRM dashboard immediately upon launch." },
  { id: "faq-3", question: "Why is there a minimum 3-month engagement?", answer: "Because effective growth systems require implementation, testing, optimization, and scaling. Three months provides sufficient data and operational runway to produce meaningful business insights and measurable outcomes." }
];

const DEFAULT_PORTFOLIO = [
  {
    id: "crumb-co-bakery-ecosystem",
    slug: "crumb-co-bakery-ecosystem",
    name: "Crumb & Co. — Artisanal Bakery Brand Kit, Box Builder & Bakehouse ERP",
    client: "Crumb & Co. Bakery",
    category: "Branding",
    industry: "F&B",
    market: "Jakarta & Singapore",
    year: "2026",
    timeline: "6 Weeks",
    liveUrl: "https://crumbandco.id",
    description: "Joyful cobalt-and-oatmeal boulangerie identity, stamped kraft packaging, warm Box of 6 direct pre-order WebApp, and central kitchen oven ERP.",
    imageUrl: "/showcase/v5/crumb-brandkit.webp",
    objectives: "Eliminate 30% GrabFood/GoFood commission fees by converting delivery-app customers into direct Box of 6 pre-order buyers while slashing 14.5% daily unsold pastry waste.",
    creativeDirection: "Inspired by retro-modern neighborhood boulangeries—chunky bubbly Fredoka display typography, saturated Cobalt Ink (#1B39A8), warm oatmeal paper surfaces, and joyful tactile packaging without corporate stiffness.",
    deliverables: [
      "Bubbly Display Wordmark, C& Monogram & Stamped Kraft Bag Packaging",
      "Direct 'Build Your Box of 6' Bakery WebApp (QRIS & Stripe)",
      "Central Kitchen Oven Batch & 48h Dough Forecast ERP",
      "4-Slide Instagram Carousel Series & Morning Pastry Photography",
      "WhatsApp 6:45 AM Morning Club Automation (6,840 VIPs)"
    ],
    techStack: ["Brand Identity", "Next.js 15", "Bakehouse ERP", "QRIS / Stripe", "WhatsApp Cloud API"],
    impactMetrics: [
      { value: "+194%", label: "Direct Online Revenue" },
      { value: "3.8x", label: "Repeat Order Rate" },
      { value: "+42%", label: "Net Margin Per Box" },
      { value: "2.1%", label: "Daily Unsold Waste" }
    ],
    results: [
      "Shifted direct online order share from 26% to 74% within 90 days",
      "Recaptured Rp 74,000 net profit per Box of 6 over delivery apps",
      "Pre-sold 94% of morning 7:30 AM croissant batches before opening"
    ],
    mediaUrls: CRUMB_EXHIBITS.map((e) => e.url),
    visualExhibits: CRUMB_EXHIBITS,
    carouselSlides: CRUMB_CAROUSEL,
    featured: true,
    status: "Published"
  },
  {
    id: "velapay-luminous-fintech-platform",
    slug: "velapay-luminous-fintech-platform",
    name: "velapay✦ — Dark Luminous Brand, 4-Panel Mobile UI & Treasury OS",
    client: "velapay✦ Technologies",
    category: "Websites",
    industry: "Lifestyle",
    market: "Singapore & Indonesia",
    year: "2026",
    timeline: "8 Weeks",
    liveUrl: "https://velapay.io",
    description: "Obsidian, ultraviolet & ice-cyan fintech identity, anodized metal corporate cards, 4-panel dark-mode mobile experience, and interactive FX savings funnel.",
    imageUrl: "/showcase/v5/vela-website.webp",
    objectives: "Reposition a Series-A cross-border treasury startup away from generic banking templates to win high-trust enterprise CFO demos across Singapore and Jakarta.",
    creativeDirection: "Luminous dark-mode precision—deep obsidian canvases, vertical ice-blue light beams, electric ultraviolet card gradients, geometric lowercase Plus Jakarta Sans, and floating glassmorphic pill navigation.",
    deliverables: [
      "Lowercase Geometric Wordmark, Sparkle Icon & Corporate Metal Card System",
      "4-Panel Dark-Mode Mobile UI & Cross-Border Treasury OS",
      "Interactive 30-Second SWIFT vs. VelaPay FX Savings Calculator",
      "4-Slide Dark-Mode LinkedIn & Instagram Product Launch Carousel",
      "Enterprise CRM Lead Scoring & Xero / NetSuite Sync Narrative"
    ],
    techStack: ["Brand System", "Next.js 15", "Interactive FX Calculator", "Mobile UI Design", "LinkedIn ABM"],
    impactMetrics: [
      { value: "+284%", label: "Qualified CFO Demos" },
      { value: "4.4%", label: "Calculator Conversion" },
      { value: "-51%", label: "Cost Per Enterprise SQL" },
      { value: "S$ 48.2M", label: "Monthly TPV Onboarded" }
    ],
    results: [
      "Quadrupled landing page demo conversion rate from 0.9% to 4.4%",
      "Cut cost per qualified enterprise CFO demo by 51% across SG & JKT",
      "Supported S$ 48.2M in active monthly cross-border settlement volume"
    ],
    mediaUrls: VELA_EXHIBITS.map((e) => e.url),
    visualExhibits: VELA_EXHIBITS,
    carouselSlides: VELA_CAROUSEL,
    featured: true,
    status: "Published"
  },
  {
    id: "kor-athletics-kinetic-drop-system",
    slug: "kor-athletics-kinetic-drop-system",
    name: "KŌR® Athletics — Kinetic Campaign Identity, DTC Drop Store & Run Club Engine",
    client: "KŌR® Athletics",
    category: "Creator Campaigns",
    industry: "Lifestyle",
    market: "Singapore, Jakarta & Tokyo",
    year: "2026",
    timeline: "6 Weeks",
    liveUrl: "https://korathletics.com",
    description: "High-velocity condensed italic brand identity, shutter-drag 5AM run photography, full-bleed DTC drop storefront, and 30-pacer whitelisted launch system.",
    imageUrl: "/showcase/v5/kor-brandkit.webp",
    objectives: "Break past a S$ 76K drop ceiling by forging an unmistakable athletic identity and community-led SMS drop engine capable of selling out technical running gear at full price.",
    creativeDirection: "Kinetic forward-leaning velocity—heavy Barlow Condensed Italic uppercase headlines, signal burnt-orange (#E04F16) against asphalt charcoal, and raw motion-blurred 5AM running photography.",
    deliverables: [
      "Kinetic Wordmark, Reflective Garment Graphics & Ripstop Packaging",
      "Full-Bleed Drop 04 DTC Storefront & Gated SMS Early Access",
      "4-Slide Motion-Blur Instagram Campaign Carousel ('5AM Pace')",
      "30-Pacer Seeding Program & Whitelisted Meta Partnership Ads",
      "Multi-Hub SG / JKT / TYO Drop Velocity & Stock ERP"
    ],
    techStack: ["Kinetic Branding", "Shopify Plus / Next.js", "Meta Whitelisting", "SMS Drop Engine", "Inventory ERP"],
    impactMetrics: [
      { value: "S$ 312K", label: "Week-1 Drop Sales" },
      { value: "5.2x", label: "Creator Ad ROAS" },
      { value: "9,400", label: "SMS Drop Waitlist" },
      { value: "97%", label: "Flagship Shell Sell-Out" }
    ],
    results: [
      "Grew Drop 04 first-week sales by +310% (S$ 76K → S$ 312K)",
      "Sold 62% of total drop inventory within the first 60-minute SMS window",
      "Reduced customer acquisition cost by 39% via whitelisted pacer reels"
    ],
    mediaUrls: KOR_EXHIBITS.map((e) => e.url),
    visualExhibits: KOR_EXHIBITS,
    carouselSlides: KOR_CAROUSEL,
    featured: true,
    status: "Published"
  },
  {
    id: "atelier-mono-architectural-hospitality",
    slug: "atelier-mono-architectural-hospitality",
    name: "Atelier Mono — Quiet Luxury Identity, Monograph Web & Direct Hospitality ERP",
    client: "Atelier Mono Sanctuary",
    category: "Websites",
    industry: "Hospitality",
    market: "Ubud, Bali & Singapore",
    year: "2026",
    timeline: "6 Weeks",
    liveUrl: "https://ateliermono.com",
    description: "Oxblood, warm greige & pearl-cotton architectural hospitality identity, 50/50 split editorial direct-booking site, and OTA margin recovery ERP.",
    imageUrl: "/showcase/v5/mono-website.webp",
    objectives: "Reclaim 45% of room revenue lost to Booking.com and Airbnb by creating a monograph-grade direct booking experience worthy of S$ 640+/night architectural pavilions.",
    creativeDirection: "Restrained architectural stillness—deep oxblood burgundy (#4A0E17), warm greige taupe (#C7BFB3), matte charcoal, Cormorant Garamond editorial serif, and 600gsm blind-debossed cotton stationery.",
    deliverables: [
      "Oxblood & Greige Identity, Blind-Debossed Stationery & Room Monograph",
      "50/50 Editorial Next.js Direct-Booking Storefront (0.42s LCP)",
      "4-Slide Quiet-Luxury Instagram Monograph Carousel",
      "Direct Hospitality & OTA Margin Ledger ERP",
      "Private WhatsApp House Concierge & Repeat VIP Portal"
    ],
    techStack: ["Editorial Branding", "Next.js 15", "Direct PMS Sync", "WhatsApp Concierge", "Google & Meta CAPI"],
    impactMetrics: [
      { value: "+224%", label: "Direct Booking Revenue" },
      { value: "64%", label: "Direct Booking Share" },
      { value: "S$ 16.4K", label: "Monthly OTA Fee Saved" },
      { value: "0.42s", label: "Checkout Load Speed" }
    ],
    results: [
      "Lifted direct booking share from 19% to 64% within 90 days",
      "Recaptured S$ 16,400/month in margin previously paid to OTAs",
      "Tripled mobile booking conversion rate from 1.1% to 3.9%"
    ],
    mediaUrls: MONO_EXHIBITS.map((e) => e.url),
    visualExhibits: MONO_EXHIBITS,
    carouselSlides: MONO_CAROUSEL,
    featured: true,
    status: "Published"
  }
];


const DEFAULT_TESTIMONIALS = [
  {
    id: "review-1",
    businessName: "Aesthetic Clinic",
    industry: "Beauty",
    founderName: "Dr. Evelyn Goh",
    rating: 5,
    review: "NOVAERA helped us completely rethink our customer acquisition strategy. Within 90 days we generated more qualified leads than the previous six months combined.",
    videoUrl: "",
    thumbnailUrl: "",
    approved: true,
    featured: true,
    status: "Published"
  },
  {
    id: "review-2",
    businessName: "Restaurant Group",
    industry: "F&B",
    founderName: "Benjamin Lim",
    rating: 5,
    review: "NOVAERA didn't just create content. They built a complete growth system around our business.",
    videoUrl: "",
    thumbnailUrl: "",
    approved: true,
    featured: true,
    status: "Published"
  },
  {
    id: "review-3",
    businessName: "Hospitality Brand",
    industry: "Hospitality",
    founderName: "Marcus Thorne",
    rating: 5,
    review: "Finally an agency that understands business growth beyond social media. Their headless booking platform works perfectly.",
    videoUrl: "",
    thumbnailUrl: "",
    approved: true,
    featured: true,
    status: "Published"
  },
  {
    id: "review-4",
    businessName: "Wellness Retail",
    industry: "Beauty",
    founderName: "Serene Peck",
    rating: 5,
    review: "The automation workflows they set up saved our operations team over 15 hours every single week. Highly recommended operating partner.",
    videoUrl: "",
    thumbnailUrl: "",
    approved: true,
    featured: true,
    status: "Published"
  },
  {
    id: "review-5",
    businessName: "Premium F&B Bar",
    industry: "F&B",
    founderName: "David Kang",
    rating: 5,
    review: "Vibrant content production combined with smart ad routing got our preview nights fully booked within 9 minutes of portal release.",
    videoUrl: "",
    thumbnailUrl: "",
    approved: true,
    featured: true,
    status: "Published"
  },
  {
    id: "review-6",
    businessName: "Lifestyle Boutique",
    industry: "Lifestyle",
    founderName: "Clara Tan",
    rating: 5,
    review: "They mapped our custom digital funnel and pixel configurations within 2 weeks. The acquisition volume has been exceptionally steady.",
    videoUrl: "",
    thumbnailUrl: "",
    approved: true,
    featured: true,
    status: "Published"
  }
];

const DEFAULT_HOMEPAGE_CONFIG = {
  heroHeadline: "",
  heroCopy: "We help businesses generate more visibility, more leads, and more revenue through content, advertising, and digital growth systems.",
  ctaText1: "BOOK AN AUDIT CALL",
  ctaText2: "EXPLORE GROWTH BLUEPRINTS",
  featuredMetrics: [
    { value: "3.8X", label: "AVERAGE ACQUISITION ROAS" },
    { value: "+245%", label: "ORGANIC BRAND VISIBILITY" },
    { value: "15hr+", label: "ADMIN EFFICIENCY MUTATIONS/WK" }
  ],
  partnerLogos: ["AURA Bistro", "DERMO SENS", "THE HAVEN APARTMENTS", "Lume Retail"],
  finalCtaHeadline: "Ready to Upgrade Your Revenue Engine?",
  finalCtaCopy: "Book a growth consultation. Let's spend 15 minutes mapping system leaks in your client capture pipelines."
};

const DEFAULT_SERVICES = [
  {
    id: "pillar-01",
    label: "Growth Pillar 01",
    headline: "Brand Visibility",
    description: "Content systems designed to position your business as the obvious choice in your market.",
    services: [
      "Social Media Management", "Short Form Content", "Photography", "Videography", 
      "Motion Graphics", "Founder Branding", "Creative Direction", "Content Planning", 
      "Authority Content", "Brand Positioning", "Visual Identity Systems", "Content Repurposing", 
      "UGC Systems", "Influencer Campaigns", "Community Growth", "Google Business Optimization"
    ],
    deliverables: [
      "Consistent Brand Presence", "Authority Building", "Audience Growth", 
      "Trust Creation", "Organic Reach Expansion"
    ],
    coreCapabilities: [
      "Content Systems", "Production Planning", "Monthly Content Calendar", 
      "Brand Messaging", "Multi-platform Distribution", "Reporting Dashboard"
    ],
    status: "Published"
  },
  {
    id: "pillar-02",
    label: "Growth Pillar 02",
    headline: "Customer Acquisition",
    description: "Infrastructure designed to convert attention into qualified leads and measurable revenue.",
    services: [
      "Meta Advertising", "Lead Generation Systems", "Performance Marketing", "Retargeting Campaigns", 
      "Conversion Tracking", "Pixel Setup", "Campaign Management", "Sales Funnels", 
      "Lead Qualification", "CRM Integration", "Conversion Optimization", "Landing Page Optimization", 
      "Marketing Automation", "Email Marketing", "WhatsApp Automation"
    ],
    deliverables: [
      "Lead Generation", "Pipeline Growth", "Revenue Expansion", 
      "Customer Acquisition", "Marketing Efficiency"
    ],
    coreCapabilities: [
      "Meta Ads", "Lead Funnels", "CRM Integration", 
      "Tracking Infrastructure", "Retargeting Systems", "Campaign Reporting"
    ],
    status: "Published"
  },
  {
    id: "pillar-03",
    label: "Growth Pillar 03",
    headline: "Creator & Influencer Systems",
    description: "Leverage trusted creators and industry influencers to accelerate brand awareness, social proof, and customer acquisition. NOVAERA manages campaign strategy, creator sourcing, execution oversight, and performance reporting through our regional creator network.",
    services: [
      "KOL Campaign Management", "Influencer Partnerships", "Product Seeding Campaigns", "Creator UGC Campaigns", 
      "Brand Awareness Campaigns", "Launch Campaigns", "Social Proof Campaigns", "Event Influencer Coverage", 
      "Hospitality Influencer Campaigns", "Restaurant Influencer Campaigns", "Beauty Creator Campaigns", "Lifestyle Creator Campaigns", 
      "Multi-City Influencer Campaigns", "Singapore Influencer Campaigns", "Indonesia Influencer Campaigns", "Cross-Border Campaigns"
    ],
    deliverables: [
      "Brand Awareness", "Audience Growth", "Trust Building", "Social Proof", 
      "Lead Generation", "Customer Acquisition", "Launch Amplification", "Market Penetration"
    ],
    coreCapabilities: [
      "KOL Campaigns", "Creator Sourcing", "Performance UGC", 
      "Regional Network", "Execution Oversight", "Campaign Reporting"
    ],
    status: "Published"
  },
  {
    id: "pillar-04",
    label: "Growth Pillar 04",
    headline: "Digital Infrastructure",
    description: "The technology layer that allows businesses to scale without operational chaos.",
    services: [
      "Website Development", "Landing Page Development", "Business Website Systems", "Lead Funnel Systems", 
      "CRM Systems", "Client Portals", "Automation Systems", "Internal Dashboards", 
      "Custom Web Applications", "Database Systems", "AI Workflows", "Reporting Systems", 
      "Appointment Systems", "Sales Systems", "Operational Automation"
    ],
    deliverables: [
      "Scalability", "Operational Efficiency", "Data Visibility", 
      "Business Automation", "Systemization"
    ],
    coreCapabilities: [
      "Website Systems", "CRM Infrastructure", "Automation Workflows", 
      "Custom Dashboards", "AI Integration", "Business Process Automation"
    ],
    status: "Published"
  }
];

const DEFAULT_PACKAGES = [
  {
    id: "nova-start",
    name: "NOVA START",
    tagline: "Consistent Digital Presence",
    priceRange: "Rp 19.000.000 / month",
    priceIDR: 19000000,
    bestFor: "Businesses building a consistent digital presence.",
    includedSystems: [
      "1 social media platform",
      "8 posts / month",
      "2 short-form videos / month",
      "Monthly content strategy",
      "Basic community management",
      "Monthly performance report",
      "Profile optimization",
      "Monthly strategy review"
    ],
    executionScope: [
      "Minimum 3 Months", "Bonus: Profile Optimization Included", "Monthly Reporting"
    ],
    cta: "Start with NOVA START",
    featured: false,
    status: "Published"
  },
  {
    id: "nova-grow",
    name: "NOVA GROW",
    tagline: "Visibility & Customer Acquisition",
    priceRange: "Rp 35.000.000 / month",
    priceIDR: 35000000,
    bestFor: "Businesses ready to grow visibility and customer acquisition.",
    includedSystems: [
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
    executionScope: [
      "Minimum 3 Months", "Bonus: Website Audit Included", "Monthly Strategy Meeting"
    ],
    cta: "Start with NOVA GROW",
    featured: true,
    status: "Published"
  },
  {
    id: "nova-performance",
    name: "NOVA PERFORMANCE",
    tagline: "Integrated Content & Acquisition",
    priceRange: "Rp 56.000.000 / month",
    priceIDR: 56000000,
    bestFor: "Established businesses that want content and acquisition managed together.",
    includedSystems: [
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
    executionScope: [
      "Minimum 3 Months", "Bonus: Tracking Review Included", "Ad Spend Billed Directly"
    ],
    cta: "Start with NOVA PERFORMANCE",
    featured: false,
    status: "Published"
  }
];

const DEFAULT_INFRA_PROJECTS = [
  {
    id: "landing-system",
    name: "Landing Page",
    price: "From Rp 18.500.000",
    description: "1 conversion-focused landing page with responsive design, forms, and analytics.",
    status: "Published"
  },
  {
    id: "business-website-system",
    name: "Business Website",
    price: "From Rp 39.000.000",
    description: "Up to 5–8 core pages, custom responsive design, CMS, SEO setup, and analytics.",
    status: "Published"
  },
  {
    id: "ecommerce-website-system",
    name: "Ecommerce Website",
    price: "From Rp 59.000.000",
    description: "Shopify / ecommerce store setup, custom storefront, product templates, and checkout.",
    status: "Published"
  },
  {
    id: "website-maintenance-system",
    name: "Website Maintenance",
    price: "From Rp 1.500.000 / mo",
    description: "Technical checks, minor content updates, bug fixes, and monitoring.",
    status: "Published"
  }
];

const DEFAULT_ADDONS = [
  { id: "addon-1", name: "Founder Personal Branding Systems", status: "Published" },
  { id: "addon-2", name: "AI Avatar Systems", status: "Published" },
  { id: "addon-3", name: "AI Creative Production", status: "Published" },
  { id: "addon-4", name: "Google Maps Optimization", status: "Published" },
  { id: "addon-5", name: "Lead Automation", status: "Published" },
  { id: "addon-6", name: "Recruitment Campaigns", status: "Published" },
  { id: "addon-7", name: "Franchise Expansion Systems", status: "Published" },
  { id: "addon-8", name: "Sales Enablement Systems", status: "Published" },
  { id: "addon-9", name: "CRM Optimization", status: "Published" },
  { id: "addon-10", name: "Customer Retention Systems", status: "Published" }
];

const DEFAULT_LEADS: any[] = [];
const DEFAULT_AUDITS: any[] = [];
const DEFAULT_CLIENTS: any[] = [];
const DEFAULT_PROJECTS: any[] = [];
const DEFAULT_FINANCE = {
  mrr: 0,
  projectRevenue: 0,
  annualTarget: 0,
  invoices: [] as any[],
  expenses: [] as any[]
};
const DEFAULT_ONBOARDING_SUBMISSIONS: OnboardingSubmission[] = [];

// STORAGE ADAPTER CLASS (SSR SAFE)
class LocalStoreAdapter {
  private isBrowser: boolean;

  constructor() {
    this.isBrowser = typeof window !== "undefined";
    if (this.isBrowser) {
      this.purgeMockData();
    }
    if (this.isBrowser && supabase) {
      this.syncFromSupabase();
    }
  }

  private purgeMockData() {
    if (!this.isBrowser) return;
    const purged = localStorage.getItem("novaera_mock_purged_v2");
    if (!purged) {
      const keysToPurge = [
        "novaera_leads",
        "novaera_audits",
        "novaera_clients",
        "novaera_projects",
        "novaera_finance",
        "novaera_onboarding_submissions",
        "novaera_kol_campaigns",
        "novaera_kol_creators",
        "novaera_sim_user"
      ];
      keysToPurge.forEach((k) => localStorage.removeItem(k));
      localStorage.setItem("novaera_mock_purged_v2", "true");
    }
  }

  private async syncFromSupabase() {
    try {
      // 1. Leads
      const { data: leads, error: leadsErr } = await supabase!.from("leads").select("*");
      if (!leadsErr && leads) {
        const mappedLeads = leads.map((l: any) => ({
          ...l,
          servicesInterested: l.services_interested || []
        }));
        this.set("leads", mappedLeads);
      }

      // 2. Audits
      const { data: audits, error: auditsErr } = await supabase!.from("audits").select("*");
      if (!auditsErr && audits) {
        const mappedAudits = audits.map((a: any) => ({
          ...a,
          leadId: a.lead_id,
          businessName: a.business_name,
          clientName: a.client_name,
          visibilityScore: a.visibility_score,
          acquisitionScore: a.acquisition_score,
          infrastructureScore: a.infrastructure_score,
          overallScore: a.overall_score,
          primaryOpportunity: a.primary_opportunity,
          dateLabel: a.date_label,
          timeSlot: a.time_slot
        }));
        this.set("audits", mappedAudits);
      }

      // 3. Clients
      const { data: clients, error: clientsErr } = await supabase!.from("clients").select("*");
      if (!clientsErr && clients) {
        const mappedClients = clients.map((c: any) => ({
          ...c,
          contactName: c.contact_name,
          packageType: c.package_type,
          billingFrequency: c.billing_frequency,
          retainerAmount: Number(c.retainer_amount),
          startDate: c.start_date,
          activeProjectsCount: c.active_projects_count,
          contractUrl: c.contract_url,
          currentPhase: c.current_phase || "Month 1: Foundation",
          contractEndDate: c.contract_end_date || "",
          renewalDate: c.renewal_date || "",
          mrr: Number(c.mrr || c.retainer_amount || 0),
          healthScore: Number(c.health_score || 100),
          kpiProgress: c.kpi_progress || "0%"
        }));
        this.set("clients", mappedClients);
      }

      // 4. Projects
      const { data: projects, error: projectsErr } = await supabase!.from("projects").select("*");
      if (!projectsErr && projects) {
        const mappedProjects = projects.map((p: any) => ({
          ...p,
          clientId: p.client_id,
          clientName: p.client_name,
          teamAssigned: p.team_assigned || [],
          tasks: p.tasks || [],
          assets: p.assets || []
        }));
        this.set("projects", mappedProjects);
      }

      // 5. Finance invoices & expenses
      const { data: invoices, error: invErr } = await supabase!.from("invoices").select("*");
      const { data: expenses, error: expErr } = await supabase!.from("expenses").select("*");
      
      if (!invErr && !expErr && invoices && expenses) {
        const finance = this.getFinanceData();
        this.set("finance", {
          mrr: finance.mrr || 0,
          projectRevenue: finance.projectRevenue || 0,
          annualTarget: finance.annualTarget || 0,
          invoices: invoices.map((i: any) => ({
            id: i.id,
            invoiceNumber: i.invoice_number || i.invoiceNumber || i.id,
            client: i.client,
            clientEmail: i.client_email || i.clientEmail || "",
            clientCompany: i.client_company || i.clientCompany || "",
            clientAddress: i.client_address || i.clientAddress || "",
            amount: Number(i.amount),
            date: i.date,
            dueDate: i.due_date || i.dueDate || "",
            status: i.status,
            type: i.type,
            currency: i.currency || "SGD",
            items: i.items || [],
            notes: i.notes || "",
            showPaymentDetails: i.show_payment_details !== undefined ? i.show_payment_details : (i.showPaymentDetails !== undefined ? i.showPaymentDetails : true),
            paymentDetails: i.payment_details || i.paymentDetails || { ...DEFAULT_INVOICE_PAYMENT_DETAILS }
          })),
          expenses: expenses.map((e: any) => ({
            id: e.id,
            category: e.category,
            amount: Number(e.amount),
            merchant: e.merchant,
            date: e.date
          }))
        });
      }

      // 6. CMS Blogs
      const { data: blogs, error: blogErr } = await supabase!.from("cms_blogs").select("*");
      if (!blogErr && blogs) {
        this.set("cms_blogs", blogs);
      }

      // 7. CMS Cases
      const { data: cases, error: caseErr } = await supabase!.from("cms_cases").select("*");
      if (!caseErr && cases) {
        this.set("cms_cases", cases.map((c: any) => ({
          ...c,
          metricLabel: c.metricLabel || c.metric_label || "",
          imageUrl: c.imageUrl || c.image_url || "",
          systemBuilt: c.systemBuilt || c.system_built || { visibility: [], acquisition: [], infrastructure: [] },
          results: c.results || []
        })));
      }

      // 8. CMS FAQs
      const { data: faqs, error: faqErr } = await supabase!.from("cms_faqs").select("*");
      if (!faqErr && faqs) {
        this.set("cms_faqs", faqs);
      }

      // 9. CMS Portfolio
      const { data: portfolio, error: portErr } = await supabase!.from("cms_portfolio").select("*");
      if (!portErr && portfolio) {
        this.set("cms_portfolio", portfolio.map((p: any) => ({
          ...p,
          mediaUrls: p.mediaUrls || p.media_urls || [],
          deliverables: p.deliverables || [],
          results: p.results || []
        })));
      }

      // 10. CMS Testimonials
      const { data: testimonials, error: testErr } = await supabase!.from("cms_testimonials").select("*");
      if (!testErr && testimonials) {
        this.set("cms_testimonials", testimonials.map((t: any) => ({
          ...t,
          founderName: t.founderName || t.founder_name || "",
          businessName: t.businessName || t.business_name || "",
          videoUrl: t.videoUrl || t.video_url || "",
          thumbnailUrl: t.thumbnailUrl || t.thumbnail_url || ""
        })));
      }

      // 11. CMS Homepage Config
      const { data: homepageData, error: homeErr } = await supabase!.from("cms_homepage").select("*").maybeSingle();
      if (!homeErr && homepageData) {
        this.set("cms_homepage", {
          heroHeadline: homepageData.hero_headline || homepageData.heroHeadline,
          heroCopy: homepageData.hero_copy || homepageData.heroCopy,
          ctaText1: homepageData.cta_text_1 || homepageData.ctaText1,
          ctaText2: homepageData.cta_text_2 || homepageData.ctaText2,
          featuredMetrics: homepageData.featured_metrics || homepageData.featuredMetrics,
          partnerLogos: homepageData.partner_logos || homepageData.partnerLogos,
          finalCtaHeadline: homepageData.final_cta_headline || homepageData.finalCtaHeadline,
          finalCtaCopy: homepageData.final_cta_copy || homepageData.finalCtaCopy
        });
      }

      // 12. CMS Services
      const { data: services, error: servErr } = await supabase!.from("cms_services").select("*");
      if (!servErr && services) {
        this.set("cms_services", services.map((s: any) => ({
          ...s,
          services: s.services || [],
          deliverables: s.deliverables || [],
          coreCapabilities: s.coreCapabilities || s.core_capabilities || []
        })));
      }

      // 13. CMS Packages
      const { data: packages, error: packErr } = await supabase!.from("cms_packages").select("*");
      if (!packErr && packages) {
        this.set("cms_packages", packages.map((p: any) => ({
          ...p,
          priceRange: p.priceRange || p.price_range || "",
          includedSystems: p.includedSystems || p.included_systems || [],
          executionScope: p.executionScope || p.execution_scope || [],
          featured: p.featured === true
        })));
      }

      // 14. CMS Infra Projects
      const { data: infra, error: infraErr } = await supabase!.from("cms_infra_projects").select("*");
      if (!infraErr && infra) {
        this.set("cms_infra_projects", infra);
      }

      // 15. CMS Addons
      const { data: addons, error: addonsErr } = await supabase!.from("cms_addons").select("*");
      if (!addonsErr && addons) {
        this.set("cms_addons", addons);
      }

      // Dispatch event to notify UI to re-render from localStorage
      window.dispatchEvent(new Event("db_synced"));
    } catch (err) {
      console.error("[NOVAERA DB] Error during background Supabase sync:", err);
    }
  }

  private get<T>(key: string, defaultValue: T): T {
    if (!this.isBrowser) return defaultValue;
    const stored = localStorage.getItem(`novaera_${key}`);
    if (!stored) {
      this.set(key, defaultValue);
      return defaultValue;
    }
    try {
      return JSON.parse(stored);
    } catch {
      return defaultValue;
    }
  }

  private set<T>(key: string, value: T): void {
    if (!this.isBrowser) return;
    localStorage.setItem(`novaera_${key}`, JSON.stringify(value));
    try {
      window.dispatchEvent(new Event("db_synced"));
    } catch {}
  }

  // LEADS
  getLeads() {
    return this.get<any[]>("leads", DEFAULT_LEADS);
  }
  saveLead(lead: any) {
    const leads = this.getLeads();
    const newLead = {
      id: lead.id || `lead-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      status: "New Lead",
      notes: "",
      assignedTo: "",
      ...lead
    };
    leads.unshift(newLead);
    this.set("leads", leads);

    if (supabase) {
      const dbPayload = {
        id: newLead.id,
        name: newLead.name,
        email: newLead.email,
        phone: newLead.phone || "",
        company: newLead.company || "",
        industry: newLead.industry || "Other",
        revenue: newLead.revenue || "Not Provided",
        budget: newLead.budget || "Not Provided",
        services_interested: newLead.servicesInterested || [],
        message: newLead.message || "",
        lead_source: newLead.leadSource || "Manual Entry",
        utm_source: newLead.utmSource || "",
        utm_medium: newLead.utmMedium || "",
        utm_campaign: newLead.utmCampaign || "",
        referral_source: newLead.referralSource || "",
        status: newLead.status || "New Lead",
        notes: newLead.notes || "",
        assigned_to: newLead.assignedTo || "",
        created_at: newLead.createdAt || new Date().toISOString()
      };
      supabase.from("leads").upsert([dbPayload]).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase lead upsert error:", error);
      });
    }

    return newLead;
  }
  updateLead(id: string, updates: any) {
    const leads = this.getLeads();
    const updated = leads.map(l => (l.id === id ? { ...l, ...updates } : l));
    this.set("leads", updated);
    const match = updated.find(l => l.id === id);

    if (supabase && match) {
      const dbPayload: any = {};
      if (updates.name !== undefined) dbPayload.name = updates.name;
      if (updates.email !== undefined) dbPayload.email = updates.email;
      if (updates.phone !== undefined) dbPayload.phone = updates.phone;
      if (updates.company !== undefined) dbPayload.company = updates.company;
      if (updates.industry !== undefined) dbPayload.industry = updates.industry;
      if (updates.revenue !== undefined) dbPayload.revenue = updates.revenue;
      if (updates.budget !== undefined) dbPayload.budget = updates.budget;
      if (updates.servicesInterested !== undefined) dbPayload.services_interested = updates.servicesInterested;
      if (updates.message !== undefined) dbPayload.message = updates.message;
      if (updates.leadSource !== undefined) dbPayload.lead_source = updates.leadSource;
      if (updates.utmSource !== undefined) dbPayload.utm_source = updates.utmSource;
      if (updates.utmMedium !== undefined) dbPayload.utm_medium = updates.utmMedium;
      if (updates.utmCampaign !== undefined) dbPayload.utm_campaign = updates.utmCampaign;
      if (updates.referralSource !== undefined) dbPayload.referral_source = updates.referralSource;
      if (updates.status !== undefined) dbPayload.status = updates.status;
      if (updates.notes !== undefined) dbPayload.notes = updates.notes;
      if (updates.assignedTo !== undefined) dbPayload.assigned_to = updates.assignedTo;

      supabase.from("leads").update(dbPayload).eq("id", id).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase lead update error:", error);
      });
    }

    return match;
  }
  deleteLead(id: string) {
    const leads = this.getLeads();
    const filtered = leads.filter(l => l.id !== id);
    this.set("leads", filtered);

    if (supabase) {
      supabase.from("leads").delete().eq("id", id).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase lead delete error:", error);
      });
    }
  }

  // AUDITS
  getAudits() {
    return this.get<any[]>("audits", DEFAULT_AUDITS);
  }
  saveAudit(audit: any) {
    const audits = this.getAudits();
    const newAudit = {
      id: audit.id || `audit-${Math.random().toString(36).substr(2, 9)}`,
      status: "Pending Review",
      ...audit
    };
    audits.unshift(newAudit);
    this.set("audits", audits);

    if (supabase) {
      const dbPayload = {
        id: newAudit.id,
        lead_id: newAudit.leadId || null,
        client_name: newAudit.clientName,
        business_name: newAudit.businessName || "",
        email: newAudit.email,
        phone: newAudit.phone || "",
        industry: newAudit.industry || "Other",
        revenue: newAudit.revenue || "Not Provided",
        bottleneck: newAudit.bottleneck || "",
        visibility_score: newAudit.visibilityScore || 50,
        acquisition_score: newAudit.acquisitionScore || 50,
        infrastructure_score: newAudit.infrastructureScore || 50,
        overall_score: newAudit.overallScore || 50,
        primary_opportunity: newAudit.primaryOpportunity || "",
        recommendations: newAudit.recommendations || "",
        status: newAudit.status,
        date_label: newAudit.dateLabel || "",
        time_slot: newAudit.timeSlot || ""
      };
      supabase.from("audits").upsert([dbPayload]).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase audit upsert error:", error);
      });
    }

    return newAudit;
  }
  updateAudit(id: string, updates: any) {
    const audits = this.getAudits();
    const updated = audits.map(a => (a.id === id ? { ...a, ...updates } : a));
    this.set("audits", updated);
    const match = updated.find(a => a.id === id);

    if (supabase && match) {
      const dbPayload: any = {};
      if (updates.leadId !== undefined) dbPayload.lead_id = updates.leadId;
      if (updates.clientName !== undefined) dbPayload.client_name = updates.clientName;
      if (updates.businessName !== undefined) dbPayload.business_name = updates.businessName;
      if (updates.email !== undefined) dbPayload.email = updates.email;
      if (updates.phone !== undefined) dbPayload.phone = updates.phone;
      if (updates.industry !== undefined) dbPayload.industry = updates.industry;
      if (updates.revenue !== undefined) dbPayload.revenue = updates.revenue;
      if (updates.bottleneck !== undefined) dbPayload.bottleneck = updates.bottleneck;
      if (updates.visibilityScore !== undefined) dbPayload.visibility_score = updates.visibilityScore;
      if (updates.acquisitionScore !== undefined) dbPayload.acquisition_score = updates.acquisitionScore;
      if (updates.infrastructureScore !== undefined) dbPayload.infrastructure_score = updates.infrastructureScore;
      if (updates.overallScore !== undefined) dbPayload.overall_score = updates.overallScore;
      if (updates.primaryOpportunity !== undefined) dbPayload.primary_opportunity = updates.primaryOpportunity;
      if (updates.recommendations !== undefined) dbPayload.recommendations = updates.recommendations;
      if (updates.status !== undefined) dbPayload.status = updates.status;
      if (updates.dateLabel !== undefined) dbPayload.date_label = updates.dateLabel;
      if (updates.timeSlot !== undefined) dbPayload.time_slot = updates.timeSlot;

      supabase.from("audits").update(dbPayload).eq("id", id).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase audit update error:", error);
      });
    }

    return match;
  }

  // CLIENTS
  getClients() {
    this.syncOnboardingClients();
    return this.get<any[]>("clients", DEFAULT_CLIENTS);
  }
  syncOnboardingClients() {
    const submissions = this.get<OnboardingSubmission[]>("onboarding_submissions", DEFAULT_ONBOARDING_SUBMISSIONS);
    if (!submissions || submissions.length === 0) return;

    const clients = this.get<any[]>("clients", DEFAULT_CLIENTS);
    let changed = false;

    submissions.forEach(sub => {
      const clientName = sub.company || sub.clientName || "Unnamed Client";
      const existing = clients.find(c => 
        (c.email && sub.email && c.email.toLowerCase() === sub.email.toLowerCase()) ||
        (c.name && clientName && c.name.toLowerCase() === clientName.toLowerCase()) ||
        c.id === `client-${sub.id}`
      );

      const mappedStatus = (sub.status === "Completed" || (sub as any).status === "Complete") ? "Complete" :
        (sub.status === "In Production" || (sub as any).status === "On Progress") ? "On Progress" : "Negotiate";

      if (!existing) {
        const newClient = {
          id: `client-${sub.id}`,
          name: clientName,
          contactName: sub.clientName || clientName,
          email: sub.email || "",
          phone: sub.phone || "",
          status: mappedStatus,
          packageType: sub.service || "Website Development",
          billingFrequency: "Project Scope",
          retainerAmount: 0,
          mrr: 0,
          startDate: sub.createdAt ? new Date(sub.createdAt).toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
          currentPhase: "Onboarding Intake",
          healthScore: 100,
          kpiProgress: `Service: ${sub.service || "Website Development"}`,
          notes: `Service Need: ${sub.service || "Website Development"}. Onboarding Brief ID: ${sub.id}.`
        };
        clients.push(newClient);
        changed = true;

        if (supabase) {
          const dbPayload = {
            id: newClient.id,
            name: newClient.name,
            contact_name: newClient.contactName,
            email: newClient.email,
            phone: newClient.phone || "",
            status: newClient.status,
            package_type: newClient.packageType,
            billing_frequency: newClient.billingFrequency,
            retainer_amount: 0,
            start_date: newClient.startDate,
            active_projects_count: 0,
            notes: newClient.notes,
            current_phase: newClient.currentPhase,
            health_score: 100,
            kpi_progress: newClient.kpiProgress
          };
          supabase.from("clients").upsert([dbPayload]).then(({ error }) => {
            if (error) console.error("[NOVAERA DB] Supabase client auto-sync upsert error:", error);
          });
        }
      }
    });

    if (changed) {
      this.set("clients", clients);
    }
  }
  saveClient(client: any) {
    const clients = this.getClients();
    const newClient = {
      id: client.id || `client-${Math.random().toString(36).substr(2, 9)}`,
      activeProjectsCount: 0,
      currentPhase: client.currentPhase || "Month 1: Foundation",
      contractEndDate: client.contractEndDate || "",
      renewalDate: client.renewalDate || "",
      mrr: client.mrr || client.retainerAmount || 0,
      healthScore: client.healthScore || 100,
      kpiProgress: client.kpiProgress || "0%",
      ...client
    };
    clients.push(newClient);
    this.set("clients", clients);

    if (supabase) {
      const dbPayload = {
        id: newClient.id,
        name: newClient.name,
        contact_name: newClient.contactName,
        email: newClient.email,
        phone: newClient.phone || "",
        status: newClient.status || "Active",
        package_type: newClient.packageType || "",
        billing_frequency: newClient.billingFrequency || "Monthly Retainer",
        retainer_amount: newClient.retainerAmount || 0,
        start_date: newClient.startDate || new Date().toISOString().split('T')[0],
        active_projects_count: newClient.activeProjectsCount,
        contract_url: newClient.contractUrl || "",
        notes: newClient.notes || "",
        current_phase: newClient.currentPhase,
        contract_end_date: newClient.contractEndDate,
        renewal_date: newClient.renewalDate,
        mrr: newClient.mrr,
        health_score: newClient.healthScore,
        kpi_progress: newClient.kpiProgress
      };
      supabase.from("clients").upsert([dbPayload]).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase client upsert error:", error);
      });
    }

    return newClient;
  }
  updateClient(id: string, updates: any) {
    const clients = this.getClients();
    const updated = clients.map(c => (c.id === id ? { ...c, ...updates } : c));
    this.set("clients", updated);
    const match = updated.find(c => c.id === id);

    if (supabase && match) {
      const dbPayload: any = {};
      if (updates.name !== undefined) dbPayload.name = updates.name;
      if (updates.contactName !== undefined) dbPayload.contact_name = updates.contactName;
      if (updates.email !== undefined) dbPayload.email = updates.email;
      if (updates.phone !== undefined) dbPayload.phone = updates.phone;
      if (updates.status !== undefined) dbPayload.status = updates.status;
      if (updates.packageType !== undefined) dbPayload.package_type = updates.packageType;
      if (updates.billingFrequency !== undefined) dbPayload.billing_frequency = updates.billingFrequency;
      if (updates.retainerAmount !== undefined) dbPayload.retainer_amount = updates.retainerAmount;
      if (updates.startDate !== undefined) dbPayload.start_date = updates.startDate;
      if (updates.activeProjectsCount !== undefined) dbPayload.active_projects_count = updates.activeProjectsCount;
      if (updates.contractUrl !== undefined) dbPayload.contract_url = updates.contractUrl;
      if (updates.notes !== undefined) dbPayload.notes = updates.notes;
      if (updates.currentPhase !== undefined) dbPayload.current_phase = updates.currentPhase;
      if (updates.contractEndDate !== undefined) dbPayload.contract_end_date = updates.contractEndDate;
      if (updates.renewalDate !== undefined) dbPayload.renewal_date = updates.renewalDate;
      if (updates.mrr !== undefined) dbPayload.mrr = updates.mrr;
      if (updates.healthScore !== undefined) dbPayload.health_score = updates.healthScore;
      if (updates.kpiProgress !== undefined) dbPayload.kpi_progress = updates.kpiProgress;

      supabase.from("clients").update(dbPayload).eq("id", id).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase client update error:", error);
      });
    }

    return match;
  }

  // PROJECTS
  getProjects() {
    return this.get<any[]>("projects", DEFAULT_PROJECTS);
  }
  saveProject(project: any) {
    const projects = this.getProjects();
    const newProject = {
      id: project.id || `proj-${Math.random().toString(36).substr(2, 9)}`,
      progress: 0,
      tasks: [],
      assets: [],
      ...project
    };
    projects.push(newProject);
    this.set("projects", projects);

    if (supabase) {
      const dbPayload = {
        id: newProject.id,
        client_id: newProject.clientId,
        client_name: newProject.clientName,
        title: newProject.title,
        status: newProject.status || "In Progress",
        deadline: newProject.deadline || "",
        team_assigned: newProject.teamAssigned || [],
        progress: newProject.progress || 0,
        tasks: newProject.tasks || [],
        assets: newProject.assets || []
      };
      supabase.from("projects").upsert([dbPayload]).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase project upsert error:", error);
      });
    }

    return newProject;
  }
  updateProject(id: string, updates: any) {
    const projects = this.getProjects();
    const updated = projects.map(p => (p.id === id ? { ...p, ...updates } : p));
    this.set("projects", updated);
    const match = updated.find(p => p.id === id);

    if (supabase && match) {
      const dbPayload: any = {};
      if (updates.clientId !== undefined) dbPayload.client_id = updates.clientId;
      if (updates.clientName !== undefined) dbPayload.client_name = updates.clientName;
      if (updates.title !== undefined) dbPayload.title = updates.title;
      if (updates.status !== undefined) dbPayload.status = updates.status;
      if (updates.deadline !== undefined) dbPayload.deadline = updates.deadline;
      if (updates.teamAssigned !== undefined) dbPayload.team_assigned = updates.teamAssigned;
      if (updates.progress !== undefined) dbPayload.progress = updates.progress;
      if (updates.tasks !== undefined) dbPayload.tasks = updates.tasks;
      if (updates.assets !== undefined) dbPayload.assets = updates.assets;

      supabase.from("projects").update(dbPayload).eq("id", id).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase project update error:", error);
      });
    }

    // Bi-directional sync with Client Hub & Onboarding Submissions
    if (match && (updates.status !== undefined || updates.progress !== undefined)) {
      const isComplete = match.status === "Completed" || match.progress === 100;
      const isInProgress = match.status === "In Progress";

      if (isComplete || isInProgress) {
        const targetClientStatus = isComplete ? "Complete" : "On Progress";
        const targetOnboardingStatus = isComplete ? "Complete" : "On Progress";

        // Sync Client Hub
        const clients = this.get<any[]>("clients", DEFAULT_CLIENTS);
        const matchedClient = clients.find(c => 
          c.id === match.clientId || 
          (match.clientName && c.name?.toLowerCase() === match.clientName.toLowerCase())
        );
        if (matchedClient && matchedClient.status !== targetClientStatus) {
          this.updateClient(matchedClient.id, { status: targetClientStatus });
        }

        // Sync Onboarding Submissions
        const submissions = this.getOnboardingSubmissions();
        const matchedSub = submissions.find(s => 
          (s.assignedProject && (s.assignedProject === match.title || s.assignedProject === match.name)) ||
          (match.clientName && (s.company?.toLowerCase() === match.clientName.toLowerCase() || s.clientName?.toLowerCase() === match.clientName.toLowerCase())) ||
          match.clientId === `client-${s.id}`
        );
        if (matchedSub && matchedSub.status !== targetOnboardingStatus) {
          this.updateOnboardingSubmission(matchedSub.id, { status: targetOnboardingStatus });
        }
      }
    }

    return match;
  }
  deleteProject(id: string) {
    const projects = this.getProjects();
    const filtered = projects.filter(p => p.id !== id);
    this.set("projects", filtered);

    if (supabase) {
      supabase.from("projects").delete().eq("id", id).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase project delete error:", error);
      });
    }
  }

  // FINANCE
  getFinanceData() {
    return this.get<any>("finance", DEFAULT_FINANCE);
  }
  getInvoiceById(id: string) {
    const fin = this.getFinanceData();
    return fin.invoices?.find((i: any) => i.id === id || i.invoiceNumber === id) || null;
  }
  saveInvoice(invoice: any) {
    const fin = this.getFinanceData();
    const newInv = {
      id: invoice.id || `inv-${Math.floor(Math.random() * 9000 + 1000)}`,
      invoiceNumber: invoice.invoiceNumber || invoice.id || `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 9000 + 1000)}`,
      status: invoice.status || "Sent",
      currency: invoice.currency || "SGD",
      items: invoice.items || [],
      notes: invoice.notes || "",
      showPaymentDetails: invoice.showPaymentDetails !== undefined ? invoice.showPaymentDetails : true,
      paymentDetails: invoice.paymentDetails ? { ...invoice.paymentDetails } : { ...DEFAULT_INVOICE_PAYMENT_DETAILS },
      ...invoice
    };
    fin.invoices.unshift(newInv);
    this.set("finance", fin);

    if (supabase) {
      const dbPayload: any = {
        id: newInv.id,
        client: newInv.client,
        amount: newInv.amount,
        date: newInv.date,
        status: newInv.status,
        type: newInv.type
      };
      if (newInv.invoiceNumber) dbPayload.invoice_number = newInv.invoiceNumber;
      if (newInv.clientEmail) dbPayload.client_email = newInv.clientEmail;
      if (newInv.clientCompany) dbPayload.client_company = newInv.clientCompany;
      if (newInv.clientAddress) dbPayload.client_address = newInv.clientAddress;
      if (newInv.dueDate) dbPayload.due_date = newInv.dueDate;
      if (newInv.items) dbPayload.items = newInv.items;
      if (newInv.notes) dbPayload.notes = newInv.notes;
      if (newInv.currency) dbPayload.currency = newInv.currency;
      if (newInv.showPaymentDetails !== undefined) dbPayload.show_payment_details = newInv.showPaymentDetails;
      if (newInv.paymentDetails) dbPayload.payment_details = newInv.paymentDetails;

      supabase.from("invoices").upsert([dbPayload]).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase invoice upsert error:", error);
      });
    }

    return newInv;
  }
  updateInvoice(id: string, updates: any) {
    const fin = this.getFinanceData();
    fin.invoices = (fin.invoices || []).map((inv: any) => (inv.id === id ? { ...inv, ...updates } : inv));
    this.set("finance", fin);
    const match = fin.invoices.find((inv: any) => inv.id === id);

    if (supabase && match) {
      const dbPayload: any = {};
      if (updates.client !== undefined) dbPayload.client = updates.client;
      if (updates.amount !== undefined) dbPayload.amount = updates.amount;
      if (updates.date !== undefined) dbPayload.date = updates.date;
      if (updates.status !== undefined) dbPayload.status = updates.status;
      if (updates.type !== undefined) dbPayload.type = updates.type;
      if (updates.invoiceNumber !== undefined) dbPayload.invoice_number = updates.invoiceNumber;
      if (updates.clientEmail !== undefined) dbPayload.client_email = updates.clientEmail;
      if (updates.clientCompany !== undefined) dbPayload.client_company = updates.clientCompany;
      if (updates.clientAddress !== undefined) dbPayload.client_address = updates.clientAddress;
      if (updates.dueDate !== undefined) dbPayload.due_date = updates.dueDate;
      if (updates.items !== undefined) dbPayload.items = updates.items;
      if (updates.notes !== undefined) dbPayload.notes = updates.notes;
      if (updates.currency !== undefined) dbPayload.currency = updates.currency;
      if (updates.showPaymentDetails !== undefined) dbPayload.show_payment_details = updates.showPaymentDetails;
      if (updates.paymentDetails !== undefined) dbPayload.payment_details = updates.paymentDetails;

      supabase.from("invoices").update(dbPayload).eq("id", id).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase invoice update error:", error);
      });
    }

    return match;
  }
  deleteInvoice(id: string) {
    const fin = this.getFinanceData();
    fin.invoices = (fin.invoices || []).filter((inv: any) => inv.id !== id);
    this.set("finance", fin);

    if (supabase) {
      supabase.from("invoices").delete().eq("id", id).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase invoice delete error:", error);
      });
    }
  }
  saveExpense(expense: any) {
    const fin = this.getFinanceData();
    const newExp = {
      id: expense.id || `exp-${Math.floor(Math.random() * 9000 + 1000)}`,
      ...expense
    };
    fin.expenses.unshift(newExp);
    this.set("finance", fin);

    if (supabase) {
      supabase.from("expenses").upsert([newExp]).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase expense upsert error:", error);
      });
    }

    return newExp;
  }

  // CMS CONTENT
  getContent(type: "blogs" | "cases" | "faqs" | "portfolio" | "testimonials" | "services" | "packages" | "infra_projects" | "addons") {
    if (typeof window !== "undefined" && (type === "cases" || type === "portfolio")) {
      const SHOWCASE_VERSION = "v7_editorial_photography_2026";
      const currentVer = localStorage.getItem("novaera_showcase_ver");
      if (currentVer !== SHOWCASE_VERSION) {
        this.set("cms_cases", DEFAULT_CASE_STUDIES);
        this.set("cms_portfolio", DEFAULT_PORTFOLIO);
        localStorage.setItem("novaera_showcase_ver", SHOWCASE_VERSION);
      }
    }
    if (type === "blogs") return this.get<any[]>("cms_blogs", DEFAULT_ARTICLES);
    if (type === "cases") return this.get<any[]>("cms_cases", DEFAULT_CASE_STUDIES);
    if (type === "faqs") return this.get<any[]>("cms_faqs", DEFAULT_FAQ);
    if (type === "portfolio") return this.get<any[]>("cms_portfolio", DEFAULT_PORTFOLIO);
    if (type === "testimonials") return this.get<any[]>("cms_testimonials", DEFAULT_TESTIMONIALS);
    if (type === "services") return this.get<any[]>("cms_services", DEFAULT_SERVICES);
    if (type === "packages") return this.get<any[]>("cms_packages", DEFAULT_PACKAGES);
    if (type === "infra_projects") return this.get<any[]>("cms_infra_projects", DEFAULT_INFRA_PROJECTS);
    return this.get<any[]>("cms_addons", DEFAULT_ADDONS);
  }
  saveContent(type: "blogs" | "cases" | "faqs" | "portfolio" | "testimonials" | "services" | "packages" | "infra_projects" | "addons", data: any) {
    const items = this.getContent(type);
    const newItem = {
      id: data.id || `${type.slice(0, 3)}-${Math.random().toString(36).substr(2, 9)}`,
      ...data
    };
    items.unshift(newItem);
    
    const tableName = type === "blogs" ? "cms_blogs" 
      : type === "cases" ? "cms_cases" 
      : type === "faqs" ? "cms_faqs" 
      : type === "portfolio" ? "cms_portfolio" 
      : type === "testimonials" ? "cms_testimonials"
      : type === "services" ? "cms_services"
      : type === "packages" ? "cms_packages"
      : type === "infra_projects" ? "cms_infra_projects"
      : "cms_addons";

    if (type === "blogs") this.set("cms_blogs", items);
    else if (type === "cases") this.set("cms_cases", items);
    else if (type === "faqs") this.set("cms_faqs", items);
    else if (type === "portfolio") this.set("cms_portfolio", items);
    else if (type === "testimonials") this.set("cms_testimonials", items);
    else if (type === "services") this.set("cms_services", items);
    else if (type === "packages") this.set("cms_packages", items);
    else if (type === "infra_projects") this.set("cms_infra_projects", items);
    else this.set("cms_addons", items);

    if (supabase) {
      const dbPayload = { ...newItem };
      if (type === "portfolio") {
        (dbPayload as any).media_urls = (newItem as any).mediaUrls;
      } else if (type === "testimonials") {
        (dbPayload as any).founder_name = (newItem as any).founderName;
        (dbPayload as any).business_name = (newItem as any).businessName;
        (dbPayload as any).video_url = (newItem as any).videoUrl;
        (dbPayload as any).thumbnail_url = (newItem as any).thumbnailUrl;
      } else if (type === "services") {
        (dbPayload as any).core_capabilities = (newItem as any).coreCapabilities;
      } else if (type === "packages") {
        (dbPayload as any).price_range = (newItem as any).priceRange;
        (dbPayload as any).included_systems = (newItem as any).includedSystems;
        (dbPayload as any).execution_scope = (newItem as any).executionScope;
      }
      
      supabase.from(tableName).upsert([dbPayload]).then(({ error }) => {
        if (error) console.error(`[NOVAERA DB] Supabase ${tableName} upsert error:`, error);
      });
    }

    return newItem;
  }
  updateContent(type: "blogs" | "cases" | "faqs" | "portfolio" | "testimonials" | "services" | "packages" | "infra_projects" | "addons", id: string, updates: any) {
    const items = this.getContent(type);
    const updated = items.map(item => (item.id === id ? { ...item, ...updates } : item));
    
    const tableName = type === "blogs" ? "cms_blogs" 
      : type === "cases" ? "cms_cases" 
      : type === "faqs" ? "cms_faqs" 
      : type === "portfolio" ? "cms_portfolio" 
      : type === "testimonials" ? "cms_testimonials"
      : type === "services" ? "cms_services"
      : type === "packages" ? "cms_packages"
      : type === "infra_projects" ? "cms_infra_projects"
      : "cms_addons";

    if (type === "blogs") this.set("cms_blogs", updated);
    else if (type === "cases") this.set("cms_cases", updated);
    else if (type === "faqs") this.set("cms_faqs", updated);
    else if (type === "portfolio") this.set("cms_portfolio", updated);
    else if (type === "testimonials") this.set("cms_testimonials", updated);
    else if (type === "services") this.set("cms_services", updated);
    else if (type === "packages") this.set("cms_packages", updated);
    else if (type === "infra_projects") this.set("cms_infra_projects", updated);
    else this.set("cms_addons", updated);

    const match = updated.find(item => item.id === id);

    if (supabase && match) {
      const dbPayload = { ...updates };
      if (type === "portfolio" && updates.mediaUrls !== undefined) {
        (dbPayload as any).media_urls = updates.mediaUrls;
      } else if (type === "testimonials") {
        if (updates.founderName !== undefined) (dbPayload as any).founder_name = updates.founderName;
        if (updates.businessName !== undefined) (dbPayload as any).business_name = updates.businessName;
        if (updates.videoUrl !== undefined) (dbPayload as any).video_url = updates.videoUrl;
        if (updates.thumbnailUrl !== undefined) (dbPayload as any).thumbnail_url = updates.thumbnailUrl;
      } else if (type === "services") {
        if (updates.coreCapabilities !== undefined) (dbPayload as any).core_capabilities = updates.coreCapabilities;
      } else if (type === "packages") {
        if (updates.priceRange !== undefined) (dbPayload as any).price_range = updates.priceRange;
        if (updates.includedSystems !== undefined) (dbPayload as any).included_systems = updates.includedSystems;
        if (updates.executionScope !== undefined) (dbPayload as any).execution_scope = updates.executionScope;
      }

      supabase.from(tableName).update(dbPayload).eq("id", id).then(({ error }) => {
        if (error) console.error(`[NOVAERA DB] Supabase ${tableName} update error:`, error);
      });
    }

    return match;
  }
  deleteContent(type: "blogs" | "cases" | "faqs" | "portfolio" | "testimonials" | "services" | "packages" | "infra_projects" | "addons", id: string) {
    const items = this.getContent(type);
    const filtered = items.filter(item => item.id !== id);
    
    const tableName = type === "blogs" ? "cms_blogs" 
      : type === "cases" ? "cms_cases" 
      : type === "faqs" ? "cms_faqs" 
      : type === "portfolio" ? "cms_portfolio" 
      : type === "testimonials" ? "cms_testimonials"
      : type === "services" ? "cms_services"
      : type === "packages" ? "cms_packages"
      : type === "infra_projects" ? "cms_infra_projects"
      : "cms_addons";

    if (type === "blogs") this.set("cms_blogs", filtered);
    else if (type === "cases") this.set("cms_cases", filtered);
    else if (type === "faqs") this.set("cms_faqs", filtered);
    else if (type === "portfolio") this.set("cms_portfolio", filtered);
    else if (type === "testimonials") this.set("cms_testimonials", filtered);
    else if (type === "services") this.set("cms_services", filtered);
    else if (type === "packages") this.set("cms_packages", filtered);
    else if (type === "infra_projects") this.set("cms_infra_projects", filtered);
    else this.set("cms_addons", filtered);

    if (supabase) {
      supabase.from(tableName).delete().eq("id", id).then(({ error }) => {
        if (error) console.error(`[NOVAERA DB] Supabase ${tableName} delete error:`, error);
      });
    }
  }

  // HOMEPAGE CONFIG
  getHomepageConfig() {
    const config = this.get<any>("homepage", DEFAULT_HOMEPAGE_CONFIG);
    if (config && (config.heroHeadline === "We Build Revenue Growth Systems." || config.heroHeadline === "We Build Revenue Growth Systems" || config.heroCopy?.includes("An operating partner that engineers custom digital infrastructure"))) {
      config.heroHeadline = "";
      config.heroCopy = "We help businesses generate more visibility, more leads, and more revenue through content, advertising, and digital growth systems.";
      this.set("homepage", config);
    }
    return config;
  }
  saveHomepageConfig(config: any) {
    this.set("homepage", config);
    if (supabase) {
      const dbPayload = {
        id: "homepage-config",
        hero_headline: config.heroHeadline,
        hero_copy: config.heroCopy,
        cta_text_1: config.ctaText1,
        cta_text_2: config.ctaText2,
        featured_metrics: config.featuredMetrics,
        partner_logos: config.partnerLogos,
        final_cta_headline: config.finalCtaHeadline,
        final_cta_copy: config.finalCtaCopy
      };
      supabase.from("cms_homepage").upsert([dbPayload]).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase cms_homepage upsert error:", error);
      });
    }
  }

  // ==========================================
  // ONBOARDING SYSTEM METHODS
  // ==========================================
  getOnboardingSubmissions(): OnboardingSubmission[] {
    return this.get<OnboardingSubmission[]>("onboarding_submissions", DEFAULT_ONBOARDING_SUBMISSIONS);
  }

  getOnboardingSubmissionById(id: string): OnboardingSubmission | undefined {
    const list = this.getOnboardingSubmissions();
    return list.find(s => s.id === id || s.resumeToken === id);
  }

  saveOnboardingSubmission(submission: OnboardingSubmission): OnboardingSubmission {
    const list = this.getOnboardingSubmissions();
    const existingIndex = list.findIndex(s => s.id === submission.id);
    
    if (existingIndex >= 0) {
      list[existingIndex] = {
        ...list[existingIndex],
        ...submission,
        updatedAt: new Date().toISOString()
      };
    } else {
      list.unshift(submission);
    }

    this.set("onboarding_submissions", list);

    if (supabase) {
      supabase.from("onboarding_submissions").upsert([
        {
          id: submission.id,
          client_name: submission.clientName,
          company: submission.company,
          email: submission.email,
          phone: submission.phone || "",
          service: submission.service,
          status: submission.status,
          assigned_project: submission.assignedProject || "",
          resume_token: submission.resumeToken,
          declaration_accuracy: submission.declarationAccuracy,
          declaration_scope: submission.declarationScope,
          answers: submission.answers,
          uploaded_files: submission.uploadedFiles,
          notes: submission.notes || [],
          status_history: submission.statusHistory || [],
          clarification_requests: submission.clarificationRequests || [],
          created_at: submission.createdAt,
          updated_at: submission.updatedAt
        }
      ]).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase onboarding submission upsert error:", error);
      });
    }

    return submission;
  }

  updateOnboardingSubmission(id: string, updates: Partial<OnboardingSubmission>): OnboardingSubmission | undefined {
    const list = this.getOnboardingSubmissions();
    const index = list.findIndex(s => s.id === id);
    if (index === -1) return undefined;

    list[index] = {
      ...list[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    this.set("onboarding_submissions", list);

    if (supabase) {
      const dbPayload: any = { updated_at: list[index].updatedAt };
      if (updates.status !== undefined) dbPayload.status = updates.status;
      if (updates.assignedProject !== undefined) dbPayload.assigned_project = updates.assignedProject;
      if (updates.notes !== undefined) dbPayload.notes = updates.notes;
      if (updates.statusHistory !== undefined) dbPayload.status_history = updates.statusHistory;
      if (updates.clarificationRequests !== undefined) dbPayload.clarification_requests = updates.clarificationRequests;
      if (updates.answers !== undefined) dbPayload.answers = updates.answers;

      supabase.from("onboarding_submissions").update(dbPayload).eq("id", id).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase onboarding update error:", error);
      });
    }

    return list[index];
  }

  deleteOnboardingSubmission(id: string): boolean {
    const list = this.getOnboardingSubmissions();
    const filtered = list.filter(s => s.id !== id);
    this.set("onboarding_submissions", filtered);

    if (supabase) {
      supabase.from("onboarding_submissions").delete().eq("id", id).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase onboarding submission delete error:", error);
      });
    }

    return true;
  }

  setOnboardingSubmissions(list: OnboardingSubmission[]): void {
    this.set("onboarding_submissions", list);
  }

  updateOnboardingStatus(submissionId: string, status: OnboardingStatus, author: string, note?: string): OnboardingSubmission | undefined {
    const submission = this.getOnboardingSubmissionById(submissionId);
    if (!submission) return undefined;

    const historyItem = {
      id: `hist-${Date.now()}`,
      submissionId,
      fromStatus: submission.status,
      toStatus: status,
      author,
      note: note || `Status shifted to ${status}`,
      timestamp: new Date().toISOString()
    };

    const statusHistory = [...(submission.statusHistory || []), historyItem];
    const updated = this.updateOnboardingSubmission(submissionId, {
      status,
      statusHistory
    });

    // Synchronize Client Hub status
    const clientName = submission.company || submission.clientName;
    const clients = this.get<any[]>("clients", DEFAULT_CLIENTS);
    const client = clients.find(c => 
      (c.email && submission.email && c.email.toLowerCase() === submission.email.toLowerCase()) ||
      (c.name && clientName && c.name.toLowerCase() === clientName.toLowerCase()) ||
      c.id === `client-${submission.id}`
    );

    const mappedClientStatus = (status === "Completed" || (status as any) === "Complete") ? "Complete" :
      (status === "In Production" || (status as any) === "On Progress") ? "On Progress" : "Negotiate";

    if (client) {
      this.updateClient(client.id, { status: mappedClientStatus });
    }

    // Synchronize Project Task status if linked
    const projects = this.getProjects();
    const matchedProject = projects.find(p => 
      (submission.assignedProject && p.title === submission.assignedProject) ||
      p.clientName?.toLowerCase() === clientName?.toLowerCase() ||
      p.clientId === `client-${submission.id}`
    );

    if (matchedProject) {
      if (status === "Completed" || (status as any) === "Complete") {
        this.updateProject(matchedProject.id, { status: "Completed", progress: 100 });
      } else if (status === "In Production" || (status as any) === "On Progress") {
        this.updateProject(matchedProject.id, { status: "In Progress" });
      }
    }

    return updated;
  }

  createProjectFromOnboarding(submission: OnboardingSubmission) {
    const projects = this.getProjects();
    const clientName = submission.company || submission.clientName || "Client";
    const serviceName = submission.service || "Website Development";
    
    let matchedProject = projects.find(p => 
      (submission.assignedProject && p.title === submission.assignedProject) ||
      p.clientName?.toLowerCase() === clientName.toLowerCase() ||
      p.clientId === `client-${submission.id}`
    );

    if (matchedProject) {
      this.updateProject(matchedProject.id, { status: "In Progress" });
      this.updateOnboardingStatus(submission.id, "In Production", "Admin", "Assigned and pushed to project task board");
      return matchedProject;
    }

    matchedProject = this.saveProject({
      clientId: `client-${submission.id}`,
      clientName: clientName,
      title: `${clientName} - ${serviceName}`,
      deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      teamAssigned: [],
      status: "In Progress",
      progress: 20,
      tasks: [
        { id: `task-${Math.floor(Math.random() * 100000)}`, text: `Review onboarding brief & confirm ${serviceName} scope`, completed: true },
        { id: `task-${Math.floor(Math.random() * 100000)}`, text: "Brand assets, design direction & visual board alignment", completed: false },
        { id: `task-${Math.floor(Math.random() * 100000)}`, text: "Core systems architecture & production build", completed: false },
        { id: `task-${Math.floor(Math.random() * 100000)}`, text: "Quality audit & client preview milestone review", completed: false },
        { id: `task-${Math.floor(Math.random() * 100000)}`, text: "Production deployment, domain handover & live launch", completed: false }
      ],
      assets: []
    });

    this.updateOnboardingSubmission(submission.id, {
      assignedProject: matchedProject.title,
      status: "In Production"
    });

    this.updateOnboardingStatus(submission.id, "In Production", "Admin", "Assigned and pushed to project task board");

    return matchedProject;
  }

  createInvoiceFromOnboarding(submission: OnboardingSubmission) {
    const clientName = submission.company || submission.clientName || "Client";
    const serviceName = submission.service || "Business Website System";
    
    let rate = 6000;
    if (serviceName.toLowerCase().includes("landing")) rate = 3000;
    else if (serviceName.toLowerCase().includes("funnel")) rate = 10000;
    else if (serviceName.toLowerCase().includes("portal")) rate = 25000;
    else if (serviceName.toLowerCase().includes("creator") || serviceName.toLowerCase().includes("launch")) rate = 2688;
    else if (serviceName.toLowerCase().includes("starter")) rate = 3000;
    else if (serviceName.toLowerCase().includes("growth")) rate = 5000;

    const newInvoice = this.saveInvoice({
      client: clientName,
      clientCompany: clientName,
      clientEmail: submission.email || "",
      clientAddress: submission.answers?.businessCountry || "Singapore",
      type: serviceName,
      amount: rate,
      date: new Date().toISOString().split("T")[0],
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      status: "Sent",
      currency: "SGD",
      items: [
        {
          name: serviceName,
          description: `Digital Infrastructure & Web Development as specified in Client Onboarding Brief.`,
          quantity: 1,
          rate: rate,
          amount: rate
        }
      ],
      notes: "Payment due within 14 days of invoice issuance. Remit to DBS Account 072-903821-4.",
      showPaymentDetails: true,
      paymentDetails: { ...DEFAULT_INVOICE_PAYMENT_DETAILS }
    });

    return newInvoice;
  }

  addOnboardingNote(submissionId: string, note: { author: string; role: string; content: string }): OnboardingNote | undefined {
    const submission = this.getOnboardingSubmissionById(submissionId);
    if (!submission) return undefined;

    const newNote: OnboardingNote = {
      id: `note-${Date.now()}`,
      submissionId,
      author: note.author,
      role: note.role,
      content: note.content,
      createdAt: new Date().toISOString()
    };

    const notes = [newNote, ...(submission.notes || [])];
    this.updateOnboardingSubmission(submissionId, { notes });
    return newNote;
  }

  deleteOnboardingNote(submissionId: string, noteId: string): boolean {
    const submission = this.getOnboardingSubmissionById(submissionId);
    if (!submission || !submission.notes) return false;

    const notes = submission.notes.filter(n => n.id !== noteId);
    this.updateOnboardingSubmission(submissionId, { notes });
    return true;
  }

  requestClarification(submissionId: string, requestedFields: string[], message: string): ClarificationRequest | undefined {
    const submission = this.getOnboardingSubmissionById(submissionId);
    if (!submission) return undefined;

    const newRequest: ClarificationRequest = {
      id: `clar-${Date.now()}`,
      submissionId,
      requestedFields,
      message,
      resolved: false,
      createdAt: new Date().toISOString()
    };

    const clarificationRequests = [...(submission.clarificationRequests || []), newRequest];
    this.updateOnboardingStatus(submissionId, "Needs Clarification", "System Admin", `Clarification requested: ${requestedFields.join(", ")}`);
    this.updateOnboardingSubmission(submissionId, { clarificationRequests });
    return newRequest;
  }

  resolveClarification(submissionId: string, clarificationId: string): boolean {
    const submission = this.getOnboardingSubmissionById(submissionId);
    if (!submission || !submission.clarificationRequests) return false;

    const clarificationRequests = submission.clarificationRequests.map(c => 
      c.id === clarificationId ? { ...c, resolved: true, resolvedAt: new Date().toISOString() } : c
    );

    this.updateOnboardingSubmission(submissionId, { clarificationRequests });
    return true;
  }

  // ONBOARDING DRAFTS & RESUME TOKENS
  saveOnboardingDraft(token: string, draftData: Partial<OnboardingDraft>): OnboardingDraft {
    const drafts = this.get<Record<string, OnboardingDraft>>("onboarding_drafts", {});
    const existing = drafts[token] || {
      token,
      service: draftData.service || "Website Development",
      step: 1,
      answers: {},
      uploadedFiles: [],
      updatedAt: new Date().toISOString()
    };

    const updated: OnboardingDraft = {
      ...existing,
      ...draftData,
      token,
      updatedAt: new Date().toISOString()
    };

    drafts[token] = updated;
    this.set("onboarding_drafts", drafts);
    return updated;
  }

  getOnboardingDraft(token: string): OnboardingDraft | null {
    const drafts = this.get<Record<string, OnboardingDraft>>("onboarding_drafts", {});
    return drafts[token] || null;
  }

  // ANALYTICS TRACKING
  recordOnboardingAnalytics(event: Omit<OnboardingAnalyticsEvent, "id" | "timestamp">): OnboardingAnalyticsEvent {
    const events = this.get<OnboardingAnalyticsEvent[]>("onboarding_analytics", []);
    const newEvent: OnboardingAnalyticsEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      ...event
    };
    events.push(newEvent);
    if (events.length > 500) events.splice(0, events.length - 500); // cap storage
    this.set("onboarding_analytics", events);
    return newEvent;
  }

  getOnboardingAnalytics(): OnboardingAnalyticsEvent[] {
    return this.get<OnboardingAnalyticsEvent[]>("onboarding_analytics", []);
  }

  getOnboardingAnalyticsSummary() {
    const events = this.getOnboardingAnalytics();
    const submissions = this.getOnboardingSubmissions();

    const starts = events.filter(e => e.eventName === "onboarding_started").length;
    const submitted = submissions.length;
    const completed = submissions.filter(s => s.status === "Approved" || s.status === "In Production" || s.status === "Completed").length;

    // Track step drop-offs
    const stepCounts: Record<number, number> = {};
    for (let i = 1; i <= 10; i++) stepCounts[i] = 0;
    events.filter(e => e.eventName === "onboarding_step_completed" && e.step).forEach(e => {
      if (e.step) stepCounts[e.step] = (stepCounts[e.step] || 0) + 1;
    });

    // Find most abandoned step
    let mostAbandonedStep = "None";
    if (starts > submitted && starts > 0) {
      let maxDrop = 0;
      for (let i = 2; i <= 10; i++) {
        const prev = stepCounts[i - 1] || starts;
        const curr = stepCounts[i] || 0;
        const drop = prev - curr;
        if (drop > maxDrop) {
          maxDrop = drop;
          mostAbandonedStep = `Step ${i - 1}`;
        }
      }
    }

    const effectiveStarts = Math.max(starts, submitted);
    const completionRate = effectiveStarts > 0 ? Math.round((submitted / effectiveStarts) * 100) : 0;
    const submissionRate = effectiveStarts > 0 ? Math.round((submitted / effectiveStarts) * 100) : 0;

    return {
      totalStarts: effectiveStarts,
      totalSubmissions: submitted,
      completedProjects: completed,
      completionRate,
      submissionRate,
      avgCompletionTime: submitted > 0 ? "~10m" : "--",
      mostAbandonedStep,
      stepCounts
    };
  }

  // ==========================================
  // APP CONFIGURATION & SETTINGS
  // ==========================================
  getAppSettings(): AppSettings {
    return this.get<AppSettings>("app_settings", DEFAULT_APP_SETTINGS);
  }

  saveAppSettings(settings: Partial<AppSettings>): AppSettings {
    const current = this.getAppSettings();
    const updated: AppSettings = {
      ...current,
      ...settings,
      whatsappNumber: settings.whatsappNumber ? settings.whatsappNumber.replace(/\D/g, "") : current.whatsappNumber
    };
    this.set("app_settings", updated);

    if (supabase) {
      supabase.from("cms_settings").upsert([
        {
          id: "global-settings",
          whatsapp_number: updated.whatsappNumber,
          consultant_name: updated.consultantName,
          consultancy_domain: updated.consultancyDomain,
          signature_color: updated.signatureColor,
          operational_timezone: updated.operationalTimezone,
          direct_whatsapp_only_after_qualification: updated.directWhatsappOnlyAfterQualification,
          updated_at: new Date().toISOString()
        }
      ]).then(({ error }) => {
        if (error) console.error("[NOVAERA DB] Supabase settings upsert error:", error);
      });
    }

    return updated;
  }
}

export const dbStore = new LocalStoreAdapter();
