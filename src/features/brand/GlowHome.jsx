import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { A, contact, LowerSections, SiteFooter } from "./BrandHome";
import { BrandChat } from "./BrandChat";
import { brandCopy } from "./copy";
import { editorialCopy } from "./editorialCopy";
import { useBrandPage, useReveal } from "./hooks";
import glowCss from "./glow.css?inline";

/**
 * The "glow" version of the home page (routes /glow and /en/glow).
 * Same words, same brand and same links as the other versions; what changes is the look and the way it scrolls:
 *   1. a white hero with a soft lilac bowl of light at the top,
 *   2. a statement that appears letter by letter while you scroll,
 *   3. a dark panel with a photo and the price form,
 *   4. then the usual tariffs, FAQ and footer on white.
 * The styles are in glow.css; the moving parts (the glow and the letters) are in the effect of GlowHome below.
 */

/** The statement, in four lines. Together they say exactly what editorialCopy.statement says. */
const statementLines = {
  es: [
    "Creemos que la mejor energía es la que se entiende.",
    "Dos tarifas claras, un precio con todos los impuestos",
    "y un cambio sin cortes ni papeleo, para que sepas",
    "siempre lo que pagas.",
  ],
  en: [
    "We believe the best energy is the kind you understand.",
    "Two clear tariffs, one price with every tax included",
    "and a switch with no cuts and no paperwork,",
    "so you always know what you pay.",
  ],
};

const HERO_VIDEO = {
  desktop: { src: "/media/hero-bg-desktop.mp4", poster: "/media/hero-bg-desktop-poster.jpg" },
  mobile: { src: "/media/hero-bg-mobile.mp4", poster: "/media/hero-bg-mobile-poster.jpg" },
};

const heroLines = {
  es: ["Energía a", "precio justo.", "Sin líos."],
  en: ["Fairly priced", "energy.", "No hassle."],
};

const heroButtons = {
  es: { quote: "Calcula tu precio", call: "Llámanos" },
  en: { quote: "Get a Quote", call: "Call us" },
};

const altText = {
  es: "Vista aérea de un pueblo español al amanecer, con placas solares en los tejados",
  en: "Aerial view of a Spanish village at dawn, with solar panels on the roofs",
};

/** Width of the pill that appears in the bar (it has to fit the label). */
const ctaWidth = { es: "190px", en: "172px" };

/* ---------- small helpers for the effect ---------- */

const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const smooth = (value) => {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
};
const mix = (a, b, amount) => a.map((channel, index) => channel + (b[index] - channel) * amount);
const hex = (value) => [1, 3, 5].map((start) => parseInt(value.slice(start, start + 2), 16));

function reducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

/* Colours (brand): the bowl is lilac with a pale periwinkle rim, the letters go white > purple > aubergine. */
const BOWL_CORE = hex("#d4b8fb");
const BOWL_RIM = hex("#d9dcff");
const WHITE = [255, 255, 255];
const INK = hex("#120c1c");
const ACCENT = hex("#7100f1");
const REVEAL_BLUE = hex("#8a2bff");
const DARK_GHOST = hex("#7a6c99");
const DARK_ACCENT = hex("#d7b5ff");

/**
 * Fills `container` with one <span> per letter. `segments` is a list of { text, highlight }; "\n" is a line break.
 * Words are wrapped so a line never breaks in the middle of a word. Returns the letters, in order.
 */
function splitLetters(container, segments) {
  container.textContent = "";
  const letters = [];
  segments.forEach(({ text, highlight }) => {
    text.split("\n").forEach((line, lineIndex) => {
      if (lineIndex > 0) {
        container.appendChild(document.createElement("br"));
        container.appendChild(document.createTextNode(" "));
      }
      line.split(/(\s+)/).forEach((piece) => {
        if (piece === "") return;
        if (/^\s+$/.test(piece)) {
          container.appendChild(document.createTextNode(" "));
          return;
        }
        const word = document.createElement("span");
        word.className = "gx-w";
        [...piece].forEach((character) => {
          const letter = document.createElement("span");
          letter.className = "gx-c";
          letter.textContent = character;
          word.appendChild(letter);
          letters.push({ element: letter, highlight: Boolean(highlight) });
        });
        container.appendChild(word);
      });
    });
  });
  return letters;
}

/**
 * Shows the letters up to progress `p` (0 to 1). Each letter goes invisible > blurred ghost colour > accent colour > final colour.
 * `spread` is how many letters are "in motion" at the same time.
 */
