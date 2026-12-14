import { MetadataRoute } from "next";

// Bump this date when page content changes.
const LAST_UPDATED = new Date("2026-12-13");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://cowgirlbeefetx.com",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://cowgirlbeefetx.com/terms-of-service",
      lastModified: LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://cowgirlbeefetx.com/privacy",
      lastModified: LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
