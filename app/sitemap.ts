import type { MetadataRoute } from "next";
import {
  PUBLIC_STATIC_ROUTES,
  absoluteUrl,
  getVerifiedPublishedScholarships,
} from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = PUBLIC_STATIC_ROUTES.map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: route === "/" || route === "/scholarships" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/scholarships" ? 0.9 : 0.8,
  }));

  const seenUrls = new Set<string>(staticEntries.map((entry) => entry.url));
  const scholarshipEntries: MetadataRoute.Sitemap = [];

  for (const item of getVerifiedPublishedScholarships()) {
    const url = absoluteUrl(`/scholarships/${encodeURIComponent(item.slug)}`);
    if (seenUrls.has(url)) continue;
    seenUrls.add(url);

    const rawDate = item.sourceLastChecked || item.sourceLastCheckedAt;
    const parsedDate = rawDate ? new Date(rawDate) : undefined;
    const lastModified =
      parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate : undefined;

    scholarshipEntries.push({
      url,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return [...staticEntries, ...scholarshipEntries];
}
