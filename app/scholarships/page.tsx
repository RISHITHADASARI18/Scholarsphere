import Link from "next/link";
import { ArrowLeft, ArrowRight, Search, ShieldCheck, SlidersHorizontal, GraduationCap, MapPin, ExternalLink } from "lucide-react";
import schoolSeed from "@/data/scholarships/school-seed.json";
import intermediateSeed from "@/data/scholarships/intermediate-seed.json";
import diplomaSeed from "@/data/scholarships/diploma-seed.json";
import undergraduateSeed from "@/data/scholarships/undergraduate-seed.json";
import postgraduateSeed from "@/data/scholarships/postgraduate-seed.json";
import researchSeed from "@/data/scholarships/research-seed.json";
import additionalCatalogueSeed from "@/data/scholarships/additional-catalogue-seed.json";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";
type Props={searchParams:Promise<Record<string,string|undefined>>};
const allStatesAndUTs=["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"];
const filters=[["level","Education level",["School","Intermediate","Diploma","Undergraduate","Postgraduate","Research"]],["provider","Provider",["Government","Corporate","Foundations & NGOs","Universities","Industry"]],["state","State",allStatesAndUTs],["type","Scholarship type",["Pure merit","Merit-based","Need-based","Means-cum-merit","Research fellowship","Fee waiver"]],["gender","Gender eligibility",["All","Women","Men"]],["status","Application status",["Open","Opening soon","Closed","Confirm with provider"]]] as const;
const staticCatalogue=[...new Map([...schoolSeed,...intermediateSeed,...diplomaSeed,...undergraduateSeed,...postgraduateSeed,...researchSeed,...additionalCatalogueSeed].filter(item=>item.published&&item.verificationStatus==="verified").map(item=>[item.slug,item])).values()];
export default async function ScholarshipsPage({searchParams}:Props){
 const p=await searchParams;
 let catalogue: any[] = staticCatalogue;
 const db=getDb();
 if(db){
  try{
   const rows=await db`
    SELECT slug,name,provider,provider_type AS "providerType",education_levels AS "educationLevels",
      grades,states,categories,scholarship_type AS "scholarshipType",summary,benefits,
      amount_min_inr AS "amountMin",amount_max_inr AS "amountMax",amount_description AS "amountDescription",
      eligibility,required_documents AS "requiredDocuments",application_process AS "applicationProcess",
      official_application_url AS "officialApplicationUrl",official_source_url AS "officialSourceUrl",
      academic_year AS "academicYear",application_status AS "applicationStatus",
      application_open_date AS "applicationOpenDate",application_deadline AS "applicationDeadline",
      status_note AS "statusNote",source_last_checked_at AS "sourceLastCheckedAt"
    FROM scholarships
    WHERE published=TRUE AND verification_status='verified'
    ORDER BY name ASC
   `;
   const databaseRows=rows as unknown as any[];
   if(databaseRows.length) catalogue=databaseRows;
  }catch(error){console.error("Scholarship directory database lookup failed",error);}
 }
 const active=Object.entries(p).filter(([,v])=>Boolean(v));
 const q=(p.q||"").toLowerCase();
 const filtered=[...new Map(catalogue.map(item=>[item.slug,item])).values()].filter(item=>{
  const haystack=[item.name,item.provider,item.summary,item.scholarshipType].join(" ").toLowerCase();
  const eligibility=JSON.stringify(item.eligibility||{}).toLowerCase();
  const providerType=String(item.providerType||"").toLowerCase();
  const providerFilter=!p.provider||(p.provider==="Government"?providerType==="government":p.provider==="Corporate"?providerType==="corporate":p.provider==="Foundations & NGOs"?["foundation","ngo"].includes(providerType):p.provider==="Universities"?providerType==="university":p.provider==="Industry"?providerType==="corporate":true);
  const statusFilter=!p.status||(p.status==="Confirm with provider"?item.applicationStatus==="verify_on_provider":item.applicationStatus===p.status.toLowerCase().replaceAll(" ","_"));
  return (!q||haystack.includes(q))&&(!p.level||(item.educationLevels||[]).includes(p.level))&&(!p.state||(item.states||[]).includes(p.state)||(item.states||[]).includes("All India"))&&(!p.type||(item.categories||[]).includes(p.type))&&providerFilter&&(!p.gender||p.gender==="All"||(p.gender==="Women"?/women|girl|female/i.test(haystack+" "+eligibility):/men|boy|male/i.test(haystack+" "+eligibility)))&&statusFilter&&(!p.course||haystack.includes(p.course.toLowerCase())||eligibility.includes(p.course.toLowerCase()))&&(!p.income||eligibility.includes(p.income.toLowerCase())||/income|financial|need|means/i.test(haystack))&&(!p.marks||eligibility.includes(p.marks.toLowerCase())||/merit|marks|academic/i.test(haystack));
 });
 const heading=p.q?"Search results":p.level?p.level+" scholarships":p.provider?p.provider+" opportunities":"Explore scholarships";
 return <main className="directory-page"><header className="directory-nav"><Link className="brand" href="/"><span className="brand-mark">✳</span><span>scholar<span className="brand-accent">sphere</span><i>.</i></span></Link><Link href="/" className="directory-back"><ArrowLeft size={16}/> Home</Link></header><section className="directory-hero"><div className="eyebrow dark-eyebrow">THE SCHOLARSHIP DIRECTORY</div><h1>Find support for<br/><em>your next step.</em></h1><p>Search opportunities by education, location and eligibility. Every listing links to a provider or official information source. Confirm current details before applying.</p><form className="directory-search" action="/scholarships"><Search size={19}/><input name="q" defaultValue={p.q||""} placeholder="Search by scholarship, course or keyword"/><button>Search <ArrowRight size={16}/></button></form></section><section className="directory-layout"><form className="filter-panel" action="/scholarships"><div className="filter-title"><SlidersHorizontal size={17}/> Refine your search</div>{filters.map(([name,label,options])=><label className="filter-field" key={name}>{label}<select name={name} defaultValue={p[name]||""}><option value="">Any</option>{options.map(o=><option key={o}>{o}</option>)}</select></label>)}<label className="filter-field">Course / stream<input name="course" defaultValue={p.course||""} placeholder="e.g. B.Tech, Science"/></label><label className="filter-field">Annual family income<select name="income" defaultValue={p.income||""}><option value="">Not specified</option>{["Below ₹1 lakh","₹1–2.5 lakh","₹2.5–5 lakh","₹5–8 lakh","Above ₹8 lakh"].map(x=><option key={x}>{x}</option>)}</select></label><label className="filter-field">Minimum marks / CGPA<input name="marks" defaultValue={p.marks||""} placeholder="e.g. 75% or 7.5"/></label><div className="filter-actions"><button className="filter-submit">Apply filters</button><Link href="/scholarships" className="filter-clear">Clear all</Link></div></form><div className="directory-results"><div className="results-heading"><div><span className="eyebrow dark-eyebrow">DISCOVER OPPORTUNITIES</span><h2>{heading}{p.q?" for “"+p.q+"”":""}</h2></div><span className="results-count">{filtered.length} listings</span></div>{active.length>0&&<div className="active-filters">{active.map(([k,v])=><span key={k}>{k}: {v}</span>)}</div>}{filtered.length===0?<div className="directory-empty"><div className="empty-icon"><GraduationCap size={28}/></div><span className="eyebrow dark-eyebrow">NO MATCHING LISTINGS</span><h3>Try adjusting your filters.</h3><p>Remove a filter or search using a different scholarship name, state or education level.</p><Link href="/scholarships" className="directory-cta">Clear filters <ArrowRight size={16}/></Link></div>:<div className="directory-catalogue-grid">{filtered.map(item=><Link href={"/scholarships/"+item.slug} className="directory-catalogue-card" key={item.slug}><div className="directory-catalogue-card-top"><span>{item.applicationStatus==="verify_on_provider"?"Confirm with provider":item.applicationStatus.replaceAll("_"," ")}</span><span>{item.academicYear}</span></div><h3>{item.name}</h3><p className="directory-catalogue-provider">{item.provider}</p><p>{item.summary}</p><div className="directory-catalogue-meta"><span><MapPin size={14}/>{item.states.includes("All India")?"India-wide":item.states.join(", ")}</span><span>{item.educationLevels.join(" · ")}</span></div><span className="directory-catalogue-open">View details <ExternalLink size={14}/></span></Link>)}</div>}<div className="directory-note"><ShieldCheck size={18}/><p>Some entries are research leads awaiting verification. Check the provider's current official notification for eligibility, award amounts and deadlines. Applications always happen on the provider’s website.</p></div></div></section><footer className="directory-footer"><span>© 2026 ScholarSphere</span><Link href="/">Back to home</Link><span>Discover · Understand · Apply at source</span></footer></main>
}