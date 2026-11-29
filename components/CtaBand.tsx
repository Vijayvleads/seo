import Link from 'next/link';
import { site } from '@/lib/site';

export default function CtaBand({
  title = 'Find out where your next ten meetings should come from',
  text = 'Request a free growth audit. I’ll review your website, tracking and channels, then walk you through what I’d fix first on a 30-minute call.',
}: { title?: string; text?: string }) {
  return (
    <section className="cta-band" aria-labelledby="cta-band-title">
      <div className="wrap cta-inner">
        <div>
          <h2 id="cta-band-title" className="h2">{title}</h2>
          <p className="lede">{text}</p>
        </div>
        <div className="cta-actions">
          <Link className="btn btn-saffron" href="/free-audit">Get a free growth audit</Link>
          <a className="btn btn-ghost-light" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Vijay, I found vleads and would like to talk about marketing for my company.')}`} target="_blank" rel="noopener">Message on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
