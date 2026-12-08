"use client";

import { useMemo, useState } from "react";
import { Building2, Landmark, Search, ShieldAlert, FlaskConical } from "lucide-react";

const groups = [
  { type: "Central Government & National Research Bodies", items: [
    "Prime Minister’s Research Fellows (PMRF)",
    "Prime Minister’s Fellowship for Doctoral Research (ANRF-CII Industry-Academia)",
    "CSIR-UGC NET Junior Research Fellowship (JRF) & Senior Research Fellowship (SRF)",
    "UGC-NET Junior Research Fellowship (JRF) & SRF",
    "DST-INSPIRE Fellowship (for Doctoral Research)",
    "DST WISE-PhD (Women in Science and Engineering)",
    "ANRF National Post-Doctoral Fellowship (N-PDF)",
    "DST-INSPIRE Faculty Fellowship",
    "MeitY Visvesvaraya PhD Scheme for Electronics & IT",
    "ICMR Junior Research Fellowship (JRF) / Biomedical Research Eligibility Test (BRET)",
    "DBT-JRF Biotechnology Eligibility Test (BET) Fellowship",
    "ICAR Junior Research Fellowship (JRF) / Senior Research Fellowship (SRF) (AICE-JRF/SRF)",
    "ICSSR Doctoral Fellowship (Full-Term, Institutional & Short-Term)",
    "ICHR Junior Research Fellowship (Indian Council of Historical Research)",
    "ICPR Junior Research Fellowship (Indian Council of Philosophical Research)",
    "NCERT Doctoral Fellowship",
    "UGC Savitribai Jyotirao Phule Single Girl Child Fellowship (SJSGC)",
    "UGC National Fellowship for Scheduled Caste Students (NFSC)",
    "UGC National Fellowship for Other Backward Classes (NFOBC)",
    "National Fellowship and Scholarship for Higher Education of ST Students (NFST)",
    "Maulana Azad National Fellowship (MANF) for Minority Students",
    "UGC National Fellowship for Persons with Disabilities (NFPwD)",
    "UGC Dr. D.S. Kothari Post-Doctoral Fellowship",
    "UGC Dr. S. Radhakrishnan Post-Doctoral Fellowship",
    "UGC Emeritus Fellowship",
    "CSIR-GATE Junior Research Fellowship (JRF-GATE)",
    "CSIR Shyama Prasad Mukherjee Fellowship (SPMF)",
    "CSIR Nehru Science Postdoctoral Research Fellowship",
    "CSIR Raman Research Fellowship",
    "DAE Raja Ramanna Fellowship / HBNI Doctoral Fellowship",
    "DRDO Junior Research Fellowship (JRF) & Research Associateship (RA)",
    "MoES (Ministry of Earth Sciences) Research Fellowship Program"
  ]},
  { type: "State Government Research Fellowships", items: [
    "Telangana ePASS Post-Matric Scholarship (M.Phil / PhD Fee Reimbursement & Maintenance)",
    "Telangana Chief Minister’s Overseas Scholarship Scheme (for PhD Abroad)",
    "Telangana Ambedkar Overseas Vidya Nidhi (for PhD Abroad)",
    "Maharashtra MahaDBT Dr. Babasaheb Ambedkar National Research Fellowship (BANRF)",
    "Maharashtra Mahatma Jyotiba Phule Research Fellowship (MAHAJYOTI)",
    "Maharashtra Chhatrapati Shahu Maharaj National Research Fellowship (SARTHI)",
    "Kerala State Council for Science, Technology and Environment (KSCSTE) Research Fellowship",
    "Kerala KSCSTE Post-Doctoral Fellowship & Back-to-Lab PDF",
    "Chief Minister’s Nava Kerala Post-Doctoral Fellowship (CMNPF)",
    "Karnataka Science and Technology Promotion Society (KSTePS) PhD Fellowship",
    "West Bengal Swami Vivekananda Merit-cum-Means (SVMCM) Non-NET M.Phil/PhD Fellowship",
    "Gujarat SHODH (Scheme of Developing High Quality Research) Fellowship"
  ]},
  { type: "Banks & Financial Institutions", items: [
    "SBI Post-Doctoral Research Fellowship (State Bank of India)",
    "RBI Research Scholarship / RBI Academy Doctoral Fellowship",
    "NABARD Doctoral Fellowship / Research Grant",
    "EXIM Bank International Economic Research Annual (IERA) Award",
    "IBBI (Insolvency and Bankruptcy Board of India) Research Fellowship",
    "Kotak IISc / Institutional PhD Research Fellowship"
  ]},
  { type: "Software, IT & Telecom Companies", items: [
    "Google PhD Fellowship India Program",
    "Microsoft Research India PhD Fellowship",
    "TCS Research Scholar Program (RSP)",
    "IBM PhD Fellowship Award",
    "Qualcomm Innovation Fellowship (QIF) India",
    "Intel India PhD Fellowship",
    "Adobe India Research Fellowship",
    "Amazon Research Awards / PhD Fellowship",
    "Cisco Research / ThingQbator Doctoral Grant",
    "Reliance Foundation / Jio Institute Doctoral Research Grant"
  ]},
  { type: "Construction, Electrical, Energy & Core Engineering", items: [
    "Shell India Computational / Energy PhD Research Fellowship",
    "Wipro GE Healthcare Research Fellowship",
    "Siemens India Doctoral Research Grant",
    "ONGC Energy Centre (OEC) Research Fellowship",
    "IOCL (IndianOil) R&D Doctoral Fellowship",
    "NTPC NETRA Research Fellowship",
    "CPRI (Central Power Research Institute) Research Fellowship",
    "Tata Steel Doctoral Research Fellowship"
  ]},
  { type: "Private Trusts, Foundations & International Bilateral Research Fellowships", items: [
    "Jawaharlal Nehru Memorial Fund (JNMF) Doctoral Scholarship",
    "Inlaks Shivdasani Foundation Research & Travel Grant / PhD Scholarship",
    "J.N. Tata Endowment for the Higher Education of Indians (PhD & Postdoc)",
    "Lady Meherbai D. Tata Education Trust Scholarship",
    "Infosys Science Foundation / Travel & Research Grants",
    "Azim Premji University / Foundation Doctoral Fellowship",
    "Fulbright-Nehru Doctoral Research Fellowships (USIEF)",
    "Commonwealth Split-Site PhD Scholarships (UK)",
    "DAAD Bi-nationally Supervised Doctoral Degrees / Research Grants (Germany)",
    "Raman-Charpak Fellowship (Indo-French PhD Exchange)",
    "SERB-Purdue / Indo-US Overseas Visiting Doctoral Fellowship (OVDF)",
    "Newton-Bhabha PhD Placements Programme"
  ]}
];

