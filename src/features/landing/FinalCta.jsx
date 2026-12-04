import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { ph } from "../../lib/dev";
import { radius, tk } from "../../styles/tokens";
import { Reveal, dotArrowSx, focusRing, headingFont, renderAccent, sectionWidth } from "./ui";

/** Takes the visitor back to the postcode box in the hero. */
function goToQuote() {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("top")?.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  window.setTimeout(() => document.getElementById("ox-postcode")?.focus({ preventScroll: true }), calm ? 0 : 450);
}

/** Last call to action: a navy band, one headline, one white pill button with the cyan dot-to-arrow detail. */
export function FinalCta({ copy }) {
  const c = copy.finalCta;
  return (
    <Box component="section" aria-labelledby="final-cta-title" sx={{ position: "relative", bgcolor: tk.sheetBg, borderTop: `1px solid ${tk.divider}`, py: { xs: "48px", md: "72px" } }}>
      <Box sx={sectionWidth}>
        <Reveal
          sx={{
            borderRadius: radius.card,
            bgcolor: tk.panelBg,
            color: tk.panelText,
            p: { xs: "36px 24px", md: "56px 64px" },
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: "28px",
          }}
        >
          <Box sx={{ minWidth: 0 }} {...ph("final call to action copy: Marketing to confirm")}>
            <Typography component="h2" id="final-cta-title" sx={{ m: 0, color: "inherit", fontFamily: headingFont, fontWeight: 400, fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3.6rem)", lineHeight: 1.03, letterSpacing: "-0.035em", textWrap: "balance" }}>
              {renderAccent(c.title, tk.panelAccent)}
            </Typography>
            <Typography sx={{ m: "12px 0 0", color: tk.panelMuted, fontSize: { xs: 17, md: 19 } }}>{c.text}</Typography>
          </Box>
          <Button
            type="button"
            onClick={goToQuote}
            sx={{
              flex: "none",
              minHeight: 62,
              px: "30px",
              borderRadius: radius.pill,
              bgcolor: tk.panelButtonBg,
              color: tk.panelButtonText,
              fontSize: 17,
              fontWeight: 500,
              letterSpacing: "-0.01em",
              textTransform: "none",
              "&:hover": { bgcolor: "#e9eefb" },
              "&:focus-visible": { outline: "2px solid #ffffff", outlineOffset: 3 },
              ...dotArrowSx,
            }}
          >
            {c.button}
          </Button>
        </Reveal>
      </Box>
    </Box>
  );
}
