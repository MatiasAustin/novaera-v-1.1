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
  tagline: "Creative, Digital & Growth Studio",
  description:
    "NOVAERA partners with ambitious consumer, F&B, fintech, and lifestyle brands across Singapore and Indonesia to build unmistakable identities, flagship websites, and compounding growth systems.",
  assets: {
    logoMark: "/logo_mark_hd_transparent.png",
    logoLight: "/logo_mark_hd_transparent.png",
    logoDark: "/logo_mark_hd_transparent.png",
    favicon: "/favicon.ico",
    appleTouchIcon: "/apple-touch-icon.png",
    ogImage: "/og-image.jpg",
  },
  theme: {
    accentLight: "#F26A55",
    accentDark: "#FF7A66",
    announcementBg: "#C94E3B",
    announcementText: "#FFFFFF",
  },
  announcement: {
    enabled: true,
    text: "Step inside our interactive 3D brand sculpture",
    linkLabel: "Explore Novaera 3D World",
    href: "/world",
  },
  hero: {
    headline: "The creative & growth studio for ambitious brands",
    closingHeadline: "Ambitious brands, made unmistakable",
    manifestoWords: ["CRAFT", "CLARITY", "IDENTITY", "SYSTEMS", "GROWTH"],
    metrics: [
      { value: "35+", label: "brands transformed" },
      { value: "5.0 ★", label: "client rating" },
      { value: "3.8x", label: "avg campaign ROAS" },
      { value: "SG · ID", label: "regional studio" },
    ],
  },
  statement: {
    prefix:
      "From launch to regional expansion, NOVAERA helps ambitious brands in",
    sectors: [
      { label: "F&B", slug: "F&B" },
      { label: "fintech", slug: "Fintech" },
      { label: "consumer", slug: "Consumer" },
      { label: "wellness", slug: "Wellness" },
      { label: "hospitality", slug: "Hospitality" },
    ],
    suffix:
      "and modern commerce build identities that earn trust and systems that fuel measurable growth.",
  },
  services: [
    {
      id: "brand",
      title: "Brand identities & systems",
      description: "Human-crafted visual worlds built to command category authority",
      href: "/services#brand",
      glyphType: "orbit",
      deliverables: [
        "Brand strategy & positioning",
        "Visual identity & wordmark systems",
        "Packaging, print & tactile guidelines",
        "Art direction & editorial photography",
      ],
    },
    {
      id: "digital",
      title: "Flagship websites & commerce",
      description: "Fast, conversion-engineered digital storefronts and booking flows",
      href: "/services#digital",
      glyphType: "grid",
      deliverables: [
        "Custom Next.js & Shopify Plus storefronts",
        "Interactive 3D & motion design",
        "Direct-to-consumer checkout & CRM flows",
        "Performance SEO & analytics instrumentation",
      ],
    },
    {
      id: "growth",
      title: "Performance & creator growth",
      description: "Paid acquisition, creator whitelisting, and retention that compound",
      href: "/services#growth",
      glyphType: "wave",
      deliverables: [
        "Meta & TikTok performance campaigns",
        "Regional creator sourcing & whitelisting",
        "WhatsApp & CRM lifecycle automation",
        "Creative testing & attribution dashboards",
      ],
    },
  ],
  jumpTiles: [
    {
      id: "about",
      label: "About",
      href: "/about",
      image: "/showcase/v5/mono-arch-2.webp",
    },
    {
      id: "work",
      label: "Work",
      href: "/work",
      image: "/showcase/v5/crumb-brandkit.webp",
    },
    {
      id: "lab",
      label: "Lab & 3D",
      href: "/lab",
      image: "/showcase/v5/vela-website.webp",
    },
    {
      id: "contact",
      label: "Contact",
      href: "/contact",
      image: "/showcase/v5/kor-lookbook-2.webp",
    },
  ],
  projects: [
    {
      slug: "crumb-and-co",
      client: "Crumb & Co.",
      title: "Escaping 30% delivery fees with a tactile bakery identity & direct pre-order engine",
      sector: "F&B",
      tagline: "Artisan boulangerie identity, direct e-commerce & WhatsApp morning bake club",
      location: "Jakarta & Singapore",
      year: "2026",
      result: "+240% Direct Pre-Orders",
      services: ["Brand Identity", "Web Storefront", "Packaging", "WhatsApp CRM"],
      brandBg: "#1E40AF",
      brandInk: "#FAF3E0",
      backdropType: "crumb",
      coverImage: "/showcase/v5/crumb-brandkit.webp",
      summary:
        "Crumb & Co. had cult-level morning queues but lost 30% margin to third-party delivery apps. We rebuilt their visual identity, packaging, direct Box-of-6 web storefront, and 6:45 AM WhatsApp drop club.",
      challenge:
        "74% of delivery revenue went through aggregators with zero customer ownership and generic packaging that failed to travel on social.",
      solution:
        "A cobalt-and-oatmeal boulangerie identity paired with a 3-step mobile QRIS pre-order storefront and automated morning bake alerts to 6,800+ regulars.",
      exhibits: [
        {
          url: "/showcase/v5/crumb-brandkit.webp",
          category: "Brand Identity",
          title: "Cobalt & Cultured Butter Identity",
          caption: "Display wordmark, monogram, and stamped kraft packaging system.",
        },
        {
          url: "/showcase/v5/crumb-website.webp",
          category: "Web Storefront",
          title: "Direct Box-of-6 Pre-Order Storefront",
          caption: "Zero-markup bakery e-commerce with live oven-batch slots.",
        },
        {
          url: "/showcase/v5/crumb-packaging-menu.webp",
          category: "Packaging & Print",
          title: "Counter Menu, Pastry Sleeve & QR Insert",
          caption: "In-store print system converting aggregator orders into direct buyers.",
        },
        {
          url: "/showcase/v5/crumb-photo.webp",
          category: "Photography",
          title: "Morning Counter Editorial Shoot",
          caption: "Natural window-light photography capturing laminated crust texture.",
        },
      ],
      featured: true,
    },
    {
      slug: "velapay",
      client: "VelaPay",
      title: "Category-defining B2B treasury brand & live FX calculator for Series A scale",
      sector: "Fintech",
      tagline: "Obsidian & ultraviolet fintech identity, metal card unboxing & interactive FX funnel",
      location: "Singapore",
      year: "2026",
      result: "4.4% CFO Conversion",
      services: ["Brand Identity", "Product UI", "Conversion Funnel", "Developer Docs"],
      brandBg: "#120B29",
      brandInk: "#F5F3FF",
      backdropType: "velapay",
      coverImage: "/showcase/v5/vela-website.webp",
      summary:
        "VelaPay needed to break out of generic blue-bank SaaS aesthetics to win Singapore and Jakarta CFOs moving S$48M+ monthly across borders.",
      challenge:
        "Static demo forms converted at just 0.9% and enterprise buyers perceived the previous brand as an early-stage tool.",
      solution:
        "An anodized obsidian-and-ultraviolet brand world, 18g metal corporate card packaging, and a live 30-second SWIFT vs. VelaPay FX calculator.",
      exhibits: [
        {
          url: "/showcase/v5/vela-brandkit.webp",
          category: "Brand Identity",
          title: "Obsidian & Ultraviolet Identity System",
          caption: "Lowercase geometric wordmark and precision fintech typography.",
        },
        {
          url: "/showcase/v5/vela-website.webp",
          category: "Product UI",
          title: "Dark-Mode Mobile Treasury Experience",
          caption: "Live SGD liquidity views paired with virtual card controls.",
        },
        {
          url: "/showcase/v5/vela-fx-calculator.webp",
          category: "Conversion Funnel",
          title: "30-Second SWIFT vs. VelaPay Calculator",
          caption: "Interactive fee comparator that lifted CFO conversion nearly 5x.",
        },
        {
          url: "/showcase/v5/vela-card-unboxing.webp",
          category: "Card & Packaging",
          title: "18g Anodized Metal Card & Spot-UV Box",
          caption: "Executive unboxing with tap-to-activate NFC onboarding.",
        },
      ],
      featured: true,
    },
    {
      slug: "kor-running",
      client: "KŌR",
      title: "High-velocity running apparel drop engine selling 97% of inventory in 48 hours",
      sector: "Consumer",
      tagline: "Kinetic running identity, gated SMS drop storefront & 30-pacer creator whitelisting",
      location: "Singapore · Jakarta · Tokyo",
      year: "2026",
      result: "5.2x Creator ROAS",
      services: ["Brand Identity", "DTC Storefront", "Creator Whitelisting", "Community Events"],
      brandBg: "#C2410C",
      brandInk: "#FFF7ED",
      backdropType: "kor",
      coverImage: "/showcase/v5/kor-lookbook-2.webp",
      summary:
        "KŌR engineers ultralight tropical running gear. We built their kinetic visual language, gated SMS drop commerce flow, and regional pacer whitelisting engine.",
      challenge:
        "Competing against global sportswear giants on paid social without burning acquisition margin.",
      solution:
        "A signal burnt-orange kinetic identity, 5AM run club activations, and 30 marathon pacer whitelisting ads feeding a 2-hour early-access SMS drop.",
      exhibits: [
        {
          url: "/showcase/v5/kor-brandkit.webp",
          category: "Brand Identity",
          title: "Kinetic Italic & Signal Amber System",
          caption: "Motion-blurred editorial direction built for humid city miles.",
        },
        {
          url: "/showcase/v5/kor-website.webp",
          category: "DTC Storefront",
          title: "Drop 04 Kinetic Storefront",
          caption: "Full-bleed product showcase engineered for mobile drop spikes.",
        },
        {
          url: "/showcase/v5/kor-pacer-whitelisting.webp",
          category: "Creator Whitelisting",
          title: "30-Pacer Paid Partnership Engine",
          caption: "Native creator ads achieving 5.2x blended ROAS across 3 cities.",
        },
        {
          url: "/showcase/v5/kor-garment-tags.webp",
          category: "Packaging",
          title: "Reflective Hangtags & Ripstop Wet Pouch",
          caption: "Zero single-use plastic packaging doubling as post-run gear storage.",
        },
      ],
      featured: true,
    },
    {
      slug: "mono-wellness",
      client: "MONO",
      title: "Architectural calm & automated booking concierge for a modern longevity clinic",
      sector: "Wellness",
      tagline: "Travertine brand identity, mobile booking UX & WhatsApp patient concierge",
      location: "Singapore",
      year: "2026",
      result: "92% Suite Occupancy",
      services: ["Brand Identity", "Booking Platform", "WhatsApp Concierge", "Photography"],
      brandBg: "#DCD6CC",
      brandInk: "#171717",
      backdropType: "mono",
      coverImage: "/showcase/v5/mono-photo.webp",
      summary:
        "MONO redefines preventative wellness in Singapore. We replaced clinical stock aesthetics with architectural minimalism and a frictionless mobile booking concierge.",
      challenge:
        "High-intent visitors dropped off on phone-only booking flows and inconsistent clinical visuals undermined premium pricing.",
      solution:
        "A serene travertine-and-obsidian visual system, 60-second mobile appointment booking, and automated WhatsApp pre-visit preparation.",
      exhibits: [
        {
          url: "/showcase/v5/mono-brandkit.webp",
          category: "Brand Identity",
          title: "Travertine & Obsidian Identity",
          caption: "Restrained editorial typography and tactile stationery suite.",
        },
        {
          url: "/showcase/v5/mono-website.webp",
          category: "Web Platform",
          title: "Editorial Clinic Flagship",
          caption: "Calm, high-trust digital experience with transparent treatment journeys.",
        },
        {
          url: "/showcase/v5/mono-mobile-booking.webp",
          category: "Mobile UX",
          title: "60-Second Suite Reservation Flow",
          caption: "Direct calendar sync eliminating back-and-forth reception calls.",
        },
        {
          url: "/showcase/v5/mono-arch-2.webp",
          category: "Photography",
          title: "Architectural Space Direction",
          caption: "Natural shadow studies highlighting stone, timber, and quiet luxury.",
        },
      ],
      featured: true,
    },
    {
      slug: "atelier-alba",
      client: "Atelier Alba",
      title: "Full-stack luxury hospitality repositioning and direct table acquisition",
      sector: "Hospitality",
      tagline: "Brand direction, reservation platform & performance acquisition system",
      location: "Singapore",
      year: "2025",
      result: "3.9x Revenue Lift",
      services: ["Brand Direction", "Web Platform", "Paid Acquisition", "CRM"],
      brandBg: "#26211D",
      brandInk: "#F5EFE8",
      backdropType: "alba",
      coverImage: "/showcase/atelier-alba-hero.webp",
      summary:
        "A complete digital and creative overhaul uniting editorial storytelling, bespoke reservation UX, and high-intent paid acquisition for Atelier Alba.",
      challenge:
        "Fragmented creative vendors produced visuals disconnected from reservation conversion.",
      solution:
        "Unified brand kit, bespoke reservation interface, and full-funnel Meta acquisition tracked directly to seated bookings.",
      exhibits: [
        {
          url: "/showcase/atelier-alba-hero.webp",
          category: "Brand Direction",
          title: "Editorial Hero Direction",
          caption: "Warm tactile photography anchored in understated typography.",
        },
        {
          url: "/showcase/atelier-alba-ui.webp",
          category: "Web Platform",
          title: "Direct Reservation Experience",
          caption: "Frictionless table and private dining inquiry flow.",
        },
        {
          url: "/showcase/atelier-alba-brandkit.webp",
          category: "Brand Kit",
          title: "Visual & Print System",
          caption: "Cohesive identity across menus, digital touchpoints, and signage.",
        },
      ],
      featured: true,
    },
    {
      slug: "shun-omakase",
      client: "Shun Omakase",
      title: "Turning a 12-seat counter into a 60-day waitlist through restraint and precision",
      sector: "F&B",
      tagline: "Quiet culinary identity, direct deposit booking & editorial launch campaign",
      location: "Singapore",
      year: "2025",
      result: "60-Day Waitlist",
      services: ["Brand Identity", "Web Platform", "Editorial Launch", "CRM"],
      brandBg: "#18181B",
      brandInk: "#F4F4F5",
      backdropType: "shun",
      coverImage: "/showcase/shun-omakase-hero.webp",
      summary:
        "For an intimate 12-seat omakase counter, loud marketing destroys mystique. We crafted a quiet editorial web presence and precision waitlist engine.",
      challenge:
        "Filling weekday seatings without discounting or diluting culinary prestige.",
      solution:
        "Minimalist visual storytelling paired with direct deposit-secured seat releases and VIP waitlist notifications.",
      exhibits: [
        {
          url: "/showcase/shun-omakase-hero.webp",
          category: "Art Direction",
          title: "Counter Atmosphere & Craft",
          caption: "Low-key editorial lighting celebrating seasonal ingredients.",
        },
        {
          url: "/showcase/shun-omakase-website.webp",
          category: "Web Platform",
          title: "Seat Release & Deposit Flow",
          caption: "Direct booking calendar eliminating no-shows.",
        },
        {
          url: "/showcase/shun-omakase-brand.webp",
          category: "Brand Identity",
          title: "Monochrome Culinary Mark",
          caption: "Restrained typographic system across printed menus and digital.",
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
    headline: "Dare to outpace the ordinary?",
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
  updatedAt: "2026-12-18T17:40:00.000Z",
};
