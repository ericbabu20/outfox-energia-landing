import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import "@fontsource-variable/archivo/wdth.css";
import { A, contact, LowerSections, PriceChart, SiteFooter, whyIcons } from "./BrandHome";
import { BrandChat } from "./BrandChat";
import { brandCopy } from "./copy";
import editorialCss from "./editorial.u.css?inline";
import { editorialCopy } from "./editorialCopy";
import { useEditorialMotion } from "./editorialHooks";
import { useBrandPage, useCycle, useReveal } from "./hooks";

/**
 * The editorial version of the home page (routes /editorial and /en/editorial).
 * Same Outfox colours, words and behaviour as the brand home page (BrandHome.jsx), in a different layout:
 * big wide title, a black bar, a statement that fills word by word, and a bordered panel of stat cards.
 * The look is in editorial.u.css, the extra words in editorialCopy.js, the scroll motion in editorialHooks.js.
 */

/** The nav pill: a dark pill slides to the link you point at or tab to. */
function EdNav({ copy, locale }) {
  const [slide, setSlide] = useState(null);
  const move = (event) => {
    const link = event.currentTarget;
    setSlide({ x: link.offsetLeft, w: link.offsetWidth });
  };
  return (
    <nav className="ed-nav ed-drop" aria-label={copy.nav.label} onMouseLeave={() => setSlide(null)} onBlur={() => setSlide(null)}>
      <ul>
        <li aria-hidden="true" style={{ display: "contents" }}>
          <span
            className="ed-slide"
            style={slide ? { opacity: 1, width: slide.w, transform: `translateX(${slide.x}px)` } : undefined}
          />
        </li>
        {copy.nav.items.map((item) => (
          <li key={item.href}>
            <A to={item.href} locale={locale} onMouseEnter={move} onFocus={move}>
              {item.text}
            </A>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Words of the statement, each in its own span so they can fill one after the other. */
function Words({ text }) {
  return text.split(" ").map((word, index, all) => (
    <span key={index}>
      <span className="ed-w">{word}</span>
      {index < all.length - 1 ? " " : ""}
    </span>
  ));
}

function EdHero({ copy, ed, locale }) {
  const { hero, quote, stats } = copy;
  const [menuOpen, setMenuOpen] = useState(false);
  const [bubble, bubbleOut] = useCycle(hero.bubble, 3200);
  const en = locale === "en";
  const rise = (index) => ({ "--i": index });
  return (
    <section className="ed-hero">
      <div className="ed-art">
        <header className="ed-head">
          <EdNav copy={copy} locale={locale} />
          <button
            type="button"
            className="ed-menubtn"
            aria-expanded={menuOpen}
            aria-controls="ed-mnav"
            aria-label={ed.menu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <div className="ed-actions ed-rise" style={rise(2)}>
            <div className="ed-lang" role="group" aria-label={copy.nav.langLabel}>
              <Link to="/editorial" hrefLang="es" lang="es" aria-current={String(!en)}>
                ES
              </Link>
              <Link to="/en/editorial" hrefLang="en" lang="en" aria-current={String(en)}>
                EN
              </Link>
            </div>
            <A className="ed-btn line ed-account" to="account" locale={locale}>
              {copy.nav.account}
            </A>
            <A className="ed-btn purple ed-cta" to="signup" locale={locale} aria-label={copy.nav.cta}>
              <span className="ed-cta-text">{copy.nav.cta}</span>
              <span className="ed-arrow" aria-hidden="true">
                ↗
              </span>
            </A>
          </div>
        </header>
        <nav className="ed-mnav" id="ed-mnav" hidden={!menuOpen} aria-label={ed.menu}>
          {copy.nav.items.map((item) => (
            <A key={item.href} to={item.href} locale={locale} onClick={() => setMenuOpen(false)}>
              {item.text}
            </A>
          ))}
          <A to="account" locale={locale}>
            {copy.nav.account}
          </A>
        </nav>

        <span className="ed-chip ed-rise" style={rise(1)}>
          {hero.pill}
        </span>

        <h1 className="ed-title" id="hero-title">
          {ed.titleLines.map((line, index) => (
            <span key={line} className={`ed-line${index === ed.titleLines.length - 1 ? " accent" : ""}`}>
              <span style={{ "--l": index }}>
                {line}
                {index === 0 ? <span className="ed-tag">{ed.titleTag}</span> : null}
              </span>
            </span>
          ))}
        </h1>

        <div className="ed-about ed-rise" style={rise(4)}>
          <div className="ed-label">{ed.aboutLabel}</div>
          <p>{ed.about}</p>
          <A className="ed-btn" to="signup" locale={locale}>
            {copy.nav.cta} <span className="ed-arrow">↗</span>
          </A>
        </div>

        <div className="ed-stage" aria-hidden="true">
          <div className="ed-fox">
            <img src="/assets/fox-blink.webp" width="512" height="768" alt="" fetchPriority="high" />
          </div>
          <div className={`bubble ed-bubble${bubbleOut ? " out" : ""}`}>{bubble}</div>
          <div className="ed-plate ed-rise" style={rise(6)}>
            <svg viewBox="0 0 32 28" aria-hidden="true">
              <path d="M0 28 16 0l4 7L8 28z" fill="#fff" />
              <path d="M14 28 24 11l8 17z" fill="#7100f1" />
            </svg>
            <b>OUTFOX ENERGÍA</b>
            <i />
          </div>
        </div>

        <div className="ed-stats ed-rise" style={rise(7)}>
          <div className="ed-stat-dark">
            <b className="ed-num">{stats[0].value}</b>
            <small>{stats[0].label}</small>
            <ul className="ed-marks">
              {hero.trust.slice(1).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <A className="ed-btn white" to="signup" locale={locale}>
              {copy.nav.cta} <span className="ed-arrow">↗</span>
            </A>
          </div>
          <div className="ed-stat-photo">
            <img src="/media/family-living-room.jpg" alt="" width="1024" height="682" loading="lazy" />
            <span>{ed.photoLabel}</span>
            <div>
              <b className="ed-num" data-count="2" data-count-group="hero">
                0
              </b>
              <small>{stats[1].label}</small>
            </div>
          </div>
        </div>

        <div className="ed-right">
          <span className="ed-pill ed-rise" style={rise(3)}>
            <i aria-hidden="true">✓</i>
            {hero.trust[1]}
          </span>
          {/* The quote form sends the postcode and the product to the sign-up prototype (it only opens with preview=1). */}
          <form className="ed-quote ed-rise" style={rise(5)} action="/contratar" method="get">
            <input type="hidden" name="preview" value="1" />
            {en ? <input type="hidden" name="lang" value="en" /> : null}
            <h2>{quote.title}</h2>
            <div className="field">
              <label htmlFor="ed-cp">{quote.postcode}</label>
              <input
                id="ed-cp"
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
              <span className="legend" id="ed-p">
                {quote.legend}
              </span>
              <div className="seg three" role="radiogroup" aria-labelledby="ed-p">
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
            <button className="ed-btn purple big" type="submit">
              {quote.cta}
            </button>
            <p className="hint">{quote.hint}</p>
          </form>
          <a className="ed-out ed-rise" style={rise(8)} href="#tarifas">
            <span className="ed-out-head">
              <span>
                <small>{copy.tariffs.indexed.eyebrow}</small>
                <b>{copy.tariffs.indexed.name}</b>
              </span>
              <span>[{copy.tariffs.indexed.price}]</span>
            </span>
            <span className="ed-out-card" aria-hidden="true">
              <span className="ed-out-chart">
                <PriceChart copy={copy} />
              </span>
              <span className="ed-go">→</span>
              <span className="ed-progress" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function EdBar({ ed }) {
  return (
    <div className="ed-bar">
      <div className="ed-bar-in">
        <span>
          {ed.bar.left} <em>{ed.bar.leftGrey}</em>
        </span>
        <a className="ed-scroll" href="#statement">
          {ed.bar.scroll}
          <i aria-hidden="true">↓</i>
        </a>
        <span className="grey">{ed.bar.right}</span>
      </div>
    </div>
  );
}

function EdStatement({ ed }) {
  return (
    <section className="ed-statement" id="statement" aria-label={ed.statement[0]}>
      <p className="ed-st-text" aria-hidden="true">
        <Words text={ed.statement[0]} />
      </p>
      <p className="ed-st-sub">
        {ed.statementSub[0]}
        <em>{ed.statementSub[1]}</em>
      </p>
    </section>
  );
}

function EdTrust({ copy, ed }) {
  const { why, stats } = copy;
  return (
    <section className="ed-trust" aria-labelledby="ed-trust-title">
      <div className="ed-panel">
        <div className="ed-panel-left">
          <h2 id="ed-trust-title">
            {ed.panelTitle.map((line, index) => (
              <span key={line}>
                {line}
                {index < ed.panelTitle.length - 1 ? <br /> : null}
              </span>
            ))}
          </h2>
          <p>{why.cards[0].text}</p>
        </div>
        <span className="ed-glass a" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
          </svg>
        </span>
        <span className="ed-glass b" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <circle cx="7" cy="7" r="2.4" />
            <circle cx="17" cy="7" r="2.4" />
            <circle cx="7" cy="17" r="2.4" />
            <circle cx="17" cy="17" r="2.4" />
          </svg>
        </span>

        <div className="ed-cards">
          <div className="ed-card light">
            <div className="ed-icons" aria-hidden="true">
              {why.cards.map((card, index) => (
                <span key={card.title} className="ed-ico" style={{ "--i": index }}>
                  {whyIcons[card.icon]}
                </span>
              ))}
            </div>
            <b className="ed-big" data-count="6" data-count-group="trust">
              0
            </b>
            <small>{ed.panelCards.reasons}</small>
          </div>
          <div className="ed-card dark">
            <b className="ed-big" style={{ marginTop: 0 }}>
              <span data-count="13" data-count-group="trust">
                0
              </span>
              :00
            </b>
            <small>{stats[3].label}</small>
            <div className="ed-mini">
              <PriceChart copy={copy} />
            </div>
            <small>{copy.feature.hint}</small>
          </div>
          <div className="ed-card photo" aria-hidden="true">
            <img src="/media/family-living-room.jpg" alt="" width="1024" height="682" loading="lazy" />
            <span>{ed.panelCards.portrait}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** `locale` is "es" (route "/editorial") or "en" (route "/en/editorial"). */
export function EditorialHome({ locale }) {
  const copy = brandCopy[locale];
  const ed = editorialCopy[locale];
  const rootRef = useRef(null);
  useBrandPage(copy, locale, editorialCss);
  useReveal(rootRef, locale);
  useEditorialMotion(rootRef, locale);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [locale]);

  return (
    <div ref={rootRef} className="ed-root">
      <a className="skip" href="#main">
        {copy.skip}
      </a>
      <main id="main">
        <EdHero copy={copy} ed={ed} locale={locale} />
        <EdBar ed={ed} />
        <EdStatement ed={ed} />
        <EdTrust copy={copy} ed={ed} />
        <LowerSections copy={copy} locale={locale} />
      </main>
      <SiteFooter copy={copy} locale={locale} />
      <BrandChat copy={copy} contact={contact} contactHref="#contacto" />
    </div>
  );
}
