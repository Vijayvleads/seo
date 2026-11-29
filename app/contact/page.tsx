import { Suspense } from 'react';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import LeadForm from '@/components/LeadForm';
import LiveStatus from '@/components/LiveStatus';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Vijay Kumar',
  description: 'Contact vleads in Bengaluru by form, email, phone or WhatsApp. Tell Vijay Kumar what you sell and who buys it, and get a reply within one working day.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Contact', href: '/contact' }]} />
          <h1 className="page-title">Tell me what you sell and who buys it</h1>
          <p className="lede">I’ll reply with a few questions and a time for a 30-minute call. No pitch deck, just a look at where your next meetings should come from.</p>
        </div>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap form-layout">
          <aside className="form-aside" aria-label="Direct contact details">
            <LiveStatus />
            <ul className="direct">
              <li><span className="k">Email</span><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><span className="k">Phone</span><a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a></li>
              <li><span className="k">WhatsApp</span><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">Message on WhatsApp</a></li>
              <li><span className="k">LinkedIn</span><a href={site.linkedin} target="_blank" rel="me noopener">linkedin.com/in/vleads</a></li>
              <li><span className="k">Location</span><span>{site.city}, {site.region}, {site.country}</span></li>
            </ul>
          </aside>
          <Suspense fallback={<div className="lead-form" aria-busy="true" />}>
            <LeadForm mode="contact" />
          </Suspense>
        </div>
      </section>
    </>
  );
}
