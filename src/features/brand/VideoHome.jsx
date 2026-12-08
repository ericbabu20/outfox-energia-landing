import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { A, contact, LowerSections, SiteFooter } from "./BrandHome";
import { BrandChat } from "./BrandChat";
import { brandCopy } from "./copy";
import { useBrandPage, useReveal } from "./hooks";
import videoCss from "./video.css?inline";

/**
 * The video version of the home page (routes /video and /en/video).
 * Same words and behaviour as the brand home page (BrandHome.jsx); the look is a full-screen video, a glass bar,
 * a heading that types in letter by letter and fading content at the bottom. The look is in video.css.
 */

/** Background video (supplied with the brief). It plays as it is, with nothing on top of it. */
const VIDEO_URL = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4";

/** Timings of the entrance animation, in milliseconds. */
const CHAR_DELAY = 30;
const HEADING_START = 200;

/** True when the visitor asked their system for less motion. */
function reducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

/** Fades its children in after `delay` ms, over `duration` ms. With reduced motion they are simply shown. */
function FadeIn({ delay = 0, duration = 1000, className = "", children }) {
  const [visible, setVisible] = useState(reducedMotion);
  useEffect(() => {
    if (visible) return undefined;
    const timer = window.setTimeout(() => setVisible(true), delay);
    return () => window.clearTimeout(timer);
  }, [delay, visible]);
  return (
    <div
      className={`vx-fade ${className}`.trim()}
      style={{ opacity: visible ? 1 : 0, transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
}

/**
 * Heading that types in: the text is split at "\n" into lines and each line into letters.
 * Every letter slides in from the left (opacity 0 -> 1, translateX -18px -> 0) with its own small delay.
 * Words stay together (so a long line can still wrap on a phone); spaces are non-breaking spaces.
 */
function AnimatedHeading({ text, className, id }) {
  const [started, setStarted] = useState(reducedMotion);
  useEffect(() => {
    if (started) return undefined;
    const timer = window.setTimeout(() => setStarted(true), HEADING_START);
    return () => window.clearTimeout(timer);
  }, [started]);

  const lines = text.split("\n");
  return (
    <h1 className={className} id={id} aria-label={lines.join(" ")} style={{ letterSpacing: "-0.04em" }}>
      {lines.map((line, lineIndex) => {
        const characters = [...line];
        // Words keep their letters together; the space between two words is its own letter.
        const words = [];
        let index = 0;
        line.split(" ").forEach((word, wordIndex, all) => {
          const letters = [...word].map((character) => ({ character, index: index++ }));
          words.push({ letters, space: wordIndex < all.length - 1 ? index++ : null });
        });
        const delayOf = (charIndex) => lineIndex * characters.length * CHAR_DELAY + charIndex * CHAR_DELAY;
        const charStyle = (charIndex) => ({
          opacity: started ? 1 : 0,
          transform: started ? "translateX(0)" : "translateX(-18px)",
          transitionDelay: `${delayOf(charIndex)}ms`,
        });
        return (
          <span key={lineIndex} className="vx-line" aria-hidden="true">
            {words.map((word, wordIndex) => (
              <span key={wordIndex}>
                <span className="vx-word">
                  {word.letters.map((letter) => (
                    <span key={letter.index} className="vx-char" style={charStyle(letter.index)}>
                      {letter.character}
                    </span>
                  ))}
                </span>
                {word.space !== null ? (
                  <span className="vx-char" style={charStyle(word.space)}>
                    {"\u00A0"}
                  </span>
                ) : null}
              </span>
            ))}
          </span>
        );
      })}
    </h1>
  );
}

function VideoBackground() {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    // Visitors who asked for less motion get the first picture and no moving video.
    if (reducedMotion()) video.pause();
    const stop = () => {
      if (reducedMotion()) video.pause();
    };
    video.addEventListener("play", stop);
    return () => video.removeEventListener("play", stop);
  }, []);
  return (
    <video
      ref={ref}
      className="vx-video"
      src={VIDEO_URL}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}

function VideoHero({ copy, locale }) {
  const { hero, quote, nav } = copy;
  const [menuOpen, setMenuOpen] = useState(false);
  const en = locale === "en";
  const tariffsLabel = nav.items[0].text;

  return (
    <section className="vx-hero" aria-labelledby="hero-title">
      <VideoBackground />

      <div className="vx-pad vx-navwrap">
        <header>
          <div className="vx-bar liquid-glass">
            <Link className="vx-logo" to={en ? "/en/video" : "/video"} aria-label={copy.logoLabel}>
              <img src="/assets/logo-wordmark.png" alt="Outfox Energía" width="140" height="24" />
            </Link>
            <nav className="vx-links" aria-label={nav.label}>
              {nav.items.map((item) => (
                <A key={item.href} to={item.href} locale={locale}>
                  {item.text}
                </A>
              ))}
            </nav>
            <div className="vx-right">
              <div className="vx-lang" role="group" aria-label={nav.langLabel}>
                <Link to="/video" hrefLang="es" lang="es" aria-current={String(!en)}>
                  ES
                </Link>
                <Link to="/en/video" hrefLang="en" lang="en" aria-current={String(en)}>
                  EN
                </Link>
              </div>
              <A className="vx-account" to="account" locale={locale}>
                {nav.account}
              </A>
              <A className="vx-white vx-cta" to="signup" locale={locale}>
                {nav.cta}
              </A>
              <button
                type="button"
                className="vx-menubtn"
                aria-expanded={menuOpen}
                aria-controls="vx-mnav"
                aria-label={nav.menuLabel}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
          <nav className="vx-mnav liquid-glass" id="vx-mnav" hidden={!menuOpen} aria-label={nav.menuLabel}>
            {nav.items.map((item) => (
              <A key={item.href} to={item.href} locale={locale} onClick={() => setMenuOpen(false)}>
                {item.text}
              </A>
            ))}
            <A to="account" locale={locale}>
              {nav.account}
            </A>
            <A to="signup" locale={locale}>
              {nav.cta}
            </A>
          </nav>
        </header>
      </div>

      <div className="vx-pad vx-content">
        <div className="vx-grid">
          <div>
            <AnimatedHeading className="vx-h1" id="hero-title" text={`${hero.h1}\n${hero.h1Accent}`} />
            <FadeIn delay={800}>
              <p className="vx-lede">{hero.lede}</p>
            </FadeIn>
            <FadeIn delay={1200}>
              <div className="vx-buttons">
                <A className="vx-btn white" to="signup" locale={locale}>
                  {nav.cta}
                </A>
                <A className="vx-btn glass liquid-glass" to="tariffs" locale={locale}>
                  {tariffsLabel}
                </A>
              </div>
              <ul className="vx-trust">
                {hero.trust.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </FadeIn>
          </div>

          <div className="vx-side">
            <FadeIn delay={1400}>
              <p className="vx-tag liquid-glass" style={{ margin: 0 }}>
                {hero.pill}
              </p>
            </FadeIn>
            <FadeIn delay={1400} className="vx-quote-wrap">
              {/* The quote form sends the postcode and the product to the sign-up prototype (it only opens with preview=1). */}
              <form className="vx-quote liquid-glass" action="/contratar" method="get">
                <input type="hidden" name="preview" value="1" />
                {en ? <input type="hidden" name="lang" value="en" /> : null}
                <h2>{quote.title}</h2>
                <div className="field">
                  <label htmlFor="vx-cp">{quote.postcode}</label>
                  <input
                    id="vx-cp"
                    name="cp"
                    inputMode="numeric"
                    pattern="[0-9]{5}"
                    maxLength={5}
                    autoComplete="postal-code"
                    placeholder="28013"
                    required
                  />
                </div>
                <div className="field">
                  <span className="legend" id="vx-p">
                    {quote.legend}
                  </span>
                  <div className="seg three" role="radiogroup" aria-labelledby="vx-p">
                    <label>
                      <input type="radio" name="p" value="luz" />
                      {quote.options.luz}
                    </label>
                    <label>
                      <input type="radio" name="p" value="gas" />
                      {quote.options.gas}
                    </label>
                    <label>
                      <input type="radio" name="p" value="ambos" defaultChecked />
                      {quote.options.ambos}
                    </label>
                  </div>
                </div>
                <button className="vx-btn white" type="submit">
                  {quote.cta}
                </button>
                <p className="hint">{quote.hint}</p>
              </form>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

/** `locale` is "es" (route "/video") or "en" (route "/en/video"). */
export function VideoHome({ locale }) {
  const copy = brandCopy[locale];
  const rootRef = useRef(null);
  useBrandPage(copy, locale, videoCss);
  useReveal(rootRef, locale);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [locale]);

  return (
    <div ref={rootRef} className="vx-root">
      <a className="skip" href="#main">
        {copy.skip}
      </a>
      <main id="main">
        <VideoHero copy={copy} locale={locale} />
        <LowerSections copy={copy} locale={locale} />
      </main>
      <SiteFooter copy={copy} locale={locale} />
      <BrandChat copy={copy} contact={contact} contactHref="#contacto" />
    </div>
  );
}
