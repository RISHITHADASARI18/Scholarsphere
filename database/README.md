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
- `provider_submissions` currently stores only `created_at` (`TIMESTAMPTZ NOT NULL DEFAULT NOW()`). It does **not** have `reviewed_at`, `decision_at`, or `updated_at`.
- Because no decision timestamp exists, exact post-decision retention timing cannot currently be calculated from the database alone.
- Until a future migration adds a decision timestamp (such as `reviewed_at`), use `created_at` as a conservative fallback for manual cleanup, and record decision dates externally (without personal data) if precise post-decision timing is needed.
- `review_status` currently allows only `'pending'`, `'approved'`, and `'rejected'`. There is **no** `'duplicate'` status in the schema. Until a future migration adds one, handle duplicates operationally as `'rejected'` and then delete them.
- There is currently no automated purge job or cron cleanup. Retention and deletion are manual administrator tasks; do not claim automated post-decision deletion.

### Retention and deletion rules (recommended defaults)
> The durations below are **recommended example defaults pending maintainer approval**, not legal requirements.

- **Pending (`review_status = 'pending'`)**
  - Target initial review within **30 days**.
  - If unanswered or stale, review or delete after **90–180 days**.
  - **Recommended default:** delete stale pending rows **180 days** from `created_at`, unless the maintainer chooses a shorter period.
- **Rejected (`review_status = 'rejected'`)**
  - Delete **30–90 days** after the decision date.
  - **Recommended default:** **90 days** for brief follow-up or dispute checks. Obvious spam or invalid submissions may be deleted sooner.
- **Duplicate (no dedicated DB status yet)**
  - Record operationally as `'rejected'`, then delete.
  - **Recommended default:** delete **30 days** after confirmation, or immediately when clearly spam or an exact duplicate.
- **Approved (`review_status = 'approved'`)**
  - **Recommended default:** hard-delete **90 days** after publication or post-publication follow-up, whichever is later (or sooner if no follow-up is needed).
  - Do not retain the original `provider_submissions` row indefinitely merely because the programme was approved.
  - Approved programme metadata belongs in `scholarships` and `scholarship_sources`, not in `provider_submissions`.
  - `contact_person` and `official_email` should not remain indefinitely in `provider_submissions` after approval.

### Approved submission handling
- **Recommended default:** hard-delete the `provider_submissions` row after the approved post-publication grace period. Do not retain the full row indefinitely.
- Anonymization is an alternative only if the maintainer specifically needs historical submission counts or audit metrics.
- In the current schema, `contact_person` and `official_email` are `NOT NULL`, so in-place anonymization would require a future migration to make them nullable or a separate redaction process.
- Free-text `description` may also contain accidental personal information, so it would need to be cleared or deleted during anonymization.
- Hard-delete is simpler and safer under the current schema.

### Manual deletion process
1. Confirm access is restricted to authorised administrators, and do not export or record unnecessary personal data.
2. Review each candidate row and confirm its status:
   - **Pending:** verify against the official source; move to `approved` or `rejected`, or mark stale/spam rows for deletion.
   - **Rejected:** confirm the rejection reason and check whether the retention period has elapsed.
   - **Duplicate:** confirm it duplicates an existing submission or approved scholarship; mark operationally as `rejected` until a duplicate status exists, then delete after the duplicate retention period.
   - **Approved:** confirm the programme exists in `scholarships`, official source history exists in `scholarship_sources`, publication/follow-up is complete, and the grace period has elapsed.
3. Preview affected rows first with a `SELECT` checking non-PII fields (`id`, `review_status`, and `created_at`):

```sql
SELECT id, review_status, created_at
FROM provider_submissions
WHERE review_status IN ('pending', 'approved', 'rejected')
  AND created_at < NOW() - INTERVAL '180 days'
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
- `POST /api/providers/submit` logs only safe error metadata (`error.name` and an optional validated 5-character uppercase alphanumeric SQLSTATE `code`) and returns only static success or error messages.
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
