import Link from 'next/link';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProcessSteps from '@/components/ProcessSteps';
import CtaBand from '@/components/CtaBand';

export const metadata: Metadata = {
  title: 'How It Works: Process and Ways to Work Together',
  description: 'How a vleads engagement runs: audit, customer and offer, channel plan, launch and weekly measurement. Choose a growth audit, a channel launch or an ongoing partnership.',
  alternates: { canonical: '/process' },
};

const offers = [
  { t: 'Growth audit', len: '2 weeks, fixed scope', d: 'A written review of your tracking, search and AI visibility, ad accounts and email deliverability, with fixes ranked by impact.', fit: 'Good for teams who know something is leaking but not where.' },
  { t: 'Channel launch', len: '6 weeks', d: 'I set up tracking and launch one or two channels end to end, then hand your team the playbooks to keep them running.', fit: 'Good for companies with a sales team and no inbound engine yet.' },
  { t: 'Ongoing growth partner', len: 'Monthly', d: 'Strategy and execution across channels, weekly reporting on cost per qualified meeting, and budget moved every month.', fit: 'Good for founders who want one person accountable for pipeline.' },
];

export default function ProcessPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Process', href: '/process' }]} />
          <h1 className="page-title">How an engagement runs</h1>
          <p className="lede">Five steps from first call to a pipeline that compounds. You see a written plan, with targets for each channel, before any budget is spent.</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap"><ProcessSteps /></div>
      </section>

      <section className="section" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2" id="work-title">Ways to work together</h2>
            <p className="lede">Start small and prove it works, or bring me in to run growth end to end. Scope and pricing are agreed on a 30-minute call.</p>
          </div>
          <div className="offers">
            {offers.map((o) => (
              <div className="offer" key={o.t}>
                <h3>{o.t}</h3>
                <p className="length">{o.len}</p>
                <p>{o.d}</p>
                <p className="good-for">{o.fit}</p>
                <Link className="btn btn-line" href="/free-audit">Start with a free audit</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="need-title">
        <div className="wrap">
          <h2 className="h3" id="need-title">What I need from your side</h2>
          <ul className="principles">
            <li><strong>About an hour a week</strong><span>From someone who knows the offer and the sales process.</span></li>
            <li><strong>Access, not passwords</strong><span>Viewer or admin access to analytics, ad accounts and CRM, granted through each platform.</span></li>
            <li><strong>Feedback on lead quality</strong><span>A quick way to mark which leads became real opportunities, so the system learns.</span></li>
            <li><strong>Fast approvals</strong><span>A named person who can sign off copy and landing pages within a couple of days.</span></li>
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
