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

const aliases: Record<string, string> = {
  "Central Government & National Research Bodies": "Central & national",
  "State Government Research Fellowships": "State research",
  "Banks & Financial Institutions": "Banks & finance",
  "Software, IT & Telecom Companies": "Software & telecom",
  "Construction, Electrical, Energy & Core Engineering": "Core engineering",
  "Private Trusts, Foundations & International Bilateral Research Fellowships": "Trusts & international"
};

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
