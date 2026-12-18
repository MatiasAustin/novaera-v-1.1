export interface BrandAssets {
  logoMark: string;
  logoLight: string;
  logoDark: string;
  favicon: string;
  appleTouchIcon: string;
  ogImage: string;
}

export interface SiteTheme {
  accentLight: string;
  accentDark: string;
  announcementBg: string;
  announcementText: string;
}

export interface AnnouncementConfig {
  enabled: boolean;
  text: string;
  linkLabel: string;
  href: string;
}

export interface ServiceRowItem {
  id: string;
  title: string;
  description: string;
  href: string;
  glyphType: "orbit" | "grid" | "wave";
  deliverables: string[];
}

export interface JumpTileItem {
  id: string;
  label: string;
  href: string;
  image: string;
}

export interface CaseStudyExhibit {
  url: string;
  category: string;
  title: string;
  caption: string;
}

export interface PortfolioProject {
  slug: string;
  client: string;
  title: string;
  sector: string;
  tagline: string;
  location: string;
  year: string;
  result: string;
  metrics: Array<{ value: string; label: string }>;
  services: string[];
  brandBg: string;
  brandInk: string;
  backdropType: "crumb" | "velapay" | "kor" | "mono" | "alba" | "shun";
  coverImage: string;
  summary: string;
  challenge: string;
  solution: string;
  exhibits: CaseStudyExhibit[];
  featured: boolean;
}

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  sector: string;
}

