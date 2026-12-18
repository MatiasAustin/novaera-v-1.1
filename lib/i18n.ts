export type Locale = "en" | "id";

export interface CopyDictionary {
  nav: {
    work: string;
    lab: string;
    world3d: string;
    company: string;
    startProject: string;
    about: string;
    services: string;
    portfolio: string;
    caseStudies: string;
    pricing: string;
    contact: string;
    appearance: string;
    lightMode: string;
    darkMode: string;
    announceText: string;
    announceCta: string;
  };
  hero: {
    featuredWork: string;
    orbitalDiscipline: string;
    headline: string;
    subheadline: string;
    closingHeadline: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: Array<{ value: string; label: string }>;
  };
  statement: {
    eyebrow: string;
    prefix: string;
    suffix: string;
  };
  services: {
    eyebrow: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
      href: string;
      glyphType: "orbit" | "grid" | "wave";
    }>;
  };
  jumpTo: {
    eyebrow: string;
    tiles: Array<{
      id: "portfolio" | "case-studies" | "world" | "pricing";
      label: string;
      subtitle: string;
      href: string;
    }>;
  };
  work: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    allCaseStudies: string;
    viewArchive: string;
    exhibitsSuffix: string;
  };
  pricing: {
    entryEyebrow: string;
    entryHeadline: string;
    entrySubtitle: string;
    startingFrom: string;
    addToScope: string;
    addedToScope: string;
    bookNow: string;
    retainerEyebrow: string;
    retainerHeadline: string;
    compareAll: string;
    recommended: string;
    perMonth: string;
    selectedInScope: string;
    selectPrefix: string;
    minEngagement: string;
  };
  roadmap: {
    eyebrow: string;
    headline: string;
    reviewsEyebrow: string;
    reviewsHeadline: string;
    steps: Array<{
      phase: string;
      label: string;
      title: string;
      summary: string;
      items: string[];
    }>;
  };
  cta: {
    headline: string;
    button: string;
  };
  cart: {
    selectedScope: string;
    bookScope: string;
  };
  contact: {
    eyebrow: string;
    headline: string;
    founderNote: string;
    directEmail: string;
    copy: string;
    copied: string;
    replyNote: string;
    scopeTitle: string;
    scopeHint: string;
    addService: string;
    closeList: string;
    otherCustom: string;
    otherCustomActive: string;
    otherPlaceholder: string;
    estimatedScope: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    projectInfoLabel: string;
    projectInfoPlaceholder: string;
    submitIdle: string;
    submitWithCount: (n: number) => string;
    submitting: string;
    successEyebrow: string;
    successTitle: (name: string) => string;
    successBody: (email: string) => string;
    attachedListTitle: string;
  };
  footer: {
    rights: string;
    privacy: string;
    terms: string;
    contact: string;
    sitemap: string;
  };
}

