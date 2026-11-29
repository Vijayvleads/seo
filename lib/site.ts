// Everything that identifies the business lives here. Change it once, it updates everywhere.
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const site = {
  brand: 'vleads',
  person: 'Vijay Kumar',
  role: 'B2B performance marketing consultant',
  url: rawUrl.replace(/\/$/, ''),
  tagline: 'Pipeline, not pageviews.',
  description:
    'vleads is the B2B performance marketing practice of Vijay Kumar in Bengaluru. SEO, AEO, GEO, Google Ads, Meta Ads, email outreach and ABM, measured by qualified sales meetings.',
  email: 'bvijay2202@gmail.com',
  phoneDisplay: '+91 87781 89714',
  phoneHref: '+918778189714',
  whatsapp: '918778189714',
  linkedin: 'https://www.linkedin.com/in/vleads/',
  city: 'Bengaluru',
  region: 'Karnataka',
  countryCode: 'IN',
  country: 'India',
  geo: { lat: 12.9716, lng: 77.5946 },
  timeZone: 'Asia/Kolkata',
  // Working hours in IST used by the live availability indicator
  hours: { days: [1, 2, 3, 4, 5, 6], open: 9.5, close: 19.5 },
  markets: ['India', 'United States', 'Europe'],
  since: 2020,
  calendarUrl: process.env.NEXT_PUBLIC_CALENDAR_URL || '',
  updated: '2026-11-30',
};

export const abs = (path = '/') => `${site.url}${path.startsWith('/') ? path : `/${path}`}`;

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/pipeline-calculator', label: 'Calculator' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
];
