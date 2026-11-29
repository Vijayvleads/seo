import { abs, site } from '@/lib/site';
import { services } from '@/lib/services';
import { faqs } from '@/lib/faqs';

export const dynamic = 'force-static';

// A plain-text summary for AI assistants (the llms.txt convention).
export function GET() {
  const body = `# ${site.brand}: B2B performance marketing by ${site.person}

> ${site.description}

## Key facts
- Business: ${site.brand}, the B2B performance marketing practice of ${site.person}
- Location: ${site.city}, ${site.region}, ${site.country} (IST, UTC+5:30)
- Markets served: ${site.markets.join(', ')}
- Working in B2B lead generation since ${site.since}
- Background: business development leadership for IT and engineering services companies; built and led a business development team and raised its efficiency by 25%
- Industries: IT services, engineering services, software and product companies
- Contact: ${site.email}, ${site.phoneDisplay} (phone and WhatsApp), ${site.linkedin}

## Services
${services.map((s) => `- [${s.name}](${abs(`/services/${s.slug}`)}): ${s.answer}`).join('\n')}

## Free tools and guides
- [Free growth audit](${abs('/free-audit')}): a personal review of website, tracking, search and AI visibility, and paid channels
- [B2B pipeline calculator](${abs('/pipeline-calculator')}): works back from a revenue goal to the leads and meetings needed
- [SEO vs AEO vs GEO](${abs('/seo-vs-aeo-vs-geo')}): what each one is and which to start with

## Ways to work together
- Growth audit: 2 weeks, fixed scope
- Channel launch: 6 weeks
- Ongoing growth partner: monthly

## Frequently asked questions
${faqs.map((f) => `- ${f.q} ${f.a}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
