import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, FileText, GraduationCap, ShieldCheck } from "lucide-react";
import schoolSeed from "@/data/scholarships/school-seed.json";
import intermediateSeed from "@/data/scholarships/intermediate-seed.json";
import diplomaSeed from "@/data/scholarships/diploma-seed.json";
import undergraduateSeed from "@/data/scholarships/undergraduate-seed.json";
import postgraduateSeed from "@/data/scholarships/postgraduate-seed.json";
import researchSeed from "@/data/scholarships/research-seed.json";
import additionalCatalogueSeed from "@/data/scholarships/additional-catalogue-seed.json";
import { buildPageMetadata, isIndexableScholarship } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const allScholarshipRecords = [
  ...schoolSeed,
  ...intermediateSeed,
  ...diplomaSeed,
  ...undergraduateSeed,
  ...postgraduateSeed,
  ...researchSeed,
  ...additionalCatalogueSeed,
] as Record<string, any>[];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const record = allScholarshipRecords.find(
    (item) => item.slug === slug && isIndexableScholarship(item)
  );
  if (!record) {
    return buildPageMetadata({
      title: "Scholarship Details Unavailable",
      description:
        "This scholarship record is not currently published and verified on ScholarSphere.",
      noIndex: true,
    });
  }
  const title = String(record.name);
  const description =
    typeof record.summary === "string" && record.summary.trim()
      ? record.summary.trim()
      : `${record.name} by ${record.provider}.`;
  return buildPageMetadata({
    title,
    description,
    path: `/scholarships/${encodeURIComponent(record.slug)}`,
    type: "article",
  });
}
const statusLabels: Record<string,string> = {
  open:"Applications open", opening_soon:"Opening soon", closed:"Application closed",
  check_state_portal:"Current cycle: check state portal", verify_on_provider:"Current cycle dates not published"
};
function displayValue(value: unknown) {
  if (Array.isArray(value)) return value.join(", ");
  if (value && typeof value === "object") return JSON.stringify(value);
  return String(value);
}
function safeHttpUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}
export default async function ScholarshipDetailPage({params}:Props) {
  const {slug}=await params;
  const record=([...schoolSeed,...intermediateSeed,...diplomaSeed,...undergraduateSeed,...postgraduateSeed,...researchSeed,...additionalCatalogueSeed]).find(item=>item.slug===slug && ((item.published && item.verificationStatus==="verified") || item.verificationStatus==="needs_review")) as unknown as Record<string,any> | undefined;
  if(!record) return <main className="detail-page"><header className="directory-nav"><Link className="brand" href="/"><span className="brand-mark">✳</span><span>scholar<span className="brand-accent">sphere</span><i>.</i></span></Link><Link href="/scholarships" className="directory-back"><ArrowLeft size={16}/> Directory</Link></header><section className="detail-empty"><div className="empty-icon"><GraduationCap size={27}/></div><div className="eyebrow dark-eyebrow">SCHOLARSHIP INFORMATION</div><h1>Details are not<br/><em>published yet.</em></h1><p>We couldn’t find a published, verified record for “{slug.replaceAll("-"," ")}”. We do not display guessed eligibility rules, amounts or deadlines.</p><Link className="directory-cta" href="/school">Explore school scholarships</Link></section></main>;
  const sourceUrl = safeHttpUrl(record.officialSourceUrl);
  const applicationUrl = safeHttpUrl(record.officialApplicationUrl) || sourceUrl;
  const sourceHost = sourceUrl ? new URL(sourceUrl).hostname : null;
  const providerDomain = /CBSE/i.test(record.provider) ? "cbse.gov.in" : /HDFC/i.test(record.provider) ? "hdfcbank.com" : /Tribal Affairs/i.test(record.provider) ? "tribal.nic.in" : /Social Justice/i.test(record.provider) ? "socialjustice.gov.in" : /Disabilities/i.test(record.provider) ? "depwd.gov.in" : /Labour/i.test(record.provider) ? "labour.gov.in" : /Telangana/i.test(record.provider) ? "telangana.gov.in" : /Education/i.test(record.provider) ? "education.gov.in" : sourceHost;
  const providerLogo = providerDomain ? `https://www.google.com/s2/favicons?domain=${providerDomain}&sz=128` : null;
  const providerInitials = String(record.provider || "").split(/\s+/).filter(Boolean).slice(0,2).map((x:string)=>x[0]).join("").toUpperCase();
  const eligibility=record.eligibility && typeof record.eligibility==="object" ? Object.entries(record.eligibility) : [];
  const checked=record.sourceLastChecked || record.sourceLastCheckedAt;
  const deadline=record.applicationDeadline;
  const formatAmount = (value: unknown) => typeof value === "number" ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value) : null;
  const amountRange = formatAmount(record.amountMin) && formatAmount(record.amountMax)
    ? (record.amountMin === record.amountMax ? formatAmount(record.amountMin) : `${formatAmount(record.amountMin)} – ${formatAmount(record.amountMax)}`)
    : formatAmount(record.amountMin) || formatAmount(record.amountMax);
  const benefitText = typeof record.benefits === "string" && !/award amount, fee coverage and renewal terms vary/i.test(record.benefits)
    ? record.benefits : null;
  const hasTimelineDates = Boolean(record.applicationOpenDate || deadline);
  return <main className="detail-page scholarship-detail-page">
    <header className="directory-nav"><Link className="brand" href="/"><span className="brand-mark">✳</span><span>scholar<span className="brand-accent">sphere</span><i>.</i></span></Link><Link href="/" className="directory-back"><ArrowLeft size={16}/> Back to home</Link></header>
    <section className="scholarship-detail-hero">
      <div className="eyebrow dark-eyebrow">{record.verificationStatus==="needs_review"?"RESEARCH LEAD · NOT YET VERIFIED":"SCHOLARSHIP DETAILS"} · {record.academicYear}</div>
      <span className={"school-status status-"+record.applicationStatus}>{record.verificationStatus==="needs_review"?"Research lead · verify with provider":statusLabels[record.applicationStatus] || "Check official provider"}</span>
      <div className="scholarship-detail-brand"><span className="school-provider-logo">{providerLogo?<img src={providerLogo} alt={record.provider+" logo"}/>:<span>{providerInitials}</span>}</span><div><h1>{record.name}</h1><p className="scholarship-detail-provider">{record.provider}</p></div></div>
      <p className="scholarship-detail-summary">{record.summary}</p>
      <div className="scholarship-detail-benefit"><span>AWARD AMOUNT / FINANCIAL SUPPORT</span><strong>{amountRange || benefitText || "Amount not specified in the available official information. Check the provider notice."}</strong>{amountRange && benefitText && <small>{benefitText}</small>}</div>
      <div className="scholarship-detail-pills">{(record.grades||[]).map((grade:string)=><span key={grade}>{grade}</span>)}{(record.states||[]).slice(0,3).map((state:string)=><span key={state}>{state}</span>)}</div>
      <div className="scholarship-detail-actions">{applicationUrl?<a className="directory-cta" href={applicationUrl} target="_blank" rel="noreferrer">Open official source / application route <ArrowUpRight size={16}/></a>:<span className="detail-data-unavailable">Official source link not yet verified for this listing.</span>}{sourceUrl&&<a className="scholarship-source-link" href={sourceUrl} target="_blank" rel="noreferrer">Open official information source <ArrowUpRight size={15}/></a>}</div>
    </section>
    <section className="scholarship-detail-content">
      <div className="scholarship-detail-main">
        <article className="scholarship-detail-panel"><h2><CheckCircle2 size={20}/> Eligibility</h2>{eligibility.length?<dl>{eligibility.map(([key,value])=><div key={key}><dt>{key.replace(/([A-Z])/g," $1").replace(/^./,s=>s.toUpperCase())}</dt><dd>{displayValue(value)}</dd></div>)}</dl>:<p>Check the official scheme guidelines for eligibility conditions.</p>}</article>
        <article className="scholarship-detail-panel"><h2><FileText size={20}/> Documents to keep ready</h2>{Array.isArray(record.requiredDocuments) && record.requiredDocuments.length ? <ul>{record.requiredDocuments.map((doc:string)=><li key={doc}>{doc}</li>)}</ul> : <p className="detail-data-unavailable">A scheme-specific document checklist was not available in the official source reviewed for this listing. We will not guess or present generic documents as mandatory.</p>}<p className="detail-small-note">This is an information checklist only. Do not upload documents to ScholarSphere. Follow the scheme notice for the final checklist.</p></article>
        <article className="scholarship-detail-panel"><h2><GraduationCap size={20}/> How to apply</h2><p>{record.applicationProcess || "Follow the current instructions on the official provider portal."}</p>{applicationUrl?<a className="scholarship-source-link" href={applicationUrl} target="_blank" rel="noreferrer">Continue on the official website <ArrowUpRight size={15}/></a>:<p className="detail-data-unavailable">Official application link not yet verified.</p>}</article>
      </div>
      <aside className="scholarship-detail-side">
        <div className="scholarship-detail-panel"><h3><CalendarDays size={18}/> Application timeline</h3><p><b>Status</b><span>{statusLabels[record.applicationStatus]||"Current cycle status not published"}</span></p><p><b>Application opens</b><span>{record.applicationOpenDate ? String(record.applicationOpenDate).slice(0,10) : `Not announced in the official source for ${record.academicYear || "this cycle"}`}</span></p><p><b>Application deadline</b><span>{deadline ? String(deadline).slice(0,10) : `Not announced in the official source for ${record.academicYear || "this cycle"}`}</span></p>{record.statusNote&&<div className="detail-status-note">{record.statusNote}</div>}<p className="detail-small-note">The opening date and deadline are shown separately for every listing. If a date has not been published, this page says so rather than inventing one.</p></div>
        <div className="scholarship-detail-panel"><h3><ShieldCheck size={18}/> Source & verification</h3><p><b>Provider</b><span>{record.provider}</span></p><p><b>Academic year</b><span>{record.academicYear}</span></p><p><b>Last checked</b><span>{checked ? String(checked).slice(0,10) : "Not recorded"}</span></p>{sourceUrl?<a className="scholarship-source-link" href={sourceUrl} target="_blank" rel="noreferrer">Open source <ArrowUpRight size={15}/></a>:<span className="detail-data-unavailable">Source URL not yet verified.</span>}</div>
      </aside>
    </section>
    <section className="scholarship-detail-disclaimer"><ShieldCheck size={18}/><p>ScholarSphere is a discovery and information platform, not an application portal. Eligibility and award decisions belong to the scholarship provider. Always confirm the latest rules and dates on the official source before applying.</p></section>
  </main>;
}