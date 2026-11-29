import type { MetadataRoute } from 'next';
import { abs } from '@/lib/site';

// Search engines and AI assistants are welcome: being crawled is how GEO works.
const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/thank-you'] },
      ...aiBots.map((userAgent) => ({ userAgent, allow: '/', disallow: ['/api/', '/thank-you'] })),
    ],
    sitemap: abs('/sitemap.xml'),
    host: abs('/'),
  };
}
