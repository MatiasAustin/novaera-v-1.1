import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { CurrencyProvider } from "@/components/CurrencyContext";
import { ThemeProvider } from "@/components/ThemeContext";
import { SiteContentProvider } from "@/components/SiteContentContext";
import { readSiteContent } from "@/lib/site-content-server";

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
        {
          url: content.assets.favicon || "/brand/favicon-dark.png",
          type: "image/png",
        },
      ],
      apple: [
        {
          url: content.assets.appleTouchIcon || "/brand/favicon-dark.png",
          sizes: "180x180",
        },
      ],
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialContent = await readSiteContent();

  return (
    <html lang="en" data-nv-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#1B1919" />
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
          <SiteContentProvider initialContent={initialContent}>
            <CurrencyProvider>
              <ConditionalClerkProvider>{children}</ConditionalClerkProvider>
            </CurrencyProvider>
          </SiteContentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