type OpportunityDetails = {
  verified: boolean;
  summary: string;
  eligibility: string[];
  documents: string[];
  timeline: string[];
  benefits: string;
  application: string;
  sourceLabel?: string;
  sourceUrl?: string;
  status?: string;
};

const reviewedDetails: Record<string, OpportunityDetails> = {
  "Prime Minister’s Research Fellows (PMRF)": {
    verified: true,
    summary: "A competitive fellowship supporting doctoral research in science and technology at participating PMRF-granting institutes, including IITs and IISc.",
    eligibility: [
      "Applicants must meet one of the current PMRF entry routes and be selected for a PhD programme at a PMRF-granting institute.",
      "The published direct-entry route includes specified science/technology degrees and academic performance requirements; other routes have separate GATE/JRF and institute conditions.",
      "The exact qualifying degree, institute, CGPA and admission-year rules must be checked in the current PMRF guideline."
    ],
    documents: [
      "Academic transcripts and degree / provisional certificates.",
      "GATE / NET-JRF / other qualifying score details, where applicable to the entry route.",
      "PhD admission or application details from the participating institute.",
      "Research proposal, recommendations and other records requested by the institute / PMRF portal."
    ],
    timeline: [
      "There is no single fixed annual public application date for every applicant; the route is linked to PhD admission and institute nomination / selection.",
      "Use the current PMRF guideline and the participating institute's admission calendar for the applicable cycle."
    ],
    benefits: "The PMRF scheme page describes a fellowship of ₹70,000 per month in years 1–2, ₹75,000 in year 3 and ₹80,000 in years 4–5, plus a research grant of ₹2 lakh per year, subject to the current scheme rules.",
    application: "Apply through the PMRF route and participating institute process described in the latest guideline. The institute's PhD admission and nomination requirements apply.",
    sourceLabel: "PMRF official guidelines",
    sourceUrl: "https://www.pmrf.in/guidelines-new.html",
    status: "Official scheme information reviewed; check latest guideline for the current admission cycle."
  },
  "CSIR-UGC NET Junior Research Fellowship (JRF) & Senior Research Fellowship (SRF)": {
    verified: true,
    summary: "A national eligibility examination route for research fellowships in science and technology. Qualifying for NET-JRF is distinct from qualifying only for Assistant Professor or PhD admission.",
    eligibility: [
      "For the standard postgraduate route, a Master's degree or equivalent with at least 55% marks is required for General / General-EWS; 50% for specified reserved categories.",
      "Eligible four-year bachelor's degree holders may also qualify under the current UGC rules; the required aggregate and category relaxation are specified in the current bulletin.",
      "The JRF upper age limit and relaxations are defined in the current examination bulletin. Subject and category rules apply."
    ],
    documents: [
      "Recent photograph and signature in the prescribed format.",
      "Valid identity details and category / PwD certificate, if claiming applicable reservation or relaxation.",
      "Degree / marksheet details and qualifying examination information.",
      "For fellowship activation, PhD registration / enrolment and host-institute documents are required within the prescribed validity period."
    ],
    timeline: [
      "The examination is generally conducted twice a year; dates are announced in each NTA notification.",
      "For the December 2026 cycle, registration ran from 7 October to 9 November 2026 (including the notified late-registration window); that registration window is closed.",
      "The next application window is not confirmed here. Check the NTA CSIR-NET notice archive."
    ],
    benefits: "The December 2026 NTA bulletin states ₹37,000 per month for the first two years, with ₹20,000 annual contingency; after assessment and PhD registration, eligible fellows may be upgraded to SRF at ₹42,000 per month. Conditions and tenure limits apply.",
    application: "Apply online through the NTA Joint CSIR-UGC NET examination portal. Fellowship award and activation are then governed by CSIR-HRDG rules and the host institution process.",
    sourceLabel: "NTA CSIR-NET portal and current bulletin",
    sourceUrl: "https://www.nta.gov.in/exams/csir-net/",
    status: "Official NTA / CSIR guidance reviewed. The December 2026 registration window is closed."
  },
  "UGC-NET Junior Research Fellowship (JRF) & SRF": {
    verified: true,
    summary: "A UGC fellowship route for NET-JRF-qualified candidates undertaking advanced research leading to a PhD in eligible disciplines. NET qualification alone does not mean every candidate receives a fellowship; the JRF award category is required.",
    eligibility: [
      "Must qualify UGC-NET in the JRF category, not merely the Assistant Professor or PhD-admission-only category.",
      "Must secure admission / registration for PhD at an eligible university or institution within the period specified in the award rules.",
      "Subject, category, age and qualification requirements are governed by the current UGC-NET information bulletin."
    ],
    documents: [
      "UGC-NET JRF award letter / e-certificate.",
      "Postgraduate degree certificate and marksheets, or provisional evidence accepted under the current rules.",
      "PhD admission / registration certificate from the host university.",
      "Identity, bank and category certificates, where applicable, as requested by UGC and the host institution."
    ],
    timeline: [
      "First apply for the UGC-NET examination during an announced NTA application window.",
      "After qualifying for JRF, complete PhD admission / registration within the period stated in the current UGC fellowship rules.",
      "There is no single fixed annual fellowship application deadline separate from the NET and host-institute process."
    ],
    benefits: "UGC's published fellowship page lists ₹37,000 per month for JRF (first two years) and ₹42,000 per month for SRF (remaining tenure), with contingency support. Verify the latest UGC rates and applicable scheme conditions.",
    application: "Apply for UGC-NET through the official NTA portal. After a JRF award, follow UGC and the host institution's fellowship activation process.",
    sourceLabel: "UGC JRF scheme information",
    sourceUrl: "https://www.ugc.gov.in/Fellowship/stu_Fellowship1",
    status: "Official UGC scheme information reviewed; check the current NTA bulletin for the active examination cycle."
  }
};

