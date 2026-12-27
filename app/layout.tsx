import type { Metadata, Viewport } from "next";
import { Anybody, Old_Standard_TT, Schibsted_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Retry } from "@/components/wave/Retry";
import { Turn } from "@/components/wave/Turn";
import { DESCRIPTION, SITE_URL, TITLE, personJsonLd } from "@/lib/seo";
import "./wave.css";

const display = Anybody({ subsets: ["latin"], axes: ["wdth"], display: "block", variable: "--font-display" });
const text = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-text" });
const print = Old_Standard_TT({ subsets: ["latin"], weight: ["400", "700"], preload: false, variable: "--font-print" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · Wave",
  },
  description: DESCRIPTION,
  applicationName: "Wave",
  authors: [{ name: "Wave", url: SITE_URL }],
  creator: "Wave",
  keywords: [
    "product engineer",
    "full-stack developer",
    "backend engineer",
    "TypeScript",
    "Next.js",
    "Postgres",
    "developer tooling",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Wave",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = { themeColor: "#2A4190" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${text.variable} ${print.variable}`}>
      <body suppressHydrationWarning>
        {children}
        {/* structured data: lets search engines render an entity, not just a page */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
        <Retry />
        <Turn />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
