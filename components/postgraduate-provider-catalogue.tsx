"use client";

import { useMemo, useState } from "react";
import { Building2, Landmark, Search, ShieldAlert, FlaskConical } from "lucide-react";

const groups = [
  { type: "Central Government & Statutory Bodies", items: [
    "UGC National Scholarship for Post Graduate Studies",
    "UGC Post Graduate Indira Gandhi Scholarship for Single Girl Child",
    "UGC Post Graduate Merit Scholarship for University Rank Holders",
    "AICTE PG (GATE/GPAT) Scholarship",
    "PM-USP Central Sector Scheme of Scholarship for College and University Students (CSSS)",
    "PM-USP Special Scholarship Scheme for Jammu & Kashmir and Ladakh (PMSSS)",
    "Prime Minister’s Scholarship Scheme (PMSS) for Central Armed Police Forces & Assam Rifles",
    "Prime Minister’s Scholarship Scheme (PMSS) for Wards of Railway Protection Force (RPF)",
    "Prime Minister’s Scholarship Scheme (PMSS) for Wards of Ex-Servicemen (Kendriya Sainik Board)",
    "DST INSPIRE Fellowship / Scholarship for Higher Education (SHE)",
    "ICAR Post Graduate Scholarship (PGS) & National Talent Scholarship (NTS-PG)",
    "National Fellowship and Scholarship for Higher Education of ST Students",
    "Top Class Education Scheme for SC Students",
    "National Overseas Scholarship (NOS) for SC, Denotified Nomadic & Semi-Nomadic Tribes",
    "NEC Merit Scholarship (North Eastern Council)"
  ]},
  { type: "State Government Schemes", items: [
    "Telangana ePASS Post-Matric Scholarship (RTF & MTF)",
    "Telangana Chief Minister’s Overseas Scholarship Scheme for Minorities",
    "Telangana Ambedkar Overseas Vidya Nidhi",
    "Telangana Mahatma Jyothiba Phule Overseas Vidya Nidhi",
    "Andhra Pradesh Jnanabhumi Post-Matric Scholarship (JVD)",
    "Maharashtra MahaDBT Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti Scheme",
    "Karnataka SSP Post-Matric Scholarship",
    "West Bengal Swami Vivekananda Merit-cum-Means (SVMCM) Scholarship",
    "Uttar Pradesh Post-Matric Scholarship & Fee Reimbursement Scheme",
    "Gujarat Mukhyamantri Yuva Swavalamban Yojana (MYSY)",
    "Kerala e-Grantz Post-Matric Scholarship",
    "Tamil Nadu Adi Dravidar & Tribal Welfare Higher Education Special Scholarship",
    "Rajasthan Mukhyamantri Uchch Shiksha Chhatravriti Yojana",
    "Madhya Pradesh Mukhyamantri Medhavi Vidyarthi Yojana (MMVY)",
    "Odisha Post-Matric Scholarship (State Scholarship Portal)",
    "Bihar Post-Matric Scholarship (PMS)",
    "Gujarat Digital Gujarat Post-Matric Scholarship"
  ]},
  { type: "Banks & Financial Institutions", items: [
    "SBI Platinum Jubilee Asha Scholarship",
    "HDFC Bank Parivartan’s ECSS Programme (Postgraduate)",
    "IDFC FIRST Bank MBA Scholarship",
    "Kotak Kanya Scholarship",
    "Tata Capital Pankh Scholarship Programme",
    "LIC Golden Jubilee Scholarship Scheme",
    "PNB Housing Finance Pehel Shiksha Scholarship",
    "Kotak Suraksha Scholarship Program",
    "HSBC India Education Scholarship",
    "ICICI Foundation for Inclusive Growth Higher Education Grant",
    "Canara Bank Vidya Turant / Merit Scholarship Scheme"
  ]},
  { type: "Software, IT & Telecom Companies", items: [
    "Reliance Foundation Postgraduate Scholarships",
    "Generation Google Scholarship (Asia Pacific)",
    "Google Venkat Panchapakesan Memorial Scholarship",
    "Adobe India Women-in-Technology Scholarship",
    "Infosys Foundation STEM Stars Scholarship",
    "Bharti Airtel Scholarship Program",
    "TCS Research Scholar Program (RSP)",
    "Microsoft Research India PhD / PG Fellowship",
    "IBM PhD / Postgraduate Fellowship Award",
    "Qualcomm Innovation Fellowship (QIF) India",
    "Cisco ThingQbator / CSR Higher Education Scholarship"
  ]},
  { type: "Construction, Electrical, Energy & Core Engineering", items: [
    "L&T Build India Scholarship (M.Tech in Construction Technology & Management)",
    "ONGC Scholarship to Meritorious Students",
    "IndianOil (IOCL) Educational Scholarship Scheme",
    "Siemens Scholarship Program",
    "Schneider Electric India Foundation Scholarship",
    "NTPC Scholarship Scheme for Engineering Students",
    "GAIL Utkarsh / CSR Higher Education Scholarship",
    "Rolls-Royce Unnati / Wings4Her Scholarship for Women in Engineering"
  ]},
  { type: "Private Trusts, Foundations & International Awards", items: [
    "J.N. Tata Endowment for the Higher Education of Indians",
    "Lady Meherbai D. Tata Education Trust Scholarship",
    "K.C. Mahindra Scholarships for Post-Graduate Studies Abroad",
    "Inlaks Shivdasani Foundation Scholarships",
    "Narotam Sekhsaria Foundation PG Scholarship",
    "Sitaram Jindal Foundation Scholarship Scheme",
    "Aditya Birla Scholarship Programme",
    "Fulbright-Nehru Master’s Fellowships (USIEF)",
    "Commonwealth Master’s Scholarships (UK / Ministry of Education India)",
    "DAAD Helmut-Schmidt / Master’s Scholarships for Indian Students (Germany)"
  ]},
  { type: "Research Fellowships & Academic Funding", items: [
    "UGC Savitribai Jyotirao Phule Single Girl Child Fellowship (SJSGC)",
    "UGC National Fellowship for Scheduled Caste Students (NFSC)",
    "UGC National Fellowship for Other Backward Classes (NFOBC)",
    "Maulana Azad National Fellowship (MANF) for Minority Students",
    "ICMR Junior Research Fellowship (JRF) / PG Biomedical Research Grant",
    "CSIR-UGC NET Junior Research Fellowship (JRF)",
    "DBT-JRF Biotechnology Eligibility Test (BET) Fellowship",
    "Ministry of Social Justice & Empowerment Post-Matric Scholarship for OBC/EBC/DNT"
  ]}
];

