import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Submit a Scholarship for Review",
  description:
    "Universities, companies, government bodies, and foundations can submit scholarship information to ScholarSphere for review before publication.",
  path: "/providers/submit",
});

export default function ProviderSubmitLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
