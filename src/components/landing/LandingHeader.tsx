import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ApiVueMark, Wordmark } from './primitives';

const NAV_ITEMS = [
  { label: 'Platform', href: '#platform', id: 'platform' },
  { label: 'Ecosystem', href: '#ecosystem', id: 'ecosystem' },
  { label: 'Features', href: '#features', id: 'features' },
  { label: 'About', href: '#about', id: 'about' },
];

export function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className={`av-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="av-header__inner">
          <a href="#top" className="av-header__brand" aria-label="APIvue — back to top">
            <span className="av-header__brand-mark">
              <ApiVueMark />
            </span>
            <Wordmark />
            <span className="av-header__brand-note">developer intelligence</span>
          </a>

          <nav className="av-header__nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`av-header__link ${active === item.id ? 'is-active' : ''}`}
              >
                <span>{item.label}</span>
                <i aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="av-header__actions">
            <Link to="/explore" className="av-button av-button--ink av-button--sm av-header__cta">
              <span>Explore APIvue</span>
              <i className="av-button__icon">
                <ArrowUpRight size={14} aria-hidden="true" />
              </i>
            </Link>
            <button
              type="button"
              className="av-header__menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="av-mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="av-mobile-menu"
        className={`av-mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="APIvue navigation"
      >
        <div className="av-mobile-menu__top">
          <span className="av-mobile-menu__label">Navigate</span>
          <span className="av-mobile-menu__index">API / VUE</span>
        </div>
        <nav className="av-mobile-menu__nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item, index) => (
            <a key={item.id} href={item.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <span className="av-mobile-menu__number">0{index + 1}</span>
              <span>{item.label}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="av-mobile-menu__bottom">
          <Link to="/explore" className="av-button av-button--ink" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            <span>Explore APIvue</span>
            <i className="av-button__icon">
              <ArrowUpRight size={15} aria-hidden="true" />
            </i>
          </Link>
          <p>A unified view of your developer world.</p>
        </div>
        <div className="av-mobile-menu__orb" aria-hidden="true" />
      </div>
    </>
  );
}
