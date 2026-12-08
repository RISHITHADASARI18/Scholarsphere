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
Provider suggestions are saved in `provider_submissions` with `review_status='pending'`. They do not automatically create or publish scholarship records. The current admin page is a non-editable preview; an authenticated review dashboard remains a separate launch requirement.
