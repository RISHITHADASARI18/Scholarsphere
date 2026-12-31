import type { Metadata } from "next";
import Link from "next/link";
import LevelScholarshipListings from "@/components/level-scholarship-listings";
import UndergraduateProviderCatalogue from "@/components/undergraduate-provider-catalogue";
import { ArrowLeft, ArrowRight, GraduationCap, Building2, Landmark, HeartHandshake, Search, ShieldCheck, Wallet, Award, FlaskConical, Globe, BriefcaseBusiness } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Undergraduate Scholarships",
  description:
    "Discover scholarships for bachelor’s degree students across India from government programmes, companies, universities, and foundations. Confirm rules on official sources.",
  path: "/undergraduate",
});

const support = [
 {icon:Wallet,title:"Tuition and living-cost support",text:"Scholarships may contribute towards tuition, accommodation, books, devices or other approved study expenses."},
 {icon:Award,title:"Merit and entrance-based awards",text:"Some providers consider board marks, entrance-exam performance, university grades or academic achievements."},
 {icon:Building2,title:"Corporate and industry scholarships",text:"Companies may support undergraduate students through CSR programmes, corporate foundations and discipline-specific initiatives."},
 {icon:FlaskConical,title:"Innovation and project grants",text:"Some institutions and organisations offer funding for research exposure, innovation projects or specific academic fields. Check whether it is a scholarship or a separate grant."},
];
const checklist=["Degree and course (B.Tech, B.Sc, B.Com, BA, BBA, MBBS and others)","College/university and current year of study","Class 12 results, entrance rank or current CGPA as specified","Family income and state/residence requirements","Whether the provider supports your course, institution and academic year","Application deadline, renewal criteria, selection stages and official documents"];

export default function UndergraduateScholarshipsPage(){
 return <main className="school-page">
  <div className="school-announcement">UNDERGRADUATE SCHOLARSHIPS <span>•</span> BACHELOR'S DEGREES <span>•</span> GOVERNMENT & CORPORATE PROVIDERS</div>
  <header className="school-nav"><Link href="/" className="brand"><span className="brand-mark"><GraduationCap size={22}/></span><span>scholar<span className="brand-accent">sphere</span><i>.</i></span></Link><Link href="/" className="school-back"><ArrowLeft size={16}/> Back to home</Link></header>
  <section className="school-hero"><div className="school-hero-inner"><div className="eyebrow dark-eyebrow">MAKE YOUR DEGREE MORE ACCESSIBLE</div><h1>Big goals.<br/><em>More possibilities.</em></h1><p>Explore scholarship opportunities for undergraduate students across India. Discover funding from government programmes, companies, foundations, universities and industry organisations—across a wide range of degree courses.</p>
   <form className="school-search" action="/scholarships" method="get"><Search size={20}/><input type="search" name="q" placeholder="Search B.Tech, B.Com, B.Sc scholarships or companies…" aria-label="Search undergraduate scholarships"/><input type="hidden" name="level" value="Undergraduate"/><button type="submit">Search <ArrowRight size={16}/></button></form><div className="school-search-note">Try “B.Tech scholarship”, “first-year degree”, “women in STEM” or a company/provider name.</div></div>
   <div className="school-hero-aside"><div className="school-aside-icon"><GraduationCap size={35}/></div><span>UNDERGRADUATE YEARS</span><strong>Invest in the<br/>future you're shaping.</strong><p>Find funding that aligns with your course, goals and eligibility.</p><div className="school-aside-rule"></div><small>DISCOVER · COMPARE · GROW</small></div>
  </section>
  <LevelScholarshipListings level="Undergraduate" />
  <UndergraduateProviderCatalogue />
  <section className="school-content"><div className="school-section-heading"><div><div className="eyebrow dark-eyebrow">FUNDING ACROSS DISCIPLINES</div><h2>Different degrees.<br/><em>Different pathways.</em></h2></div><p>Undergraduate scholarships may be course-specific, merit-based, need-based or sponsored by companies and institutions. Always check which degree years and colleges are covered.</p></div>
   <div className="school-support-grid">{support.map(({icon:Icon,title,text},i)=><article className="school-support-card" key={title}><span className="school-card-number">0{i+1}</span><span className="school-support-icon"><Icon size={23}/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
  </section>
  <section className="school-source-section"><div className="school-source-inner"><div className="eyebrow">EXPLORE THE PROVIDER LANDSCAPE</div><h2>Support comes<br/><em>from many places.</em></h2><p>Companies can be direct scholarship providers, often through CSR or foundation programmes. Universities, government departments and non-profits may offer separate awards too. Funding does not automatically mean an internship, job or placement.</p>
   <div className="school-source-points"><div><Landmark size={20}/><span><b>Government programmes</b><small>Check central and state portals, department notices and official eligibility guidelines.</small></span></div><div><Building2 size={20}/><span><b>Corporate & industry providers</b><small>Explore company foundations, CSR education programmes and official scholarship announcements.</small></span></div><div><Globe size={20}/><span><b>Universities & foundations</b><small>Look for institutional aid, alumni-funded awards and recognised non-profit programmes.</small></span></div></div>
  </div></section>
  <section className="school-check-section"><div className="eyebrow dark-eyebrow">BEFORE YOU APPLY</div><h2>Read the fine<br/><em>print first.</em></h2><p className="school-check-lede">Undergraduate awards can have detailed rules about degree, institution, year, marks and renewal. Use the official provider notification as the final reference.</p>
   <div className="school-checklist">{checklist.map((x,i)=><div className="school-check-item" key={x}><span>0{i+1}</span><p>{x}</p></div>)}</div><div className="school-disclaimer"><ShieldCheck size={19}/><p>ScholarSphere is an information and discovery platform. Students apply directly through the official provider. We do not collect documents or guarantee eligibility, selection, internships, jobs or placement.</p></div>
  </section>
  <section className="school-cta"><div className="eyebrow">YOUR DEGREE. YOUR NEXT STEP.</div><h2>Discover funding<br/><span>for your ambitions.</span></h2><p>Search undergraduate scholarships by course, provider, state and eligibility.</p><form className="school-search school-search-cta" action="/scholarships" method="get"><Search size={19}/><input type="search" name="q" placeholder="Search undergraduate scholarships…" aria-label="Search undergraduate scholarships"/><input type="hidden" name="level" value="Undergraduate"/><button type="submit">Search <ArrowRight size={16}/></button></form><Link href="/" className="school-home-link"><ArrowLeft size={15}/> Back to ScholarSphere home</Link></section>
  <footer className="school-footer"><Link href="/" className="brand"><span className="brand-mark"><GraduationCap size={20}/></span><span>scholar<span className="brand-accent">sphere</span><i>.</i></span></Link><span>© 2026 ScholarSphere · Scholarship discovery, not application processing.</span></footer>
 </main>;
}