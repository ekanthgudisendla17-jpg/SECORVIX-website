import type { Metadata } from "next";
import { Geist, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { siteDescription, siteTitle } from "./lib/seo";
import { siteUrl } from "./lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Render pages on each request instead of serving prerendered files.
// GoDaddy's Node hosting kept serving prerendered inner pages from an older
// build after new versions were published (only the home page updated).
// The site is small, so per-request rendering is cheap and always current.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Canonical and Open Graph tags are set per page with pageMetadata() in lib/seo.ts.
  title: {
    default: siteTitle,
    template: "%s | SECORVIX",
  },
  description: siteDescription,
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${plexMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
