export type Goal = 'now' | 'compound' | 'demand' | 'accounts';

export type Service = {
  slug: string;
  name: string;
  short: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  fit: string;
  answer: string;
  why: string[];
  included: string[];
  deliverables: string[];
  kpis: string[];
  timeline: string;
  goals: Goal[];
  worksWith: { slug: string; why: string }[];
  faqs: { q: string; a: string }[];
};

export const goals: { id: Goal; label: string; detail: string }[] = [
  { id: 'now', label: 'Meetings this month', detail: 'Channels that can start conversations within weeks.' },
  { id: 'compound', label: 'Inbound that compounds', detail: 'Channels that keep producing leads after the work is done.' },
  { id: 'demand', label: 'Demand that doesn’t exist yet', detail: 'Channels that make the right people aware of you before they search.' },
  { id: 'accounts', label: 'Specific target accounts', detail: 'Channels that reach named companies and their decision-makers.' },
];

export const services: Service[] = [
  {
    slug: 'seo',
    name: 'Search engine optimization (SEO)',
    short: 'SEO',
    navLabel: 'SEO',
    metaTitle: 'B2B SEO Services in Bengaluru',
    metaDescription:
      'B2B SEO from Vijay Kumar at vleads: technical audits, intent-based keyword mapping and service pages that turn organic search into qualified sales meetings.',
    fit: 'Best for buyers who are already searching',
    answer:
      'SEO makes your website the result Google and Bing show when buyers search for what you sell, so you earn demand instead of renting it.',
    why: [
      'B2B buyers do most of their research before they speak to a salesperson. If your service pages don’t appear for the searches they make, a competitor gets the first conversation.',
      'I focus SEO on searches that carry buying intent, such as “ERP implementation partner” rather than “what is ERP”, then make sure those pages turn visits into enquiries.',
    ],
    included: [
      'Technical audit covering Core Web Vitals, crawling, indexing and site structure',
      'Keyword-to-page mapping by buying intent, from early research to vendor shortlists',
      'Service, industry and comparison pages written to rank and to convert',
      'Internal linking and schema markup so search engines understand your offer',
      'Link earning through digital PR, partner pages and industry listings',
    ],
    deliverables: [
      'Technical audit with fixes ranked by impact',
      'Keyword-to-page map for your whole offer',
      'New or rewritten money pages',
      'Monthly ranking and lead report',
    ],
    kpis: ['Organic enquiries and qualified meetings', 'Non-brand clicks to service pages', 'Rankings for buying-intent keywords'],
    timeline: 'Technical fixes start in week one. Most B2B sites see ranking movement within 3 to 6 months.',
    goals: ['compound'],
    worksWith: [
      { slug: 'aeo', why: 'The same pages, structured so search engines quote them as the answer.' },
      { slug: 'google-ads', why: 'Paid search shows which keywords convert before you invest months in ranking for them.' },
    ],
    faqs: [
      { q: 'How long does B2B SEO take to work?', a: 'Technical fixes can lift visibility within weeks, but new pages for competitive buying-intent keywords usually take 3 to 6 months to rank and start producing enquiries.' },
      { q: 'Do you write the content?', a: 'Yes. I write service, industry and comparison pages myself or brief your writers, and every page is reviewed against how your sales team actually describes the offer.' },
      { q: 'Is SEO still worth it now that Google shows AI Overviews?', a: 'Yes. AI Overviews and AI assistants pull from pages that already rank and are clearly structured, so strong SEO is the foundation for AEO and GEO rather than a competitor to them.' },
    ],
  },
  {
    slug: 'aeo',
    name: 'Answer engine optimization (AEO)',
    short: 'AEO',
    navLabel: 'Answer engine optimization',
    metaTitle: 'Answer Engine Optimization (AEO) Services',
    metaDescription:
      'AEO services from vleads: answer-first content, structured data and question research so Google AI Overviews, featured snippets and voice assistants quote you.',
    fit: 'Best for owning the direct answer',
    answer:
      'AEO structures your content so featured snippets, Google AI Overviews and voice assistants quote it as the answer to your buyers’ questions.',
    why: [
      'More searches now end on the results page, because the answer is shown before anyone clicks. Being the source of that answer puts your brand in front of the buyer even when they never visit a website.',
      'AEO is mostly about format and clarity: the right question as a heading, a short direct answer beneath it, and structured data that tells search engines exactly what the page contains.',
    ],
    included: [
      'Question research from sales calls, support tickets and People Also Ask',
      'Answer-first sections: a clear 40 to 60 word answer under every question heading',
      'FAQ, organization and service structured data kept consistent across the site',
      'Tables, steps and definitions formatted the way answer engines extract them',
      'Monthly tracking of which questions you own and which a competitor owns',
    ],
    deliverables: ['Buyer question map', 'Rewritten answer-first sections', 'Structured data across key pages', 'Answer ownership report'],
    kpis: ['Featured snippets and AI Overview citations owned', 'Impressions for question searches', 'Assisted enquiries from answer pages'],
    timeline: 'Answer engines re-read pages quickly, so formatting changes often show results in 4 to 12 weeks.',
    goals: ['compound'],
    worksWith: [
      { slug: 'seo', why: 'Answer engines mostly quote pages that already rank.' },
      { slug: 'geo', why: 'The same clear, quotable content is what AI assistants cite.' },
    ],
    faqs: [
      { q: 'What is AEO in marketing?', a: 'AEO, or answer engine optimization, is the practice of structuring content so search engines and voice assistants use it as the direct answer to a question, for example in a featured snippet or a Google AI Overview.' },
      { q: 'How is AEO different from SEO?', a: 'SEO aims for a high ranking position. AEO aims to be the quoted answer shown above or instead of the rankings. AEO builds on SEO and adds question-led structure, concise answers and structured data.' },
      { q: 'How do you measure AEO results?', a: 'I track a fixed set of buyer questions each month and record which ones show your content as the featured snippet or AI Overview source, alongside impressions and enquiries from those pages in Search Console and analytics.' },
    ],
  },
  {
    slug: 'geo',
    name: 'Generative engine optimization (GEO)',
    short: 'GEO',
    navLabel: 'Generative engine optimization',
    metaTitle: 'Generative Engine Optimization (GEO) for B2B',
    metaDescription:
      'GEO from vleads gets your brand named and cited in ChatGPT, Perplexity, Gemini, Claude and Copilot answers with prompt audits, citable content and AI-crawler access.',
    fit: 'Best for being recommended by AI assistants',
    answer:
      'GEO gets your brand named and cited when buyers ask ChatGPT, Perplexity, Gemini, Claude or Copilot for a recommendation in your category.',
    why: [
      'Buyers increasingly ask an AI assistant for a shortlist before they ever open a search engine. If you aren’t in that answer, you aren’t on the list.',
      'AI assistants favour brands described consistently across many trustworthy sources. GEO makes your own site easy to cite and earns the third-party mentions that reinforce it.',
    ],
    included: [
      'A prompt audit: the questions your buyers ask AI assistants, and who gets named today',
      'AI-crawler access, an llms.txt file and consistent entity facts across your web presence',
      'Citable assets such as comparison tables, original data and plain definitions',
      'Third-party mentions on review sites, industry roundups and community threads',
      'Share-of-answer tracking across assistants, reported monthly',
    ],
    deliverables: ['AI visibility baseline across five assistants', 'Entity and crawler fixes', 'Citable content assets', 'Monthly share-of-answer report'],
    kpis: ['Share of answers that name your brand', 'Citations linking to your site', 'Referral traffic from AI assistants'],
    timeline: 'Assistants with live web search can pick up changes within weeks. Broader model recognition usually builds over 2 to 6 months.',
    goals: ['compound', 'demand'],
    worksWith: [
      { slug: 'aeo', why: 'Answer-first structure makes your pages easy for assistants to quote.' },
      { slug: 'abm', why: 'Third-party mentions and thought leadership feed both AI answers and account awareness.' },
    ],
    faqs: [
      { q: 'Can you guarantee ChatGPT will recommend us?', a: 'No one can honestly guarantee that, because AI assistants decide their own answers. What GEO does reliably is measure your current visibility, remove the obstacles to being cited, and increase the number of trustworthy sources that describe you accurately.' },
      { q: 'What is llms.txt?', a: 'llms.txt is a plain-text file at the root of a website that summarises who you are and links to your most important pages, so AI tools can understand the site quickly. It is a lightweight, emerging convention rather than a ranking guarantee.' },
      { q: 'How do you track visibility in AI assistants?', a: 'I run a fixed set of buyer prompts across ChatGPT, Perplexity, Gemini, Claude and Copilot each month and record whether your brand is named, in what position, and whether your site is cited as a source.' },
    ],
  },
  {
    slug: 'google-ads',
    name: 'Google Ads',
    short: 'Google Ads',
    navLabel: 'Google Ads',
    metaTitle: 'Google Ads Management for B2B Lead Generation',
    metaDescription:
      'B2B Google Ads management by vleads: intent-based Search and Performance Max campaigns with CRM offline conversions, optimised for qualified meetings, not form fills.',
    fit: 'Best for fast, measurable demand capture',
    answer:
      'Search, Performance Max and YouTube campaigns that reach buyers at the moment they look for your service, optimised for qualified leads rather than form fills.',
    why: [
      'Google Ads is the fastest way to appear in front of buyers who are actively searching. The risk in B2B is paying for clicks from students, job seekers and competitors.',
      'I connect your CRM to Google Ads so bidding learns from which leads became real opportunities. That one change usually matters more than any keyword or ad copy tweak.',
    ],
    included: [
      'Keyword structure tiered by intent, with negative keyword lists from day one',
      'Offline conversion import from your CRM, so bidding learns from real sales outcomes',
      'A dedicated landing page for each core offer and audience',
      'Google Analytics 4, Tag Manager and enhanced conversions set up correctly',
      'Weekly search-term review and budget moves based on cost per qualified meeting',
    ],
    deliverables: ['Account audit or new account build', 'Conversion tracking connected to your CRM', 'Landing pages per offer', 'Weekly performance notes'],
    kpis: ['Cost per qualified meeting', 'Pipeline value from paid search', 'Search impression share on core terms'],
    timeline: 'Campaigns can launch in the first two weeks. Expect a 4 to 6 week learning period before scaling budget.',
    goals: ['now'],
    worksWith: [
      { slug: 'seo', why: 'Search-term data tells SEO which keywords are worth ranking for.' },
      { slug: 'email', why: 'Nurture sequences follow up on paid leads that aren’t ready to buy yet.' },
    ],
    faqs: [
      { q: 'How much should a B2B company spend on Google Ads?', a: 'Enough to collect useful conversion data within four to six weeks. It depends on your cost per click and conversion rate, so I calculate a starting budget from your numbers rather than quoting a generic minimum.' },
      { q: 'Do you need access to our CRM?', a: 'Read access helps a lot. Importing which leads became opportunities lets Google’s bidding optimise for real pipeline instead of form submissions. It can be set up through Zoho, HubSpot, Salesforce, Odoo or a simple spreadsheet upload.' },
      { q: 'Search or Performance Max for B2B?', a: 'Most B2B accounts should start with Search, where intent is clearest and you control the keywords. Performance Max can work once you have reliable offline conversion data feeding it.' },
    ],
  },
  {
    slug: 'meta-ads',
    name: 'Meta Ads (Facebook and Instagram)',
    short: 'Meta Ads',
    navLabel: 'Meta Ads',
    metaTitle: 'Meta Ads for B2B: Facebook and Instagram Campaigns',
    metaDescription:
      'Meta Ads for B2B from vleads: Conversions API tracking, creative testing and CRM-based audiences that build demand on Facebook and Instagram and turn it into leads.',
    fit: 'Best for creating demand before buyers search',
    answer:
      'Meta campaigns build awareness and retarget the right people with creative that earns attention, then hand warm leads to sales.',
    why: [
      'Founders, operators and managers scroll Facebook and Instagram like everyone else. Meta is where you can reach them before they have a problem they’re searching for.',
      'Good B2B results on Meta depend on two things: accurate server-side tracking and a steady flow of tested creative. I set up both before scaling spend.',
    ],
    included: [
      'Conversions API and pixel set up server-side for accurate attribution',
      'A creative testing system across hooks, formats and angles',
      'Audiences built from CRM lists, lookalikes and engagement-based retargeting',
      'Instant forms with qualifying questions to filter out poor-fit leads',
      'Frequency and creative-fatigue monitoring so performance doesn’t decay',
    ],
    deliverables: ['Tracking and Conversions API setup', 'Creative testing plan and briefs', 'Audience architecture', 'Weekly performance notes'],
    kpis: ['Cost per qualified lead', 'Retargeting audience growth', 'Meetings booked from Meta leads'],
    timeline: 'Campaigns launch within two weeks. Creative tests usually produce a clear winner within 3 to 4 weeks.',
    goals: ['demand'],
    worksWith: [
      { slug: 'email', why: 'Leads from instant forms go straight into a nurture sequence.' },
      { slug: 'google-ads', why: 'Meta builds the demand that later shows up as branded searches.' },
    ],
    faqs: [
      { q: 'Does Meta advertising work for B2B companies?', a: 'Yes, particularly for offers with a clear business outcome and a decision-maker who uses Facebook or Instagram personally, such as founders of small and mid-size companies. It works best for building demand and retargeting rather than capturing existing search intent.' },
      { q: 'What is the Meta Conversions API?', a: 'The Conversions API sends conversion events from your server directly to Meta instead of relying only on the browser pixel, which ad blockers and privacy settings often block. It gives Meta’s algorithm more accurate data to optimise against.' },
      { q: 'Should we use Meta instant forms or a landing page?', a: 'Instant forms usually produce more leads at a lower cost, while landing pages produce fewer, better-qualified leads. I often start with instant forms that include qualifying questions, then compare lead quality against a landing page.' },
    ],
  },
  {
    slug: 'email',
    name: 'Email marketing and cold outreach',
    short: 'Email',
    navLabel: 'Email marketing',
    metaTitle: 'B2B Cold Email and Email Marketing Services',
    metaDescription:
      'B2B email outreach by vleads: SPF, DKIM and DMARC setup, verified prospect lists, personalised sequences and lead scoring that turn cold contacts into sales meetings.',
    fit: 'Best for starting conversations with named accounts',
    answer:
      'Email turns first contact into a sales conversation: outbound sequences for new accounts and nurture sequences for leads you already have.',
    why: [
      'Cold email is still one of the most direct ways to reach a decision-maker, but only if it lands in the inbox and reads like it was written for that one person.',
      'I’ve managed the DNS and email infrastructure behind outreach programs myself, so deliverability is built in from the start rather than fixed after the domain is damaged.',
    ],
    included: [
      'SPF, DKIM and DMARC records, separate sending domains and inbox warm-up',
      'Ideal-customer lists built and verified with tools such as Apollo.io, ZoomInfo and Lusha',
      'Personalised sequences in Smartlead or Mailchimp, written for the role you’re emailing',
      'Behavioural lead scoring so sales calls the hottest replies first',
      'Reply handling and CRM sync with Zoho, Odoo or HubSpot',
    ],
    deliverables: ['Deliverability setup and warm-up', 'Verified prospect lists', 'Written sequences for each persona', 'Weekly reply and meeting report'],
    kpis: ['Positive reply rate', 'Meetings booked per 1,000 contacts', 'Inbox placement and bounce rate'],
    timeline: 'Domains need about two weeks of warm-up. First replies typically arrive in week three or four.',
    goals: ['now', 'accounts'],
    worksWith: [
      { slug: 'abm', why: 'Email is the main channel for reaching each person on a target account.' },
      { slug: 'meta-ads', why: 'Retargeting keeps your brand visible to people who opened but didn’t reply.' },
    ],
    faqs: [
      { q: 'Will cold email damage my company domain?', a: 'Not when it is set up properly. Outreach runs from separate sending domains with SPF, DKIM and DMARC configured, warmed up before launch, and kept at low daily volumes with verified contact lists.' },
      { q: 'Is cold email legal?', a: 'B2B cold email is permitted in many markets when it is relevant to the recipient’s role, identifies the sender and offers an easy opt-out, but rules differ by country, for example under GDPR in Europe and CAN-SPAM in the US. I follow those requirements, and you should confirm specifics with your own legal adviser.' },
      { q: 'How many cold emails can we send per day?', a: 'I keep each mailbox to a modest daily volume and spread sending across several warmed mailboxes. Volume matters less than list quality: a smaller, well-researched list almost always books more meetings.' },
    ],
  },
  {
    slug: 'abm',
    name: 'Account-based marketing and LinkedIn',
    short: 'ABM & LinkedIn',
    navLabel: 'Account-based marketing',
    metaTitle: 'Account-Based Marketing (ABM) and LinkedIn Outreach',
    metaDescription:
      'Account-based marketing from vleads: tiered target-account lists, multi-threaded outreach to buying committees and LinkedIn Sales Navigator programs for high-value B2B deals.',
    fit: 'Best for high-value deals with long sales cycles',
    answer:
      'Account-based marketing concentrates budget and attention on a named list of high-value companies, reaching every decision-maker on the buying committee.',
    why: [
      'When one contract is worth more than a year of small deals, it makes sense to treat each target company as a market of one.',
      'I’ve run outreach to C-suite executives, VPs, directors and team heads at the same accounts, so the message reaches the people who sign, the people who use, and the people who block.',
    ],
    included: [
      'Tiered target-account lists built from fit and buying-intent signals',
      'Multi-threaded outreach to C-suite, VPs, directors and team heads',
      'LinkedIn Sales Navigator plays and founder-led content',
      'Personalised pages and offers for top-tier accounts',
      'Account-level reporting on engagement and pipeline created',
    ],
    deliverables: ['Tiered account list', 'Buying-committee maps', 'Outreach and content plan per tier', 'Account engagement dashboard'],
    kpis: ['Target accounts engaged', 'Meetings with buying-committee members', 'Pipeline value from named accounts'],
    timeline: 'Lists and messaging are ready in 2 to 3 weeks. ABM pays off over a full sales cycle, often one to two quarters.',
    goals: ['accounts'],
    worksWith: [
      { slug: 'email', why: 'Personalised email sequences carry most of the one-to-one outreach.' },
      { slug: 'geo', why: 'Buyers on your list will check AI assistants and reviews before they reply.' },
    ],
    faqs: [
      { q: 'How many accounts should an ABM program target?', a: 'It depends on deal size and team capacity. A common structure is a small top tier that gets fully personalised attention, a middle tier with industry-level personalisation, and a broader tier handled with lighter-touch outreach.' },
      { q: 'Is account-based marketing only for large enterprises?', a: 'No. Any company whose best customers come from a definable list of organisations can use ABM. Smaller teams simply run fewer accounts with more personal outreach.' },
      { q: 'What does LinkedIn add to ABM?', a: 'LinkedIn lets you identify everyone on a buying committee, see who is engaging with your content, and reach them through connection requests, messages and ads that target specific companies.' },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
