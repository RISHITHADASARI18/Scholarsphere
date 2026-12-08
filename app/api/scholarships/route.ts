import { NextRequest, NextResponse } from "next/server";
import schoolSeed from "@/data/scholarships/school-seed.json";
import intermediateSeed from "@/data/scholarships/intermediate-seed.json";
import diplomaSeed from "@/data/scholarships/diploma-seed.json";
import undergraduateSeed from "@/data/scholarships/undergraduate-seed.json";
import postgraduateSeed from "@/data/scholarships/postgraduate-seed.json";
import researchSeed from "@/data/scholarships/research-seed.json";
import additionalCatalogueSeed from "@/data/scholarships/additional-catalogue-seed.json";

export const dynamic = "force-dynamic";

const allowedLevels = new Set(["School", "Intermediate", "Diploma", "Undergraduate", "Postgraduate", "Research"]);
const catalogue = [...schoolSeed, ...intermediateSeed, ...diplomaSeed, ...undergraduateSeed, ...postgraduateSeed, ...researchSeed, ...additionalCatalogueSeed];
// Until the Neon catalogue import is completed and checked, the bundled GitHub data
// is the public directory source. Never let an empty/stale database blank the site.
const publicCatalogue = [...new Map(
  catalogue
    .filter((item) => (item.published === true && item.verificationStatus === "verified") || (item.verificationStatus === "needs_review" && (additionalCatalogueSeed as any[]).some((lead) => lead.slug === item.slug)))
    .map((item) => [item.slug, item])
).values()];

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const level = params.get("level") || "School";
  if (!allowedLevels.has(level)) {
    return NextResponse.json({ error: "INVALID_LEVEL", scholarships: [], count: 0 }, { status: 400 });
  }

  const q = (params.get("q") || "").trim().slice(0, 120).toLowerCase();
  const state = (params.get("state") || "").trim().slice(0, 80).toLowerCase();
  const grade = (params.get("grade") || "").trim().slice(0, 30).toLowerCase();
  const category = (params.get("category") || "").trim().slice(0, 60).toLowerCase();
  const status = (params.get("status") || "").trim().slice(0, 30).toLowerCase();
  const requestedLimit = Number(params.get("limit") || 500);
  const limit = Number.isFinite(requestedLimit) ? Math.min(Math.max(requestedLimit, 1), 500) : 500;

  const scholarships = publicCatalogue.filter((item) => {
    const searchable = [item.name, item.provider, item.summary].join(" ").toLowerCase();
    return item.educationLevels.includes(level) &&
      (!q || searchable.includes(q)) &&
      (!state || item.states.some((value) => value.trim().toLowerCase() === "all india" || value.trim().toLowerCase() === state)) &&
      (!grade || item.grades.some((value) => value.toLowerCase() === grade)) &&
      (!category || item.categories.some((value) => value.toLowerCase() === category)) &&
      (!status || item.applicationStatus.toLowerCase() === status);
  }).slice(0, limit).map((item) => ({
    ...item,
    sourceLastCheckedAt: item.sourceLastChecked
  }));

  return NextResponse.json({
    count: scholarships.length,
    academicYear: "2026-27",
    source: "bundled_catalogue_verified_plus_research_leads",
    scholarships
  }, {
    headers: { "Cache-Control": "no-store, max-age=0" }
  });
}
