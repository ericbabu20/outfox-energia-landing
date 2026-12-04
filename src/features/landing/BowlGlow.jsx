import { useEffect, useRef } from "react";
import { glowColours } from "../../styles/tokens";
import { useThemeMode } from "../../styles/ThemeMode";
import { clamp01, heroQ, prefersReducedMotion } from "./scrollModel";

const W = 96;
const H = 60;
/** Inflates the shape so its bottom is a wide round U instead of a point. */
const ROUND = 0.25;

/** Scroll table: at q screens scrolled, the depth (tip), half-width (half) and softness (soft) of the bowl. */
const keys = [0, 0.03, 0.08, 0.18, 0.4, 0.66, 0.87, 1.15, 1.43, 1.8];
const tips = [0.3, 0.45, 0.65, 0.8, 0.95, 1.05, 1.05, 1.1, 1.3, 2.4];
const halves = [0.34, 0.38, 0.38, 0.38, 0.38, 0.46, 0.66, 0.9, 1.6, 3.0];
const softs = [0.22, 0.26, 0.22, 0.22, 0.19, 0.16, 0.13, 0.1, 0.1, 0.1];

function lookup(table, q) {
  if (q <= keys[0]) return table[0];
  for (let i = 1; i < keys.length; i += 1) {
    if (q <= keys[i]) {
      const k = (q - keys[i - 1]) / (keys[i] - keys[i - 1]);
      return table[i - 1] + (table[i] - table[i - 1]) * k;
    }
  }
  return table[table.length - 1];
}

const hexToRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const smooth = (t) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};
const mixRgb = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** Distance from point (x, y) to the segment (ax, ay)-(bx, by). */
function segmentDistance(x, y, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const len = dx * dx + dy * dy;
  const t = len === 0 ? 0 : clamp01(((x - ax) * dx + (y - ay) * dy) / len);
  return Math.hypot(x - (ax + dx * t), y - (ay + dy * t));
}

/**
 * The soft, rounded, bowl-shaped sky glow behind the page. It is drawn every frame into a tiny 96 x 60 canvas that CSS
 * stretches over the whole window, so the browser's smooth upscaling makes it a perfectly soft gradient. As the page
 * scrolls the bowl deepens and widens until the screen is flooded. Only the statement (right under the hero) shows it:
 * the hero and every later section paint over it, so it is not drawn while nothing could be seen.
 */
export function BowlGlow() {
  const { mode } = useThemeMode();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const colours = glowColours[mode];
    const outside = hexToRgb(colours.outside);
    const rim = hexToRgb(colours.rim);
    const core = hexToRgb(colours.core);
    const image = context.createImageData(W, H);
    const calm = prefersReducedMotion();
    const current = { tip: lookup(tips, 0), half: lookup(halves, 0), soft: lookup(softs, 0) };
    let frame = 0;
    let stopped = false;

    const draw = (time, tipNow, halfNow, softNow) => {
      const aspect = window.innerWidth / window.innerHeight;
      const tip = tipNow + Math.sin(time * 0.00033 + 1.3) * 0.02;
      const half = halfNow + Math.sin(time * 0.0005) * 0.015;
      const soft = softNow;
      const points = [];
      for (let i = 0; i <= 48; i += 1) {
        const yy = -0.3 + ((tip + 0.3) * i) / 48;
        points.push([half * aspect * Math.max(0, 1 - yy / tip) ** 0.72, yy]);
      }
      for (let iy = 0; iy < H; iy += 1) {
        const py = (iy + 0.5) / H;
        for (let ix = 0; ix < W; ix += 1) {
          const px = Math.abs((ix + 0.5) / W - 0.5) * aspect;
          let d = Infinity;
          for (let s = 0; s < 48; s += 1) {
            const a = points[s];
            const b = points[s + 1];
            const value = segmentDistance(px, py, a[0], a[1], b[0], b[1]);
            if (value < d) d = value;
          }
          const inside = py < tip && px < half * aspect * Math.max(0, 1 - py / tip) ** 0.72;
          const sd = (inside ? -d : d) - ROUND;
          const g = 1 - smooth((sd + soft) / (2 * soft));
          const colour = g < 0.38 ? mixRgb(outside, rim, smooth(g / 0.38)) : mixRgb(rim, core, smooth((g - 0.38) / 0.62));
          const at = (iy * W + ix) * 4;
          image.data[at] = colour[0];
          image.data[at + 1] = colour[1];
          image.data[at + 2] = colour[2];
          image.data[at + 3] = 255;
        }
      }
      context.putImageData(image, 0, 0);
    };

    // With "reduce motion": the statement is plain text on a flooded screen. Draw that once.
    if (calm) {
      draw(0, lookup(tips, 9), lookup(halves, 9), lookup(softs, 9));
      return undefined;
    }

    const loop = (time) => {
      if (stopped) return;
      frame = window.requestAnimationFrame(loop);
      const hero = document.querySelector(".ox-hero, .hx-hero");
      const statement = document.getElementById("statement");
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
      const statementBottom = statement ? statement.getBoundingClientRect().bottom : window.innerHeight;
      const visible = heroBottom < window.innerHeight && statementBottom > -40;
      const q = Math.max(0, heroQ());
      const ease = 0.12;
      current.tip += (lookup(tips, q) - current.tip) * ease;
      current.half += (lookup(halves, q) - current.half) * ease;
      current.soft += (lookup(softs, q) - current.soft) * ease;
      if (visible) draw(time, current.tip, current.half, current.soft);
    };
    frame = window.requestAnimationFrame(loop);
    return () => {
      stopped = true;
      window.cancelAnimationFrame(frame);
    };
  }, [mode]);

  return (
    <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", background: glowColours[mode].outside }}>
      <canvas ref={canvasRef} width={W} height={H} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
    </div>
  );
}
