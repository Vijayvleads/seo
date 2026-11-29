import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How vleads collects, uses and protects the information you share through this website.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID);
  return (
    <section className="page-hero">
      <div className="wrap">
        <Breadcrumbs items={[{ name: 'Privacy', href: '/privacy' }]} />
        <h1 className="page-title">Privacy policy</h1>
        <div className="prose">
          <p>Last updated {new Date(site.updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}. This website is run by {site.person}, trading as {site.brand}, {site.city}, {site.country}.</p>
          <h2>What I collect</h2>
          <p>When you submit a form I receive the details you enter, such as your name, email, phone number, company website and message. I also receive the page you came from and any campaign tags in the link you clicked, so I know which marketing is working.</p>
          <h2>How I use it</h2>
          <p>Only to reply to you, prepare for our conversation and, if we work together, deliver the work. I don’t sell or rent your information, and I don’t add you to a newsletter without asking.</p>
          <h2>Where it goes</h2>
          <p>Form submissions are sent by email to my inbox and kept there. The website’s hosting provider processes standard server logs for security and reliability.</p>
          <h2>Cookies and analytics</h2>
          <p>{analytics ? 'This site uses Google Analytics and/or the Meta Pixel to measure visits and enquiries. These services may set cookies. You can block them in your browser settings or with a content blocker.' : 'This site does not use advertising or analytics cookies. Your browser stores a small session note of how you arrived so it can be included with your enquiry; it is cleared when you close the tab.'}</p>
          <h2>Your rights</h2>
          <p>You can ask to see, correct or delete the information I hold about you at any time by emailing <a href={`mailto:${site.email}`}>{site.email}</a>. I’ll respond within 30 days.</p>
        </div>
      </div>
    </section>
  );
}