export interface SiteContent {
  brandName: string;
  tagline: string;
  description: string;
  assets: BrandAssets;
  theme: SiteTheme;
  announcement: AnnouncementConfig;
  hero: {
    headline: string;
    closingHeadline: string;
    manifestoWords: string[];
    metrics: Array<{ value: string; label: string }>;
  };
  statement: {
    prefix: string;
    sectors: Array<{ label: string; slug: string }>;
    suffix: string;
  };
  services: ServiceRowItem[];
  jumpTiles: JumpTileItem[];
  projects: PortfolioProject[];
  reviews: ClientReview[];
  finalCta: {
    headline: string;
    buttonLabel: string;
    buttonHref: string;
  };
  contact: {
    email: string;
    locations: string;
    instagram: string;
    linkedin: string;
    founderNote: string;
  };
  updatedAt: string;
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brandName: "NOVAERA",
  tagline: "Creative, Digital & Performance Growth Studio",
  description:
    "NOVAERA partners with ambitious consumer, F&B, fintech, and lifestyle brands across Singapore and Indonesia to build unmistakable identities, flagship websites, and compounding growth systems.",
  assets: {
    logoMark: "/brand/favicon-dark.png",
    logoLight: "/brand/logo-light.png",
    logoDark: "/brand/logo-dark.png",
    favicon: "/brand/favicon-dark.png",
    appleTouchIcon: "/brand/favicon-dark.png",
    ogImage: "/og-image.jpg",
  },
  theme: {
    accentLight: "#3930B8",
    accentDark: "#3930B8",
    announcementBg: "#222021",
    announcementText: "#F4F2EE",
  },
  announcement: {
    enabled: true,
    text: "Step inside our interactive 3D Novaera orbital planet",
    linkLabel: "Explore Novaera 3D World",
    href: "/world",
  },
  hero: {
    headline: "Build Brands That Scale",
    closingHeadline: "Visibility, acquisition & digital systems engineered as one.",
    manifestoWords: ["CRAFT", "CLARITY", "ORBIT", "SYSTEMS", "SCALE"],
    metrics: [
      { value: "35+", label: "Brands Transformed" },
      { value: "3.8x", label: "Average Campaign ROAS" },
      { value: "5.0 ★", label: "Founder Rating" },
      { value: "SG · ID", label: "Regional Studio" },
    ],
  },
  statement: {
    prefix:
      "Most agencies sell isolated content. NOVAERA engineers unified brand and growth systems for leaders in",
    sectors: [
      { label: "F&B", slug: "F&B" },
      { label: "fintech", slug: "Fintech" },
      { label: "consumer", slug: "Consumer" },
      { label: "wellness", slug: "Wellness" },
      { label: "hospitality", slug: "Hospitality" },
    ],
    suffix:
      "so every visual asset, storefront, and campaign compounds into owned revenue.",
  },
  services: [
    {
      id: "brand",
      title: "Brand Visibility & Identity",
      description:
        "Clear, consistent, and memorable visual worlds built to command category authority.",
      href: "/services#brand",
      glyphType: "orbit",
      deliverables: [
        "Brand strategy & positioning",
        "Visual identity, wordmark & typography systems",
        "Packaging, print & tactile guidelines",
        "Art direction & editorial photography",
      ],
    },
    {
      id: "digital",
      title: "Flagship Websites & Commerce",
      description:
        "High-speed digital storefronts, direct booking flows, and interactive 3D experiences.",
      href: "/services#digital",
      glyphType: "grid",
      deliverables: [
        "Custom Next.js & Shopify Plus storefronts",
        "Interactive calculators & booking engines",
        "WebGL 3D brand worlds & motion systems",
        "Technical SEO & conversion instrumentation",
      ],
    },
    {
      id: "creators",
      title: "Creator & KOL Systems",
      description:
        "Regional creator sourcing, paid partnership whitelisting, and community-led launches.",
      href: "/services#creators",
      glyphType: "wave",
      deliverables: [
        "Singapore & Indonesia creator network sourcing",
        "Performance UGC & Meta Partnership whitelisting",
        "Community drop campaigns & offline activations",
        "Creator attribution & ROI reporting",
      ],
    },
    {
      id: "growth",
      title: "Acquisition & CRM Infrastructure",
      description:
        "Paid media pipelines, WhatsApp retention clubs, and automated client databases.",
      href: "/services#growth",
      glyphType: "orbit",
      deliverables: [
        "Meta & TikTok full-funnel acquisition",
        "WhatsApp broadcast & lifecycle automation",
        "Custom CRM & operations ERP dashboards",
        "Weekly creative testing & margin attribution",
      ],
    },
  ],
  jumpTiles: [
    {
      id: "portfolio",
      label: "Portfolio",
      href: "/portfolio",
      image: "/showcase/v5/crumb-brandkit.webp",
    },
    {
      id: "case-studies",
      label: "Case Studies",
      href: "/case-studies",
      image: "/showcase/v5/vela-website.webp",
    },
    {
      id: "lab",
      label: "3D & Lab",
      href: "/world",
      image: "/showcase/v5/kor-lookbook-2.webp",
    },
    {
      id: "pricing",
      label: "Pricing",
      href: "/pricing",
      image: "/showcase/v5/mono-arch-2.webp",
    },
  ],
  projects: [
    {
      slug: "crumb-and-co",
      client: "Crumb & Co.",
      title:
        "Escaping 30% delivery app fees with a tactile boulangerie identity & direct pre-order engine",
      sector: "F&B",
      tagline:
        "Artisan boulangerie identity, packaging, direct Box-of-6 e-commerce & WhatsApp morning bake club",
      location: "Jakarta & Singapore",
      year: "2026",
      result: "+240% Direct Pre-Orders",
      metrics: [
        { value: "+240%", label: "Direct Pre-Order Volume" },
        { value: "78%", label: "WhatsApp Drop Open Rate" },
        { value: "2.1%", label: "Daily Dough Waste" },
      ],
      services: [
        "Brand Identity",
        "Packaging & Print",
        "Web Storefront",
        "WhatsApp CRM",
        "Bakehouse ERP",
      ],
      brandBg: "#1E40AF",
      brandInk: "#FAF3E0",
      backdropType: "crumb",
      coverImage: "/showcase/v5/crumb-brandkit.webp",
      summary:
        "Crumb & Co. had cult-level morning queues but lost 30% margin to third-party delivery aggregators. We rebuilt their cobalt-and-oatmeal visual identity, tactile packaging, direct Box-of-6 web storefront, and 6:45 AM WhatsApp bake club.",
      challenge:
        "74% of delivery revenue went through GrabFood and GoFood with zero customer ownership, eroded margins, and generic packaging that failed to travel organically.",
      solution:
        "A cohesive cobalt-and-cultured-butter brand world paired with a 3-step mobile QRIS pre-order storefront, oven-batch ERP scheduling, and automated morning pastry broadcasts to 6,840 regulars.",
      exhibits: [
        {
          url: "/showcase/v5/crumb-brandkit.webp",
          category: "Brand Identity",
          title: "Cobalt & Cultured Butter Identity System",
          caption:
            "Chunky display wordmark, C& monogram, cobalt & oatmeal palette, and stamped kraft guidelines.",
        },
        {
          url: "/showcase/v5/crumb-packaging-menu.webp",
          category: "Packaging & Print",
          title: "Counter Menu Board, Pastry Sleeve & QR Insert",
          caption:
            "Tactile in-store menu board, Box-of-6 sleeve, and direct-order QR conversion card.",
        },
        {
          url: "/showcase/v5/crumb-website.webp",
          category: "Web & Mobile UX",
          title: "Direct Box-of-6 Bakery Storefront",
          caption:
            "Zero-markup web storefront with live oven-batch selection and instant box builder.",
        },
        {
          url: "/showcase/v5/crumb-mobile-checkout.webp",
          category: "Web & Mobile UX",
          title: "3-Step Mobile QRIS Checkout & Batch Picker",
          caption:
            "Frictionless mobile pre-order flow letting buyers lock 7:30 AM or 10:00 AM oven slots.",
        },
        {
          url: "/showcase/v5/crumb-whatsapp-drop.webp",
          category: "Growth & CRM",
          title: "6:45 AM WhatsApp Morning Bake Club",
          caption:
            "Automated weekend drop alerts to 6,840 neighborhood regulars achieving a 78% open rate.",
        },
        {
          url: "/showcase/v5/crumb-ig-grid.webp",
          category: "Social & Editorial",
          title: "@crumbandco.id Curated Instagram 3×3 Grid",
          caption:
            "Natural-light crust photography balanced with bold cobalt typographic tiles.",
        },
        {
          url: "/showcase/v5/crumb-carousel-overview.webp",
          category: "Social & Editorial",
          title: "Organic Education Carousel Series",
          caption:
            "4-slide Normandy butter lamination and direct-pricing comparison series.",
        },
        {
          url: "/showcase/v5/crumb-erp.webp",
          category: "Systems & Strategy",
          title: "Central Kitchen Oven Schedule & 48h Dough ERP",
          caption:
            "Live deck-oven batch tracking reducing daily bakehouse waste down to 2.1%.",
        },
        {
          url: "/showcase/v5/crumb-strategy.webp",
          category: "Systems & Strategy",
          title: "30% Delivery App Escape Roadmap",
          caption:
            "Commercial shift moving 74% aggregator volume into owned direct pre-orders.",
        },
        {
          url: "/showcase/v5/crumb-photo.webp",
          category: "Photography",
          title: "Morning Counter Croissants — Portra Editorial",
          caption:
            "Unretouched window-light photography capturing golden laminated crust craft.",
        },
        {
          url: "/showcase/v5/crumb-photo-2.webp",
          category: "Photography",
          title: "Overhead Morning Coffee Ritual",
          caption:
            "Candid table-top documentary shoot for digital storefront and social headers.",
        },
        {
          url: "/showcase/v5/crumb-photo-3.webp",
          category: "Photography",
          title: "48-Hour Levain Boule — Crust Detail",
          caption:
            "Tactile still life of flour-dusted sourdough on raw kraft paper.",
        },
      ],
      featured: true,
    },
    {
      slug: "velapay",
      client: "VelaPay",
      title:
        "Category-defining B2B treasury brand & live FX calculator for Series A scale",
      sector: "Fintech",
      tagline:
        "Obsidian & ultraviolet fintech identity, 18g metal card unboxing, treasury OS & interactive FX funnel",
      location: "Singapore",
      year: "2026",
      result: "4.4% CFO Conversion",
      metrics: [
        { value: "4.4%", label: "CFO Demo Conversion (up from 0.9%)" },
        { value: "S$48.2M", label: "Monthly Settled Volume" },
        { value: "42 sec", label: "SGD → IDR Corridor Speed" },
      ],
      services: [
        "Brand Identity",
        "Product UI",
        "FX Conversion Funnel",
        "Metal Card Packaging",
        "Developer Docs",
      ],
      brandBg: "#120B29",
      brandInk: "#F5F3FF",
      backdropType: "velapay",
      coverImage: "/showcase/v5/vela-website.webp",
      summary:
        "VelaPay needed to break out of generic blue-bank SaaS aesthetics to win Singapore and Jakarta CFOs moving S$48M+ monthly across borders. We crafted an obsidian-and-ultraviolet brand world paired with a live 30-second SWIFT fee comparator.",
      challenge:
        "Static demo forms converted at just 0.9%, and enterprise finance directors perceived the legacy brand as an early-stage startup.",
      solution:
        "An anodized obsidian identity, 18g metal corporate card unboxing, dark-mode treasury OS, readable API docs, and a live FX savings calculator that lifted CFO conversion nearly 5×.",
      exhibits: [
        {
          url: "/showcase/v5/vela-brandkit.webp",
          category: "Brand Identity",
          title: "Obsidian & Ultraviolet Identity System",
          caption:
            "Lowercase geometric wordmark, iridescent violet spectrum, and precision fintech grid.",
        },
        {
          url: "/showcase/v5/vela-card-unboxing.webp",
          category: "Packaging & Print",
          title: "18g Anodized Metal Corporate Card & Spot-UV Box",
          caption:
            "Executive unboxing touchpoint with violet edge-painting and instant NFC activation.",
        },
        {
          url: "/showcase/v5/vela-website.webp",
          category: "Web & Mobile UX",
          title: "Dark-Mode Mobile Treasury Experience",
          caption:
            "4-panel obsidian interface pairing live SGD liquidity with instant virtual card controls.",
        },
        {
          url: "/showcase/v5/vela-fx-calculator.webp",
          category: "Web & Mobile UX",
          title: "Interactive 30-Sec SWIFT vs. VelaPay Calculator",
          caption:
            "Real-time fee comparator that replaced static forms and lifted conversion to 4.4%.",
        },
        {
          url: "/showcase/v5/vela-erp.webp",
          category: "Systems & Strategy",
          title: "Cross-Border Treasury OS & Settlement Ledger",
          caption:
            "Enterprise dashboard tracking S$48.2M monthly B2B settlement volume across SEA corridors.",
        },
        {
          url: "/showcase/v5/vela-api-docs.webp",
          category: "Systems & Strategy",
          title: "Dark-Mode Settlement API & Webhook Portal",
          caption:
            "Developer portal enabling CTOs to test sandbox SGD → IDR payouts in under 10 minutes.",
        },
        {
          url: "/showcase/v5/vela-strategy.webp",
          category: "Systems & Strategy",
          title: "Series-A B2B Repositioning Blueprint",
          caption:
            "Full-funnel demand architecture pairing category-defining UI with LinkedIn CFO ABM.",
        },
        {
          url: "/showcase/v5/vela-editorial-portrait.webp",
          category: "Photography",
          title: "Luminous Ultraviolet Founder Editorial",
          caption:
            "Unretouched Leica M11 portraiture bathed in VelaPay's signature cobalt-violet light wash.",
        },
        {
          url: "/showcase/v5/vela-carousel-overview.webp",
          category: "Social & Editorial",
          title: "LinkedIn CFO Carousel System",
          caption:
            "4-part executive series exposing 2.4% hidden bank FX spreads against 42-second settlement.",
        },
      ],
      featured: true,
    },
    {
      slug: "kor-running",
      client: "KŌR",
      title:
        "High-velocity running apparel drop engine selling 97% of inventory in 48 hours",
      sector: "Consumer",
      tagline:
        "Kinetic running identity, gated SMS drop storefront & 30-pacer creator whitelisting",
      location: "Singapore · Jakarta · Tokyo",
      year: "2026",
      result: "5.2x Creator ROAS",
      metrics: [
        { value: "5.2x", label: "Blended Creator ROAS" },
        { value: "97%", label: "48-Hour Drop Sell-Through" },
        { value: "9,400", label: "SMS Early-Access Members" },
      ],
      services: [
        "Brand Identity",
        "DTC Drop Storefront",
        "Creator Whitelisting",
        "Community Run Clubs",
        "Operations ERP",
      ],
      brandBg: "#C2410C",
      brandInk: "#FFF7ED",
      backdropType: "kor",
      coverImage: "/showcase/v5/kor-lookbook-2.webp",
      summary:
        "KŌR engineers ultralight tropical running gear. We built their signal burnt-orange kinetic identity, gated SMS drop commerce flow, 5AM run club activations, and a 30-pacer creator whitelisting engine.",
      challenge:
        "Competing against global sportswear giants on paid social without burning acquisition margin or discounting limited-run technical shells.",
      solution:
        "A motion-first visual language paired with 5AM Marina Bay & Senayan tempo runs and 30 marathon pacers running native Meta Partnership ads into a 2-hour gated SMS drop.",
      exhibits: [
        {
          url: "/showcase/v5/kor-brandkit.webp",
          category: "Brand Identity",
          title: "Kinetic Condensed Italic & Signal Amber Identity",
          caption:
            "High-velocity wordmark system over motion-blurred urban running photography.",
        },
        {
          url: "/showcase/v5/kor-garment-tags.webp",
          category: "Packaging & Print",
          title: "Reflective Hangtags & Reusable Ripstop Pouch",
          caption:
            "Zero single-use plastic packaging — every shell ships in a reusable wet-gear pouch.",
        },
        {
          url: "/showcase/v5/kor-website.webp",
          category: "Web & Mobile UX",
          title: "Drop 04 Full-Bleed Kinetic Storefront",
          caption:
            "High-velocity storefront showcasing the 68g Monsoon Pace Shell.",
        },
        {
          url: "/showcase/v5/kor-mobile-drop.webp",
          category: "Web & Mobile UX",
          title: "Mobile PDP & Gated SMS Early Access",
          caption:
            "Mobile-first drop UX that sold 62% of inventory within the first gated hour.",
        },
        {
          url: "/showcase/v5/kor-runclub-poster.webp",
          category: "Social & Editorial",
          title: "5AM Marina Bay & Senayan Run Club Posters",
          caption:
            "Offline-to-online tempo run identity attracting 420+ wear-test runners before launch.",
        },
        {
          url: "/showcase/v5/kor-pacer-whitelisting.webp",
          category: "Growth & CRM",
          title: "30-Pacer Creator Whitelisting Engine",
          caption:
            "Native creator partnership ads achieving 5.2x ROAS across Singapore, Jakarta, and Tokyo.",
        },
        {
          url: "/showcase/v5/kor-erp.webp",
          category: "Systems & Strategy",
          title: "Drop Velocity & Regional Inventory ERP",
          caption:
            "Live SG/JKT/TYO allocation tracking 97% sell-through and 9,400 SMS members.",
        },
        {
          url: "/showcase/v5/kor-strategy.webp",
          category: "Systems & Strategy",
          title: "Scarcity-Led DTC Drop Architecture",
          caption:
            "Commercial launch playbook uniting community seeding, whitelisting, and zero-discount drops.",
        },
        {
          url: "/showcase/v5/kor-photo.webp",
          category: "Photography",
          title: "Dawn Humidity Motion Study 01",
          caption:
            "Editorial campaign frame shot on location at 5:30 AM.",
        },
        {
          url: "/showcase/v5/kor-lookbook-2.webp",
          category: "Photography",
          title: "Monsoon Pace Shell — Lookbook 02",
          caption:
            "Technical fabric drape and reflective seam detailing in overcast urban light.",
        },
        {
          url: "/showcase/v5/kor-lookbook-3.webp",
          category: "Photography",
          title: "City Tempo Series — Lookbook 03",
          caption:
            "High-contrast editorial framing built for storefront heroes and social lookbooks.",
        },
      ],
      featured: true,
    },
    {
      slug: "mono-wellness",
      client: "MONO",
      title:
        "Architectural calm & automated booking concierge for a modern longevity clinic",
      sector: "Wellness",
      tagline:
        "Travertine brand identity, editorial flagship, 60-second mobile booking & WhatsApp concierge",
      location: "Singapore",
      year: "2026",
      result: "92% Suite Occupancy",
      metrics: [
        { value: "92%", label: "Treatment Suite Occupancy" },
        { value: "60 sec", label: "Mobile Booking Time" },
        { value: "-64%", label: "Reception Call Overhead" },
      ],
      services: [
        "Brand Identity",
        "Flagship Website",
        "Mobile Booking UX",
        "WhatsApp Concierge",
        "Architectural Photography",
      ],
      brandBg: "#DCD6CC",
      brandInk: "#171717",
      backdropType: "mono",
      coverImage: "/showcase/v5/mono-photo.webp",
      summary:
        "MONO redefines preventative longevity in Singapore. We replaced sterile clinical stock aesthetics with travertine-and-obsidian architectural minimalism and a 60-second mobile booking concierge.",
      challenge:
        "High-intent clients dropped off on phone-only appointment flows while inconsistent visuals undermined the clinic's calm, luxury spatial experience.",
      solution:
        "A serene travertine-and-obsidian identity, direct calendar-synced mobile suite booking, automated WhatsApp pre-visit care, and natural-light architectural photography.",
      exhibits: [
        {
          url: "/showcase/v5/mono-brandkit.webp",
          category: "Brand Identity",
          title: "Travertine & Obsidian Identity System",
          caption:
            "Restrained geometric wordmark, stone-inspired palette, and quiet editorial grid.",
        },
        {
          url: "/showcase/v5/mono-stationery.webp",
          category: "Packaging & Print",
          title: "Blind-Debossed Clinic Stationery & Treatment Cards",
          caption:
            "Tactile cotton paper print collateral mirroring the clinic's limestone interiors.",
        },
        {
          url: "/showcase/v5/mono-website.webp",
          category: "Web & Mobile UX",
          title: "Editorial Longevity Clinic Flagship",
          caption:
            "High-trust digital sanctuary with transparent protocols and serene visual pacing.",
        },
        {
          url: "/showcase/v5/mono-mobile-booking.webp",
          category: "Web & Mobile UX",
          title: "60-Second Mobile Suite Reservation Flow",
          caption:
            "Real-time practitioner and suite availability eliminating back-and-forth reception calls.",
        },
        {
          url: "/showcase/v5/mono-whatsapp-concierge.webp",
          category: "Growth & CRM",
          title: "Automated WhatsApp Patient Concierge",
          caption:
            "Pre-visit preparation, post-session care, and automated membership renewal reminders.",
        },
        {
          url: "/showcase/v5/mono-erp.webp",
          category: "Systems & Strategy",
          title: "Suite Utilization & Retention ERP",
          caption:
            "Live occupancy analytics maintaining 92% suite utilization across weekday and weekend blocks.",
        },
        {
          url: "/showcase/v5/mono-strategy.webp",
          category: "Systems & Strategy",
          title: "Private Membership Acquisition Roadmap",
          caption:
            "Positioning and funnel blueprint shifting one-off visitors into annual longevity plans.",
        },
        {
          url: "/showcase/v5/mono-photo.webp",
          category: "Photography",
          title: "Sanctuary Light Study 01",
          caption:
            "Natural architectural daylight across raw travertine, warm oak, and linen.",
        },
        {
          url: "/showcase/v5/mono-arch-2.webp",
          category: "Photography",
          title: "Treatment Suite Minimalism 02",
          caption:
            "Quiet spatial framing photographed without artificial clinical glare.",
        },
        {
          url: "/showcase/v5/mono-arch-3.webp",
          category: "Photography",
          title: "Material Palette & Texture 03",
          caption:
            "Macro architectural study anchoring the web and print art direction.",
        },
      ],
      featured: true,
    },
    {
      slug: "atelier-alba",
      client: "Atelier Alba",
      title:
        "Full-stack luxury hospitality repositioning and direct table acquisition",
      sector: "Hospitality",
      tagline:
        "Brand direction, direct reservation platform, paid acquisition & hospitality ERP",
      location: "Singapore",
      year: "2025",
      result: "3.9x Revenue Lift",
      metrics: [
        { value: "3.9x", label: "Direct Reservation Revenue" },
        { value: "4.1x", label: "Paid Acquisition ROAS" },
        { value: "88%", label: "Private Dining Fill Rate" },
      ],
      services: [
        "Brand Direction",
        "Web Platform",
        "Paid Acquisition",
        "Hospitality ERP",
      ],
      brandBg: "#26211D",
      brandInk: "#F5EFE8",
      backdropType: "alba",
      coverImage: "/showcase/atelier-alba-hero.webp",
      summary:
        "A complete digital and creative overhaul uniting editorial storytelling, bespoke reservation UX, and high-intent paid acquisition for Atelier Alba.",
      challenge:
        "Fragmented creative vendors produced visuals disconnected from table conversion and private dining inquiries.",
      solution:
        "Unified brand kit, bespoke reservation interface, and full-funnel Meta acquisition tracked directly to seated bookings.",
      exhibits: [
        {
          url: "/showcase/atelier-alba-hero.webp",
          category: "Brand Identity",
          title: "Editorial Hero Direction",
          caption:
            "Warm tactile photography anchored in understated typography.",
        },
        {
          url: "/showcase/atelier-alba-brandkit.webp",
          category: "Brand Identity",
          title: "Visual & Print Identity Kit",
          caption:
            "Cohesive system across menus, digital touchpoints, and spatial signage.",
        },
        {
          url: "/showcase/atelier-alba-ui.webp",
          category: "Web & Mobile UX",
          title: "Direct Reservation & Private Dining UI",
          caption:
            "Frictionless table and private event booking experience.",
        },
        {
          url: "/showcase/atelier-alba-ads.webp",
          category: "Growth & CRM",
          title: "High-Intent Paid Creative System",
          caption:
            "Editorial Meta acquisition campaigns driving qualified table bookings.",
        },
        {
          url: "/showcase/atelier-alba-erp.webp",
          category: "Systems & Strategy",
          title: "Hospitality Operations & CRM View",
          caption:
            "Unified guest ledger tracking repeat diners and private event pipeline.",
        },
        {
          url: "/showcase/atelier-alba-strategy.webp",
          category: "Systems & Strategy",
          title: "Full-Funnel Hospitality Growth Blueprint",
          caption:
            "Channel allocation and conversion architecture behind the 3.9× revenue lift.",
        },
      ],
      featured: true,
    },
    {
      slug: "shun-omakase",
      client: "Shun Omakase",
      title:
        "Turning a 12-seat counter into a 60-day waitlist through restraint and precision",
      sector: "F&B",
      tagline:
        "Quiet culinary identity, direct deposit booking, waitlist engine & launch campaign",
      location: "Singapore",
      year: "2025",
      result: "60-Day Waitlist",
      metrics: [
        { value: "60 Days", label: "Booked-Out Waitlist" },
        { value: "0%", label: "No-Show Rate (Deposit Flow)" },
        { value: "100%", label: "Weekday Seating Fill" },
      ],
      services: [
        "Brand Identity",
        "Deposit Web Platform",
        "Editorial Launch",
        "VIP Waitlist CRM",
      ],
      brandBg: "#18181B",
      brandInk: "#F4F4F5",
      backdropType: "shun",
      coverImage: "/showcase/shun-omakase-hero.webp",
      summary:
        "For an intimate 12-seat omakase counter, loud marketing destroys mystique. We crafted a quiet editorial web presence and precision deposit-secured waitlist engine.",
      challenge:
        "Filling weekday seatings without discounting or diluting culinary prestige.",
      solution:
        "Minimalist visual storytelling paired with direct deposit-secured seat releases and automated VIP waitlist notifications.",
      exhibits: [
        {
          url: "/showcase/shun-omakase-hero.webp",
          category: "Photography",
          title: "Counter Atmosphere & Seasonal Craft",
          caption:
            "Low-key editorial lighting celebrating knife work and seasonal produce.",
        },
        {
          url: "/showcase/shun-omakase-brand.webp",
          category: "Brand Identity",
          title: "Monochrome Culinary Mark & Print System",
          caption:
            "Restrained typographic identity across seasonal tasting menus and digital.",
        },
        {
          url: "/showcase/shun-omakase-website.webp",
          category: "Web & Mobile UX",
          title: "Seat Release & Deposit Booking Platform",
          caption:
            "Direct calendar eliminating no-shows and capturing VIP waitlist demand.",
        },
        {
          url: "/showcase/shun-omakase-ads.webp",
          category: "Growth & CRM",
          title: "Discreet Editorial Launch Campaigns",
          caption:
            "Targeted high-net-worth dining campaigns built for quiet prestige.",
        },
        {
          url: "/showcase/shun-omakase-erp.webp",
          category: "Systems & Strategy",
          title: "Waitlist & Seating Allocation Ledger",
          caption:
            "Real-time seat inventory and VIP guest preference tracking.",
        },
        {
          url: "/showcase/shun-omakase-strategy.webp",
          category: "Systems & Strategy",
          title: "Scarcity & Prestige Launch Architecture",
          caption:
            "Monthly seat-drop cadence sustaining a 60-day booked waitlist.",
        },
      ],
      featured: true,
    },
  ],
  reviews: [
    {
      id: "rev-1",
      quote:
        "NOVAERA rebuilt our entire identity and direct pre-order flow in six weeks. Within two months, direct orders overtook delivery apps and our margins transformed.",
      author: "Nadya Tan",
      role: "Founder",
      company: "Crumb & Co.",
      sector: "F&B",
    },
    {
      id: "rev-2",
      quote:
        "They don't deliver pretty decks that sit in a folder. Every design decision tied straight into our FX calculator funnel and lifted qualified CFO demos nearly 5x.",
      author: "Daniel Lim",
      role: "Co-Founder & CEO",
      company: "VelaPay",
      sector: "Fintech",
    },
    {
      id: "rev-3",
      quote:
        "Our Drop 04 campaign sold through 97% of stock in 48 hours. Having brand, storefront, and creator whitelisting under one roof eliminated every bottleneck.",
      author: "Kenji Sato",
      role: "Brand Director",
      company: "KŌR",
      sector: "Consumer",
    },
    {
      id: "rev-4",
      quote:
        "Calm, sharp, and deeply commercial. Our clinic finally looks as considered online as it feels in person, and our suite bookings stay above 90%.",
      author: "Dr. Clara Wee",
      role: "Medical Director",
      company: "MONO Wellness",
      sector: "Wellness",
    },
  ],
  finalCta: {
    headline: "Ready for your brand's next orbit?",
    buttonLabel: "Start a project",
    buttonHref: "/contact",
  },
  contact: {
    email: "novaeracreative@gmail.com",
    locations: "Singapore · Jakarta",
    instagram: "https://instagram.com/novaera.growth",
    linkedin: "https://linkedin.com/company/novaera",
    founderNote:
      "Tell us what you are building, where growth feels stuck, and what timeline you are working toward. We reply within one business day with a clear, honest perspective.",
  },
  updatedAt: "2026-12-18T18:55:00.000Z",
};
