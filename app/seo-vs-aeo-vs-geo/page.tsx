import Link from 'next/link';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import CompareTable from '@/components/CompareTable';
import FaqList from '@/components/FaqList';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { abs, site } from '@/lib/site';

const title = 'SEO vs AEO vs GEO: What’s the Difference?';
const description = 'SEO earns rankings, AEO earns the quoted answer, GEO earns mentions in AI assistants. A plain guide to all three for B2B companies, and which to start with.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/seo-vs-aeo-vs-geo' },
  openGraph: { type: 'article', title, description, url: '/seo-vs-aeo-vs-geo' },
};

const faq = [
  { q: 'Is AEO replacing SEO?', a: 'No. Answer engines mostly quote pages that already rank well, so AEO is a layer on top of SEO rather than a replacement for it.' },
  { q: 'Is GEO the same as AEO?', a: 'They overlap but aim at different places. AEO targets answers shown by search engines, such as featured snippets and Google AI Overviews. GEO targets AI assistants such as ChatGPT, Perplexity, Gemini and Claude, which also rely heavily on third-party mentions of your brand.' },
  { q: 'Which should a B2B company do first?', a: 'Start with SEO fundamentals and answer-first page structure, because both AEO and GEO depend on them. Add GEO work once your own site describes your offer clearly and consistently.' },
];

export default function Guide() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Services', href: '/services' }, { name: 'SEO vs AEO vs GEO', href: '/seo-vs-aeo-vs-geo' }]} />
          <h1 className="page-title">SEO vs AEO vs GEO: what’s the difference?</h1>
          <p className="key-answer answer">SEO earns a ranking, AEO earns the quoted answer, and GEO earns a mention inside AI assistants. All three reward the same foundation: clear, well-structured content from a source that search engines and AI models trust.</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap">
          <h2 className="visually-hidden" id="compare-title">Comparison table</h2>
          <CompareTable />
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap">
          <article className="prose">
            <h2>What is SEO?</h2>
            <p><strong>Search engine optimization is the work of getting your pages to rank in Google and Bing for the searches your buyers make.</strong> It covers technical health, content that matches search intent, and links from other sites that signal trust. For B2B companies, the searches that matter most are the ones with buying intent, such as “ERP implementation partner” or “cold email agency for SaaS”.</p>
            <p><Link href="/services/seo">How I run B2B SEO</Link></p>

            <h2>What is AEO?</h2>
            <p><strong>Answer engine optimization is the work of getting your content quoted as the answer itself</strong>, in featured snippets, Google AI Overviews and voice assistants. The core techniques are question-led headings, a short direct answer of 40 to 60 words beneath each one, and structured data that tells search engines what each page contains.</p>
            <p><Link href="/services/aeo">How I run AEO</Link></p>

            <h2>What is GEO?</h2>
            <p><strong>Generative engine optimization is the work of getting your brand named and cited when people ask AI assistants for recommendations.</strong> Assistants such as ChatGPT, Perplexity, Gemini and Claude combine what they learned in training with live web results, so GEO covers both your own site and the third-party sources that describe you: review sites, industry roundups, community threads and press.</p>
            <p><Link href="/services/geo">How I run GEO</Link></p>

            <h2>Which one should you start with?</h2>
            <p>Start with SEO and answer-first page structure. They are the foundation the other two build on, and they produce measurable traffic and enquiries on their own. Once your service pages describe your offer clearly, add GEO work: a prompt audit to see where you stand, then the third-party mentions that move AI answers.</p>
            <p>If you need meetings this month rather than this year, pair this work with a faster channel such as <Link href="/services/google-ads">Google Ads</Link> or <Link href="/services/email">cold email</Link>.</p>

            <h2>Common questions</h2>
          </article>
          <div className="prose"><FaqList items={faq} /></div>
        </div>
      </section>

      <CtaBand title="Find out where you stand in search and AI answers" text="The free growth audit includes a quick check of your search visibility and how AI assistants describe your company today." />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              headline: title,
              description,
              url: abs('/seo-vs-aeo-vs-geo'),
              image: abs('/opengraph-image'),
              datePublished: '2026-11-30',
              dateModified: site.updated,
              author: { '@id': abs('/#vijay') },
              publisher: { '@id': abs('/#business') },
              mainEntityOfPage: abs('/seo-vs-aeo-vs-geo'),
              inLanguage: 'en-IN',
            },
            { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
          ],
        }}
      />
    </>
  );
}
