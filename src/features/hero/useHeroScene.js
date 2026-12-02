import { useCallback, useEffect, useRef, useState } from "react";
import { createFog } from "./fogShader";

/**
 * The morning / night switch. One clock (requestAnimationFrame) works out everything from the time since the click:
 *   0 .. SINK        the house sinks into the fog
 *   SINK             the house set is swapped (the fog fully covers the roof, so the swap is never seen)
 *   SINK .. +RISE    the house floats back up in the new light
 * and writes the result to CSS variables on `scopeRef` and to the fog shader. There are no CSS transitions on the scene.
 */
const SINK = 240; // ms
const RISE = 820; // ms
const DEPTH = 0.27; // how far the house sinks, as a share of the hero height

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * @param {{ scopeRef, heroRef, canvasRef, morningRef, nightRef }} refs
 * @returns {{ night: boolean, pick: (night: 0 | 1) => void }} `night` is the target the toggle should show as pressed.
 */
export function useHeroScene({ scopeRef, heroRef, canvasRef, morningRef, nightRef }) {
  const [night, setNight] = useState(true);
  const engine = useRef(null);

  useEffect(() => {
    const scope = scopeRef.current;
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!scope || !hero || !canvas) return undefined;

    const fog = createFog(canvas);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Without WebGL there is no fog to hide the swap, and with reduced motion nothing should move: change instantly.
    const calm = reduced || !fog;

    let k = 1; // 0 morning, 1 night
    let from = 1;
    let target = 1;
    let start = 0;
    let swapped = true;
    let animating = false;
    let queued = null;
    let raf = 0;

    const setVar = (name, value) => scope.style.setProperty(name, value);
    const showSet = (isNight) => {
      morningRef.current?.classList.toggle("is-on", !isNight);
      nightRef.current?.classList.toggle("is-on", !!isNight);
    };

    const fit = () => {
      if (!fog) return;
      const box = hero.getBoundingClientRect();
      if (box.width > 0 && box.height > 0) fog.resize(box.width, box.height);
    };

    const paint = (seconds, y, surge, dip, k2) => {
      setVar("--sink", `${(y * hero.clientHeight).toFixed(1)}px`);
      setVar("--k", k.toFixed(3));
      setVar("--k2", k2.toFixed(3));
      setVar("--dip", dip.toFixed(3));
      fog?.draw(seconds, surge, k);
    };

    const begin = (isNight, now) => {
      target = isNight;
      from = k;
      start = now;
      swapped = false;
      animating = true;
    };

    const frame = (now) => {
      let y = 0;
      let surge = 0;
      let dip = 0;
      let k2 = k;
      if (animating) {
        const d = Math.max(0, now - start);
        if (d < SINK) {
          const x = d / SINK;
          y = x * x * (3 - 2 * x) * DEPTH;
        } else {
          if (!swapped) {
            swapped = true;
            showSet(target);
          }
          y = Math.pow(1 - clamp((d - SINK) / RISE), 3.4) * DEPTH;
        }
        surge = smooth(0, SINK * 0.92, d) * (1 - smooth(SINK + 70, SINK + RISE * 0.92, d));
        dip = smooth(30, 190, d) * (1 - smooth(330, 720, d));
        k = from + (target - from) * smooth(120, 520, d);
        k2 = from + (target - from) * smooth(340, 760, d);
        if (d >= SINK + RISE) {
          animating = false;
          k = k2 = target;
          y = surge = dip = 0;
          if (queued !== null && queued !== target) {
            const next = queued;
            queued = null;
            begin(next, now);
          } else {
            queued = null;
          }
        }
      }
      paint(now / 1000, y, surge, dip, k2);
    };

    const loop = (now) => {
      frame(now);
      raf = requestAnimationFrame(loop);
    };
    const run = () => {
      if (!raf && !calm) raf = requestAnimationFrame(loop);
    };
    const halt = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    engine.current = {
      pick(isNight) {
        if (isNight === target && queued === null) return;
        if (calm) {
          target = isNight;
          k = isNight;
          showSet(isNight);
          paint(performance.now() / 1000, 0, 0, 0, k);
        } else if (animating) {
          queued = isNight;
        } else {
          begin(isNight, performance.now());
        }
      },
    };

    fit();
    paint(performance.now() / 1000, 0, 0, 0, k);
    run();

    // Do not spend the graphics card on a hero nobody can see.
    const watcher =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => (entry.isIntersecting ? run() : halt()));
    watcher?.observe(hero);

    const resizer = new ResizeObserver(() => {
      fit();
      if (calm) paint(performance.now() / 1000, 0, 0, 0, k);
    });
    resizer.observe(hero);

    return () => {
      engine.current = null;
      halt();
      watcher?.disconnect();
      resizer.disconnect();
      fog?.dispose();
    };
  }, [scopeRef, heroRef, canvasRef, morningRef, nightRef]);

  const pick = useCallback((isNight) => {
    setNight(!!isNight);
    engine.current?.pick(isNight);
  }, []);

  return { night, pick };
}