export const DICTIONARY: Record<Locale, CopyDictionary> = {
  en: {
    nav: {
      work: "Work",
      lab: "Lab",
      world3d: "3D World",
      company: "Company",
      startProject: "Start a project",
      about: "About us",
      services: "Services",
      portfolio: "Portfolio",
      caseStudies: "Case studies",
      pricing: "Pricing",
      contact: "Contact",
      appearance: "Appearance",
      lightMode: "Light mode",
      darkMode: "Dark mode",
      announceText: "Step inside our interactive 3D Novaera orbital planet",
      announceCta: "Explore Novaera 3D World",
    },
    hero: {
      featuredWork: "Featured Work",
      orbitalDiscipline: "Orbital Discipline · 3D Studio ↗",
      headline: "Build Brands That Scale",
      subheadline:
        "Creative, digital & performance growth systems for ambitious brands across Singapore and Indonesia.",
      closingHeadline:
        "Visibility, acquisition & digital systems engineered as one.",
      primaryCta: "Start a Project",
      secondaryCta: "Explore 3D Planet",
      metrics: [
        { value: "35+", label: "Brands Transformed" },
        { value: "3.8x", label: "Average Campaign ROAS" },
        { value: "5.0 ★", label: "Founder Rating" },
        { value: "SG · ID", label: "Regional Studio" },
      ],
    },
    statement: {
      eyebrow: "Built for compounding growth",
      prefix:
        "Most agencies sell isolated content. NOVAERA engineers unified brand and growth systems for leaders in",
      suffix:
        "so every visual asset, storefront, and campaign compounds into owned revenue.",
    },
    services: {
      eyebrow: "What we do",
      items: [
        {
          id: "brand",
          title: "Brand Visibility & Identity",
          description:
            "Clear, consistent, and memorable visual worlds built to command category authority.",
          href: "/services#brand",
          glyphType: "orbit",
        },
        {
          id: "digital",
          title: "Flagship Websites & Commerce",
          description:
            "High-speed digital storefronts, direct booking flows, and interactive 3D experiences.",
          href: "/services#digital",
          glyphType: "grid",
        },
        {
          id: "creators",
          title: "Creator & KOL Systems",
          description:
            "Regional creator sourcing, paid partnership whitelisting, and community-led launches.",
          href: "/services#creators",
          glyphType: "wave",
        },
        {
          id: "growth",
          title: "Acquisition & CRM Infrastructure",
          description:
            "Paid media pipelines, WhatsApp retention clubs, and automated client databases.",
          href: "/services#growth",
          glyphType: "orbit",
        },
      ],
    },
    jumpTo: {
      eyebrow: "Jump to",
      tiles: [
        {
          id: "portfolio",
          label: "Portfolio",
          subtitle: "54+ visual exhibits",
          href: "/portfolio",
        },
        {
          id: "case-studies",
          label: "Case Studies",
          subtitle: "Verified revenue lift",
          href: "/case-studies",
        },
        {
          id: "world",
          label: "3D & Lab",
          subtitle: "Interactive orbital world",
          href: "/world",
        },
        {
          id: "pricing",
          label: "Pricing",
          subtitle: "Modular scopes & retainers",
          href: "/pricing",
        },
      ],
    },
    work: {
      eyebrow: "Portfolio & Case Studies",
      headline: "Selected work",
      subtitle:
        "Each brand keeps its own distinct visual identity while running on NOVAERA's unified digital and performance architecture.",
      allCaseStudies: "Explore all case studies →",
      viewArchive: "View full portfolio archive (54+ visual exhibits)",
      exhibitsSuffix: "exhibits",
    },
    pricing: {
      entryEyebrow: "Modular entry scopes",
      entryHeadline: "Start with what you need.",
      entrySubtitle:
        "Select one or more services to attach directly to your project brief — or pick a custom scope on the booking page.",
      startingFrom: "Starting from",
      addToScope: "+ Add to Scope",
      addedToScope: "✓ Added to Scope",
      bookNow: "Book →",
      retainerEyebrow: "Integrated growth retainers",
      retainerHeadline: "Need a full growth partner?",
      compareAll: "Compare all 16 services & packages →",
      recommended: "Recommended · ",
      perMonth: "/ month",
      selectedInScope: "✓ Selected in Scope",
      selectPrefix: "+ Select",
      minEngagement: "Minimum engagement: 3 months",
    },
    roadmap: {
      eyebrow: "90-Day Operating Cadence",
      headline: "Growth requires data. Data requires rhythm.",
      reviewsEyebrow: "Founder perspective",
      reviewsHeadline: "Trusted by growing brands",
      steps: [
        {
          phase: "Month 01",
          label: "Build",
          title: "Foundation & Architecture",
          summary:
            "Establish visual authority, tracking instrumentation, conversion storefront, and CRM pipelines.",
          items: [
            "Brand & conversion audit",
            "Visual system & storefront build",
            "Pixel, CAPI & analytics setup",
            "CRM & WhatsApp automation rules",
          ],
        },
        {
          phase: "Month 02",
          label: "Optimize",
          title: "Creative & Funnel Testing",
          summary:
            "Identify winning hooks, creator angles, and audience cohorts backed by live conversion data.",
          items: [
            "Structured creative sprints",
            "Creator seeding & whitelisting",
            "Landing page & offer iteration",
            "Baseline CAC & ROAS validation",
          ],
        },
        {
          phase: "Month 03",
          label: "Scale",
          title: "Compounding Expansion",
          summary:
            "Scale profitable acquisition channels while automated retention compounds customer lifetime value.",
          items: [
            "Budget scaling on winning cohorts",
            "Regional market expansion (SG / ID)",
            "Retention & VIP broadcast automation",
            "Executive revenue attribution reporting",
          ],
        },
      ],
    },
    cta: {
      headline: "Ready for your brand's next orbit?",
      button: "Start a project",
    },
    cart: {
      selectedScope: "Selected Scope",
      bookScope: "Book Scope →",
    },
    contact: {
      eyebrow: "Start a project",
      headline: "Let's build what comes next.",
      founderNote:
        "Tell us what you are building, where growth feels stuck, and what timeline you are working toward. We reply within one business day with a clear, honest perspective.",
      directEmail: "Direct email",
      copy: "Copy",
      copied: "Copied",
      replyNote: "Singapore · Jakarta · Replies within 1 business day",
      scopeTitle: "Selected Service Scope",
      scopeHint:
        "Selected services are automatically attached to your project brief for our team.",
      addService: "+ Add Service",
      closeList: "Close List ×",
      otherCustom: "+ Other (Custom)",
      otherCustomActive: "✓ Other (Custom)",
      otherPlaceholder:
        "Describe your custom scope (e.g. Full Rebrand + 3D Web + POS Integration)...",
      estimatedScope: "Estimated Starting Scope",
      nameLabel: "Name *",
      namePlaceholder: "Your full name",
      emailLabel: "Email *",
      emailPlaceholder: "you@company.com",
      companyLabel: "Company / Brand",
      companyPlaceholder: "Brand name or website",
      phoneLabel: "WhatsApp / Phone",
      phonePlaceholder: "+65 / +62 ...",
      projectInfoLabel: "Project information *",
      projectInfoPlaceholder:
        "Tell us about your goals, timeline, and target launch...",
      submitIdle: "Send Project Brief →",
      submitWithCount: (n) => `Send Project Brief (${n} Services Attached) →`,
      submitting: "Sending brief & scope...",
      successEyebrow: "Brief & Scope Received",
      successTitle: (name) => `Thank you, ${name}.`,
      successBody: (email) =>
        `Your project brief and selected service scope have been attached and sent to our team. We will reply to ${email} within one business day.`,
      attachedListTitle: "Attached Services",
    },
    footer: {
      rights: "All rights reserved.",
      privacy: "Privacy policy",
      terms: "Terms",
      contact: "Contact",
      sitemap: "Sitemap",
    },
  },

  id: {
    nav: {
      work: "Karya",
      lab: "Lab",
      world3d: "Dunia 3D",
      company: "Studio",
      startProject: "Mulai Proyek",
      about: "Tentang Kami",
      services: "Layanan",
      portfolio: "Portofolio",
      caseStudies: "Studi Kasus",
      pricing: "Harga",
      contact: "Kontak",
      appearance: "Tampilan",
      lightMode: "Mode terang",
      darkMode: "Mode gelap",
      announceText: "Jelajahi planet orbital 3D interaktif NOVAERA",
      announceCta: "Masuk Dunia 3D",
    },
    hero: {
      featuredWork: "Karya Pilihan",
      orbitalDiscipline: "Disiplin Orbital · Studio 3D ↗",
      headline: "Bangun Brand Siap Skala Besar",
      subheadline:
        "Sistem kreatif, digital, dan performa pertumbuhan untuk brand ambisius di Indonesia dan Singapura.",
      closingHeadline:
        "Visibilitas, akuisisi & infrastruktur digital dalam satu sistem.",
      primaryCta: "Mulai Proyek",
      secondaryCta: "Jelajahi Planet 3D",
      metrics: [
        { value: "35+", label: "Brand Bertransformasi" },
        { value: "3.8x", label: "Rata-rata ROAS Kampanye" },
        { value: "5.0 ★", label: "Rating Founder" },
        { value: "ID · SG", label: "Studio Regional" },
      ],
    },
    statement: {
      eyebrow: "Dirancang untuk pertumbuhan berkelanjutan",
      prefix:
        "Kebanyakan agensi hanya menjual konten terpisah. NOVAERA membangun sistem brand dan pertumbuhan terpadu untuk pemimpin di sektor",
      suffix:
        "sehingga setiap aset visual, website, dan kampanye berlipat ganda menjadi pendapatan nyata.",
    },
    services: {
      eyebrow: "Layanan Kami",
      items: [
        {
          id: "brand",
          title: "Identitas & Visibilitas Brand",
          description:
            "Sistem visual yang tegas, konsisten, dan berkarakter untuk memimpin kategori pasar Anda.",
          href: "/services#brand",
          glyphType: "orbit",
        },
        {
          id: "digital",
          title: "Website Flagship & E-Commerce",
          description:
            "Website berkecepatan tinggi, alur booking langsung, dan pengalaman 3D interaktif.",
          href: "/services#digital",
          glyphType: "grid",
        },
        {
          id: "creators",
          title: "Sistem Kreator & KOL",
          description:
            "Kurasi kreator regional, whitelisting iklan berbayar, dan peluncuran berbasis komunitas.",
          href: "/services#creators",
          glyphType: "wave",
        },
        {
          id: "growth",
          title: "Akuisisi & Infrastruktur CRM",
          description:
            "Pipeline iklan berbayar, klub retensi WhatsApp, dan otomasi database pelanggan.",
          href: "/services#growth",
          glyphType: "orbit",
        },
      ],
    },
    jumpTo: {
      eyebrow: "Navigasi Cepat",
      tiles: [
        {
          id: "portfolio",
          label: "Portofolio",
          subtitle: "54+ karya visual lengkap",
          href: "/portfolio",
        },
        {
          id: "case-studies",
          label: "Studi Kasus",
          subtitle: "Dampak pendapatan terukur",
          href: "/case-studies",
        },
        {
          id: "world",
          label: "Dunia 3D & Lab",
          subtitle: "Eksplorasi orbital interaktif",
          href: "/world",
        },
        {
          id: "pricing",
          label: "Harga & Paket",
          subtitle: "Layanan modular & retainer",
          href: "/pricing",
        },
      ],
    },
    work: {
      eyebrow: "Portofolio & Studi Kasus",
      headline: "Karya pilihan",
      subtitle:
        "Setiap klien mempertahankan karakter brand uniknya sambil berjalan di atas arsitektur digital dan pertumbuhan NOVAERA.",
      allCaseStudies: "Lihat semua studi kasus →",
      viewArchive: "Lihat arsip portofolio lengkap (54+ karya visual)",
      exhibitsSuffix: "karya",
    },
    pricing: {
      entryEyebrow: "Layanan modular",
      entryHeadline: "Mulai dari yang paling dibutuhkan.",
      entrySubtitle:
        "Pilih satu atau beberapa layanan untuk dilampirkan langsung ke brief proyek Anda — atau pilih opsi kustom di halaman pemesanan.",
      startingFrom: "Mulai dari",
      addToScope: "+ Tambah Layanan",
      addedToScope: "✓ Terpilih",
      bookNow: "Pesan →",
      retainerEyebrow: "Paket retainer terpadu",
      retainerHeadline: "Butuh partner pertumbuhan penuh?",
      compareAll: "Bandingkan semua 16 layanan & paket →",
      recommended: "Direkomendasikan · ",
      perMonth: "/ bulan",
      selectedInScope: "✓ Dipilih di Brief",
      selectPrefix: "+ Pilih",
      minEngagement: "Komitmen minimum: 3 bulan",
    },
    roadmap: {
      eyebrow: "Ritme Operasional 90 Hari",
      headline: "Pertumbuhan butuh data. Data butuh ritme.",
      reviewsEyebrow: "Kata para founder",
      reviewsHeadline: "Dipercaya brand yang bertumbuh",
      steps: [
        {
          phase: "Bulan 01",
          label: "Fondasi",
          title: "Arsitektur & Sistem",
          summary:
            "Membangun otoritas visual, instrumen tracking, website konversi, dan pipeline CRM.",
          items: [
            "Audit brand & konversi",
            "Sistem visual & pembangunan website",
            "Setup Pixel, CAPI & analitik",
            "Otomasi CRM & WhatsApp",
          ],
        },
        {
          phase: "Bulan 02",
          label: "Optimasi",
          title: "Pengujian Kreatif & Funnel",
          summary:
            "Menemukan sudut kreatif, kreator, dan segmen audiens terbaik berbasis data konversi nyata.",
          items: [
            "Sprint kreatif terstruktur",
            "Seeding & whitelisting kreator",
            "Iterasi landing page & penawaran",
            "Validasi CAC & ROAS dasar",
          ],
        },
        {
          phase: "Bulan 03",
          label: "Skala",
          title: "Ekspansi Berlipat Ganda",
          summary:
            "Meningkatkan anggaran pada kanal terkuat sambil retensi otomatis melipatgandakan nilai pelanggan.",
          items: [
            "Skala budget pada audiens terbaik",
            "Ekspansi pasar regional (ID / SG)",
            "Otomasi retensi & broadcast VIP",
            "Laporan atribusi pendapatan eksekutif",
          ],
        },
      ],
    },
    cta: {
      headline: "Siap membawa brand Anda ke orbit berikutnya?",
      button: "Mulai proyek",
    },
    cart: {
      selectedScope: "Layanan Terpilih",
      bookScope: "Lanjut Pesan →",
    },
    contact: {
      eyebrow: "Mulai proyek",
      headline: "Mari bangun langkah besar berikutnya.",
      founderNote:
        "Ceritakan apa yang sedang Anda bangun, hambatan pertumbuhan saat ini, dan target waktu Anda. Kami membalas dalam 1 hari kerja dengan arahan yang jelas.",
      directEmail: "Email langsung",
      copy: "Salin",
      copied: "Tersalin",
      replyNote: "Jakarta · Singapura · Balasan dalam 1 hari kerja",
      scopeTitle: "Layanan yang Dipilih",
      scopeHint:
        "Layanan yang Anda pilih akan otomatis terlampir pada brief proyek untuk tim admin kami.",
      addService: "+ Tambah Layanan",
      closeList: "Tutup Daftar ×",
      otherCustom: "+ Lainnya (Kustom)",
      otherCustomActive: "✓ Lainnya (Kustom)",
      otherPlaceholder:
        "Tuliskan kebutuhan layanan kustom Anda (mis. Rebranding + Web 3D + Integrasi POS)...",
      estimatedScope: "Estimasi Awal Layanan",
      nameLabel: "Nama *",
      namePlaceholder: "Nama lengkap Anda",
      emailLabel: "Email *",
      emailPlaceholder: "nama@perusahaan.com",
      companyLabel: "Perusahaan / Brand",
      companyPlaceholder: "Nama brand atau website",
      phoneLabel: "WhatsApp / Telepon",
      phonePlaceholder: "+62 / +65 ...",
      projectInfoLabel: "Informasi proyek *",
      projectInfoPlaceholder:
        "Ceritakan target, lini masa, dan kebutuhan proyek Anda...",
      submitIdle: "Kirim Brief Proyek →",
      submitWithCount: (n) => `Kirim Brief Proyek (${n} Layanan Terlampir) →`,
      submitting: "Mengirim brief & layanan...",
      successEyebrow: "Brief & Layanan Diterima",
      successTitle: (name) => `Terima kasih, ${name}.`,
      successBody: (email) =>
        `Brief proyek beserta daftar layanan terpilih Anda telah diterima tim kami. Kami akan membalas ke ${email} dalam 1 hari kerja.`,
      attachedListTitle: "Layanan Terlampir",
    },
    footer: {
      rights: "Seluruh hak cipta dilindungi.",
      privacy: "Kebijakan privasi",
      terms: "Syarat & ketentuan",
      contact: "Kontak",
      sitemap: "Peta Situs",
    },
  },
};
