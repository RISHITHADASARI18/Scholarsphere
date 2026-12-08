# ScholarSphere launch readiness

Last reviewed: 8 December 2026

## Implemented in the repository
- Next.js public pages for School, Intermediate, Diploma, Undergraduate, Postgraduate and Research.
- Scholarship directory filters and scholarship detail pages.
- Neon PostgreSQL schema for scholarships, source history and provider suggestions.
- Read-only scholarship API that returns only records marked both `published=true` and `verification_status='verified'`.
- Complete, repeatable catalogue importer for the six level files plus `additional-catalogue-seed.json`.
- Import validation, slug conflict detection, India-wide state normalisation, source-history insertion and non-destructive `ON CONFLICT DO NOTHING` behaviour.
- Provider suggestion form backed by a server-side POST endpoint; new suggestions are stored as pending and never published automatically.
- Public pages hide records that are not explicitly marked published and verified.
- Temporary database connectivity test route removed after successful Neon connection test.

## Current catalogue / verification status
- Seven JSON catalogue files contain 399 records after duplicate-slug correction.
- The additional catalogue file contains 278 discovery leads and these remain marked for review, not public.
- The Research seed JSON is empty. Research and PhD leads are present in the verification tracker but have not yet been turned into fully reviewed catalogue records.
- The master verification tracker contains 487 rows. Its audit notes report 444 still pending individual review; some of the other rows are only partially checked and are not automatically publishable.
- Therefore, the catalogue is not yet fully verified. Do not describe all 399 catalogue records or all 487 tracker rows as confirmed scholarships.

## Remaining before a full public launch
1. **Import the catalogue into Neon** from a trusted local checkout using `npm run db:seed:all`. Pull the Vercel environment locally with `npx vercel env pull .env.local`; never commit `.env.local` or share its contents.
2. **Complete individual official-source verification** for the tracker. Confirm scheme identity, education stage, eligibility, benefits, current intake, deadline and application route. Keep uncertain entries unpublished.
3. **Build authenticated administration** with roles, protected review queue, source history, audit trail and explicit publish/unpublish actions. The current `/admin` page is only a read-only preview.
4. **Add abuse protection for public provider submissions**, such as rate limiting and a bot challenge, before promoting the form widely.
5. **Run production smoke tests** after import: all six level pages, directory search and filters, detail links, provider submission, and unpublished-record exclusion.
6. **Set a data-refresh process** so application dates and status are rechecked regularly and stale records are not presented as open.

## Import command
From the repository root:

```bash
npm install
npx vercel env pull .env.local
npm run db:seed:all
```

The import command is repeatable and will not overwrite existing scholarship records or editorial decisions. It adds missing source-history rows without duplicating an existing source URL for the same scholarship.
