import { forwardRef, useImperativeHandle, useMemo, useRef } from "react";
import { clamp01 } from "./scrollModel";

const hidden = { position: "absolute", width: 1, height: 1, margin: -1, padding: 0, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: 0 };

/** Splits "Meet *Hal*, today\nline two" into words made of characters, with the *starred* ones flagged. */
function parse(text) {
  const tokens = [];
  let index = 0;
  let word = null;
  let highlighted = false;
  const flush = () => {
    if (word) tokens.push(word);
    word = null;
  };
  for (const ch of text) {
    if (ch === "*") {
      highlighted = !highlighted;
    } else if (ch === "\n") {
      flush();
      tokens.push({ type: "br" });
    } else if (ch === " ") {
      flush();
      tokens.push({ type: "space" });
    } else {
      word = word ?? { type: "word", chars: [] };
      word.chars.push({ ch, highlighted, index: index++ });
    }
  }
  flush();
  return { tokens, total: index };
}

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const rgb = (c) => `rgb(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])})`;

/**
 * Text that appears letter by letter as you scroll: each letter goes from invisible to blurred, then blue, then its
 * final colour. The parent calls `ref.current.paint(p)` with p from 0 to 1 (nothing re-renders while scrolling).
 * Screen readers read the whole sentence from a visually hidden copy; the single letters are hidden from them.
 *
 * `palette` = { ghost, mid, final, accent } as [r, g, b]. `spread` = how many letters are "in flight" at once.
 * `breakClass` is put on the line breaks, so a stylesheet can hide them on phones.
 */
export const RevealText = forwardRef(function RevealText({ text, as: Tag = "p", palette, spread = 0.16, breakClass, sx, ...rest }, ref) {
  const chars = useRef([]);
  const { tokens, total } = useMemo(() => parse(text), [text]);
  const plain = useMemo(() => text.replace(/\*/g, "").replace(/\n/g, " "), [text]);

  useImperativeHandle(
    ref,
    () => ({
      paint(p) {
        const { ghost, mid, final, accent } = palette;
        for (let i = 0; i < total; i += 1) {
          const el = chars.current[i];
          if (!el) continue;
          const t = clamp01((p * (1 + spread) - i / total) / spread);
          const end = el.dataset.hl === "1" ? accent : final;
          let opacity = 1;
          let color;
          let blur = 0;
          if (t <= 0) {
            opacity = 0;
            color = ghost;
            blur = 8;
          } else if (t < 0.35) {
            const k = t / 0.35;
            opacity = k;
            color = ghost;
            blur = 8 - 6.5 * k;
          } else if (t < 0.7) {
            const k = (t - 0.35) / 0.35;
            color = mix(ghost, mid, k);
            blur = 1.5 * (1 - k);
          } else {
            color = mix(mid, end, (t - 0.7) / 0.3);
          }
          el.style.opacity = String(opacity);
          el.style.color = rgb(color);
          el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
        }
      },
    }),
    [palette, spread, total],
  );

  return (
    <Tag style={{ ...sx }} {...rest}>
      <span style={hidden}>{plain}</span>
      <span aria-hidden="true">
        {tokens.map((token, i) => {
          if (token.type === "br") return [" ", <br key={i} className={breakClass} />];
          if (token.type === "space") return " ";
          return (
            <span key={i} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
              {token.chars.map((c) => (
                <span
                  key={c.index}
                  ref={(el) => {
                    chars.current[c.index] = el;
                  }}
                  data-hl={c.highlighted ? "1" : "0"}
                  style={{ opacity: 0 }}
                >
                  {c.ch}
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </Tag>
  );
});
