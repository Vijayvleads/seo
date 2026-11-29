import Link from 'next/link';
import { services } from '@/lib/services';

export default function NotFound() {
  return (
    <section className="center-page">
      <div className="wrap">
        <h1 className="page-title">This page isn’t here.</h1>
        <p className="lede">The link may be old or mistyped. These are the pages people usually look for:</p>
        <div className="chip-row" style={{ marginTop: '1.5rem' }}>
          {services.map((s) => <Link key={s.slug} className="chip" href={`/services/${s.slug}`} style={{ textDecoration: 'none' }}>{s.short}</Link>)}
        </div>
        <div className="cta-row" style={{ marginTop: '2rem' }}>
          <Link className="btn btn-solid" href="/">Go to the homepage</Link>
          <Link className="btn btn-line" href="/contact">Contact me</Link>
        </div>
      </div>
    </section>
  );
}
