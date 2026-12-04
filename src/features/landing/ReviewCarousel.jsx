import { useCallback, useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { reviews, reviewsAreSamples } from "../../config/reviews";
import { ph } from "../../lib/dev";
import { fmt, formatDate } from "../../lib/format";
import { radius, tk } from "../../styles/tokens";
import { Reveal, Section, cardSx, focusRing, headingFont } from "./ui";

function Stars({ count, label }) {
  return (
    <Box role="img" aria-label={label} sx={{ display: "inline-flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style={{ display: "block" }}>
          <path
            d="m10 1.8 2.5 5.3 5.8.8-4.2 4.1 1 5.8L10 15.1l-5.1 2.7 1-5.8L1.7 7.9l5.8-.8L10 1.8Z"
            fill={n <= count ? "#ffd166" : "none"}
            stroke="#ffd166"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </Box>
  );
}

function Arrow({ direction }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d={direction === "prev" ? "m13.5 5.5-5.5 5.5 5.5 5.5" : "m8.5 5.5 5.5 5.5-5.5 5.5"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const arrowSx = {
  width: 48,
  height: 48,
  color: tk.outlineText,
  border: `1.5px solid ${tk.outlineBorder}`,
  "&:hover": { bgcolor: tk.outlineHoverBg },
  "&.Mui-disabled": { opacity: 0.4, color: tk.outlineText },
  "&:focus-visible": focusRing,
};

/** The Uswitch award. PLACEHOLDER: confirm Outfox may use it in Spain. */
function AwardBadge({ c }) {
  return (
    <Box
      {...ph("award badge: confirm usage rights in Spain (Uswitch Energy Awards 2026)")}
      sx={{ ...cardSx, mt: { xs: "20px", md: "28px" }, display: "flex", alignItems: "center", gap: "16px", maxWidth: 760 }}
    >
      <Box
        aria-hidden="true"
        sx={{ flex: "none", width: 52, height: 52, display: "grid", placeItems: "center", borderRadius: "50%", color: tk.accentLilac, bgcolor: tk.chipBg, border: `1px solid ${tk.chipBorder}` }}
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <path d="M10 5h12v7a6 6 0 0 1-12 0V5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M10 8H5.5a3 3 0 0 0 3 5H10M22 8h4.5a3 3 0 0 1-3 5H22M16 18v5M11 27h10M13 23h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography sx={{ m: 0, color: tk.accentLilac, fontSize: 14, fontWeight: 500 }}>{c.awardLabel}</Typography>
        <Typography sx={{ m: "2px 0 0", fontSize: 16, lineHeight: 1.4, fontWeight: 500 }}>{c.award}</Typography>
      </Box>
    </Box>
  );
}

/**
 * Social proof (adapted from the UK Trustpilot carousel): purple review cards with stars, name and date.
 * Moves only when the visitor presses an arrow or scrolls: NEVER by itself. Each review is a list item and appears
 * once (no cloned slides), so a screen reader hears every review exactly once and there are no duplicate headings.
 */
export function ReviewCarousel({ copy, locale }) {
  const c = copy.reviews;
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdge({
      start: track.scrollLeft <= 2,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 2,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const step = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const gap = 20;
    const distance = (card ? card.getBoundingClientRect().width : track.clientWidth) + gap;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * distance, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <Section
      id="opiniones"
      title={c.title}
      lead={c.lead}
      tone="alt"
      titleProps={ph("section title: Marketing to confirm (suggested: UK customers)")}
    >
      <Reveal>
        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: "10px", mb: "16px" }}>
          <IconButton type="button" aria-label={c.prev} disabled={edge.start} onClick={() => step(-1)} sx={arrowSx}>
            <Arrow direction="prev" />
          </IconButton>
          <IconButton type="button" aria-label={c.next} disabled={edge.end} onClick={() => step(1)} sx={arrowSx}>
            <Arrow direction="next" />
          </IconButton>
        </Box>
        <Box
          ref={trackRef}
          component="ul"
          tabIndex={0}
          aria-label={c.listLabel}
          onScroll={measure}
          sx={{
            listStyle: "none",
            m: 0,
            p: "4px 2px 12px",
            display: "flex",
            gap: "20px",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "thin",
            "&:focus-visible": focusRing,
          }}
        >
          {reviews.map((review, index) => (
            <Box
              component="li"
              key={review.id}
              sx={{
                flex: "0 0 auto",
                width: { xs: "min(86%, 340px)", sm: "min(46%, 360px)", md: "min(31%, 360px)" },
                scrollSnapAlign: "start",
                display: "flex",
              }}
            >
              <Box
                component="figure"
                aria-label={fmt(c.position, { n: index + 1, total: reviews.length })}
                sx={{
                  m: 0,
                  width: "100%",
                  boxSizing: "border-box",
                  p: { xs: "22px", sm: "26px" },
                  borderRadius: radius.card,
                  background: tk.panelBg,
                  color: tk.panelText,
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  boxShadow: "0 14px 36px -18px rgba(11, 29, 58, 0.5)",
                }}
              >
                <Stars count={review.stars} label={fmt(c.starsLabel, { n: review.stars })} />
                <Box component="blockquote" sx={{ m: 0, flex: 1 }}>
                  <Typography sx={{ m: 0, color: "inherit", fontFamily: headingFont, fontWeight: 400, fontSize: 19, lineHeight: 1.4, letterSpacing: "-0.02em" }}>
                    &ldquo;{review.text[locale]}&rdquo;
                  </Typography>
                </Box>
                <Box component="figcaption" sx={{ display: "grid", gap: "2px", color: tk.panelMuted, fontSize: 14, lineHeight: 1.4 }}>
                  <Box component="span" sx={{ fontWeight: 600, color: tk.panelText }}>
                    {review.name} · {review.place}
                  </Box>
                  <Box component="time" dateTime={review.date}>
                    {formatDate(review.date, locale)}
                  </Box>
                  {reviewsAreSamples && (
                    <Box component="span" {...ph("sample review: replace with a real Trustpilot review (src/config/reviews.js)")} sx={{ mt: "4px", justifySelf: "start", px: "10px", py: "2px", borderRadius: radius.pill, bgcolor: "rgba(255, 255, 255, 0.16)", fontSize: 13, fontWeight: 600, color: tk.panelText }}>
                      {c.illustrative}
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Reveal>
      <AwardBadge c={c} />
    </Section>
  );
}
