import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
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
const publicCatalogue = [...new Map(catalogue.filter((item) => item.published && item.verificationStatus === "verified").map((item) => [item.slug, item])).values()];

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const level = params.get("level") || "School";
  if (!allowedLevels.has(level)) return NextResponse.json({ error: "INVALID_LEVEL" }, { status: 400 });

  const q = (params.get("q") || "").trim().slice(0, 120).toLowerCase();
  const state = (params.get("state") || "").trim().slice(0, 80);
  const grade = (params.get("grade") || "").trim().slice(0, 30);
  const category = (params.get("category") || "").trim().slice(0, 60);
  const status = (params.get("status") || "").trim().slice(0, 30);
  const limit = Math.min(Math.max(Number(params.get("limit") || 100), 1), 100);
  const db = getDb();

  if (!db) {
    const filtered = publicCatalogue.filter((item) =>
      item.educationLevels.includes(level) &&
      (!q || (item.name + " " + item.provider + " " + item.summary).toLowerCase().includes(q)) &&
      (!state || item.states.some((s) => s.toLowerCase() === "all india" || s.toLowerCase() === state.toLowerCase())) &&
      (!grade || item.grades.includes(grade)) &&
      (!category || item.categories.includes(category)) &&
      (!status || item.applicationStatus === status)
    ).slice(0, limit).map((item) => ({ ...item, sourceLastCheckedAt: item.sourceLastChecked }));
    return NextResponse.json({ count: filtered.length, academicYear: "2026-27", scholarships: filtered });
  }

  try {
    const rows = await db`
      SELECT id, slug, name, provider, provider_type AS "providerType",
             education_levels AS "educationLevels", grades, states, categories,
             scholarship_type AS "scholarshipType", summary, benefits,
             amount_min_inr AS "amountMin", amount_max_inr AS "amountMax",
             amount_description AS "amountDescription", eligibility,
             required_documents AS "requiredDocuments", application_process AS "applicationProcess",
             official_application_url AS "officialApplicationUrl",
             official_source_url AS "officialSourceUrl", academic_year AS "academicYear",
             application_status AS "applicationStatus", application_open_date AS "applicationOpenDate",
             application_deadline AS "applicationDeadline", status_note AS "statusNote",
             source_last_checked_at AS "sourceLastCheckedAt"
      FROM scholarships
      WHERE published = TRUE
        AND verification_status = 'verified'
        AND education_levels @> ARRAY[${level}]::TEXT[]
        AND (${q} = '' OR name ILIKE '%' || ${q} || '%' OR provider ILIKE '%' || ${q} || '%' OR summary ILIKE '%' || ${q} || '%')
        AND (${state} = '' OR states @> ARRAY[${state}]::TEXT[] OR states @> ARRAY['All India']::TEXT[])
        AND (${grade} = '' OR grades @> ARRAY[${grade}]::TEXT[])
        AND (${category} = '' OR categories @> ARRAY[${category}]::TEXT[])
        AND (${status} = '' OR application_status = ${status})
      ORDER BY
        CASE application_status WHEN 'open' THEN 0 WHEN 'opening_soon' THEN 1 WHEN 'check_state_portal' THEN 2 WHEN 'verify_on_provider' THEN 3 ELSE 4 END,
        application_deadline ASC NULLS LAST,
        name ASC
      LIMIT ${limit}
    `;
    const typedRows = rows as unknown as Record<string, unknown>[];
    // Neon may be configured before the first catalogue import. Do not let an empty
    // database hide the approved, bundled catalogue while setup is being completed.
    if (typedRows.length > 0) {
      return NextResponse.json({ count: typedRows.length, academicYear: "2026-27", scholarships: typedRows });
    }
    const fallback = publicCatalogue.filter((item) =>
      item.educationLevels.includes(level) &&
      (!q || (item.name + " " + item.provider + " " + item.summary).toLowerCase().includes(q)) &&
      (!state || item.states.some((s) => s.toLowerCase() === "all india" || s.toLowerCase() === state.toLowerCase())) &&
      (!grade || item.grades.includes(grade)) &&
      (!category || item.categories.includes(category)) &&
      (!status || item.applicationStatus === status)
    ).slice(0, limit).map((item) => ({ ...item, sourceLastCheckedAt: item.sourceLastChecked }));
    return NextResponse.json({ count: fallback.length, academicYear: "2026-27", scholarships: fallback });
  } catch (error) {
    // Keep the public directory available if Neon is configured but temporarily unavailable.
    console.error("Scholarship directory query failed; serving bundled catalogue", error);
    const fallback = publicCatalogue.filter((item) =>
      item.educationLevels.includes(level) &&
      (!q || (item.name + " " + item.provider + " " + item.summary).toLowerCase().includes(q)) &&
      (!state || item.states.some((s) => s.toLowerCase() === "all india" || s.toLowerCase() === state.toLowerCase())) &&
      (!grade || item.grades.includes(grade)) &&
      (!category || item.categories.includes(category)) &&
      (!status || item.applicationStatus === status)
    ).slice(0, limit).map((item) => ({ ...item, sourceLastCheckedAt: item.sourceLastChecked }));
    return NextResponse.json({ count: fallback.length, academicYear: "2026-27", scholarships: fallback, source: "bundled_catalogue_fallback" });
  }
}