function getOpportunityDetails(name: string, provider: string): OpportunityDetails {
  const exact = reviewedDetails[name];
  if (exact) return exact;
  const isPostdoc = /post.?doctoral|post.?doc|faculty|emeritus|research associate/i.test(name);
  const isJrf = /JRF|SRF|NET|BET|BRET/i.test(name);
  const isOverseas = /overseas|international|fulbright|commonwealth|DAAD|Raman-Charpak|Newton-Bhabha|split-site/i.test(name);
  const pathway = isPostdoc ? "Postdoctoral / advanced research" : isJrf ? "Research fellowship / qualifying-exam route" : isOverseas ? "International research / mobility support" : "Doctoral / research funding lead";
  return {
    verified: false,
    summary: isPostdoc
      ? "This catalogue entry appears to relate to postdoctoral, faculty-level or advanced research support. It should not be treated as an entry-level PhD fellowship."
      : isJrf
      ? "This entry appears to relate to a research fellowship or qualifying-examination route. The exact award, subject coverage and progression rules have not yet been checked against a current official notice."
      : isOverseas
      ? "This entry appears to relate to international research, exchange or overseas academic support. Host-country, institution and mobility conditions may apply."
      : "This is a discovery lead for a possible research or doctoral funding opportunity. The exact award type and whether it funds a full PhD, a project or a shorter research activity have not yet been established from a current official notice.",
    eligibility: [
      "Not yet verified from a current official call for this specific programme.",
      "Likely conditions to check include academic qualification, research subject, career stage, citizenship / residency, age (if applicable) and eligible host institution.",
      "Do not assume this opportunity is open to all PhD applicants; some listings may be postdoctoral, institutional, subject-specific or discontinued."
    ],
    documents: [
      "The official call's document checklist has not yet been verified for this entry.",
      "Common research-application records may include academic transcripts, degree certificates, CV, research proposal, references and identity / category evidence where relevant; submit only what the official notice requests."
    ],
    timeline: [
      "A current application opening date and deadline have not yet been verified.",
      "Some programmes open annually, some follow institute admission cycles, and some are issued only through individual calls. No date is inferred here."
    ],
    benefits: "The amount, duration and covered expenses have not yet been verified for this specific programme. No stipend figure is displayed until an official source confirms it.",
    application: "The official application route has not yet been verified. Use the official-source link only after the programme identity and current call are confirmed.",
    status: "Research lead — current official eligibility, documents, benefits and dates still need review."
  };
}

