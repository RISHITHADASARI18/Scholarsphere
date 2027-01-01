import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

const MAX_LENGTH = 5000;

const SAFE_ERROR_NAMES = new Set([
  "Error",
  "SyntaxError",
  "TypeError",
  "NeonDbError",
  "PostgresError",
  "DatabaseError",
  "UnknownError",
]);

function getSafeErrorMetadata(error: unknown): {
  errorName: string;
  sqlState?: string;
} {
  let rawErrorName = "UnknownError";

  if (error instanceof Error) {
    rawErrorName = error.name;
  } else if (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    typeof error.name === "string"
  ) {
    rawErrorName = error.name;
  }

  const errorName = SAFE_ERROR_NAMES.has(rawErrorName)
    ? rawErrorName
    : "UnknownError";

  const code =
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof error.code === "string" &&
    /^[A-Z0-9]{5}$/.test(error.code)
      ? error.code
      : undefined;

  return {
    errorName,
    ...(code ? { sqlState: code } : {}),
  };
}

export async function POST(request: NextRequest) {
  const db = getDb();
  if (!db) {
    return NextResponse.json({ error: "DATABASE_NOT_CONFIGURED", message: "Provider submissions are temporarily unavailable." }, { status: 503 });
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 12000) {
    return NextResponse.json({ error: "PAYLOAD_TOO_LARGE", message: "Submission is too large." }, { status: 413 });
  }

  try {
    const body = await request.json();
    const organisationName = String(body.organisationName ?? "").trim();
    const contactPerson = String(body.contactPerson ?? "").trim();
    const officialEmail = String(body.officialEmail ?? "").trim().toLowerCase();
    const programmeName = String(body.programmeName ?? "").trim();
    const officialProgrammeUrl = String(body.officialProgrammeUrl ?? "").trim();
    const description = String(body.description ?? "").trim();

    if (!organisationName || !contactPerson || !officialEmail || !programmeName || !officialProgrammeUrl || !description) {
      return NextResponse.json({ error: "MISSING_FIELDS", message: "Complete every field before submitting." }, { status: 400 });
    }
    if ([organisationName, contactPerson, officialEmail, programmeName, officialProgrammeUrl, description].some((value) => value.length > MAX_LENGTH)) {
      return NextResponse.json({ error: "FIELD_TOO_LONG", message: "One or more fields are too long." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(officialEmail)) {
      return NextResponse.json({ error: "INVALID_EMAIL", message: "Enter a valid organisation email address." }, { status: 400 });
    }
    let parsedUrl: URL;
    try { parsedUrl = new URL(officialProgrammeUrl); } catch {
      return NextResponse.json({ error: "INVALID_URL", message: "Enter a valid official programme URL." }, { status: 400 });
    }
    if (parsedUrl.protocol !== "https:") {
      return NextResponse.json({ error: "HTTPS_REQUIRED", message: "The official programme link must use HTTPS." }, { status: 400 });
    }

    await db`
      INSERT INTO provider_submissions (
        organisation_name, contact_person, official_email, programme_name,
        official_programme_url, description, review_status
      ) VALUES (
        ${organisationName}, ${contactPerson}, ${officialEmail}, ${programmeName},
        ${officialProgrammeUrl}, ${description}, 'pending'
      )
    `;
    return NextResponse.json({ success: true, message: "Your programme suggestion was received and is awaiting review." }, { status: 201 });
  } catch (error) {
    console.error("Provider submission failed", getSafeErrorMetadata(error));
    return NextResponse.json({ error: "SUBMISSION_FAILED", message: "We could not save your submission. Please try again later." }, { status: 500 });
  }
}
