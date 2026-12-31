import type { Metadata } from "next";
import Link from "next/link";
import LevelScholarshipListings from "@/components/level-scholarship-listings";
import { ArrowLeft, ArrowRight, GraduationCap, Building2, Landmark, HeartHandshake, Search, ShieldCheck, Wallet, Award, Wrench, Factory, BookOpen } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Diploma & Polytechnic Scholarships",
  description:
    "Explore scholarship and education-funding information for diploma, polytechnic, and vocational students across India from government, corporate, and foundation providers.",
  path: "/diploma",
});

const support = [
  { icon: Wallet, title: "Fee and study support", text: "Scholarships may help with tuition, examination fees, tools, equipment, books or other course expenses." },
  { icon: Award, title: "Merit-based awards", text: "Some programmes recognise academic results, technical skills, project work or achievements." },
  { icon: Building2, title: "Company-sponsored scholarships", text: "Companies may fund education through CSR programmes, foundations or technical-education initiatives. Check each provider's own rules." },
  { icon: HeartHandshake, title: "Need-based assistance", text: "Some schemes consider family income, location or other circumstances alongside course and academic criteria." },
];
const checklist = ["Diploma branch or specialisation (such as engineering, pharmacy or design)","Institution type and current year/semester","Previous examination marks or overall academic record","Family income, residence or other eligibility conditions","Whether the award is open to your institution and current academic year","Official deadlines, documents, renewal rules and selection process"];

export default function DiplomaScholarshipsPage() {
 return <main className="school-page">
  <div className="school-announcement">DIPLOMA SCHOLARSHIPS & EDUCATION SUPPORT <span>•</span> POLYTECHNIC & VOCATIONAL COURSES <span>•</span> INDIA-WIDE</div>
  <header className="school-nav"><Link href="/" className="brand"><span className="brand-mark"><GraduationCap size={22}/></span><span>scholar<span className="brand-accent">sphere</span><i>.</i></span></Link><Link href="/" className="school-back"><ArrowLeft size={16}/> Back to home</Link></header>
  <section className="school-hero"><div className="school-hero-inner"><div className="eyebrow dark-eyebrow">SKILLS DESERVE OPPORTUNITY</div><h1>Build skills.<br/><em>Open doors.</em></h1><p>Discover scholarship and education-funding information for diploma students. Explore support from government departments, companies, foundations and educational institutions—then verify the details with the official provider.</p>
   <form className="school-search" action="/scholarships" method="get"><Search size={20}/><input type="search" name="q" placeholder="Search diploma scholarships, branch or company…" aria-label="Search diploma scholarships"/><input type="hidden" name="level" value="Diploma"/><button type="submit">Search <ArrowRight size={16}/></button></form><div className="school-search-note">Try “polytechnic scholarship”, “diploma mechanical engineering” or a company/provider name.</div></div>
   <div className="school-hero-aside"><div className="school-aside-icon"><Wrench size={35}/></div><span>TECHNICAL & VOCATIONAL LEARNING</span><strong>Turn practical<br/>learning into progress.</strong><p>Find support that recognises both your education and your skills.</p><div className="school-aside-rule"></div><small>LEARN · BUILD · GROW</small></div>
  </section>
  <LevelScholarshipListings level="Diploma" />
  <section className="school-content"><div className="school-section-heading"><div><div className="eyebrow dark-eyebrow">SUPPORT FOR DIPLOMA STUDENTS</div><h2>More routes<br/><em>to get supported.</em></h2></div><p>Opportunities can differ by diploma branch, institution, year of study and provider. Some companies also fund education through scholarship or CSR initiatives.</p></div>
   <div className="school-support-grid">{support.map(({icon:Icon,title,text},i)=><article className="school-support-card" key={title}><span className="school-card-number">0{i+1}</span><span className="school-support-icon"><Icon size={23}/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
  </section>
  <section className="school-source-section"><div className="school-source-inner"><div className="eyebrow">WHO MAY PROVIDE SUPPORT?</div><h2>Look beyond<br/><em>one source.</em></h2><p>Diploma education support may be offered by public bodies, companies, industry-linked foundations and colleges. A company-sponsored scholarship is still a funding opportunity—not a promise of employment.</p>
   <div className="school-source-points"><div><Landmark size={20}/><span><b>Government & public bodies</b><small>Explore central and state schemes for technical and vocational education.</small></span></div><div><Building2 size={20}/><span><b>Companies & CSR programmes</b><small>Check corporate foundations, education initiatives and official company announcements.</small></span></div><div><HeartHandshake size={20}/><span><b>Foundations & institutions</b><small>Review eligibility, covered branches, participating colleges and award conditions.</small></span></div></div>
  </div></section>
  <section className="school-check-section"><div className="eyebrow dark-eyebrow">CHECK BEFORE YOU APPLY</div><h2>Match the award<br/><em>to your course.</em></h2><p className="school-check-lede">A scholarship may be limited to particular branches, colleges or years of study. Confirm every condition on the provider's official page.</p>
   <div className="school-checklist">{checklist.map((x,i)=><div className="school-check-item" key={x}><span>0{i+1}</span><p>{x}</p></div>)}</div><div className="school-disclaimer"><ShieldCheck size={19}/><p>ScholarSphere helps you discover and understand opportunities. Applications happen on the provider's official website. We do not collect documents or guarantee eligibility, selection, employment or placement.</p></div>
  </section>
  <section className="school-cta"><div className="eyebrow">YOUR NEXT STEP STARTS HERE</div><h2>Find support for<br/><span>what you're building.</span></h2><p>Search diploma-level scholarship information from public and private providers.</p><form className="school-search school-search-cta" action="/scholarships" method="get"><Search size={19}/><input type="search" name="q" placeholder="Search diploma scholarships…" aria-label="Search diploma scholarships"/><input type="hidden" name="level" value="Diploma"/><button type="submit">Search <ArrowRight size={16}/></button></form><Link href="/" className="school-home-link"><ArrowLeft size={15}/> Back to ScholarSphere home</Link></section>
  <footer className="school-footer"><Link href="/" className="brand"><span className="brand-mark"><GraduationCap size={20}/></span><span>scholar<span className="brand-accent">sphere</span><i>.</i></span></Link><span>© 2026 ScholarSphere · Scholarship discovery, not application processing.</span></footer>
 </main>;
}