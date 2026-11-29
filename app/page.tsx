import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import LiveStatus from '@/components/LiveStatus';
import ServiceFinder from '@/components/ServiceFinder';
import Pipeline from '@/components/Pipeline';
import ProcessSteps from '@/components/ProcessSteps';
import Calculator from '@/components/Calculator';
import FaqList from '@/components/FaqList';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { faqs } from '@/lib/faqs';
import { abs, site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'vleads | B2B Performance Marketing Consultant, Bengaluru' },
  description: site.description,
  alternates: { canonical: '/' },
};

export default function Home() {
  const years = new Date().getFullYear() - site.since;
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <h1 className="hero-title" id="hero-title">
            <span className="line">
              Pipeline,
              <span className="face">
                <Image src="/images/vijay-kumar-bengaluru.webp" alt="" width={500} height={625} priority sizes="240px" />
              </span>
            </span>
            <span className="line">not pageviews.</span>
            <span className="hero-kicker">B2B performance marketing in Bengaluru, by Vijay Kumar</span>
          </h1>

          <div className="hero-body">
            <div>
              <p className="hero-summary">
                I plan and run search, AI-answer, paid social and email programs for B2B companies, and I measure all of it by one number: qualified sales meetings.
              </p>
              <div className="cta-row">
                <Link className="btn btn-solid" href="/free-audit">Get a free growth audit</Link>
                <Link className="btn btn-line" href="/pipeline-calculator">Calculate your pipeline</Link>
              </div>
            </div>
            <div className="hero-side">
              <LiveStatus />
              <dl className="facts">
                <div><dt>Experience</dt><dd>{years}+ years in B2B lead generation</dd></div>
                <div><dt>Markets</dt><dd>India, United States, Europe</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="record" aria-labelledby="record-title">
        <div className="wrap">
          <h2 className="visually-hidden" id="record-title">Track record</h2>
          <p className="record-text">
            I’ve built pipeline for IT and engineering services firms selling into the US and Europe. I’ve <strong>built and led a business development team</strong>, <strong>raised its efficiency by 25%</strong> with a rebuilt prospecting process, and written go-to-market plans from a blank page.
          </p>
        </div>
      </section>

      <section className="section" id="services" aria-labelledby="services-title" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head-row">
            <div className="section-head">
              <h2 className="h2" id="services-title">Seven channels. Pick the ones that fit your goal.</h2>
              <p className="lede">Every company needs a different mix. Tell me what you need most and I’ll show you where I’d start.</p>
            </div>
            <Link className="btn btn-line" href="/services">All services</Link>
          </div>
          <ServiceFinder />
        </div>
      </section>

      <section className="section" id="how-it-connects" aria-labelledby="connect-title">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2" id="connect-title">One plan. One pipeline.</h2>
            <p className="lede">Most companies run search, ads and email as separate projects with separate reports. I plan them as one system, so every channel feeds the same sales conversation. Scroll to watch the pipeline fill.</p>
          </div>
          <Pipeline />
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2" id="calc-title">How many meetings do you actually need?</h2>
            <p className="lede">Work backwards from your revenue goal. Change any number and the plan updates instantly.</p>
          </div>
          <Calculator heading="h3" />
        </div>
      </section>

      <section className="section" id="process" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head-row">
            <div className="section-head">
              <h2 className="h2" id="process-title">From first call to compounding results</h2>
              <p className="lede">You see a written plan before any budget is spent.</p>
            </div>
            <Link className="btn btn-line" href="/process">How engagements work</Link>
          </div>
          <ProcessSteps />
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="wrap faq-grid">
          <div className="section-head">
            <h2 className="h2" id="faq-title">Questions buyers ask</h2>
            <p className="lede">Short answers to what founders usually ask on the first call.</p>
            <Link className="text-link" href="/faq">See all questions</Link>
          </div>
          <FaqList items={[faqs[0], faqs[5], faqs[9], faqs[2]]} />
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': abs('/#webpage'),
          url: abs('/'),
          name: 'vleads | B2B Performance Marketing Consultant, Bengaluru',
          description: site.description,
          isPartOf: { '@id': abs('/#website') },
          about: { '@id': abs('/#business') },
          inLanguage: 'en-IN',
          dateModified: site.updated,
          speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.hero-summary', '.answer'] },
        }}
      />
    </>
  );
}
