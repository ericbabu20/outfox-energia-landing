import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { radius, tk } from "../../styles/tokens";

const ease = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Same width and side padding as the hero frame, so everything lines up with the header. */
export const sectionWidth = {
  width: "min(1180px, 100%)",
  mx: "auto",
  px: "clamp(20px, 4vw, 48px)",
  boxSizing: "border-box",
};

/** A card: white with a hairline and a soft shadow (light) or a faint glass (dark). All values come from the tokens. */
export const cardSx = {
  bgcolor: tk.surface,
  border: `1px solid ${tk.surfaceBorder}`,
  backdropFilter: tk.surfaceBlur,
  boxShadow: tk.surfaceShadow,
  borderRadius: radius.card,
  color: tk.text,
  p: { xs: "20px", sm: "26px" },
  boxSizing: "border-box",
  minWidth: 0,
};

/**
 * Wraps every section below the hero. It has no background of its own: the statement lets the bowl glow show through,
 * and every other section paints its own surface.
 */
export const sheetSx = {
  position: "relative",
  zIndex: 1,
  color: tk.text,
};

export const visuallyHidden = {
  position: "absolute",
  width: "1px",
  height: "1px",
  m: "-1px",
  p: 0,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
};

export const headingFont = '"Inter Tight Variable", "Inter Tight", system-ui, sans-serif';

export const focusRing = { outline: `2px solid ${tk.focus}`, outlineOffset: 3 };

const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M4.5 2.5 8 6l-3.5 3.5' fill='none' stroke='%230b1d3a' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")";

/**
 * The call-to-action detail: a small glowing cyan dot after the label that, on hover (or keyboard focus), grows into a
 * cyan circle holding a navy chevron. The circle keeps a fixed box, so the button never changes size.
 * Spread it into any button: it needs `display: inline-flex` (MUI buttons already have it).
 */
export const dotArrowSx = {
  "&::after": {
    content: '""',
    flex: "none",
    width: 32,
    height: 32,
    margin: "-4px -12px -4px 10px",
    borderRadius: "50%",
    background: `${chevron} center / 0 0 no-repeat, radial-gradient(circle closest-side, ${tk.dot} 99%, transparent 100%) center / 10px 10px no-repeat`,
    filter: "drop-shadow(0 0 5px rgba(47, 224, 208, 0.75))",
    transition: "background-size 450ms cubic-bezier(0.22, 0.7, 0.2, 1), filter 450ms ease",
  },
  "&:hover::after, &:focus-visible::after": {
    backgroundSize: "12px 12px, 32px 32px",
    filter: "none",
  },
  "@media (prefers-reduced-motion: reduce)": { "&::after": { transition: "none" } },
};

/** Solid navy pill with the dot-to-arrow detail: the primary button. */
export const primaryPillSx = {
  color: tk.primaryText,
  background: tk.primaryBg,
  border: `1px solid ${tk.primaryBorder}`,
  boxShadow: tk.primaryShadow,
  borderRadius: radius.pill,
  fontWeight: 500,
  letterSpacing: "-0.01em",
  transition: "box-shadow 200ms ease, background 200ms ease",
  "&:hover": { background: tk.primaryBgHover, boxShadow: tk.primaryShadowHover },
  "&:active": { background: tk.primaryBgPressed },
  "&:focus-visible": focusRing,
  ...dotArrowSx,
};

/** Navy outline pill: the secondary button. */
export const outlinePillSx = {
  color: tk.outlineText,
  bgcolor: "transparent",
  border: `1.5px solid ${tk.outlineBorder}`,
  borderRadius: radius.pill,
  fontWeight: 500,
  transition: "background-color 200ms ease",
  "&:hover": { bgcolor: tk.outlineHoverBg },
  "&:focus-visible": focusRing,
};

/** A button that does nothing yet ("Próximamente"). Looks quiet, never like a live button. */
export const disabledPillSx = {
  cursor: "default",
  color: tk.disabledText,
  bgcolor: tk.disabledBg,
  border: `1px solid ${tk.disabledBorder}`,
  borderRadius: radius.pill,
  fontWeight: 500,
  "&:hover": { bgcolor: tk.disabledBg },
  "&:focus-visible": focusRing,
};

