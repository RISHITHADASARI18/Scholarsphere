import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, FileCheck2, Clock3, Archive, Settings2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Workspace",
  description: "Read-only preview of the ScholarSphere content-management workspace.",
  noIndex: true,
});

const cards = [
  { label: "Published listings", icon: FileCheck2 },
  { label: "Awaiting review", icon: Clock3 },
  { label: "Needs verification", icon: ShieldCheck },
  { label: "Archived", icon: Archive },
];

export default function AdminPage() {
  return <main className="admin-page">
    <header className="directory-nav">
      <Link className="brand" href="/"><span className="brand-mark">✳</span><span>scholar<span className="brand-accent">sphere</span><i>.</i></span></Link>
      <Link href="/" className="directory-back"><ArrowLeft size={16}/> Home</Link>
    </header>
    <section className="admin-wrap">
      <div className="eyebrow dark-eyebrow"><Settings2 size={14}/> CONTENT MANAGEMENT</div>
      <h1>Scholarship<br/><em>workspace.</em></h1>
      <p className="admin-lede">This is a read-only preview of the future content-management workspace.</p>
      <div className="admin-warning"><ShieldCheck size={18}/> Admin sign-in, role permissions and moderation controls are not enabled. No editing or publishing actions are available on this page.</div>
      <div className="admin-stats">{cards.map(c => { const I = c.icon; return <article key={c.label}><I size={20}/><strong>—</strong><span>{c.label}</span></article>; })}</div>
      <div className="admin-table">
        <div className="admin-table-head"><h2>Scholarship records</h2><span>Read-only preview</span></div>
        <div className="admin-table-empty">Use the Neon database and verification tracker for review until the authenticated admin dashboard is implemented. Provider submissions are saved with a pending review status and are never published automatically.</div>
        <div className="admin-actions"><button disabled>Add scholarship</button><button disabled>Review submissions</button><button disabled>Manage providers</button></div>
      </div>
      <Link href="/scholarships" className="directory-cta">View public directory <ArrowRight size={16}/></Link>
    </section>
  </main>;
}
