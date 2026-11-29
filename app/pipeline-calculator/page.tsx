import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import Calculator from '@/components/Calculator';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import { abs } from '@/lib/site';

export const metadata: Metadata = {
  title: 'B2B Pipeline Calculator: Leads and Meetings You Need',
  description: 'Free B2B pipeline calculator. Enter your revenue goal, deal size and conversion rates to see how many leads and sales meetings you need each month.',
  alternates: { canonical: '/pipeline-calculator' },
};

export default function CalculatorPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ name: 'Pipeline calculator', href: '/pipeline-calculator' }]} />
          <h1 className="page-title">B2B pipeline calculator</h1>
          <p className="lede answer">Work backwards from your revenue goal to the number of leads and sales meetings you need each month. Change any number and the plan updates instantly.</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap"><Calculator /></div>
      </section>

      <section className="section-tight">
        <div className="wrap prose">
          <h2>How the calculation works</h2>
          <p><strong>Deals needed</strong> is your revenue goal divided by your average deal size. Each earlier stage divides by its conversion rate: deals ÷ close rate gives opportunities, opportunities ÷ meeting-to-opportunity rate gives meetings, and meetings ÷ lead-to-meeting rate gives leads.</p>
          <h2>Where do the default rates come from?</h2>
          <p>The defaults are reasonable starting points for B2B services, not benchmarks for your market. Replace them with your own numbers from your CRM. If you don’t track them yet, that’s one of the first things the free growth audit sets up.</p>
          <h2>What to do with the result</h2>
          <p>Compare the meetings you need with the meetings you get today. The gap tells you how much each channel has to produce, and that drives the budget and the channel mix.</p>
        </div>
      </section>

      <CtaBand title="Turn this number into a plan" text="Send me your result with the free growth audit and I’ll show you which channels can produce it, and what it should cost." />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'B2B pipeline calculator',
          url: abs('/pipeline-calculator'),
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Any',
          browserRequirements: 'Requires JavaScript',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          provider: { '@id': abs('/#business') },
        }}
      />
    </>
  );
}
