import type { Metadata } from "next";
import { Marcellus, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { CurrencyProvider } from "@/components/CurrencyContext";
import { ThemeProvider } from "@/components/ThemeContext";
import { SiteContentProvider } from "@/components/SiteContentContext";
import { readSiteContent } from "@/lib/site-content-server";

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-marcellus",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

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
      icon: [{ url: content.assets.favicon || "/favicon.ico", sizes: "any" }],
      apple: [
        {
          url: content.assets.appleTouchIcon || "/apple-touch-icon.png",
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
    <html
      lang="en"
      data-nv-theme="light"
      className={`${marcellus.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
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
