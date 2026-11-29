import { renderOg, ogSize } from '@/lib/og';

export const alt = 'vleads: B2B performance marketing by Vijay Kumar, Bengaluru';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return renderOg({
    kicker: 'B2B performance marketing, Bengaluru',
    title: 'Pipeline, not pageviews.',
    subtitle: 'SEO, AEO, GEO, Google Ads, Meta Ads and email, measured by qualified meetings.',
    portrait: true,
  });
}
