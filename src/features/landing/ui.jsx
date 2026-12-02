import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { glassSx } from "../../theme";

const ease = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Same width and side padding as the hero frame, so everything lines up with the header. */
export const sectionWidth = {
  width: "min(1180px, 100%)",
  mx: "auto",
  px: "clamp(20px, 4vw, 48px)",
  boxSizing: "border-box",
};

/** A glass card, the same family as the hero card, a little more opaque so it reads on the dark panel. */
export const cardSx = {
  ...glassSx,
  bgcolor: "rgba(255, 255, 255, 0.05)",
  borderRadius: "20px",
  p: { xs: "20px", sm: "26px" },
  boxSizing: "border-box",
  minWidth: 0,
};

/** The dark panel that carries every section below the hero. */
export const sheetSx = {
  position: "relative",
  zIndex: 1,
  bgcolor: "rgba(14, 9, 24, 0.8)",
  borderTop: "1px solid rgba(255, 255, 255, 0.12)",
  color: "#fff",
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

export const headingFont = '"DM Sans", sans-serif';

export const focusRing = { outline: "2px solid #fff", outlineOffset: 3 };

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
      <circle cx="10" cy="10" r="9" fill="rgba(159, 240, 236, 0.1)" stroke="#9ff0ec" strokeWidth="1.2" />
      <path d="m6 10.3 2.7 2.7L14 7.5" stroke="#bdf7ee" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * A page section: heading + optional lead, then the content.
 * `id` is the anchor used by the header links.
 */
export function Section({ id, title, lead, children, sx }) {
  const titleId = `${id}-title`;
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={titleId}
      sx={{ scrollMarginTop: "76px", py: { xs: "56px", md: "88px" }, ...sx }}
    >
      <Box sx={sectionWidth}>
        <Reveal sx={{ mb: { xs: "28px", md: "44px" } }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: { xs: "14px", md: "20px" } }}>
            <Box sx={{ minWidth: 0 }}>
              <Typography
                component="h2"
                id={titleId}
                sx={{
                  m: 0,
                  fontFamily: headingFont,
                  fontWeight: 380,
                  fontSize: "clamp(2rem, 1.4rem + 2.2vw, 3.25rem)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.04em",
                  textWrap: "balance",
                }}
              >
                {title}
              </Typography>
              {lead && (
                <Typography sx={{ m: "8px 0 0", color: "#d3d3d7", fontSize: { xs: 16, md: 18 }, lineHeight: 1.45, maxWidth: "40em" }}>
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
