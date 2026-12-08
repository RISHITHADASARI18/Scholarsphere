import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { neon } from "@neondatabase/serverless";

type SeedRecord = {
  slug: string; name: string; provider: string; providerType: string;
  educationLevels: string[]; grades: string[]; states: string[]; categories: string[];
  scholarshipType: string; summary: string; benefits?: string;
  amountMin?: number; amountMax?: number; amountDescription?: string;
  eligibility: unknown; requiredDocuments: string[]; applicationProcess: string;
  officialApplicationUrl?: string; officialSourceUrl: string; academicYear: string;
  applicationStatus: string; applicationOpenDate?: string; applicationDeadline?: string;
  statusNote?: string; sourceLastChecked: string; verificationStatus: string; published: boolean;
};

const files = [
  "school-seed.json", "intermediate-seed.json", "diploma-seed.json",
  "undergraduate-seed.json", "postgraduate-seed.json", "research-seed.json",
  "additional-catalogue-seed.json",
];
const providerTypes = new Set(["government", "corporate", "foundation", "university", "ngo", "other"]);
const applicationStatuses = new Set(["open", "opening_soon", "closed", "check_state_portal", "verify_on_provider"]);
const verificationStatuses = new Set(["pending", "verified", "needs_review", "archived"]);

function validate(record: SeedRecord) {
  if (!record.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug)) throw new Error(`Invalid slug: ${record.slug}`);
  for (const field of ["name", "provider", "summary", "academicYear", "sourceLastChecked"] as const) {
    if (!record[field]) throw new Error(`Missing ${field} for ${record.slug}`);
  }
  if (!providerTypes.has(record.providerType)) throw new Error(`Invalid provider type for ${record.slug}`);
  if (!applicationStatuses.has(record.applicationStatus)) throw new Error(`Invalid application status for ${record.slug}`);
  if (!verificationStatuses.has(record.verificationStatus)) throw new Error(`Invalid verification status for ${record.slug}`);
  for (const url of [record.officialSourceUrl, record.officialApplicationUrl].filter(Boolean) as string[]) {
    if (!url.startsWith("https://")) throw new Error(`Non-HTTPS official URL for ${record.slug}`);
    new URL(url);
  }
  if (!Array.isArray(record.educationLevels) || !Array.isArray(record.states) || !Array.isArray(record.grades) || !Array.isArray(record.categories)) {
    throw new Error(`Invalid array field for ${record.slug}`);
  }
}

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is missing. Set it locally or in the deployment environment.");
  const sql = neon(connectionString);
  const bySlug = new Map<string, SeedRecord>();

  for (const filename of files) {
    const path = resolve(process.cwd(), "data/scholarships", filename);
    const records = JSON.parse(await readFile(path, "utf8")) as SeedRecord[];
    if (!Array.isArray(records)) throw new Error(`${filename} must contain a JSON array`);
    for (const record of records) {
      validate(record);
      if (bySlug.has(record.slug)) {
        const previous = bySlug.get(record.slug)!;
        if (previous.name !== record.name || previous.provider !== record.provider) {
          throw new Error(`Conflicting duplicate slug "${record.slug}" found while reading ${filename}`);
        }
        continue;
      }
      bySlug.set(record.slug, record);
    }
  }

  let inserted = 0;
  let sourcesAdded = 0;
  for (const record of bySlug.values()) {
    const states = record.states.map((state) => state.toLowerCase() === "all india" ? "All India" : state);
    const result = await sql`
      INSERT INTO scholarships (
        slug, name, provider, provider_type, education_levels, grades, states, categories,
        scholarship_type, summary, benefits, amount_min_inr, amount_max_inr, amount_description,
        eligibility, required_documents, application_process, official_application_url,
        official_source_url, academic_year, application_status, application_open_date,
        application_deadline, status_note, source_last_checked_at, verification_status, published
      ) VALUES (
        ${record.slug}, ${record.name}, ${record.provider}, ${record.providerType},
        ${record.educationLevels}, ${record.grades}, ${states}, ${record.categories},
        ${record.scholarshipType}, ${record.summary}, ${record.benefits ?? null},
        ${record.amountMin ?? null}, ${record.amountMax ?? null}, ${record.amountDescription ?? null},
        ${JSON.stringify(record.eligibility ?? {})}, ${record.requiredDocuments ?? []},
        ${record.applicationProcess ?? null}, ${record.officialApplicationUrl ?? null},
        ${record.officialSourceUrl}, ${record.academicYear}, ${record.applicationStatus},
        ${record.applicationOpenDate ?? null}, ${record.applicationDeadline ?? null},
        ${record.statusNote ?? null}, ${record.sourceLastChecked},
        ${record.verificationStatus}, ${record.published && record.verificationStatus === "verified"}
      )
      ON CONFLICT (slug) DO NOTHING
      RETURNING id
    `;
    const rows = result as unknown as Array<{id:string}>;
    if (rows.length) inserted++;

    const sourceResult = await sql`
      INSERT INTO scholarship_sources (scholarship_id, source_name, source_url, source_type, checked_at, notes)
      SELECT s.id, ${record.provider}, ${record.officialSourceUrl},\n             CASE WHEN ${record.officialSourceUrl} ILIKE '%india.gov.in%' THEN 'discovery_reference' ELSE 'official_provider_page' END,
             ${record.sourceLastChecked}, ${record.statusNote ?? null}
      FROM scholarships s
      WHERE s.slug = ${record.slug}
        AND NOT EXISTS (
          SELECT 1 FROM scholarship_sources ss
          WHERE ss.scholarship_id = s.id AND ss.source_url = ${record.officialSourceUrl}
        )
      RETURNING id
    `;
    if ((sourceResult as unknown as Array<{id:string}>).length) sourcesAdded++;
  }

  const summary = await sql`
    SELECT COUNT(*)::int AS total,
           COUNT(*) FILTER (WHERE published = TRUE AND verification_status = 'verified')::int AS public_verified,
           COUNT(*) FILTER (WHERE verification_status <> 'verified' OR published = FALSE)::int AS not_public
    FROM scholarships
  `;
  console.log(JSON.stringify({
    filesRead: files.length,
    uniqueCatalogueRecords: bySlug.size,
    newlyInserted: inserted,
    sourceRowsAdded: sourcesAdded,
    databaseSummary: summary,
  }, null, 2));
}

main().catch((error) => {
  console.error("Scholarship import failed:", error);
  process.exit(1);
});
