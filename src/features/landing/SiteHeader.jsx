import { useEffect, useRef, useState } from "react";
import { LangToggle } from "../../components/LangToggle";
import { Wordmark } from "../../components/Wordmark";
import { ph } from "../../lib/dev";
import { UtilityBar } from "./UtilityBar";

const links = [
  { key: "tariffs", href: "#tarifas" },
  { key: "how", href: "#como-funciona" },
  { key: "bill", href: "#factura" },
  { key: "help", href: "#ayuda" },
];

function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="8" r="3.6" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.5 18.5c.9-3.3 3.6-5 6.5-5s5.6 1.7 6.5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

/**
 * "Área cliente" is a placeholder: the customer portal does not exist yet, so it shows "Próximamente" and goes nowhere.
 * Replace `href` and remove the click handler when the portal exists.
 */
function AccountLink({ landing, className, onClick }) {
  const a = landing.account;
  return (
    <a
      className={className}
      href="#"
      aria-disabled="true"
      title={a.soon}
      {...ph("Área cliente: link to the customer portal when it exists")}
      onClick={(event) => {
        event.preventDefault();
        onClick?.();
      }}
    >
      <UserIcon />
      <span>{a.label}</span>
    </a>
  );
}

/**
 * Fixed header (sticky while you scroll): a thin utility bar (Hogares | Negocios | Ayuda | ES/EN), then the main bar:
 * logo, Tarifas · Cómo funciona · Tu factura · Ayuda, "Área cliente" and "Ver tarifas".
 * Transparent over the hero, in the hero's day or night colours; gets a glass background once the page scrolls (dark
 * on the dark theme, white on the light theme) and the utility bar folds away. Up to 820 px wide the links move into a
 * burger menu. Styles: features/hero/hero.css.
 */
export function SiteHeader({ locale, copy, landing, onSelectLocale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const nav = landing.nav;
  const u = landing.util;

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
      <UtilityBar locale={locale} copy={copy} landing={landing} onSelectLocale={onSelectLocale} />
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
          <AccountLink landing={landing} className="ox-account rise" />
          <a className="ox-cta rise" href="#tarifas">
            {landing.heroCta}
          </a>
          <LangToggle locale={locale} label={copy.langLabel} onSelect={onSelectLocale} tone="scene" className="ox-lang-main" />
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
          <div className="ox-menu-extra">
            <AccountLink landing={landing} className="ox-account" onClick={() => setOpen(false)} />
            <a className="ox-menu-cta" href="#tarifas" onClick={() => setOpen(false)}>
              {landing.heroCta}
            </a>
          </div>
          <p className="ox-menu-who">
            <span aria-current="page">{u.homes}</span>
            <span className="ox-util-off">
              {u.business}
              <small>{u.soon}</small>
            </span>
          </p>
        </nav>
      )}
    </header>
  );
}
