import type { MetadataRoute } from "next";

const siteUrl = "https://pustamrai.com.np";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: "2026-12-16",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
