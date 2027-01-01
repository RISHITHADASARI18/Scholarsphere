import type { Metadata } from "next";
import schoolSeed from "@/data/scholarships/school-seed.json";
import intermediateSeed from "@/data/scholarships/intermediate-seed.json";
import diplomaSeed from "@/data/scholarships/diploma-seed.json";
import undergraduateSeed from "@/data/scholarships/undergraduate-seed.json";
import postgraduateSeed from "@/data/scholarships/postgraduate-seed.json";
import researchSeed from "@/data/scholarships/research-seed.json";
import additionalCatalogueSeed from "@/data/scholarships/additional-catalogue-seed.json";

export const SITE_NAME = "ScholarSphere";
export const DEFAULT_SITE_URL = "https://scholarsphere-rila2.vercel.app";

export const PUBLIC_STATIC_ROUTES = [
  "/",
  "/school",
  "/intermediate",
  "/diploma",
  "/undergraduate",
  "/postgraduate",
  "/research",
  "/scholarships",
  "/find-scholarships",
  "/providers/submit",
] as const;

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.origin;
      }
    } catch {
      // Fall back to the published production origin.
    }
  }
  return DEFAULT_SITE_URL;
}

export function absoluteUrl(pathname: string): string {
  const base = getSiteUrl();
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return new URL(normalized, base).toString();
}

export function isIndexableScholarship(item: {
  published?: unknown;
  verificationStatus?: unknown;
}): boolean {
  return item.published === true && item.verificationStatus === "verified";
}

type SeedRecord = {
  slug: string;
  name?: string;
  provider?: string;
  summary?: string;
  published?: boolean;
  verificationStatus?: string;
  sourceLastChecked?: string;
  sourceLastCheckedAt?: string;
};

export function getVerifiedPublishedScholarships(): SeedRecord[] {
  const all = [
    ...schoolSeed,
    ...intermediateSeed,
    ...diplomaSeed,
    ...undergraduateSeed,
    ...postgraduateSeed,
    ...researchSeed,
    ...additionalCatalogueSeed,
  ] as SeedRecord[];

  const bySlug = new Map<string, SeedRecord>();
  for (const item of all) {
    if (isIndexableScholarship(item) && !bySlug.has(item.slug)) {
      bySlug.set(item.slug, item);
    }
  }
  return [...bySlug.values()];
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  type = "website",
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
  type?: "website" | "article";
}): Metadata {
  const canonicalUrl = path ? absoluteUrl(path) : undefined;
  return {
    title,
    description,
    ...(noIndex
      ? { alternates: { canonical: null } }
      : canonicalUrl
        ? { alternates: { canonical: canonicalUrl } }
        : {}),
    openGraph: {
      title,
      description,
      siteName: SITE_NAME,
      type,
      locale: "en_IN",
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