function paintLetters(letters, p, spread, finalColor, accent, ghost, highlightColor = null) {
  const count = letters.length;
  letters.forEach((letter, index) => {
    const t = clamp((p * (1 + spread) - index / count) / spread);
    let opacity;
    let color;
    let blur;
    if (t < 0.35) {
      opacity = t / 0.35;
      color = ghost;
      blur = 8 - 6.5 * (t / 0.35);
    } else if (t < 0.7) {
      opacity = 1;
      color = mix(ghost, accent, (t - 0.35) / 0.35);
      blur = 1.5 * (1 - (t - 0.35) / 0.35);
    } else {
      opacity = 1;
      color = mix(accent, letter.highlight && highlightColor ? highlightColor : finalColor, (t - 0.7) / 0.3);
      blur = 0;
    }
    const style = letter.element.style;
    style.color = `rgba(${color.map(Math.round).join(",")},${opacity.toFixed(3)})`;
    style.filter = blur > 0.05 && opacity > 0 ? `blur(${blur.toFixed(2)}px)` : "none";
  });
}

/* The bowl: how deep (tip), how wide (half) and how soft (soft) it is, for each scroll position (q = screens scrolled). */
const BOWL_KEYS = [
  [0, 0.3, 0.34, 0.22],
  [0.03, 0.45, 0.38, 0.26],
  [0.08, 0.65, 0.38, 0.22],
  [0.18, 0.8, 0.38, 0.22],
  [0.4, 0.95, 0.38, 0.19],
  [0.66, 1.05, 0.46, 0.16],
  [0.87, 1.05, 0.66, 0.13],
  [1.15, 1.1, 0.9, 0.1],
  [1.43, 1.3, 1.6, 0.1],
  [1.8, 2.4, 3.0, 0.1],
];

function bowlTargets(q) {
  const first = BOWL_KEYS[0];
  const last = BOWL_KEYS[BOWL_KEYS.length - 1];
  if (q <= first[0]) return { tip: first[1], half: first[2], soft: first[3] };
  if (q >= last[0]) return { tip: last[1], half: last[2], soft: last[3] };
  for (let index = 1; index < BOWL_KEYS.length; index += 1) {
    const [q1, tip1, half1, soft1] = BOWL_KEYS[index];
    if (q <= q1) {
      const [q0, tip0, half0, soft0] = BOWL_KEYS[index - 1];
      const amount = (q - q0) / (q1 - q0);
      return { tip: tip0 + (tip1 - tip0) * amount, half: half0 + (half1 - half0) * amount, soft: soft0 + (soft1 - soft0) * amount };
    }
  }
  return { tip: last[1], half: last[2], soft: last[3] };
}

const CANVAS_W = 96;
const CANVAS_H = 60;
const ROUNDING = 0.25;
const EDGE_POINTS = 48;