const aliases: Record<string, string> = {
  "Central Government & Statutory Bodies": "Central & statutory",
  "State Government Schemes": "State schemes",
  "Banks & Financial Institutions": "Banks & finance",
  "Software, IT & Telecom Companies": "Software & telecom",
  "Construction, Electrical, Energy & Core Engineering": "Core engineering",
  "Private Trusts, Foundations & International Awards": "Trusts & international",
  "Research Fellowships & Academic Funding": "Research fellowships"
};

export default function PostgraduateProviderCatalogue() {
  const [providerType, setProviderType] = useState("All provider types");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => groups.filter(group =>
    (providerType === "All provider types" || group.type === providerType) &&
    (!query || group.items.some(item => item.toLowerCase().includes(query.toLowerCase())))
  ), [providerType, query]);
  const total = groups.reduce((count, group) => count + group.items.length, 0);

  return <section className="ug-provider-catalogue" id="postgraduate-provider-catalogue">
    <div className="ug-provider-heading">
      <div><span className="eyebrow">THE POSTGRADUATE PROVIDER DIRECTORY</span><h2>Funding for<br/><em>the next level.</em></h2></div>
      <p>Browse the postgraduate scholarship, fellowship and funding names in the directory. Filter by provider type or search for a programme, institution or organisation.</p>
    </div>
    <div className="ug-provider-controls">
      <label><span>Provider type</span><select value={providerType} onChange={event => setProviderType(event.target.value)}><option>All provider types</option>{groups.map(group => <option key={group.type}>{group.type}</option>)}</select></label>
      <label className="ug-provider-search"><span>Search programme or organisation</span><div><Search size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search scholarship, bank, company, fellowship…"/></div></label>
      <span className="ug-provider-count">{total} catalogue entries</span>
    </div>
    <div className="ug-provider-type-pills">{groups.map(group => <button type="button" key={group.type} className={providerType === group.type ? "active" : ""} onClick={() => setProviderType(providerType === group.type ? "All provider types" : group.type)}>{aliases[group.type]} <span>{group.items.length}</span></button>)}</div>
    <div className="ug-provider-groups">{filtered.map(group => {
      const matches = group.items.filter(item => !query || item.toLowerCase().includes(query.toLowerCase()));
      return <article className="ug-provider-group" key={group.type}>
        <header><span>{group.type.includes("Government") || group.type.includes("State") ? <Landmark size={18}/> : group.type.includes("Research") ? <FlaskConical size={18}/> : <Building2 size={18}/>}</span><div><h3>{group.type}</h3><small>{matches.length} entries</small></div></header>
        <ul>{matches.map(name => <li key={name}><span>{name}</span><small>Research lead · verify current programme</small></li>)}</ul>
      </article>;
    })}</div>
    <div className="ug-provider-warning"><ShieldAlert size={19}/><p><b>Important verification note:</b> These {total} entries are research leads, not verified active postgraduate scholarships. Some may be intended for undergraduate study, specific categories or courses, doctoral research, overseas study, or a limited institution list; some may be grants, fellowships, awards or loans rather than scholarships. For example, CSSS, PMSSS and Kotak Kanya are commonly associated with undergraduate-level support, so they must not be presented as postgraduate-eligible without checking the current official rules. Before showing any entry as an active opportunity, verify its official provider page, eligible degree level, course and institution conditions, current application cycle, benefits and deadline. Applications must be made through the official provider.</p></div>
  </section>;
}
