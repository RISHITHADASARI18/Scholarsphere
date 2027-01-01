# ScholarSphere database setup

## What this database stores
- Scholarship programme metadata and eligibility rules.
- Official provider URLs and source-check history.
- Publication state, academic year, application window and status.
- Provider programme suggestions in a pending review queue.

Student applications and student documents are **not** stored here.

## Provisioning
1. Create the Neon PostgreSQL database.
2. Add the Neon pooled connection string as `DATABASE_URL` in Vercel Development, Preview and Production environments.
3. Run `database/migrations/001_create_scholarships.sql` in the Neon SQL Editor.
4. From a trusted local checkout, run `npm install`.
5. Pull the Vercel environment variables locally with `npx vercel env pull .env.local` (do not commit this file).
6. Run `npm run db:seed:all` to import the six education-level files and the additional catalogue file in `data/scholarships/`.
7. The importer validates records, normalises “All India”, inserts by unique slug without overwriting existing editorial decisions, and creates matching `scholarship_sources` rows. It is safe to re-run.

The full import includes research leads as unpublished/needs-review records where their source data says they are not verified. The research seed file is currently empty; research leads remain in the master verification tracker and must be individually researched before publication.

## Publication and data-quality rules
- Public APIs and pages show only records where `published = TRUE` and `verification_status = 'verified'`.
- Imported records retain their explicit source verification status. A catalogue lead is not proof of an active programme or current intake.
- The official provider or government notification is the source of truth.
- Store the date each source was checked.
- Never infer an open application window from previous-year dates.
- Use `check_state_portal` where state-level dates are not centrally confirmed.
- Keep uncertain benefit amounts out of numeric amount fields.
- Admin approval is required before publication.

## Provider submissions
Provider suggestions are saved in `provider_submissions` with `review_status='pending'`. They do not automatically create or publish scholarship records. The current `/admin` page is a non-editable read-only preview; an authenticated review dashboard remains a separate launch requirement.

### Purpose
- Submission data is used to review scholarship and programme suggestions for the directory.
- Reviewers may use the contact email (and contact person name) to verify official-source programme details with the submitter.
- Submissions do not automatically create or publish entries in `scholarships`.
- Student applications and student documents are not collected through this form.

### Access restrictions
- Only authorised database administrators and reviewers may access `provider_submissions` rows.
- Never expose `provider_submissions` through public APIs or unauthenticated pages.
- The current `/admin` page is only a read-only preview without authentication or database access; it is not an authenticated review dashboard.
- `GET /api/scholarships` reads bundled JSON seed files and does not read `provider_submissions`.

### Data minimization
- Keep only the six existing form fields: `organisationName`, `contactPerson`, `officialEmail`, `programmeName`, `officialProgrammeUrl`, and `description`.
- Do not add phone numbers, postal addresses, government IDs, account credentials, student documents, or unrelated personal information.
- Do not use the `description` field to collect student documents or unnecessary personal information.
- Encourage official or role-based email addresses where possible.

### Current schema limitations
- `provider_submissions` currently stores only `created_at` (`TIMESTAMPTZ NOT NULL DEFAULT NOW()`). It does **not** have `reviewed_at`, `decision_at`, `updated_at`, duplicate confirmation timestamps, or publication/follow-up timestamps.
- Because those timestamps do not exist, exact post-decision, post-confirmation, and post-publication retention timing cannot currently be calculated from the database alone.
- Until a future migration adds decision, duplicate confirmation/status, and publication/follow-up fields, record those dates externally (without personal data) where exact timing is needed, and use `created_at` only as a conservative manual fallback.
- `review_status` currently allows only `'pending'`, `'approved'`, and `'rejected'`. There is **no** `'duplicate'` status in the schema. Until a future migration adds one, handle duplicates operationally as `'rejected'` and then delete them.
- There is currently no automated purge job or cron cleanup. Retention and deletion are manual administrator tasks; do not claim automated deletion exists.

### Retention and deletion rules (final operational policy)
> The durations below are the **final operational defaults** for ScholarSphere administrator handling, **not** legal requirements.

- **Pending (`review_status = 'pending'`)**
  - Target initial review within **30 days**.
  - Delete stale pending submissions **180 days** from `created_at` (final operational default).
  - **Current manual fallback:** `created_at` directly matches submission age.
- **Rejected (`review_status = 'rejected'`)**
  - Delete **90 days** after the decision/rejection date (final operational default).
  - **Current schema limitation:** no `reviewed_at` or `decision_at` column exists today. Do not claim exact decision-date cleanup exists in the database.
  - **Current manual fallback:** record the decision date externally without personal data. If an external decision date is unavailable, use `created_at + 90 days` as a conservative fallback (not exact).
- **Duplicate (no dedicated DB status yet)**
  - Delete **30 days** after duplicate confirmation (final operational default).
  - **Current schema limitation:** no `'duplicate'` status and no duplicate confirmation timestamp exist today.
  - **Current manual fallback:** handle duplicates operationally as `'rejected'` and record the confirmation date externally without personal data. If unavailable, use `created_at + 30 days` as a conservative fallback (not exact).
