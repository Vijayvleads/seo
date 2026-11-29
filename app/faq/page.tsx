import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqList from '@/components/FaqList';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { faqs } from '@/lib/faqs';

export const metadata: Metadata = {
  title: 'B2B Marketing FAQ: Budgets, Results and Channels',
  description: 'Answers to common questions about working with vleads: results timelines, ad budgets, cold email safety, SEO vs AEO vs GEO, reporting and ownership.',
  alternates: { canonical: '/faq' },
};

export default function FaqPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'FAQ', href: '/faq' }]} />
          <h1 className="page-title">Questions buyers ask</h1>
          <p className="lede">Straight answers about budgets, timelines, channels and how we’d work together.</p>
        </div>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap narrow" style={{ marginInline: 'auto', width: 'min(100% - 2 * var(--gutter), 56rem)' }}>
          <FaqList items={faqs} searchable />
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Ask it directly. I reply personally, usually within one working day." />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
    </>
  );
}
