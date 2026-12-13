"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, FileText, GraduationCap, ShieldCheck, Wallet, ClipboardList } from "lucide-react";
import { getOpportunityDetails, researchGroups } from "@/components/research-phd-provider-catalogue";

function makeSlug(name: string) {
  return name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function ResearchOpportunityDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const match = researchGroups.flatMap(group => group.items.map(name => ({ name, group }))).find(item => makeSlug(item.name) === slug);
  if (!match) return <main className="detail-page scholarship-detail-page research-detail-page"><header className="directory-nav"><Link className="brand" href="/"><span className="brand-mark">✳</span><span>scholar<span className="brand-accent">sphere</span><i>.</i></span></Link><Link href="/research" className="directory-back"><ArrowLeft size={16}/> Back to Research &amp; PhD</Link></header><section className="detail-empty"><h1>Opportunity not found.</h1><p>This research listing may have changed or is no longer available.</p><Link className="directory-cta" href="/research">Return to Research &amp; PhD</Link></section></main>;

  const details = getOpportunityDetails(match.name, match.group.type);
  return <main className="detail-page scholarship-detail-page research-detail-page">
    <header className="directory-nav">
      <Link className="brand" href="/"><span className="brand-mark">✳</span><span>scholar<span className="brand-accent">sphere</span><i>.</i></span></Link>
      <Link href="/research" className="directory-back"><ArrowLeft size={16}/> Back to Research &amp; PhD</Link>
    </header>
    <section className="scholarship-detail-hero">
      <div className="eyebrow dark-eyebrow">RESEARCH &amp; PHD OPPORTUNITY · {details.verified ? "OFFICIAL INFORMATION REVIEWED" : "RESEARCH LEAD · NOT YET VERIFIED"}</div>
      <span className={"school-status " + (details.verified ? "status-open" : "status-verify_on_provider")}>{details.verified ? "Official information reviewed" : "Research lead · pending review"}</span>
      <div className="scholarship-detail-brand"><span className="school-provider-logo"><GraduationCap size={25}/></span><div><h1>{match.name}</h1><p className="scholarship-detail-provider">{match.group.type}</p></div></div>
      <p className="scholarship-detail-summary">{details.summary}</p>
      <div className="scholarship-detail-benefit"><span>FUNDING &amp; BENEFITS</span><strong>{details.benefits}</strong></div>
      <div className="scholarship-detail-actions">
        {details.sourceUrl ? <a className="directory-cta" href={details.sourceUrl} target="_blank" rel="noreferrer">Open official source <ArrowUpRight size={16}/></a> : <span className="detail-data-unavailable">An official source link has not yet been verified for this entry.</span>}
        <Link className="scholarship-source-link" href="/research"><ArrowLeft size={15}/> Return to all research opportunities</Link>
      </div>
    </section>
    <section className="scholarship-detail-content">
      <div className="scholarship-detail-main">
        <article className="scholarship-detail-panel"><h2><ShieldCheck size={20}/> Eligibility criteria</h2><ul>{details.eligibility.map((item,i)=><li key={i}>{item}</li>)}</ul></article>
        <article className="scholarship-detail-panel"><h2><FileText size={20}/> Documents required</h2><ul>{details.documents.map((item,i)=><li key={i}>{item}</li>)}</ul></article>
        <article className="scholarship-detail-panel"><h2><ClipboardList size={20}/> How to apply</h2><p>{details.application}</p>{details.sourceUrl && <a className="scholarship-source-link" href={details.sourceUrl} target="_blank" rel="noreferrer">Visit official application / information page <ArrowUpRight size={15}/></a>}</article>
      </div>
      <aside className="scholarship-detail-side">
        <div className="scholarship-detail-panel"><h3><CalendarDays size={18}/> Application timeline</h3><ul>{details.timeline.map((item,i)=><li key={i}>{item}</li>)}</ul></div>
        <div className="scholarship-detail-panel"><h3><Wallet size={18}/> Funding details</h3><p>{details.benefits}</p></div>
        <div className="scholarship-detail-panel"><h3><ShieldCheck size={18}/> Verification status</h3><p>{details.status || "Current programme details have not yet been verified against an official notice."}</p></div>
      </aside>
    </section>
    <section className="scholarship-detail-disclaimer"><ShieldCheck size={18}/><p>ScholarSphere is a discovery and information platform, not an application portal. Verify current eligibility, required documents, funding and dates with the official provider before applying. Unverified research leads are not confirmed active calls.</p></section>
  </main>;
}
