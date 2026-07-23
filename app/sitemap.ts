import type { MetadataRoute } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-07-23"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}${siteConfig.analysisUrl}`,
      lastModified: new Date("2026-07-23"),
      changeFrequency: "yearly",
      priority: 0.9,
    },
  ];
}
