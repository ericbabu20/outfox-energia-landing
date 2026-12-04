import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { revealColours, space, tk } from "../../styles/tokens";
import { RevealText } from "./RevealText";
import { clamp01, onScrollFrame, prefersReducedMotion } from "./scrollModel";
import { headingFont } from "./ui";

const easing = "cubic-bezier(0.22, 0.7, 0.2, 1)";

/**
 * "Our promises" as a dark split panel. Left: guide lines, a headline that appears letter by letter as the panel scrolls
 * in, and three ruled rows (title + proof points) that fade up. Right: a full-height photo that slowly zooms out as the
 * panel arrives. Stacks into one column on phones. With "reduce motion" everything is simply shown.
 */
export function Promises({ copy }) {
  const c = copy.promises;
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const headline = headlineRef.current;
    if (!section || !headline) return undefined;
    if (prefersReducedMotion()) {
      headline.paint(1);
      section.dataset.shown = "true";
      return undefined;
    }
    return onScrollFrame(() => {
      const top = section.getBoundingClientRect().top / window.innerHeight;
      const progress = clamp01((0.8 - top) / 0.65);
      headline.paint(progress);
      section.dataset.shown = progress > 0.92 ? "true" : "false";
      if (image) image.style.transform = `scale(${1.08 - 0.08 * clamp01(1 - top)})`;
    });
  }, []);

  return (
    <Box
      component="section"
      id="promesas"
      aria-labelledby="promesas-title"
      ref={sectionRef}
      data-shown="false"
      sx={{
        position: "relative",
        zIndex: 2,
        scrollMarginTop: "0px",
        bgcolor: tk.panelBg,
        color: tk.panelText,
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "58.3% 41.7%" },
        gridTemplateRows: { xs: "auto 56vh", md: "auto" },
        minHeight: { md: "100vh" },
        overflow: "clip",
        "& .ox-split-row": {
          opacity: 0,
          transform: "translateY(14px)",
          transition: `opacity 900ms ${easing}, transform 900ms ${easing}`,
        },
        '&[data-shown="true"] .ox-split-row': { opacity: 1, transform: "none" },
        "@media (prefers-reduced-motion: reduce)": { "& .ox-split-row": { transition: "none" } },
      }}
    >
      <Box sx={{ position: "relative", pl: space.gutter, pb: { xs: "48px", md: "72px" }, minWidth: 0 }}>
        <Box aria-hidden="true" sx={{ position: "absolute", top: 0, bottom: 0, left: space.gutter, width: "1px", bgcolor: tk.panelLine }} />
        <RevealText
          ref={headlineRef}
          as="h2"
          id="promesas-title"
          text={c.title}
          palette={revealColours.panel}
          spread={0.35}
          sx={{
            margin: 0,
            fontFamily: headingFont,
            fontWeight: 400,
            fontSize: "clamp(32px, 3.15vw, 48px)",
            lineHeight: 1.08,
            letterSpacing: "-0.035em",
            color: tk.panelText,
          }}
          className="ox-split-title"
        />
        <Box component="ul" sx={{ listStyle: "none", m: { xs: "36px 0 0", md: "6.4vh 0 0" }, p: 0 }}>
          {c.items.map((item, index) => (
            <Box
              component="li"
              key={item.title}
              className="ox-split-row"
              style={{ transitionDelay: `${index * 120}ms` }}
              sx={{
                borderTop: `1px solid ${tk.panelLine}`,
                display: "grid",
                gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "minmax(0, 1fr) minmax(0, 1.05fr)" },
                gap: { xs: "10px", sm: "24px" },
                p: { xs: "22px 20px 22px 6vw", md: "3vh 6vw 3vh 6.2vw" },
              }}
            >
              <Typography component="h3" sx={{ m: 0, fontFamily: headingFont, fontWeight: 500, fontSize: "clamp(18px, 1.5vw, 22px)", lineHeight: 1.25, color: tk.panelText }}>
                {item.title}
              </Typography>
              <Box sx={{ display: "grid", gap: "8px", alignContent: "start" }}>
                {item.points.map((point) => (
                  <Typography key={point} sx={{ m: 0, color: tk.panelMuted, fontSize: "clamp(14px, 1.1vw, 16px)", lineHeight: 1.4 }}>
                    {point}
                  </Typography>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ position: "relative", overflow: "hidden", minHeight: { xs: 0, md: "100%" } }}>
        <Box
          component="img"
          ref={imageRef}
          src="/media/family-living-room.jpg"
          alt={c.imageAlt}
          loading="lazy"
          decoding="async"
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "52% 50%", transformOrigin: "50% 60%" }}
        />
      </Box>
    </Box>
  );
}
