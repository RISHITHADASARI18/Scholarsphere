"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2, ShieldCheck } from "lucide-react";

export default function ProviderPage() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    try {
      const response = await fetch("/api/providers/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "We could not submit the programme.");
      setSent(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="form-page">
    <header className="directory-nav"><Link className="brand" href="/"><span className="brand-mark">✳</span><span>scholar<span className="brand-accent">sphere</span><i>.</i></span></Link><Link href="/" className="directory-back"><ArrowLeft size={16}/> Home</Link></header>
    <section className="form-hero"><div className="eyebrow dark-eyebrow"><Building2 size={14}/> FOR SCHOLARSHIP PROVIDERS</div><h1>Put your opportunity<br/><em>within reach.</em></h1><p>Universities, companies, government bodies and foundations can share scholarship information for review.</p></section>
    {sent ? <div className="submission-notice"><h2>Thanks for sharing the details.</h2><p>Your programme suggestion has been received and is awaiting review. It will not appear in the public directory until it has been checked and approved.</p><button onClick={() => setSent(false)} className="filter-submit">Submit another</button></div> : <form className="finder-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Organisation name<input name="organisationName" required maxLength={180} placeholder="Official organisation name"/></label>
        <label>Contact person<input name="contactPerson" required maxLength={120} placeholder="Full name"/></label>
        <label>Official contact email<input name="officialEmail" type="email" required maxLength={254} placeholder="scholarships@organisation.org"/></label>
        <label>Scholarship / programme name<input name="programmeName" required maxLength={180} placeholder="Programme title"/></label>
        <label className="form-wide">Official programme URL<input name="officialProgrammeUrl" type="url" required maxLength={2048} placeholder="https://..."/></label>
        <label className="form-wide">Short description<textarea name="description" required maxLength={2000} rows={4} placeholder="Who is this opportunity intended for?"/></label>
      </div>
      {error && <p role="alert" className="form-small">{error}</p>}
      <p className="form-small">We use these details only to review your scholarship or programme suggestion and may contact you at the official email address to verify programme information. Submissions are not published automatically. Pending submissions are reviewed within 30 days and stale pending submissions are deleted after 180 days. Rejected submissions are deleted 90 days after the decision date. Duplicate submissions are deleted 30 days after duplicate confirmation. Approved submissions are deleted 90 days after publication or post-publication follow-up. Please use an official or role-based email where possible, and do not include student documents or unnecessary personal information.</p>
      <button className="form-submit" disabled={busy}>{busy ? "Submitting…" : "Submit for review"} <ArrowRight size={17}/></button>
    </form>}
    <div className="form-trust"><ShieldCheck size={18}/> Listings are reviewed before publication. Student applications and documents are not collected.</div>
  </main>;
}
