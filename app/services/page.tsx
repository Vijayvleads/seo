import Link from 'next/link';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ServiceFinder from '@/components/ServiceFinder';
import CompareTable from '@/components/CompareTable';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { services } from '@/lib/services';
import { abs } from '@/lib/site';

export const metadata: Metadata = {
  title: 'B2B Marketing Services: SEO, AEO, GEO, Ads and Email',
  description: 'Seven B2B marketing services from vleads in Bengaluru: SEO, AEO, GEO, Google Ads, Meta Ads, email outreach and account-based marketing, planned as one pipeline.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Services', href: '/services' }]} />
          <h1 className="page-title">Marketing services that end in a sales meeting</h1>
          <p className="lede">Seven channels, planned as one system. Most clients start with two or three, chosen by deal size, sales cycle and how fast they need results.</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap"><ServiceFinder /></div>
      </section>

      <section className="section" aria-labelledby="compare-title">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2" id="compare-title">SEO, AEO and GEO side by side</h2>
            <p className="lede answer">SEO earns a ranking, AEO earns the quoted answer, and GEO earns a mention inside AI assistants. They share one foundation: clear, well-structured content from a source search engines and AI models trust.</p>
            <Link className="text-link" href="/seo-vs-aeo-vs-geo">Read the full guide</Link>
          </div>
          <CompareTable />
        </div>
      </section>

      <CtaBand title="Not sure which channels fit?" text="The free growth audit answers that. I’ll look at your market, deal size and current setup, and recommend where to start." />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'vleads B2B marketing services',
          itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: abs(`/services/${s.slug}`) })),
        }}
      />
    </>
  );
}
