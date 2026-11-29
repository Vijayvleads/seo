import Image from 'next/image';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { abs, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Vijay Kumar, B2B Performance Marketer',
  description: 'Vijay Kumar runs vleads from Bengaluru. Since 2020 he has built B2B pipeline for IT and engineering services firms selling into India, the US and Europe.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'About', href: '/about' }]} />
          <h1 className="page-title">I started in sales. That’s why my marketing ends in meetings.</h1>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap about">
          <figure className="portrait">
            <Image src="/images/vijay-kumar-bengaluru.webp" alt="Vijay Kumar, founder of vleads, in a white sweater with arms crossed" width={500} height={625} sizes="(max-width: 900px) 420px, 40vw" />
            <figcaption>Vijay Kumar, founder of vleads. Based in Bengaluru, working with overlap for US and European hours.</figcaption>
          </figure>
          <div className="about-copy">
            <p>I’m Vijay Kumar, and vleads is my B2B performance marketing practice. Since {site.since} I’ve built lead generation for IT, engineering and product companies: researching ideal customers, writing outreach to C-suite buyers, setting up the email infrastructure behind it, and now using AI automation to take repetitive work out of the process.</p>
            <p>Because I came up through business development, I judge marketing the way a sales leader does. Clicks and impressions are only useful if they turn into conversations a salesperson can close.</p>

            <h2 className="h3">How I work</h2>
            <ul className="principles">
              <li><strong>One number that matters</strong><span>Every channel reports cost per qualified meeting, so you can compare them fairly.</span></li>
              <li><strong>You own everything</strong><span>Ad accounts, data, domains and content stay in your name.</span></li>
              <li><strong>Plain reporting</strong><span>A short weekly note in plain language, not a 40-page dashboard.</span></li>
              <li><strong>Budget follows results</strong><span>Money moves to what works every month, without waiting for a quarterly review.</span></li>
            </ul>

            <h2 className="h3">How I got here</h2>
            <ol className="timeline">
              <li>
                <div className="role">Business Development Lead</div>
                <div className="org">Wisdomsquare Technologies, 2025 to present</div>
                <p>Own new business for IT services. Built the go-to-market strategy and team KPIs from scratch, launched marketing for a new AI-enhanced service line, and introduced AI automations for repetitive tasks.</p>
              </li>
              <li>
                <div className="role">Business Development Manager</div>
                <div className="org">Srushty Global Solutions, 2022 to 2025</div>
                <p>Built and led a team of four business developers selling engineering services into Europe and the US. Raised team efficiency by 25% with a new prospecting process.</p>
              </li>
              <li>
                <div className="role">Digital Marketing Executive</div>
                <div className="org">Srushty Global Solutions</div>
                <p>Ran digital campaigns, managed DNS, SPF, DKIM and DMARC for business email, and opened new opportunities with C-suite, VP and director-level buyers.</p>
              </li>
              <li>
                <div className="role">Freelance sales consultant</div>
                <div className="org">2020 to 2022</div>
                <p>Designed and implemented a custom sales framework for a B2C product and services company to drive revenue growth.</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <CtaBand title="Let’s see if we’re a fit" text="Tell me what you sell and who buys it. If I’m not the right person for it, I’ll tell you who is." />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: abs('/about'),
          name: 'About Vijay Kumar',
          dateModified: site.updated,
          mainEntity: { '@id': abs('/#vijay') },
        }}
      />
    </>
  );
}