/** Paints the bowl into the small canvas (one pixel = one colour; the browser stretches it and makes it smooth). */
function drawBowl(context, image, tipIn, half, soft, aspect) {
  // While the bowl drops in from the top edge (tip below 0.12) the finished shape is slid up instead of squashed.
  let tip = tipIn;
  let shift = 0;
  if (tip < 0.12) {
    shift = 0.12 - tip;
    tip = 0.12;
  }
  const wide = half * aspect;
  const edge = new Float32Array(EDGE_POINTS * 2);
  for (let k = 0; k < EDGE_POINTS; k += 1) {
    const yy = -0.3 + ((tip + 0.3) * k) / (EDGE_POINTS - 1);
    edge[k * 2] = wide * Math.pow(Math.max(0, 1 - yy / tip), 0.72);
    edge[k * 2 + 1] = yy;
  }
  const data = image.data;
  for (let j = 0; j < CANVAS_H; j += 1) {
    const py = (j + 0.5) / CANVAS_H + shift;
    for (let i = 0; i < CANVAS_W; i += 1) {
      const px = Math.abs((i + 0.5) / CANVAS_W - 0.5) * aspect;
      // distance to the nearest piece of the edge line
      let best = Infinity;
      for (let k = 0; k < EDGE_POINTS - 1; k += 1) {
        const ax = edge[k * 2];
        const ay = edge[k * 2 + 1];
        const bx = edge[k * 2 + 2];
        const by = edge[k * 2 + 3];
        const dx = bx - ax;
        const dy = by - ay;
        const lengthSq = dx * dx + dy * dy;
        let u = lengthSq > 0 ? ((px - ax) * dx + (py - ay) * dy) / lengthSq : 0;
        u = u < 0 ? 0 : u > 1 ? 1 : u;
        const ex = px - (ax + dx * u);
        const ey = py - (ay + dy * u);
        const distSq = ex * ex + ey * ey;
        if (distSq < best) best = distSq;
      }
      const inside = py < tip && px < wide * Math.pow(Math.max(0, 1 - py / tip), 0.72);
      const signed = (inside ? -Math.sqrt(best) : Math.sqrt(best)) - ROUNDING;
      const g = 1 - smooth((signed + soft) / (2 * soft));
      const rgb = g < 0.38 ? mix(WHITE, BOWL_RIM, smooth(g / 0.38)) : mix(BOWL_RIM, BOWL_CORE, smooth((g - 0.38) / 0.62));
      const offset = (j * CANVAS_W + i) * 4;
      data[offset] = rgb[0];
      data[offset + 1] = rgb[1];
      data[offset + 2] = rgb[2];
      data[offset + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
}

/* ---------- small pieces of the page ---------- */

const chevron = (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="#120c1c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** A button with the glowing dot that grows into an arrow when you point at it. */
function GlowButton({ to, locale, large, light, tabIndex, children }) {
  return (
    <A className={`gx-btn${large ? " lg" : ""}${light ? " light" : ""}`} to={to} locale={locale} tabIndex={tabIndex}>
      <span className="lbl">{children}</span>
      <span className="dot">{chevron}</span>
    </A>
  );
}

/** A heading whose letters are filled in by the effect. Screen readers get the plain text. */
function LetterBlock({ as: Tag, className, id, text, innerRef }) {
  return (
    <Tag className={className} id={id}>
      <span className="gx-sr">{text}</span>
      <span ref={innerRef} aria-hidden="true" />
    </Tag>
  );
}

/** `locale` is "es" (route "/glow") or "en" (route "/en/glow"). */
export function GlowHome({ locale }) {
  const copy = brandCopy[locale];
  const extra = editorialCopy[locale];
  const { hero, quote, nav, why } = copy;
  const en = locale === "en";
  const lines = statementLines[locale];
  const statementText = lines.join(" ");
  const panelTitle = `${extra.panelTitle[0]} ${extra.panelTitle[1]}\n${extra.panelTitle[2]} ${extra.panelTitle[3]}`;
  const heroTitle = `${hero.h1} ${hero.h1Accent}`;
  const [leadSentence, ...restSentences] = why.cards[0].text.split(/(?<=\.)\s+/);

  const rootRef = useRef(null);
  const restRef = useRef(null);
  const canvasRef = useRef(null);
  const navRef = useRef(null);
  const h1Ref = useRef(null);
  const stmtRef = useRef(null);
  const stmtBoxRef = useRef(null);
  const splitRef = useRef(null);
  const h2Ref = useRef(null);
  const rowRef = useRef(null);
  const quoteRef = useRef(null);
  const shipRef = useRef(null);

  useBrandPage(copy, locale, glowCss);
  useReveal(restRef, locale);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [locale]);

  // A hash in the address (e.g. /glow#tarifas) scrolls to its section once the page is there.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const navEl = navRef.current;
    const stmtBox = stmtBoxRef.current;
    const stmtEl = stmtRef.current;
    const splitEl = splitRef.current;
    const rowEl = rowRef.current;
    const quoteEl = quoteRef.current;
    const shipEl = shipRef.current;
    if (!root || !canvas || !navEl || !stmtBox || !stmtEl || !splitEl || !rowEl || !shipEl) return undefined;

    const calm = reducedMotion();
    const context = canvas.getContext("2d");
    const image = context.createImageData(CANVAS_W, CANVAS_H);

    // 1. Cut the three texts into letters, all hidden for now.
    const [h1a, h1b, h1c] = heroLines[locale];
    const heroLetters = splitLetters(h1Ref.current, [
      { text: `${h1a}\n${h1b}\n` },
      { text: h1c, highlight: true },
    ]);
    const stmtLetters = splitLetters(stmtBox, [{ text: lines.join("\n") }]);
    const h2Letters = splitLetters(h2Ref.current, [{ text: panelTitle }]);
    const paintHero = (p) => paintLetters(heroLetters, p, 0.35, WHITE, DARK_ACCENT, DARK_GHOST, DARK_ACCENT);
    const paintStatement = (p) => paintLetters(stmtLetters, p, 0.16, INK, REVEAL_BLUE, WHITE);
    const paintPanel = (p) => paintLetters(h2Letters, p, 0.35, WHITE, DARK_ACCENT, DARK_GHOST);
    paintHero(calm ? 1 : 0);
    paintStatement(0);
    paintPanel(0);

    // 2. The state of the glow: "cur" is what is drawn, "tgt" is where it is heading.
    const intro = { from: { tip: -0.3, half: 0.3, soft: 0.1 }, wait: 250, length: 1050 };
    let cur = calm ? bowlTargets(window.scrollY / window.innerHeight) : { ...intro.from };
    let tgt = bowlTargets(0);
    let aspect = window.innerWidth / window.innerHeight;
    let ctaOn = false;
    let rowOn = false;
    let navCompact = false;

    const setCta = (on) => {
      if (on === ctaOn) return;
      ctaOn = on;
      navEl.classList.toggle("on", on);
      const link = navEl.querySelector(".gx-navcta a");
      if (link) {
        link.tabIndex = on ? 0 : -1;
        link.setAttribute("aria-hidden", on ? "false" : "true");
      }
    };
    setCta(false);

    // 3. Everything that depends on how far you have scrolled.
    const onScroll = () => {
      const vh = window.innerHeight;
      const q = window.scrollY / vh;
      aspect = window.innerWidth / vh;
      tgt = bowlTargets(q);

      const compact = window.scrollY > 80;
      if (compact !== navCompact) {
        navCompact = compact;
        navEl.classList.toggle("compact", compact);
      }

      // the statement rises into place, then its letters appear one by one
      const rise = clamp((q - 0.69) / 0.74);
      stmtEl.style.transform = `translateY(${(0.205 * (1 - rise) * (1 - rise) * vh).toFixed(1)}px)`;
      const statementProgress = clamp((q - 0.56) / 2.03);
      paintStatement(statementProgress);
      setCta(statementProgress > 0.4);

      // the dark panel
      const top = splitEl.getBoundingClientRect().top;
      const panelProgress = clamp((0.8 - top / vh) / 0.65);
      paintPanel(panelProgress);
      const shown = panelProgress > 0.92;
      if (shown !== rowOn) {
        rowOn = shown;
        rowEl.classList.toggle("show", shown);
        if (quoteEl) quoteEl.classList.toggle("show", shown);
      }
      shipEl.style.transform = `scale(${(1.08 - 0.08 * clamp(1 - top / vh)).toFixed(4)})`;
    };

    // 4. The animation loop: letters of the headline, the glow, and the drawing.
    let frame = 0;
    let start = 0;
    let heroDone = calm;
    const loop = (now) => {
      if (!start) {
        start = now;
        root.classList.add("ready");
      }
      const elapsed = now - start;

      if (!heroDone) {
        const p = clamp(elapsed / 1250);
        paintHero(p);
        if (p >= 1) heroDone = true;
      }

      if (!calm && elapsed < intro.wait + intro.length) {
        // intro: the glow drops in from the top edge and blooms into the bowl
        const u = smooth((elapsed - intro.wait) / intro.length);
        cur = {
          tip: intro.from.tip + (tgt.tip - intro.from.tip) * u,
          half: intro.from.half + (tgt.half - intro.from.half) * u,
          soft: intro.from.soft + (tgt.soft - intro.from.soft) * u,
        };
      } else if (calm) {
        cur = { ...tgt };
      } else {
        cur = {
          tip: cur.tip + (tgt.tip - cur.tip) * 0.12,
          half: cur.half + (tgt.half - cur.half) * 0.12,
          soft: cur.soft + (tgt.soft - cur.soft) * 0.12,
        };
      }

      // a slow breathing wobble
      const wobbleTip = calm ? 0 : Math.sin(now * 0.00033 + 1.3) * 0.02;
      const wobbleHalf = calm ? 0 : Math.sin(now * 0.0005) * 0.015;
      drawBowl(context, image, cur.tip + wobbleTip, cur.half + wobbleHalf, cur.soft, aspect);
      frame = window.requestAnimationFrame(loop);
    };

    onScroll();
    frame = window.requestAnimationFrame(loop);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // The texts only change when the language changes, and the language change remounts this page (see App.jsx).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(max-width: 820px)").matches : false,
  );
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia("(max-width: 820px)");
    const onChange = (event) => setIsMobile(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const heroVideo = isMobile ? HERO_VIDEO.mobile : HERO_VIDEO.desktop;

  const base = en ? "/en/glow" : "/glow";

  return (
    <div ref={rootRef} className="gx-root" style={{ "--gx-ctaw": ctaWidth[locale] }}>
      <a className="skip" href="#main">
        {copy.skip}
      </a>

      <div className="gx-atmo" aria-hidden="true">
        <canvas ref={canvasRef} width={CANVAS_W} height={CANVAS_H} />
      </div>

      <header className="gx-nav" ref={navRef}>
        <Link className="gx-brand" to={base} aria-label={copy.logoLabel}>
          <img src="/assets/logo-wordmark-dark.png" alt="Outfox Energía" width="125" height="22" />
        </Link>
        <nav className="gx-links" aria-label={nav.label}>
          {nav.items.map((item) => (
            <A key={item.href} to={item.href} locale={locale}>
              {item.text}
            </A>
          ))}
        </nav>
        <div className="gx-right">
          <div className="gx-lang" role="group" aria-label={nav.langLabel}>
            <Link to="/glow" hrefLang="es" lang="es" aria-current={String(!en)}>
              ES
            </Link>
            <Link to="/en/glow" hrefLang="en" lang="en" aria-current={String(en)}>
              EN
            </Link>
          </div>
          <A className="gx-login" to="account" locale={locale}>
            {nav.account}
          </A>
          <div className="gx-navcta">
            <GlowButton to="signup" locale={locale} tabIndex={-1}>
              {nav.cta}
            </GlowButton>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="gx-hero" id="hero" aria-label={heroTitle}>
          <div className="gx-stage">
            <div className="gx-stage-video">
              <video
                key={heroVideo.src}
                className="gx-stage-vid"
                src={heroVideo.src}
                poster={heroVideo.poster}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                tabIndex={-1}
              />
              <div className="gx-stage-scrim" aria-hidden="true" />
              <div className="gx-head">
                <LetterBlock as="h1" className="gx-h1" id="hero-title" text={heroTitle} innerRef={h1Ref} />
                <div className="gx-hero-actions gx-fade" style={{ "--d": "0.85s" }}>
                  <GlowButton to="signup" locale={locale} large light>
                    {heroButtons[locale].quote}
                  </GlowButton>
                  <A className="gx-btn lg gx-btn-outline" to="contact" locale={locale}>
                    <span className="lbl">{heroButtons[locale].call}</span>
                  </A>
                </div>
              </div>
            </div>
            <div className="gx-stage-pitch">
              <p className="gx-lede">{hero.lede}</p>
              <ul className="gx-pitch-ticks">
                {hero.trust.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="gx-statement" id="statement">
          <div className="gx-pin">
            <p className="gx-stmt" ref={stmtRef}>
              <span className="gx-sr">{statementText}</span>
              <span ref={stmtBoxRef} aria-hidden="true" />
            </p>
          </div>
        </section>

        <section className="gx-split" id="split" ref={splitRef}>
          <div className="gx-l">
            <LetterBlock as="h2" className="gx-h2" text={panelTitle.replace("\n", " ")} innerRef={h2Ref} />
            <div className="gx-row" ref={rowRef}>
              <h3>{why.cards[0].title}</h3>
              <p>
                <b>{leadSentence}</b> {restSentences.join(" ")}
              </p>
            </div>
            {/* The price form: it sends the postcode and the product to the sign-up prototype (it only opens with preview=1). */}
            <form className="gx-quote" ref={quoteRef} action="/contratar" method="get">
              <input type="hidden" name="preview" value="1" />
              {en ? <input type="hidden" name="lang" value="en" /> : null}
              <h3>{quote.title}</h3>
              <div>
                <label htmlFor="gx-cp">{quote.postcode}</label>
                <input
                  id="gx-cp"
                  type="text"
                  name="cp"
                  inputMode="numeric"
                  pattern="[0-9]{5}"
                  maxLength={5}
                  autoComplete="postal-code"
                  placeholder="28013"
                  required
                />
              </div>
              <div>
                <span className="legend" id="gx-p">
                  {quote.legend}
                </span>
                <div className="gx-seg" role="radiogroup" aria-labelledby="gx-p">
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
              <button className="gx-btn light" type="submit">
                <span className="lbl">{quote.cta.replace(/\s*→\s*$/, "")}</span>
                <span className="dot">{chevron}</span>
              </button>
              <p className="gx-note">{quote.hint}</p>
            </form>
          </div>
          <div className="gx-r">
            <img ref={shipRef} className="gx-ship" src="/media/home-aerial.jpg" alt={altText[locale]} width="1000" height="1333" />
          </div>
        </section>
      </main>

      {/* Everything below the dark panel is the same content as on the other versions, on white. */}
      <div ref={restRef} className="vx-root gx-rest">
        <LowerSections copy={copy} locale={locale} />
        <SiteFooter copy={copy} locale={locale} logoSrc="/assets/logo-wordmark-dark.png" />
        <BrandChat copy={copy} contact={contact} contactHref="#contacto" />
      </div>
    </div>
  );
}
