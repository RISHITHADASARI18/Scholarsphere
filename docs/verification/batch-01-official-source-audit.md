# ScholarSphere official-source verification — Batch 01 (corrected)

**Audit date:** 2026-12-08  
**Scope:** Initial official-source checks across selected central-government, Telangana, university, research and provider programmes. This is a partial audit, not completion of all 484 catalogue leads.

## Important correction to the earlier draft

The earlier draft incorrectly stated that several 2026–27 National Scholarship Portal (NSP) entries had closed on 31 October 2026. The live NSP page checked on 8 December 2026 shows many of those schemes open until **31 December 2026**. The master tracker is the current source of status and should supersede the earlier CSV/report wording.

## Confirmed official listings and cycle status

The NSP Academic Year 2026–27 page, last updated November 2026, lists the following with student application deadlines of **31 December 2026**:
- AICTE Pragati (technical degree and diploma)
- AICTE Saksham (technical degree and diploma)
- AICTE Swanath (technical degree and diploma)
- PM-USP Central Sector Scheme for College and University Students
- PM-USP Special Scholarship Scheme for Jammu & Kashmir and Ladakh
- Ishan Uday (North Eastern Region)
- National Scholarship for Post Graduate Studies
- ICAR Post Graduate Scholarship and NTS-PG
- ICAR JRF/SRF
- Central Sector Top Class Education for SC Students
- National Fellowship and Scholarship for Higher Education of ST Students — scholarship component
- PM Scholarship Scheme for CAPFs and Assam Rifles wards
- PM Scholarship Scheme for Ministry of Railways wards

Source: https://scholarships.gov.in/All-Scholarships

Other checked official sources:
- Telangana ePASS portal lists the Chief Minister's Overseas Scholarship Scheme for Minorities with registration deadline 31 December 2026 and provides separate scheme guidance for Ambedkar Overseas Vidya Nidhi and Mahatma Jyothiba Phule Overseas Vidya Nidhi: https://telanganaepass.cgg.gov.in/OverseasLinks.jsp and https://telanganaepass.cgg.gov.in/OverseasLinks.do
- UGC National Scholarship for Post Graduate Studies has an official scheme page: https://www.ugc.gov.in/Scholarships/stu_Scholarship6
- Common Fellowship Portal is an official government discovery/application portal listing doctoral and postdoctoral fellowship families, including CSIR/UGC NET JRF, DBT JRF, DST INSPIRE, DST WISE-PhD, ICMR JRF, MoES JRF/SRF, and UGC fellowships: https://www.fellowships.gov.in/
- PMRF official guidelines are available: https://www.pmrf.in/guidelines-new.html
- Sitaram Jindal Foundation's official application portal lists eligibility across Class 11, Class 12, ITI, Diploma, Graduation and Post-Graduation: https://app.sitaramjindalfoundation.org/Student/ApplyStudentScholarship/0
- Tata Capital's official sustainability page describes the Pankh Scholars programme: https://www.tatacapital.com/sustainability/education.html
- Infosys Foundation announced the STEM Stars programme for girl students pursuing STEM education: https://www.infosys.com/newsroom/press-releases/2023/launch-stem-scholarship-program.html
- Bharti Airtel Foundation's official scholarship page describes the scholarship and application interest process: https://www.bhartiairtelfoundation.org/bharti-airtel-scholarship

## Important classification corrections

1. **KVPY:** Do not show as a current standalone scholarship. It was subsumed into INSPIRE-SHE. Historical reference only: https://www.online-inspire.gov.in/Images/Notice/Notice_for_KVPY.pdf
2. **ICAR:** Separate undergraduate NTS-UG (if included in the current official cycle), postgraduate PGS/NTS-PG, and research JRF/SRF. Do not put all ICAR programmes under one education level.
3. **INSPIRE:** INSPIRE-SHE, INSPIRE doctoral fellowship, and INSPIRE Faculty are different components for different career stages.
4. **ANRF N-PDF:** Postdoctoral funding, not a PhD-entry fellowship.
5. **UGC / CSIR / DBT / ICMR fellowships:** Verify the specific current notification and career stage; a portal listing alone does not prove applications are open.
6. **Vidyasaarathi:** It is a corporate scholarship application platform, not itself a single scholarship provider. Each corporate scheme listed there needs its own provider, official scheme page, eligibility and cycle verification: https://www.vidyasaarathi.co.in/Vidyasaarathi/
7. **Aggregator listings:** Buddy4Study may help discover current programmes, but where possible follow the listing to the actual awarding provider's official page or notification before publishing it as verified.

## Batch 01 work completed

A master tracker has been created at:
https://github.com/RISHITHADASARI18/Scholarsphere/blob/main/docs/verification/master-provider-verification-tracker.csv

The master tracker now contains **487 catalogue rows** after adding three distinct opportunities found on the official National Scholarship Portal (NSP):
- PM-YASASVI Top Class Education in College for OBC, EBC & DNT Students
- NEC Merit Scholarship for Students of the North Eastern Region (current portal listing is for renewals)
- PM Scholarship Scheme for Wards of States/UTs Police Personnel Martyred During Terror/Naxal Attacks

The three original catalogue components contained 484 leads (324 undergraduate, 80 postgraduate and 80 research & PhD); the undergraduate directory now has 327 entries. The tracker has **43 rows with some recorded source or classification review** and **444 still pending individual review**. Important: not all 43 are fully verified official opportunities—some are legacy/classification notes or aggregator-discovered leads requiring provider confirmation. This is not a claim that all 487 have been verified.

## Publication rule

A programme may be shown as a live opportunity only when an official provider or government notice supports the programme identity, education/career stage, eligibility, benefits, current application cycle, dates and application route. If the programme exists but its current intake is not confirmed, mark the intake as “Date not announced” or “Cycle not confirmed”; do not label it “Open”. Keep historical, discontinued, loan, grant, award, travel and postdoctoral items correctly classified rather than presenting every catalogue name as a scholarship.


## Additional official NSP discoveries (8 December 2026)

The live NSP AY 2026–27 directory also lists three opportunities added to the undergraduate catalogue and tracker: PM-YASASVI Top Class Education in College for OBC/EBC/DNT students, NEC Merit Scholarship for North Eastern Region students (the displayed current window is for renewals), and the PM Scholarship Scheme for wards of States/UT police personnel martyred during terror/Naxal attacks. The portal displays 31 December 2026 as the student application deadline for these current listings. Verify detailed scheme conditions before matching applicants.

Source: https://scholarships.gov.in/All-Scholarships

## Tracker data-quality note

The master CSV had four rows with malformed quoting around commas in category names. Those rows have been repaired so the file consistently contains seven columns. Continue to validate CSV structure when adding batches.
