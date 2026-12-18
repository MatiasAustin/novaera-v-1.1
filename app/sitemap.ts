import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://novaera.sg";
  const now = new Date();

  // Core public routes
  const mainRoutes = [
    { path: "", priority: 1.0, changeFrequency: "daily" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/services/brand-visibility", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/services/customer-acquisition", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/services/digital-infrastructure", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/services/influencer-marketing", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/pricing", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/case-studies", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/portfolio", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/audit", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/qualify", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/insights", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/industries", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/careers", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/legal/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/legal/terms", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/legal/cookie", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  // Specific high-value sub-pages
  const dynamicSubpages = [
    "/case-studies/restaurant-launch",
    "/case-studies/aesthetic-clinic",
    "/case-studies/d2c-apparel",
    "/insights/meta-ads-scale",
    "/insights/websites-dont-convert",
    "/portfolio/aura-branding",
    "/portfolio/sens-clinic-creative",
    "/portfolio/haven-checkout-ui",
  ].map((slug) => ({
    path: slug,
    priority: 0.75,
    changeFrequency: "monthly" as const,
  }));

  const allEntries = [...mainRoutes, ...dynamicSubpages];

  return allEntries.map((entry) => ({
    url: `${baseUrl}${entry.path}`,
    lastModified: now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
