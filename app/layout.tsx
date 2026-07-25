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
    default: "Analityka w liczbach — publiczne portfolio analiz danych",
    template: "%s | Analityka w liczbach",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Analityka w liczbach",
    description: siteConfig.description,
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Analityka w liczbach",
    description: siteConfig.description,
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
