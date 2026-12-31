import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Personal Scholarship Finder",
  description:
    "Filter scholarships across India by education level, course, state or UT, academic score, income, and scholarship type. No account or document upload required.",
  path: "/find-scholarships",
});

export default function FindScholarshipsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
