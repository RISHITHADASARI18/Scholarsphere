import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Research & PhD Opportunity Details",
  description:
    "Research and PhD funding information on ScholarSphere. Confirm current eligibility, funding, and deadlines with the official provider.",
  noIndex: true,
});

export default function ResearchDetailLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
