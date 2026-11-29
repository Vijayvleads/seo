import Link from 'next/link';
import Logo from './Logo';
import { site } from '@/lib/site';
import { services } from '@/lib/services';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo className="footer-logo" />
            <p>{site.tagline} B2B performance marketing by {site.person}, {site.city}.</p>
            <ul className="footer-contact">
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a></li>
              <li><a href={site.linkedin} target="_blank" rel="me noopener">LinkedIn</a></li>
            </ul>
          </div>
          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.navLabel}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              <li><Link href="/process">Process</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <nav aria-label="Free tools">
            <h2>Free tools</h2>
            <ul>
              <li><Link href="/free-audit">Free growth audit</Link></li>
              <li><Link href="/pipeline-calculator">Pipeline calculator</Link></li>
              <li><Link href="/seo-vs-aeo-vs-geo">SEO vs AEO vs GEO guide</Link></li>
            </ul>
          </nav>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {site.person}. {site.brand} is a trading name of {site.person}.</span>
          <span><Link href="/privacy">Privacy</Link></span>
        </div>
      </div>
    </footer>
  );
}