/** The selected segment of a switch (usage level, tabs). */
export const selectedSegmentSx = {
  color: tk.primaryText,
  background: tk.primaryBg,
  boxShadow: tk.primaryShadow,
  "&:hover": { background: tk.primaryBgHover },
};

/**
 * Fades its children in once, when they scroll into view.
 * Shows them straight away when the visitor prefers reduced motion.
 */
export function Reveal({ children, delay = 0, sx, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(
    () => typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (shown || !ref.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <Box
      ref={ref}
      sx={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(18px)",
        transition: shown ? `opacity 700ms ${ease} ${delay}ms, transform 700ms ${ease} ${delay}ms` : "none",
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
}

export function CheckIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{ flex: "none", display: "block" }}>
      <circle cx="10" cy="10" r="9" strokeWidth="1.2" style={{ fill: "var(--ox-accent-fill)", stroke: "var(--ox-icon-stroke)" }} />
      <path d="m6 10.3 2.7 2.7L14 7.5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ox-icon-tick)" }} />
    </svg>
  );
}

/**
 * Writes a heading with the highlighted words in the accent colour. Words between *stars* are highlighted:
 * "Tu factura, *explicada*". Line breaks (\n) are kept.
 */
export function renderAccent(text, color = tk.accentHeading) {
  if (typeof text !== "string") return text;
  return text.split("\n").flatMap((line, lineIndex, lines) => [
    ...line.split("*").map((part, index) =>
      index % 2 === 1 ? (
        <Box component="span" key={`${lineIndex}-${index}`} sx={{ color }}>
          {part}
        </Box>
      ) : (
        part
      ),
    ),
    ...(lineIndex < lines.length - 1 ? [<br key={`br-${lineIndex}`} />] : []),
  ]);
}

/**
 * The big circular "O" of the outfox brand, drawn as a soft ring behind a section.
 * Decoration only: hidden from screen readers. `side` is the edge it hangs off.
 */
export function BrandRings({ side = "right", size = 520 }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        top: "50%",
        [side]: `${-size * 0.42}px`,
        width: size,
        height: size,
        mt: `${-size / 2}px`,
        borderRadius: "50%",
        border: `${Math.round(size * 0.11)}px solid ${tk.ring}`,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/**
 * A page section: heading + optional lead, then the content.
 * `id` is the anchor used by the header links.
 * `tone="alt"`: the alternate background (white on the light theme). `rings`: draw the brand "O" on that side.
 */
export function Section({ id, title, lead, children, sx, tone = "default", headingId, titleProps }) {
  const titleId = headingId ?? `${id}-title`;
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={titleId}
      sx={{
        position: "relative",
        overflow: "clip",
        scrollMarginTop: "76px",
        py: { xs: "56px", md: "88px" },
        bgcolor: tone === "alt" ? tk.sectionAltBg : tk.sheetBg,
        borderTop: `1px solid ${tk.divider}`,
        ...sx,
      }}
    >
      <Box sx={{ ...sectionWidth, position: "relative", zIndex: 1 }}>
        <Reveal sx={{ mb: { xs: "28px", md: "44px" } }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: { xs: "14px", md: "20px" } }}>
            <Box sx={{ minWidth: 0 }}>
              <Typography
                component="h2"
                id={titleId}
                {...titleProps}
                sx={{
                  m: 0,
                  "&:focus": { outline: "none" },
                  color: tk.textHeading,
                  fontFamily: headingFont,
                  fontWeight: 400,
                  fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3.6rem)",
                  lineHeight: 1.03,
                  letterSpacing: "-0.035em",
                  textWrap: "balance",
                }}
              >
                {renderAccent(title)}
              </Typography>
              {lead && (
                <Typography sx={{ m: "8px 0 0", color: tk.textMuted, fontSize: { xs: 16, md: 18 }, lineHeight: 1.45, maxWidth: "40em" }}>
                  {lead}
                </Typography>
              )}
            </Box>
          </Box>
        </Reveal>
        {children}
      </Box>
    </Box>
  );
}
