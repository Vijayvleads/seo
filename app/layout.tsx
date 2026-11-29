import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Suspense } from 'react';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import Analytics from '@/components/Analytics';
import JsonLd from '@/components/JsonLd';
import { abs, site } from '@/lib/site';
import { services } from '@/lib/services';

const archivo = localFont({
  src: './fonts/archivo-var.woff2',
  variable: '--font-archivo',
  weight: '100 900',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
  adjustFontFallback: 'Arial',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'vleads | B2B Performance Marketing Consultant, Bengaluru', template: '%s | vleads' },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: site.person, url: site.url }],
  creator: site.person,
  publisher: site.brand,
  alternates: { canonical: '/' },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: { type: 'website', siteName: site.brand, locale: 'en_IN', url: '/' },
  twitter: { card: 'summary_large_image' },
  other: { 'geo.region': 'IN-KA', 'geo.placename': site.city, 'geo.position': `${site.geo.lat};${site.geo.lng}`, ICBM: `${site.geo.lat}, ${site.geo.lng}` },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined, other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#E6E9EC' },
    { media: '(prefers-color-scheme: dark)', color: '#11161E' },
  ],
  colorScheme: 'light dark',
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': abs('/#website'),
      url: abs('/'),
      name: site.brand,
      alternateName: `${site.brand} by ${site.person}`,
      inLanguage: 'en-IN',
      publisher: { '@id': abs('/#business') },
    },
    {
      '@type': 'Person',
      '@id': abs('/#vijay'),
      name: site.person,
      url: abs('/about'),
      image: abs('/images/vijay-kumar-bengaluru.jpg'),
      jobTitle: 'B2B Performance Marketing Consultant',
      worksFor: { '@id': abs('/#business') },
      email: `mailto:${site.email}`,
      telephone: site.phoneHref,
      address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: site.countryCode },
      knowsLanguage: ['English', 'Telugu', 'Tamil'],
      knowsAbout: ['Search engine optimization', 'Answer engine optimization', 'Generative engine optimization', 'Google Ads', 'Meta Ads', 'Email marketing', 'Account-based marketing', 'B2B lead generation', 'Go-to-market strategy'],
      sameAs: [site.linkedin],
    },
    {
      '@type': 'ProfessionalService',
      '@id': abs('/#business'),
      name: site.brand,
      alternateName: `${site.brand} by ${site.person}`,
      slogan: site.tagline,
      url: abs('/'),
      logo: abs('/brand/vleads-icon-512.png'),
      image: abs('/opengraph-image'),
      description: site.description,
      founder: { '@id': abs('/#vijay') },
      email: site.email,
      telephone: site.phoneHref,
      address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: site.countryCode },
      geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
      areaServed: [{ '@type': 'Country', name: 'India' }, { '@type': 'Country', name: 'United States' }, { '@type': 'Place', name: 'Europe' }],
      knowsLanguage: ['en', 'te', 'ta'],
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: site.email, telephone: site.phoneHref, availableLanguage: ['English', 'Telugu', 'Tamil'] },
      sameAs: [site.linkedin],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'B2B marketing services',
        itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': abs(`/services/${s.slug}#service`), name: s.name, url: abs(`/services/${s.slug}`) } })),
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={archivo.variable} suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Suspense fallback={null}><SmoothScroll /></Suspense>
        <Analytics />
        <JsonLd data={orgSchema} />
      </body>
    </html>
  );
}