export default function ResearchPhdProviderCatalogue() {
  const [providerType, setProviderType] = useState("All provider types");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => groups.filter(group =>
    (providerType === "All provider types" || group.type === providerType) &&
    (!query || group.items.some(item => item.toLowerCase().includes(query.toLowerCase())))
  ), [providerType, query]);
  const total = groups.reduce((count, group) => count + group.items.length, 0);

  return <section className="ug-provider-catalogue" id="research-phd-provider-catalogue">
    <div className="ug-provider-heading">
      <div><span className="eyebrow">RESEARCH &amp; DOCTORAL FUNDING DIRECTORY</span><h2>Funding for<br/><em>deep research.</em></h2></div>
      <p>Explore doctoral, research, fellowship, postdoctoral and international research-funding leads. Filter by provider type or search for a programme or organisation.</p>
    </div>
    <div className="ug-provider-controls">
      <label><span>Provider type</span><select value={providerType} onChange={event => setProviderType(event.target.value)}><option>All provider types</option>{groups.map(group => <option key={group.type}>{group.type}</option>)}</select></label>
      <label className="ug-provider-search"><span>Search programme or organisation</span><div><Search size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search fellowship, bank, company, research grant…"/></div></label>
      <span className="ug-provider-count">{total} catalogue entries</span>
    </div>
    <div className="ug-provider-type-pills">{groups.map(group => <button type="button" key={group.type} className={providerType === group.type ? "active" : ""} onClick={() => setProviderType(providerType === group.type ? "All provider types" : group.type)}>{aliases[group.type]} <span>{group.items.length}</span></button>)}</div>
    <div className="ug-provider-groups">{filtered.flatMap(group => {
      const matches = group.items.filter(item => !query || item.toLowerCase().includes(query.toLowerCase()));
      return matches.map((name) => {
        const provider = group.type;
        const isPostdoc = /post.?doctoral|post.?doc|faculty|emeritus|research associate/i.test(name);
        const isJrf = /JRF|SRF|NET|BET|BRET/i.test(name);
        const isOverseas = /overseas|international|fulbright|commonwealth|DAAD|Raman-Charpak|Newton-Bhabha|split-site/i.test(name);
        const pathway = isPostdoc ? "Postdoctoral / advanced research" : isJrf ? "Research fellowship / JRF-SRF pathway" : isOverseas ? "International research or mobility support" : "Doctoral / research funding lead";
        const overview = isPostdoc
          ? "This listing is associated with postdoctoral, faculty-level or advanced research support. It may be intended for researchers who have already completed a PhD or meet an equivalent career-stage requirement."
          : isJrf
          ? "This listing is associated with a junior or senior research fellowship route. Selection, subject coverage and continuation from JRF to SRF depend on the provider's current rules."
          : isOverseas
          ? "This listing is associated with international research, exchange, split-site study or overseas academic support. Host-country, institution and mobility conditions may apply."
          : "This listing is a research or doctoral funding lead. The exact award format, eligible research stage and whether it supports a full PhD, a specific project or a shorter research activity must be confirmed in the current official notice.";
        return <details className="ug-provider-item" key={name}>
          <summary><span className="ug-provider-item-title">{name}</span><span className="ug-provider-item-action">View details <span aria-hidden="true">＋</span></span></summary>
          <div className="ug-provider-item-details">
            <p className="ug-provider-item-overview">{overview}</p>
            <div className="ug-provider-facts">
              <div><small>Provider category</small><strong>{provider}</strong></div>
              <div><small>Funding pathway</small><strong>{pathway}</strong></div>
              <div><small>Who may be eligible</small><strong>Applicants whose research area, academic qualifications, career stage and host institution match the provider's current call.</strong></div>
              <div><small>Funding amount &amp; duration</small><strong>Not confirmed in this directory. Check the latest official notification; benefits can vary by award, subject and cycle.</strong></div>
              <div><small>Application dates</small><strong>Not confirmed. Opening dates and deadlines must be checked in the current call.</strong></div>
              <div><small>Application route</small><strong>Usually through the named funding body, its official portal, or an eligible university / research institution. Follow the current notice.</strong></div>
            </div>
            <div className="ug-provider-item-foot"><span>STATUS: RESEARCH LEAD · OFFICIAL DETAILS NEED VERIFICATION</span><span>Before applying, confirm eligibility, award value, duration, required documents and deadline directly with the provider.</span></div>
          </div>
        </details>;
      });
    })}</div>
    <div className="ug-provider-warning"><ShieldAlert size={19}/><p><b>Important verification note:</b> These {total} individual entries are research leads, not confirmed active funding calls or guaranteed PhD opportunities. Open any card to see its funding pathway and the key details that still need confirmation. The list intentionally includes doctoral fellowships, JRF/SRF routes, postdoctoral awards, faculty/emeritus fellowships, research grants, travel/exchange programmes and overseas placements; these serve different career stages and are not interchangeable. Some schemes may be renamed, discontinued, restricted to specific subjects, institutions, applicant groups or application cycles, and some entries may need correction against the official provider. Before displaying any as currently open or PhD-eligible, verify the official notice, career stage, eligibility, benefits, dates and application route. Applications must be made through the official provider.</p></div>
  </section>;
}
