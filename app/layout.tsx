import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import SiteHeader from "@/components/v2/SiteHeader";
import SiteFooter from "@/components/v2/SiteFooter";
import PreviewBanner from "@/components/v2/PreviewBanner";
import { SITE_URL, isPublicRelease } from "@/lib/site";

// Self-hosted (latin subset, SIL Open Font License; see app/fonts/OFL-*.txt).
// next/font/google fetched them at build time and Google Fonts intermittently
// returns extensionless file URLs that Next 14 cannot handle, failing the build.
const cormorant = localFont({
  variable: "--font-cormorant",
  src: [
    { path: "./fonts/CormorantGaramond-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/CormorantGaramond-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/CormorantGaramond-600.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const dmSans = localFont({
  variable: "--font-dm-sans",
  src: [
    { path: "./fonts/DMSans-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/DMSans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/DMSans-500.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const DESCRIPTION =
  "Practical procedures and checklists to help veterinary surgical teams implement a systematic approach to surgical site infection prevention.";

const TITLE = "VetSSI — Putting SSI Prevention into Practice";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | VetSSI",
  },
  description: DESCRIPTION,
  keywords: [
    "veterinary surgical site infection",
    "SSI prevention",
    "veterinary surgical safety checklist",
    "perioperative infection control",
    "veterinary aseptic technique",
    "SSI surveillance",
  ],
  authors: [{ name: "VetSSI" }],
  creator: "VetSSI",
  verification: {
    google: "k0FA6zqwmkpSKdmfQ1e-gFIFgdFptCcSVJ5NTaVmWvI",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: "VetSSI",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  // Kept in step with app/robots.ts: a non-canonical deploy of draft clinical
  // content is not indexable.
  robots:
    isPublicRelease
      ? {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large" },
        }
      : { index: false, follow: false },
  alternates: {
    canonical: SITE_URL,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VetSSI",
  url: SITE_URL,
  description:
    "A noncommercial educational resource for veterinary surgical site infection prevention.",
  sameAs: [],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "VetSSI",
  url: SITE_URL,
  description: DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col font-sans">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Script
          id="schema-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Script
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {isPublicRelease ? null : <PreviewBanner />}
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
