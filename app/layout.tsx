import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { CurrencyProvider } from "@/components/CurrencyContext";
import { ThemeProvider } from "@/components/ThemeContext";
import { LanguageProvider } from "@/components/LanguageContext";
import { SiteContentProvider } from "@/components/SiteContentContext";
import { ServiceCartProvider } from "@/components/ServiceCartContext";
import { readSiteContent } from "@/lib/site-content-server";
import { Locale } from "@/lib/i18n";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "https://novaera.sg";

export async function generateMetadata(): Promise<Metadata> {
  const content = await readSiteContent();
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${content.brandName} | ${content.tagline}`,
      template: `%s | ${content.brandName}`,
    },
    description: content.description,
    applicationName: content.brandName,
    icons: {
      icon: [
        { url: "/favicon.ico?v=3", sizes: "any" },
        { url: "/brand/favicon-dark.png?v=3", type: "image/png" },
      ],
      shortcut: "/favicon.ico?v=3",
      apple: [{ url: "/apple-touch-icon.png?v=3", sizes: "180x180" }],
    },
    openGraph: {
      title: `${content.brandName} | ${content.tagline}`,
      description: content.description,
      url: SITE_URL,
      siteName: content.brandName,
      images: [{ url: content.assets.ogImage || "/og-image.jpg" }],
      type: "website",
    },
  };
}

function ConditionalClerkProvider({ children }: { children: React.ReactNode }) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  if (!publishableKey) {
    return <>{children}</>;
  }
  return (
    <ClerkProvider publishableKey={publishableKey}>{children}</ClerkProvider>
  );
}

/**
 * Geo-IP locale resolution:
 * 1. Explicit user preference cookie ("nv-lang")
 * 2. Vercel/Cloudflare Geo-IP country header:
 *    - "ID" (Indonesia) -> "id"
 *    - "SG" (Singapore) or all other countries -> "en" (100% pure English)
 */
async function resolveInitialLocale(): Promise<Locale> {
  try {
    const cookieStore = await cookies();
    const saved = cookieStore.get("nv-lang")?.value;
    if (saved === "en" || saved === "id") return saved;

    const hdrs = await headers();
    const country = (
      hdrs.get("x-vercel-ip-country") ||
      hdrs.get("cf-ipcountry") ||
      ""
    ).toUpperCase();

    if (country === "ID") return "id";
    return "en";
  } catch {
    return "en";
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [initialContent, initialLocale] = await Promise.all([
    readSiteContent(),
    resolveInitialLocale(),
  ]);

  return (
    <html lang={initialLocale} data-nv-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#1B1919" />
        <link rel="icon" href="/favicon.ico?v=3" sizes="any" />
        <link rel="icon" type="image/png" href="/brand/favicon-dark.png?v=3" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Momo+Trust+Display&family=Mona+Sans:ital,wght@0,200..900;1,200..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <ThemeProvider>
          <LanguageProvider initialLocale={initialLocale}>
            <SiteContentProvider initialContent={initialContent}>
              <CurrencyProvider>
                <ServiceCartProvider>
                  <ConditionalClerkProvider>{children}</ConditionalClerkProvider>
                </ServiceCartProvider>
              </CurrencyProvider>
            </SiteContentProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
