import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.brand} by ${site.person}`,
    short_name: site.brand,
    description: site.description,
    start_url: '/',
    display: 'browser',
    background_color: '#E6E9EC',
    theme_color: '#172030',
    icons: [
      { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/vleads-icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
