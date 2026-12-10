import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import DataNetwork from "@/components/DataNetwork";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  weight: ["400", "500"],
  display: "swap",
});

const description = `${site.name}, ${site.title} in ${site.location}. ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.title}`,
  description,
  // Every copy of the site (Vercel, GitHub Pages) names samprat.io as the original.
  alternates: { canonical: "/" },
  authors: [{ name: site.name }],
  keywords: [
    "Data Engineer",
    "Data Analyst",
    "Analytics Engineer",
    "BigQuery",
    "GCP",
    "Power BI",
    "Tableau",
    "SQL",
    "Python",
    "Los Angeles",
  ],
  openGraph: {
    title: `${site.name} | ${site.title}`,
    description,
    url: "/",
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary", title: `${site.name} | ${site.title}`, description },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

// Runs before first paint: hides hero lines only when JS is on and motion is allowed,
// so there's no flash and no hidden content for no-JS / reduced-motion visitors.
const introScript = `(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('intro-pending');setTimeout(function(){d.classList.remove('intro-pending')},4000);}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="grain text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <DataNetwork />
        <SmoothScroll>{children}</SmoothScroll>
        <Cursor />
        <Analytics />
      </body>
    </html>
  );
}
