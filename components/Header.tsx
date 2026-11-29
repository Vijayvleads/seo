'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { nav } from '@/lib/site';
import { services } from '@/lib/services';

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menuOpen);
    window.dispatchEvent(new CustomEvent(menuOpen ? 'vleads:lock' : 'vleads:unlock'));
  }, [menuOpen]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        const desktop = window.matchMedia('(min-width: 961px)').matches;
        if (desktop && !megaOpen) {
          if (y > lastY.current + 4 && y > 320) setHidden(true);
          else if (y < lastY.current - 4) setHidden(false);
        } else setHidden(false);
        lastY.current = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [megaOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setMegaOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/'));
  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };

  return (
    <header className={`site-header${hidden ? ' is-hidden' : ''}${scrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label="vleads home">
          <Logo className="brand-logo" />
        </Link>

        <nav className="primary-nav" id="primary-nav" aria-label="Main">
          <ul>
            {nav.map((item) =>
              item.href === '/services' ? (
                <li key={item.href} className="has-mega" onMouseEnter={openMega} onMouseLeave={scheduleClose}>
                  <div className="mega-trigger">
                    <Link href="/services" className={isActive('/services') ? 'active' : ''} aria-current={pathname === '/services' ? 'page' : undefined}>
                      Services
                    </Link>
                    <button
                      type="button"
                      className="mega-toggle"
                      aria-expanded={megaOpen}
                      aria-controls="mega-services"
                      onClick={() => setMegaOpen((v) => !v)}
                    >
                      <span className="visually-hidden">Show all services</span>
                      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </button>
                  </div>
                  <div className={`mega${megaOpen ? ' open' : ''}`} id="mega-services" onFocus={openMega} onBlur={scheduleClose}>
                    <div className="mega-grid">
                      {services.map((s) => (
                        <Link key={s.slug} href={`/services/${s.slug}`} className="mega-item">
                          <strong>{s.short}</strong>
                          <span>{s.fit}</span>
                        </Link>
                      ))}
                      <Link href="/seo-vs-aeo-vs-geo" className="mega-item mega-guide">
                        <strong>Guide: SEO vs AEO vs GEO</strong>
                        <span>What each one does and where to start</span>
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className={isActive(item.href) ? 'active' : ''} aria-current={isActive(item.href) ? 'page' : undefined}>
                    {item.label}
                  </Link>
                </li>
              )
            )}
            <li className="mobile-only"><Link href="/contact">Contact</Link></li>
          </ul>
          <div className="mobile-only mobile-services">
            <p>Services</p>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.short}</Link></li>
              ))}
            </ul>
            <Link className="btn btn-solid" href="/free-audit">Get a free growth audit</Link>
          </div>
        </nav>

        <div className="bar-actions">
          <Link className="nav-contact" href="/contact">Contact</Link>
          <Link className="btn btn-solid" href="/free-audit">Free growth audit</Link>
        </div>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen((v) => !v)}>
          <span aria-hidden="true" />
          <b className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</b>
        </button>
      </div>
    </header>
  );
}
