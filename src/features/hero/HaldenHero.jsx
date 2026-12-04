import { useEffect, useMemo, useRef } from "react";
import { LangToggle } from "../../components/LangToggle";
import { Wordmark } from "../../components/Wordmark";
import { ph } from "../../lib/dev";
import { revealColours } from "../../styles/tokens";
import { useThemeMode } from "../../styles/ThemeMode";
import { QuickQuote } from "../landing/QuickQuote";
import { RevealText } from "../landing/RevealText";
import { badgeIcons } from "../landing/TrustBadges";
import { clamp01, prefersReducedMotion } from "../landing/scrollModel";
import "./halden.css";

const links = [
  { key: "tariffs", href: "#tarifas" },
  { key: "how", href: "#como-funciona" },
  { key: "bill", href: "#factura" },
  { key: "help", href: "#ayuda" },
];

/** The brand colours of this hero's headline highlight (light: Outfox Purple, dark: a lilac that reads on navy). */
const accent = { light: [113, 0, 241], dark: [201, 168, 255] };

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="8" r="3.6" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.5 18.5c.9-3.3 3.6-5 6.5-5s5.6 1.7 6.5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

/**
 * The floating pill header of the second hero (prototype). It replaces SiteHeader while ?hero=halden is on.
 * Right side: language switch, "My account" (outline pill with a user icon) and "See tariffs" (solid purple pill).
 */
export function HaldenNav({ locale, copy, landing, onSelectLocale }) {
  const nav = landing.nav;
  return (
    <header className="hx-nav header">
      <a className="hx-brand" href="#top" aria-label={nav.toTop}>
        <Wordmark aria-hidden="true" role={undefined} aria-label={undefined} />
      </a>

      <nav aria-label={nav.label}>
        <ul className="hx-links">
          {links.map((link) => (
            <li key={link.key}>
              <a href={link.href}>{nav[link.key]}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="hx-right">
        <LangToggle locale={locale} label={copy.langLabel} onSelect={onSelectLocale} tone="scene" compact />
        {/* "My account" is a placeholder: the customer portal does not exist yet (same as the main header). */}
        <a
          className="hx-account"
          href="#"
          aria-disabled="true"
          title={landing.account.soon}
          {...ph("Área cliente: link to the customer portal when it exists")}
          onClick={(event) => event.preventDefault()}
        >
          <UserIcon />
          <span className="hx-account-label">{landing.account.label}</span>
        </a>
        <a className="hx-btn" href="#tarifas">
          {landing.heroCta}
        </a>
      </div>
    </header>
  );
}

/**
 * The second hero (prototype). Two columns inside the same container as the header:
 *   left: headline, sub-headline, postcode quick quote, trust line, "See tariffs" link;
 *   right: the photo with the fox mascot over its bottom corner.
 * Under it, in its own row, the four promises as cards. On a phone everything stacks:
 * text, quick quote, photo, then the promises in a 2 x 2 grid. The background is a soft lavender gradient with the
 * circular "O" shapes of the brand, fading out at the bottom so it melts into the statement below.
 */
export function HaldenHero({ landing, signupHref, onCalculate }) {
  const { mode } = useThemeMode();
  const c = landing.haldenHero;
  const revealRef = useRef(null);
  const palette = useMemo(() => ({ ...revealColours[mode], accent: accent[mode] }), [mode]);
  const badges = landing.badges;

  useEffect(() => {
    const reveal = revealRef.current;
    if (!reveal) return undefined;
    if (prefersReducedMotion()) {
      reveal.paint(1);
      return undefined;
    }
    reveal.paint(0);
    const start = performance.now();
    let frame = 0;
    const tick = (now) => {
      const p = clamp01((now - start) / 1250);
      reveal.paint(p);
      if (p < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [palette, c.title]);

  return (
    <div className="hx-hero">
      <div className="hx-bg" aria-hidden="true">
        <span className="hx-ring hx-ring-a" />
        <span className="hx-ring hx-ring-b" />
      </div>

      <section className="hx-stage hx-container" aria-labelledby="hero-title" {...ph("second hero copy (prototype): Marketing to confirm")}>
        <div className="hx-copy">
          <RevealText ref={revealRef} as="h1" id="hero-title" className="hx-h1" text={c.title} palette={palette} spread={0.35} />
          <p className="hx-sub hx-fade" style={{ "--d": "0.9s" }}>
            {c.subhead}
          </p>
          <div className="hx-quote hx-fade" style={{ "--d": "1s" }}>
            <QuickQuote landing={landing} signupHref={signupHref} onCalculate={onCalculate} showTrust={false} />
          </div>
          <p className="hx-trust hx-fade" style={{ "--d": "1.1s" }}>
            {c.trust}
          </p>
          <a className="hx-link hx-fade" style={{ "--d": "1.2s" }} href="#tarifas">
            {landing.heroCta}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h9.5m0 0L9 4.5M12.5 8 9 11.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="hx-media hx-fade" style={{ "--d": "0.5s" }}>
          <img className="hx-photo" src="/media/family-living-room.jpg" alt={c.imageAlt} width={1024} height={682} decoding="async" />
          <img className="hx-fox" src="/media/fox-blink.webp" alt="" aria-hidden="true" width={512} height={768} decoding="async" />
        </div>
      </section>

      <div className="hx-container hx-promises">
        <ul className="hx-badges" aria-label={badges.label}>
          {badges.items.map((item) => (
            <li key={item.id} className="hx-badge">
              <span className="hx-badge-icon">{badgeIcons[item.id]}</span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
