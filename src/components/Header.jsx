import { useEffect, useState } from 'react';
import { business, nav, photos, hero } from '../data.js';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header__row">
        <a className="header__logo" href="#home" aria-label={`${business.name}, home`}>
          <span className="logo-badge">
            <img src={photos.logo} alt="Magic Smiles Dental" height="48" />
          </span>
          <span className="logo-wordmark">
            <span className="logo-wordmark__main">Magic Smiles</span>
            <span className="logo-wordmark__sub">Dental &amp; Orthodontics</span>
          </span>
        </a>

        <nav className="header__nav" aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary header__cta" href="#contact">
            {hero.cta}
          </a>
        </nav>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <ul className="wrap">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a className="btn btn--primary" href="#contact" onClick={() => setOpen(false)}>
              {hero.cta}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
