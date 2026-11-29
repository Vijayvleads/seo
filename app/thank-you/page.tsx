import Link from 'next/link';
import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Thank you', robots: { index: false, follow: true } };

type Props = { searchParams: Promise<{ type?: string; name?: string }> };

export default async function ThankYou({ searchParams }: Props) {
  const { type, name } = await searchParams;
  const first = (name || '').replace(/[^\p{L}\p{M}' -]/gu, '').slice(0, 40);
  const audit = type === 'audit';
  return (
    <section className="center-page">
      <div className="wrap">
        <h1 className="page-title">{first ? `Thanks, ${first}.` : 'Thanks.'} It’s on its way to me.</h1>
        <p className="lede">A confirmation email is in your inbox now. {audit ? 'I’ll review your setup and come back with notes and a time for our call.' : 'I’ll reply personally, usually within one working day.'}</p>
        <ol className="next-steps">
          <li><div><strong>Check your inbox</strong><p>If the confirmation isn’t there in a few minutes, look in spam or promotions and mark it as safe.</p></div></li>
          <li><div><strong>{audit ? 'I review your setup' : 'I read your message'}</strong><p>{audit ? 'Website, tracking, search and AI visibility, and any channels you already run.' : 'I may reply with a couple of questions so our call is useful.'}</p></div></li>
          <li><div><strong>We talk for 30 minutes</strong><p>You leave with the three changes I’d make first, whether or not we work together.</p></div></li>
        </ol>
        <div className="cta-row">
          {site.calendarUrl && <a className="btn btn-solid" href={site.calendarUrl} target="_blank" rel="noopener">Pick a time for the call now</a>}
          <a className="btn btn-line" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">Need it sooner? WhatsApp me</a>
          <Link className="btn btn-line" href="/pipeline-calculator">Try the pipeline calculator</Link>
        </div>
      </div>
    </section>
  );
}
