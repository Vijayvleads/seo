'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Lenis from 'lenis';

export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const search = useSearchParams();

  // Smooth scroll engine (skipped for visitors who prefer reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.1 });
    lenisRef.current = lenis;
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    const lock = () => lenis.stop();
    const unlock = () => lenis.start();
    window.addEventListener('vleads:lock', lock);
    window.addEventListener('vleads:unlock', unlock);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('vleads:lock', lock);
      window.removeEventListener('vleads:unlock', unlock);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page: start at the top (or at the #section if the link had one)
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const target = hash ? document.getElementById(hash) : null;
    const lenis = lenisRef.current;
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 96;
      lenis ? lenis.scrollTo(y, { immediate: true }) : window.scrollTo(0, y);
    } else {
      lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
    }
  }, [pathname]);

  // Same-page #links glide instead of jumping
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a || a.target === '_blank') return;
      const url = new URL(a.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.getElementById(url.hash.slice(1));
      if (!el) return;
      e.preventDefault();
      const header = document.querySelector('.site-header') as HTMLElement | null;
      const offset = (header?.offsetHeight || 72) + 16;
      const lenis = lenisRef.current;
      if (lenis) lenis.scrollTo(el, { offset: -offset, duration: 1.3, easing: (t) => 1 - Math.pow(1 - t, 4) });
      else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      history.replaceState(null, '', url.hash);
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Remember where this visitor came from (UTM tags, referrer, landing page) for lead emails
  useEffect(() => {
    try {
      if (sessionStorage.getItem('vleads_attrib')) return;
      const data: Record<string, string> = { landing: window.location.pathname };
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'].forEach((k) => {
        const v = search.get(k);
        if (v) data[k] = v;
      });
      if (document.referrer && !document.referrer.startsWith(window.location.origin)) data.referrer = document.referrer;
      sessionStorage.setItem('vleads_attrib', JSON.stringify(data));
    } catch {
      /* storage unavailable: attribution is optional */
    }
  }, [search]);

  return null;
}
