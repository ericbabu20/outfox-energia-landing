import { useRef } from "react";
import { ph } from "../../lib/dev";
import { QuickQuote } from "../landing/QuickQuote";
import { TrustBadges } from "../landing/TrustBadges";
import "./hero.css";
import { useHeroScene } from "./useHeroScene";

const scene = (name) => `/media/scene/${name}.webp`;

/**
 * The home page hero: a house in a blurred sky that sinks into fog, swaps between morning and night, and floats back up.
 * `scopeRef` is the element that holds the CSS variables (see hero.css). Under the switch: one line of copy and the
 * postcode quick quote (`onCalculate` gets the checked postcode). `copy` is the headline (messages.js), `landing` the rest.
 */
export function Hero({ scopeRef, copy, landing, signupHref, onCalculate }) {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const morningRef = useRef(null);
  const nightRef = useRef(null);
  const { night, pick } = useHeroScene({ scopeRef, heroRef, canvasRef, morningRef, nightRef });
  const hero = landing.hero;

  return (
    <section ref={heroRef} className="ox-hero" aria-labelledby="hero-title">
      <div className="ox-layer ox-sky" aria-hidden="true">
        <img src={scene("sky-morning")} alt="" decoding="async" />
        <img className="ox-sky-n" src={scene("sky-night")} alt="" decoding="async" fetchPriority="high" />
      </div>

      {/* The moving layer: ground and shrubs (the lower part of the photo) with the house cut-out on top. */}
      <div className="ox-layer ox-home">
        <div ref={morningRef} className="ox-set">
          <div className="ox-layer ox-ground" aria-hidden="true">
            <img src={scene("ground-morning")} alt="" decoding="async" />
          </div>
          <img className="ox-cut" src={scene("house-morning")} alt={hero.morningAlt} decoding="async" />
        </div>
        <div ref={nightRef} className="ox-set is-on">
          <div className="ox-layer ox-ground" aria-hidden="true">
            <img src={scene("ground-night")} alt="" decoding="async" fetchPriority="high" />
          </div>
          <img className="ox-cut" src={scene("house-night")} alt={hero.nightAlt} decoding="async" fetchPriority="high" />
        </div>
      </div>

      <div className="ox-tilt" aria-hidden="true" />

      <img className="ox-fox" src="/media/fox-blink.webp" alt="" aria-hidden="true" width={512} height={768} />

      <canvas ref={canvasRef} id="ox-fog" aria-hidden="true" />

      <div className="ox-ui">
        <h1 className="ox-h1" id="hero-title">
          <span className="ox-l1">{copy.h1a}</span>
          <span className="ox-l2">{copy.h1b}</span>
        </h1>

        <div className="ox-dock">
          <div className="ox-toggle" role="group" aria-label={hero.toggleLabel}>
            <button id="ox-bm" type="button" aria-pressed={!night} onClick={() => pick(0)}>
              <b>{hero.morning.label}</b>
              <small>{hero.morning.sub}</small>
            </button>
            <button id="ox-bn" type="button" aria-pressed={night} onClick={() => pick(1)}>
              <b>{hero.night.label}</b>
              <small>{hero.night.sub}</small>
            </button>
          </div>
          <p className="ox-cap" {...ph("hero sub-headline: Marketing to confirm")}>
            {hero.subhead}
          </p>
          <QuickQuote landing={landing} signupHref={signupHref} onCalculate={onCalculate} />
        </div>
        <TrustBadges copy={landing} />
      </div>
    </section>
  );
}
