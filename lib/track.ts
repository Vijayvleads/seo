// Fires conversion events to GA4 and Meta Pixel when they are configured. Safe to call when they are not.
type W = Window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };

export function trackLead(params: Record<string, string | number> = {}) {
  if (typeof window === 'undefined') return;
  const w = window as W;
  w.gtag?.('event', 'generate_lead', params);
  w.fbq?.('track', 'Lead', params);
}

export function getAttribution(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(sessionStorage.getItem('vleads_attrib') || '{}');
  } catch {
    return {};
  }
}
