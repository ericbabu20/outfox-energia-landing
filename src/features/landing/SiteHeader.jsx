import { useEffect, useRef, useState } from "react";
import { LangToggle } from "../../components/LangToggle";
import { Wordmark } from "../../components/Wordmark";

const links = [
  { key: "tariffs", href: "#tarifas" },
  { key: "how", href: "#como-funciona" },
  { key: "help", href: "#ayuda" },
];

/**
 * Fixed header: logo, Tarifas · Cómo funciona · Ayuda, "Ver tarifas", ES/EN.
 * Transparent over the hero, in the hero's day or night colours; gets a dark glass background (and night colours)
 * once the page scrolls. Up to 820 px wide the links move into a burger menu. Styles: features/hero/hero.css.
 */
export function SiteHeader({ locale, copy, landing, onSelectLocale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const nav = landing.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 821px)");
    const close = () => media.matches && setOpen(false);
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, []);

  const compact = scrolled || open;

  return (
    <header className="ox-header header" data-compact={compact} data-open={open}>
      <div className="ox-header-bg" aria-hidden="true" />
      <div className="ox-bar">
        <div className="ox-logo hero-logo">
          <a href="#top" aria-label={nav.toTop}>
            <Wordmark aria-hidden="true" role={undefined} aria-label={undefined} />
          </a>
        </div>

        <nav className="rise" aria-label={nav.label}>
          <ul className="ox-links">
            {links.map((link) => (
              <li key={link.key}>
                <a href={link.href}>{nav[link.key]}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ox-side">
          <a className="ox-cta rise" href="#tarifas">
            {landing.heroCta}
          </a>
          <LangToggle locale={locale} label={copy.langLabel} onSelect={onSelectLocale} tone="scene" />
          <button
            ref={burgerRef}
            className="ox-burger rise"
            type="button"
            aria-label={open ? nav.closeMenu : nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              {open ? (
                <path d="m5 5 12 12M17 5 5 17" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M3.5 6h15M3.5 11h15M3.5 16h15" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="ox-menu" id="mobile-menu" aria-label={nav.label}>
          {links.map((link) => (
            <a key={link.key} href={link.href} onClick={() => setOpen(false)}>
              {nav[link.key]}
            </a>
          ))}
          <a className="ox-menu-cta" href="#tarifas" onClick={() => setOpen(false)}>
            {landing.heroCta}
          </a>
        </nav>
      )}
    </header>
  );
}
