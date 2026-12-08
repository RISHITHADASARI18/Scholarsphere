"use client";

import { useMemo, useState } from "react";
import { Building2, Landmark, Search, ShieldAlert } from "lucide-react";

const groups = [
{type:"Central Government & National Bodies",items:`DST INSPIRE Scholarship for Higher Education (SHE)
Prime Minister’s Scholarship Scheme (PMSS)
PM-USP Central Sector Scheme of Scholarship (CSSS)
AICTE Pragati Scholarship Scheme
AICTE Saksham Scholarship Scheme
AICTE Swanath Scholarship Scheme
Ishan Uday Special Scholarship Scheme (UGC)
UGC Single Girl Child Scholarship (Indira Gandhi)
Post-Matric Scholarship for SC Students (MoSJE)
Post-Matric Scholarship for ST Students (MoTA)
PM-YASASVI Post-Matric Scholarship for OBC, EBC & DNT Students
PM-YASASVI Top Class Education in College for OBC, EBC & DNT Students
NEC Merit Scholarship for Students of North Eastern Region
PM Scholarship Scheme for Wards of States/UTs Police Personnel Martyred During Terror/Naxal Attacks
Post-Matric Scholarship for Minorities (MoMA)
Merit-cum-Means Scholarship for Professional and Technical Courses (MoMA)
Top Class Education Scheme for SC Students
National Fellowship and Scholarship for Higher Education of ST Students
Scholarships for Students with Disabilities (DEPwD)
RPF/RPSF Prime Minister's Scholarship Scheme
Railway Board Staff Benefit Fund Scholarship
Central Armed Police Forces & Assam Rifles Scholarship (WARB)
ICCR Scholarships (for international/cultural exchanges)
Kishore Vaigyanik Protsahan Yojana (KVPY - merged into INSPIRE)
Jagadis Bose National Science Talent Search (JBNSTS) Senior Scholarship
S.N. Bose Scholars Program
Khorana Program for Scholars`},
{type:"State Governments",items:`Telangana ePASS Post-Matric Scholarship (RTF & MTF)
Telangana Mahatma Jyothiba Phule Overseas Vidya Nidhi
Telangana Ambedkar Overseas Vidya Nidhi
Telangana Chief Minister’s Overseas Scholarship Scheme for Minorities
Telangana EBC Overseas Vidya Nidhi
Andhra Pradesh Jagananna Vidya Deevena & Vasathi Deevena
Maharashtra MahaDBT Post-Matric Scholarship
Maharashtra Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti Scheme
Karnataka SSP (State Scholarship Portal) Post-Matric Scholarship
Karnataka Vidyasiri Scholarship
Tamil Nadu Pudhumai Penn Scheme
Tamil Nadu Tamizh Pudhalvan Scheme
Kerala Prathibha Scholarship
Kerala Suvarna Jubilee Merit Scholarship
Kerala e-Grantz Post-Matric Scholarship
West Bengal Swami Vivekananda Merit-cum-Means Scholarship (SVMCM)
West Bengal Oasis Scholarship
West Bengal Aikyashree Scholarship
Madhya Pradesh Mukhyamantri Medhavi Vidyarthi Yojana (MMVY)
Madhya Pradesh Gaon Ki Beti Yojana
Uttar Pradesh Post-Matric Scholarship
Rajasthan Mukhyamantri Uchch Shiksha Chhatravriti Yojana
Gujarat MYSY (Mukhyamantri Yuva Swavalamban Yojana)
Bihar Post-Matric Scholarship
Odisha Post-Matric Scholarship (State Scholarship Portal)
Assam Pragyan Bharati Scheme`},
{type:"Banks & Financial Institutions",items:`SBI Platinum Jubilee Asha Scholarship (SBI Foundation)
HDFC Bank Parivartan’s Educational Crisis Scholarship Support (ECSS)
IDFC FIRST Bank Engineering Scholarship
Kotak Kanya Scholarship (Kotak Education Foundation)
Kotak Junior & Graduate Scholarships
ICICI Foundation for Inclusive Growth Scholarship
Axis Bank Foundation Scholarship
Bank of Baroda Baroda Achievers Award
Canara Bank Vidya Turant / Merit Scholarships
Punjab National Bank (PNB) Pratibha Scholarship
Union Bank of India Education Scholarship
Federal Bank Hormis Memorial Foundation Scholarship
South Indian Bank SIB Scholar Scheme
Karnataka Bank Scholarship
Tata Capital Pankh Scholarship
Bajaj Finserv Scholarship
Aditya Birla Capital Scholarship
Muthoot M George Higher Education Scholarship
Sundaram Finance Scholarship
Shriram Capital Scholarship
L&T Finance Saksham Scholarship
Mahindra Finance Scholarship
Indiabulls Foundation Education Scholarship
LIC Golden Jubilee Scholarship
GIC Re Scholarship
New India Assurance Scholarship
National Insurance Company Scholarship`},
{type:"Private Companies & Corporate CSR Foundations",items:`Reliance Foundation Undergraduate Scholarship
Bharti Airtel Scholarship Program
Infosys Foundation STEM Stars Scholarship
Tata Trusts Medical and Healthcare Scholarship
J.N. Tata Endowment Loan Scholarship
Ratan Tata Trust Scholarship
Sir Dorabji Tata Trust Scholarship
Tata Housing Scholarship for Meritorious Girl Students
Tata Motors Vidyadhanam Scholarship
TCS Maitree / Tata Consultancy Services Scholarship
Wipro Santoor Women’s Scholarship
Wipro Cares Education Scholarship
HCLTech Grant / HCL Foundation Scholarship
Tech Mahindra Foundation Shikshaantar Scholarship
Cognizant Foundation Scholarship
Capgemini Engineering Scholarship
Accenture India Scholarship
Dell Technologies Scholars Program
Amazon Future Engineer Scholarship
Google Generation Scholarship (Asia Pacific)
Google Lime Scholarship
Microsoft Scholarship Program
Adobe India Women-in-Technology Scholarship
Qualcomm WeTech Global Scholarship
NXP Women in Tech India Program
Micron Tech Scholarship
Applied Materials India Scholarship
Cisco ThingQbator / CSR Scholarship
IBM Scholarship Program
Ericsson Empowering Girl Scholarship
Nokia Scholarship
Samsung Star Scholar Program
LG Electronics Life’s Good Scholarship
Sony India Scholarship
Panasonic Ratti Chhatr Scholarship
Toshiba India Scholarship
Canon India Scholarship
L'Oréal India For Young Women in Science Scholarship
Rolls-Royce Unnati Scholarship for Women Engineering Students
Airbus India Scholarship
Boeing India Scholarship
GE Aerospace Foundation Scholarship
Honeywell Hometown Solutions India Foundation Scholarship
Siemens Scholarship Program
Bosch India CSR Scholarship
Schaeffler India Hope Engineering Scholarship
Continental India Scholarship
Cummins India Scholarship Program
Caterpillar India Scholarship
JCB India Scholarship
Volvo Group India Scholarship
Hyundai Hope Scholarship
Maruti Suzuki CSR Scholarship
Hero MotoCorp Raman Kant Munjal Scholarship
TVS Cheema Scholarship
Ashok Leyland Scholarship
Eicher Group Foundation Scholarship
Mahindra All India Talent Scholarship (MAITS)
K.C. Mahindra Uday Scholarship
Godrej Brighter Giving Scholarship
Larsen & Toubro (L&T) Build India Scholarship
JSW Foundation Udaan Scholarship
Jindal Steel & Power (OP Jindal Engineering & Management Scholarships - OPJEMS)
Vedanta Nand Ghar / CSR Scholarship
Hindalco Industries Scholarship
Hindustan Zinc Yashad Sumedha Scholarship
Adani Foundation Gyanodaya Scholarship
Torrent Pharma / Torrent Group Scholarship
Sun Pharma Science Foundation Scholarship
Dr. Reddy’s Foundation Sashakt Scholarship
Cipla Foundation Scholarship
Biocon Foundation Scholarship
Lupin Human Welfare & Research Foundation Scholarship
Glenmark Foundation Scholarship
Zydus Foundation Scholarship
Asian Paints Colour Academy / CSR Scholarship
Berger Paints Scholarship
Pidilite Industries Scholarship
ITC Education & Vocational Training Scholarship
Hindustan Unilever (HUL) Asha Daan Scholarship
Procter & Gamble (P&G) Shiksha Betiyan Scholarship
Colgate-Palmolive Keep India Smiling Foundational Scholarship
Dabur India CSR Scholarship
Marico Innovation Foundation Scholarship
Britannia Industries Scholarship
Nestlé India Scholarship
PepsiCo India Scholarship
Coca-Cola India Foundation Anandana Scholarship
Mondelez India Scholarship
Titan Kanya Scholarship
Tanishq Scholarship
Raymond CSR Scholarship
Arvind Foundation Scholarship
Aditya Birla Group Scholarship
Grasim Industries Scholarship
UltraTech Cement Scholarship
ACC Vidyasaarathi Scholarship
Ambuja Cement Foundation Scholarship
Dalmia Bharat Foundation Scholarship
Shree Cement Scholarship
IndiGo Reach Scholarship
SpiceJet CSR Scholarship
MakeMyTrip Foundation Padhte Raho Badhte Raho Scholarship
Zomato Future Founders / Feeding India Scholarship
Swiggy Skills / CSR Scholarship
Flipkart Foundation Scholarship
PayTM Foundation Scholarship
PhonePe CSR Scholarship
Razorpay CSR Scholarship`},
{type:"Public Sector Undertakings (PSUs)",items:`ONGC Scholarship Scheme
Indian Oil Corporation (IOCL) Academic Scholarship
Bharat Petroleum (BPCL) Scholarship for Higher Studies
Hindustan Petroleum (HPCL) Rajshri Shahu Maharaj / CSR Scholarship
GAIL Utkarsh / CSR Scholarship
NTPC Scholarship Scheme for Engineering Students
Power Grid Corporation (PGCIL) Scholarship
Coal India Limited (CIL) Scholarship
Steel Authority of India (SAIL) Scholarship
Bharat Heavy Electricals Limited (BHEL) Scholarship
National Aluminium Company (NALCO) Scholarship
NMDC Limited Balika Shiksha / CSR Scholarship
Neyveli Lignite Corporation (NLC) Scholarship
Rashtriya Ispat Nigam Limited (RINL / Vizag Steel) Scholarship
Hindustan Aeronautics Limited (HAL) Scholarship
Bharat Electronics Limited (BEL) Scholarship
Mazagon Dock Shipbuilders Scholarship
Cochin Shipyard CSR Scholarship
Garden Reach Shipbuilders & Engineers (GRSE) Scholarship
Engineers India Limited (EIL) Scholarship
RITES Limited Scholarship
IRCON International Scholarship
Rail Vikas Nigam Limited (RVNL) Scholarship
Power Finance Corporation (PFC) Scholarship
Rural Electrification Corporation (REC) Foundation Scholarship
HUDCO CSR Scholarship
NBCC India Scholarship`},
{type:"Private Trusts, NGOs & Philanthropic Foundations",items:`Foundation For Excellence (FFE) Scholarship
Sitaram Jindal Foundation Scholarship
Azim Premji Foundation Scholarship
Shiv Nadar Foundation VidyaGyan / SNU Scholarship
Aga Khan Foundation International Scholarship Programme
Inlaks Shivdasani Foundation Scholarship
Narotam Sekhsaria Foundation Scholarship
K.C. Mahindra Education Trust Scholarship
Pirojsha Godrej Foundation Scholarship
Jamsetji Tata Trust Scholarship
Navajbai Ratan Tata Trust Scholarship
JRD Tata Trust Scholarship
M.K. Tata Trust Scholarship
Lady Meherbai D. Tata Education Trust Scholarship
R.D. Sethna Scholarship Fund
Lotus Trust Scholarship
Nani Palkhivala Memorial Trust Scholarship
G.P. Birla Educational Foundation Scholarship
B.M. Birla Science Centre / Foundation Scholarship
M.P. Birla Foundation Scholarship
K.K. Birla Foundation Scholarship
Bajaj Auto Charitable Trust Scholarship
Jamnalal Bajaj Foundation Scholarship
Kirloskar Foundation Scholarship
Forbes Marshall Foundation Scholarship
Thermax Foundation Scholarship
Murugappa Group AMM Foundation Scholarship
TVS Srinivasan Services Trust Scholarship
Rane Foundation Scholarship
Sundram Fasteners CSR Scholarship
GMR Varalakshmi Foundation Scholarship
GVK EMRI / Foundation Scholarship
Ramco Group CSR Scholarship
Chettinad Foundation Scholarship
Manipal Foundation Scholarship
Symbiosis Foundation Scholarship
Amity Humanity Foundation Scholarship
Lovely Professional University (LPU) Study Grant
Bharti Foundation Satya Bharti Scholarship
Piramal Foundation Scholarship
Nilekani Philanthropies / EkStep Scholarship
Rohini Nilekani Philanthropies Scholarship
Gates Foundation (India-specific university/research grants)
Ford Foundation International Fellowships
Rockefeller Foundation Grants
Fulbright-Nehru Fellowships (USIEF)
Commonwealth Scholarship (British Council)
Chevening Scholarships (UK)
DAAD Scholarships (Germany)
Charpak Scholarship (France)
Eiffel Excellence Scholarship (France)
Orange Tulip Scholarship (Netherlands)
MEXT Scholarship (Japan)
Global Korea Scholarship (GKS)
Australia Awards Scholarships
Vanier Canada Graduate / Lester B. Pearson International Scholarship (Toronto)
Rhodes Scholarship (Oxford)
Gates Cambridge Scholarship
Clarendon Fund Scholarships
Rotary Foundation Global Grant Scholarships
Lions Clubs International Educational Scholarships
Inner Wheel Club Scholarships
Jain Social Group / Mahavir Foundation Scholarships
Maheshwari Pragati Mandal Scholarships
Agarwal Samaj Scholarships
Marwari Yuva Manch Scholarships
Saraswat Education Society Scholarships
GSB (Goud Saraswat Brahmin) Scholarship League
Arya Vysya Vasavi Club Scholarships
Kamma Sangham Scholarships
Reddy Jana Sangham Scholarships
Kapu Welfare & Development Corporation Scholarships
Muslim Education Society (MES) Scholarships
Maulana Azad Education Foundation (MAEF) Scholarships
Zakat Foundation of India Scholarships
Christian Medical Association of India (CMAI) Scholarships
Catholic Bishops' Conference of India (CBCI) Scholarships
YMCA / YWCA Educational Scholarships
Sikh Education Society / Nishkam Sikh Welfare Council Scholarships
Guru Nanak Dev Ji Educational Trust Scholarships
Parzor Foundation / Parsi Panchayat Scholarships
Sindhi Education Society Scholarships
Vidyadhan Scholarship (Sarojini Damodaran Foundation)
North South Foundation (NSF) College Scholarships
Buddy4Study India Foundation Scholarships
Protean eGov (formerly NSDL) Vidyasaarathi Scholarships
Milaap / Ketto Educational Crowdfunding Grants
HelpAge India (Grandchildren/Student Support)
CRY (Child Rights and You) Youth Fellowships
Teach For India Fellowship (Post-UG/Transition)
Gandhi Fellowship
Young India Fellowship (Ashoka University)
SBI Youth for India Fellowship`},
{type:"Professional Societies & Academic Bodies",items:`IET India Scholarship Award (Institution of Engineering and Technology)
IEEE India Council Scholarships (Richard E. Merwin, Upsilon Pi Epsilon)
ASME (American Society of Mechanical Engineers) Scholarships
ASCE (American Society of Civil Engineers) Scholarships
ACM-W (Association for Computing Machinery - Women) Scholarships
SAEINDIA Student Scholarships
CSI (Computer Society of India) Student Awards
ISTE (Indian Society for Technical Education) Best Student Awards
INSA (Indian National Science Academy) Summer Research Fellowship
IASc (Indian Academy of Sciences) Focus Area Science Technology Summer Fellowship
NASI (National Academy of Sciences, India) Student Awards
ICAI (Institute of Chartered Accountants of India) Merit & Need-cum-Merit Scholarships
ICSI (Institute of Company Secretaries of India) Student Education Fund Trust
ICMAI (Institute of Cost Accountants of India) Scholarships
Bar Council of India Trust Scholarships
Indian Medical Association (IMA) Student Wing Grants
Indian Pharmaceutical Association (IPA) Scholarships
Council of Architecture (COA) Student Awards`}
].map(group=>({...group,items:group.items.split("\n").map(x=>x.trim()).filter(Boolean)}));

