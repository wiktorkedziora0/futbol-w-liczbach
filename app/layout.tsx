import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "@fontsource/anton/400.css";
import "./globals.css";
import { getSiteUrl, siteConfig } from "@/lib/site";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Futbol w liczbach — Data Analytics × SQL × Sport",
    template: "%s | Futbol w liczbach",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Futbol w liczbach",
    description: siteConfig.description,
    locale: "pl_PL",
    type: "website",
    images: [{ url: "/brand/og-futbol-w-liczbach.png", width: 1600, height: 900 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Futbol w liczbach",
    description: siteConfig.description,
    images: ["/brand/og-futbol-w-liczbach.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${GeistSans.variable} ${GeistMono.variable}`} lang="pl">
      <body>{children}</body>
    </html>
  );
}