- **Approved (`review_status = 'approved'`)**
  - Delete **90 days** after publication or post-publication follow-up, whichever is later (final operational default). If no follow-up is needed, deletion may happen sooner.
  - **Current schema limitation:** no publication or follow-up timestamp exists today.
  - **Current manual fallback:** record the publication/follow-up date externally without personal data. If unavailable, use `created_at + 90 days` as a conservative fallback (not exact).
  - Do not retain the original `provider_submissions` row indefinitely merely because the programme was approved.
  - Approved programme metadata belongs in `scholarships` and `scholarship_sources`, not in `provider_submissions`.
  - `contact_person` and `official_email` should not remain indefinitely in `provider_submissions` after approval.
- **Future migration / follow-up:** a future schema migration may add `reviewed_at`/`decision_at`, a `'duplicate'` status and confirmation timestamp, and a publication/follow-up timestamp to support exact post-decision tracking.

### Approved submission handling
- **Recommended default:** hard-delete the `provider_submissions` row after the 90-day post-publication/follow-up grace period. Do not retain the full row indefinitely.
- Anonymization is an alternative only if the maintainer specifically needs historical submission counts or audit metrics.
- In the current schema, `contact_person` and `official_email` are `NOT NULL`, so in-place anonymization would require a future migration to make them nullable or a separate redaction process.
- Free-text `description` may also contain accidental personal information, so it would need to be cleared or deleted during anonymization.
- Hard-delete is simpler and safer under the current schema.

### Manual deletion process
1. Confirm access is restricted to authorised administrators, and do not export or record unnecessary personal data.
2. Review each candidate row and confirm its status:
   - **Pending:** verify against the official source; move to `approved` or `rejected`, or mark stale/spam rows for deletion after 180 days from `created_at`.
   - **Rejected:** confirm the rejection reason and verify 90 days have elapsed since the decision date (or external/fallback cutoff).
   - **Duplicate:** confirm it duplicates an existing submission or approved scholarship; mark operationally as `rejected` until a duplicate status exists, and verify 30 days have elapsed since duplicate confirmation (or external/fallback cutoff).
   - **Approved:** confirm the programme exists in `scholarships`, official source history exists in `scholarship_sources`, publication/follow-up is complete, and 90 days have elapsed since publication/follow-up (or external/fallback cutoff).
3. Preview affected rows first using separate `SELECT` queries checking non-PII fields (`id`, `review_status`, and `created_at`). Because `reviewed_at`/`decision_at`, duplicate confirmation dates, and publication/follow-up dates do not exist in the current schema, the `created_at`-based examples below are **preview-only current-schema conservative fallbacks**, not exact policy enforcement:

```sql
-- Pending: stale pending preview (180 days from created_at).
SELECT id, review_status, created_at
FROM provider_submissions
WHERE review_status = 'pending'
  AND created_at < NOW() - INTERVAL '180 days'
ORDER BY created_at ASC;

-- Current-schema fallback only:
-- exact decision date is unavailable.
-- Use external decision date when available.
SELECT id, review_status, created_at
FROM provider_submissions
WHERE review_status = 'rejected'
  AND created_at < NOW() - INTERVAL '90 days'
ORDER BY created_at ASC;

-- Current-schema fallback only:
-- duplicate confirmation date is unavailable.
-- Operationally handled as rejected.
SELECT id, review_status, created_at
FROM provider_submissions
WHERE review_status = 'rejected'
  AND created_at < NOW() - INTERVAL '30 days'
ORDER BY created_at ASC;

-- Current-schema fallback only:
-- publication/follow-up date is unavailable.
SELECT id, review_status, created_at
FROM provider_submissions
WHERE review_status = 'approved'
  AND created_at < NOW() - INTERVAL '90 days'
ORDER BY created_at ASC;
```

4. Delete only explicitly reviewed rows using `id`, `review_status`, and `created_at` filters. Never run broad or unfiltered `DELETE` statements:

```sql
-- Example only: replace with verified UUIDs, status, and approved cutoff.
DELETE FROM provider_submissions
WHERE id = '00000000-0000-0000-0000-000000000000'
  AND review_status = 'rejected'
  AND created_at < NOW() - INTERVAL '90 days';
```

5. After deletion, verify the deleted row count matches expectations.
6. If an internal administrator log is maintained, record the deletion date and reason (for example, `stale pending`, `rejected retention elapsed`, `duplicate`, or `approved grace period elapsed`). Do **not** include submitted personal data in that log.

### Logging and API safety
- Never log request bodies, submitted field values, or raw error objects.
- Never log `error.message`, `error.detail`, `error.parameters`, `error.query`, or `error.stack`.
- `POST /api/providers/submit` logs only safe error metadata: an allowlisted `error.name` (`Error`, `SyntaxError`, `TypeError`, `NeonDbError`, `PostgresError`, `DatabaseError`, or `UnknownError` for any unexpected name) and an optional validated 5-character uppercase alphanumeric SQLSTATE `code`. It returns only static success or error messages.
- Public API responses must never include `provider_submissions` rows. `GET /api/scholarships` does not read `provider_submissions`.
- Submission data must not appear in public API responses or server logs.

### Backup and hosting boundary
- Neon backups / point-in-time recovery (PITR) and hosting platform logs may retain deleted rows or log entries for their own configured retention windows.
- This repository cannot configure or verify those external retention windows.
- Hard-deleting a row from `provider_submissions` does not claim immediate removal from every external backup or platform log. Administrators should follow the hosting provider's backup and log retention settings where applicable.

### Privacy policy status
- A full privacy policy page does **not** currently exist in this repository.
- This work does not require creating one.
- When a full privacy policy page is created in a future change, update the provider submission form notice to link to it.
- Do not add links to nonexistent privacy policy routes in documentation or UI.