const aliases:Record<string,string>={"Central Government & National Bodies":"Government & national bodies","State Governments":"State government","Banks & Financial Institutions":"Banks & financial institutions","Private Companies & Corporate CSR Foundations":"Companies & corporate CSR","Public Sector Undertakings (PSUs)":"Public sector undertakings","Private Trusts, NGOs & Philanthropic Foundations":"Trusts, NGOs & foundations","Professional Societies & Academic Bodies":"Professional & academic bodies"};
export default function UndergraduateProviderCatalogue(){
 const [providerType,setProviderType]=useState("All provider types");
 const [query,setQuery]=useState("");
 const filtered=useMemo(()=>groups.filter(g=>(providerType==="All provider types"||g.type===providerType)&&(!query||g.items.some(x=>x.toLowerCase().includes(query.toLowerCase())))),[providerType,query]);
 const total=groups.reduce((n,g)=>n+g.items.length,0);
 return <section className="ug-provider-catalogue" id="provider-catalogue">
  <div className="ug-provider-heading"><div><span className="eyebrow">THE WIDER PROVIDER DIRECTORY</span><h2>Scholarships from<br/><em>every sector.</em></h2></div><p>Explore the names supplied for the undergraduate discovery catalogue, grouped by provider type. These are research leads—not confirmation that every programme is active, undergraduate-eligible or currently accepting applications.</p></div>
  <div className="ug-provider-controls"><label><span>Provider type</span><select value={providerType} onChange={e=>setProviderType(e.target.value)}><option>All provider types</option>{groups.map(g=><option key={g.type}>{g.type}</option>)}</select></label><label className="ug-provider-search"><span>Search programme or organisation</span><div><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search scholarship, bank, company, NGO…"/></div></label><span className="ug-provider-count">{total} catalogue leads</span></div>
  <div className="ug-provider-type-pills">{groups.map(g=><button type="button" key={g.type} className={providerType===g.type?"active":""} onClick={()=>setProviderType(providerType===g.type?"All provider types":g.type)}>{aliases[g.type]} <span>{g.items.length}</span></button>)}</div>
  <div className="ug-provider-groups">{filtered.map(g=><article className="ug-provider-group" key={g.type}><header><span>{g.type.includes("Government")||g.type==="State Governments"?<Landmark size={18}/>:<Building2 size={18}/>}</span><div><h3>{g.type}</h3><small>{g.items.filter(x=>!query||x.toLowerCase().includes(query.toLowerCase())).length} entries</small></div></header><ul>{g.items.filter(x=>!query||x.toLowerCase().includes(query.toLowerCase())).map(name=><li key={name}><span>{name}</span><small>Research lead · verify current programme</small></li>)}</ul></article>)}</div>
  <div className="ug-provider-warning"><ShieldAlert size={19}/><p><b>Verification note:</b> The list includes scholarships, grants, fellowships, awards, education-finance products and programme names that may have changed, merged, closed or have different education-level rules. Some are postgraduate, international, research-only or not scholarships. We have not marked these as verified opportunities. Before publication as an active undergraduate scholarship, each entry needs an official programme page, eligibility and course-level check, current-cycle status and source review.</p></div>
 </section>;
}
