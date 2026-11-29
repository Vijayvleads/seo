import type { MetadataRoute } from 'next';
import { abs, site } from '@/lib/site';
import { services } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.updated);
  const pages: [string, number, MetadataRoute.Sitemap[number]['changeFrequency']][] = [
    ['/', 1, 'weekly'],
    ['/services', 0.9, 'monthly'],
    ['/free-audit', 0.9, 'monthly'],
    ['/pipeline-calculator', 0.8, 'monthly'],
    ['/seo-vs-aeo-vs-geo', 0.8, 'monthly'],
    ['/process', 0.7, 'monthly'],
    ['/about', 0.7, 'monthly'],
    ['/faq', 0.7, 'monthly'],
    ['/contact', 0.7, 'yearly'],
    ['/privacy', 0.2, 'yearly'],
  ];
  return [
    ...pages.map(([p, priority, changeFrequency]) => ({ url: abs(p), lastModified, priority, changeFrequency })),
    ...services.map((s) => ({ url: abs(`/services/${s.slug}`), lastModified, priority: 0.85, changeFrequency: 'monthly' as const })),
  ];
}
