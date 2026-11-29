import { Suspense } from 'react';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import LeadForm from '@/components/LeadForm';
import LiveStatus from '@/components/LiveStatus';

export const metadata: Metadata = {
  title: 'Free B2B Growth Audit',
  description: 'Request a free growth audit from vleads. Vijay Kumar reviews your website, tracking, search and AI visibility and paid channels, then walks you through the fixes on a call.',
  alternates: { canonical: '/free-audit' },
};

export default function FreeAudit() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Free growth audit', href: '/free-audit' }]} />
          <h1 className="page-title">Get a free growth audit</h1>
          <p className="lede">Three short steps. I’ll review your setup personally and come back with what I’d fix first.</p>
        </div>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap form-layout">
          <aside className="form-aside" aria-label="What the audit includes">
            <ul className="gets">
              <li><span>1</span><div><strong>Website and conversion review</strong><p>Speed, page structure, and whether visitors can tell what you sell and how to start.</p></div></li>
              <li><span>2</span><div><strong>Search and AI visibility check</strong><p>Where you rank for buying-intent searches, and how AI assistants describe you today.</p></div></li>
              <li><span>3</span><div><strong>Tracking and channel health</strong><p>Whether your analytics and ad accounts can tell a good lead from a bad one.</p></div></li>
              <li><span>4</span><div><strong>A 30-minute call</strong><p>I walk you through the three changes I’d make first. Keep the notes either way.</p></div></li>
            </ul>
            <LiveStatus />
          </aside>
          <Suspense fallback={<div className="lead-form" aria-busy="true" />}>
            <LeadForm mode="audit" />
          </Suspense>
        </div>
      </section>
    </>
  );
}
