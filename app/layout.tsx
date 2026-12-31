import type { Metadata } from "next";
import "./globals.css";
import { SITE_NAME, absoluteUrl, getSiteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "ScholarSphere — Find the support to go further",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Discover scholarships across India. Explore opportunities, understand eligibility and apply through official provider websites.",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: "ScholarSphere — Find the support to go further",
    description:
      "Discover scholarships across India. Explore opportunities, understand eligibility and apply through official provider websites.",
    url: absoluteUrl("/"),
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "ScholarSphere — Find the support to go further",
    description:
      "Discover scholarships across India. Explore opportunities, understand eligibility and apply through official provider websites.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
