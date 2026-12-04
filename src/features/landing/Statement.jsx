import { useEffect, useMemo, useRef } from "react";
import Box from "@mui/material/Box";
import { ph } from "../../lib/dev";
import { revealColours } from "../../styles/tokens";
import { useThemeMode } from "../../styles/ThemeMode";
import { RevealText } from "./RevealText";
import { clamp01, heroQ, onScrollFrame, prefersReducedMotion } from "./scrollModel";

/**
 * The big statement. The hero scrolls away, the glow behind floods the screen, and four centred lines rise from below,
 * pin in the middle and appear letter by letter as you scroll. With "reduce motion" the text is simply shown, not pinned.
 */
export function Statement({ copy }) {
  const c = copy.statement;
  const { mode } = useThemeMode();
  const textRef = useRef(null);
  const revealRef = useRef(null);
  const palette = useMemo(() => revealColours[mode], [mode]);

  useEffect(() => {
    const reveal = revealRef.current;
    const text = textRef.current;
    if (!reveal || !text) return undefined;
    if (prefersReducedMotion()) {
      reveal.paint(1);
      return undefined;
    }
    return onScrollFrame(() => {
      const q = heroQ();
      const rise = clamp01((q - 0.69) / 0.74);
      text.style.transform = `translateY(${0.205 * (1 - rise) ** 2 * window.innerHeight}px)`;
      reveal.paint(clamp01((q - 0.56) / 2.03));
    });
  }, [palette]);

  return (
    <Box
      component="section"
      id="statement"
      aria-label={c.label}
      {...ph("statement copy: Marketing to confirm")}
      sx={{
        position: "relative",
        height: "306vh",
        mt: "-31vh",
        pointerEvents: "none",
        "@media (prefers-reduced-motion: reduce)": { height: "auto", minHeight: "78vh", mt: 0, display: "grid", alignItems: "center" },
      }}
    >
      <Box
        sx={{
          position: "sticky",
          top: 0,
          height: "100vh",
          "@media (prefers-reduced-motion: reduce)": { position: "static", height: "auto", py: "12vh" },
        }}
      >
        <Box
          ref={textRef}
          sx={{
            position: "absolute",
            top: "41.5vh",
            left: 0,
            right: 0,
            willChange: "transform",
            "@media (prefers-reduced-motion: reduce)": { position: "static", willChange: "auto" },
          }}
        >
          <RevealText
            ref={revealRef}
            text={c.text}
            palette={palette}
            spread={0.16}
            breakClass="ox-statement-br"
            className="ox-statement-text"
          />
        </Box>
      </Box>
    </Box>
  );
}
