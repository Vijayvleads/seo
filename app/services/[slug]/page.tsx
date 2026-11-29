import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqList from '@/components/FaqList';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import LiveStatus from '@/components/LiveStatus';
import { getService, services } from '@/lib/services';
import { abs, site } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.metaTitle} | vleads`, description: s.metaDescription, url: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = s.worksWith.map((w) => ({ ...w, svc: getService(w.slug)! }));
  const others = services.filter((o) => o.slug !== s.slug && !s.worksWith.some((w) => w.slug === o.slug));

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Services', href: '/services' }, { name: s.short, href: `/services/${s.slug}` }]} />
          <span className="eyebrow-fit">{s.fit}</span>
          <h1 className="page-title">{s.name}</h1>
          <p className="lede answer">{s.answer}</p>
          <div className="cta-row">
            <Link className="btn btn-solid" href={`/free-audit?service=${s.slug}`}>Get a free {s.short} audit</Link>
            <Link className="btn btn-line" href="#included">What’s included</Link>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap svc-layout">
          <div className="svc-main">
            <section aria-labelledby="why-title">
              <h2 className="h3" id="why-title">Why {s.short} matters for B2B</h2>
              {s.why.map((p) => <p key={p}>{p}</p>)}
            </section>

            <section id="included" aria-labelledby="inc-title">
              <h2 className="h3" id="inc-title">What’s included</h2>
              <ul className="does">{s.included.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>

            <section aria-labelledby="time-title">
              <h2 className="h3" id="time-title">How long it takes</h2>
              <p>{s.timeline}</p>
            </section>

            <section aria-labelledby="with-title">
              <h2 className="h3" id="with-title">Works best with</h2>
              <ul className="related">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/services/${r.slug}`}><strong>{r.svc.short}</strong><span>{r.why}</span></Link>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="faq-title">
              <h2 className="h3" id="faq-title">{s.short} questions</h2>
              <FaqList items={s.faqs} />
            </section>
          </div>

          <aside className="svc-aside" aria-label={`${s.short} summary`}>
            <div className="panel">
              <h2>What you get</h2>
              <ul>{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
            <div className="panel">
              <h2>How success is measured</h2>
              <ul>{s.kpis.map((k) => <li key={k}>{k}</li>)}</ul>
            </div>
            <div className="panel panel-dark">
              <h2>See what I’d fix first</h2>
              <p>A free review of your current {s.short} setup, with the three changes I’d make first.</p>
              <Link className="btn btn-saffron" href={`/free-audit?service=${s.slug}`}>Request the audit</Link>
            </div>
            <LiveStatus compact />
          </aside>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="more-title">
        <div className="wrap">
          <h2 className="h3" id="more-title">Other channels</h2>
          <ul className="related" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))' }}>
            {others.map((o) => (
              <li key={o.slug}><Link href={`/services/${o.slug}`}><strong>{o.short}</strong><span>{o.fit}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={`Ready to make ${s.short} produce meetings?`} />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              '@id': abs(`/services/${s.slug}#service`),
              name: s.name,
              serviceType: s.short,
              description: s.metaDescription,
              url: abs(`/services/${s.slug}`),
              provider: { '@id': abs('/#business') },
              areaServed: site.markets.map((m) => ({ '@type': 'Place', name: m })),
              audience: { '@type': 'BusinessAudience', name: 'B2B companies' },
            },
            {
              '@type': 'FAQPage',
              mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            },
          ],
        }}
      />
    </>
  );
}
