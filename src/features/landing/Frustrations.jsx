import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { radius, tk } from "../../styles/tokens";
import { Reveal, Section, headingFont, renderAccent, visuallyHidden } from "./ui";

/** "What you tell us": three customer frustrations in a hairline grid, and Outfox's reply on a navy band. */
export function Frustrations({ copy }) {
  const c = copy.frustrations;
  return (
    <Section id="lo-que-nos-contais" title={c.title} lead={c.lead}>
      <Box
        component="ul"
        aria-label={c.listLabel}
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" },
          borderTop: `1px solid ${tk.divider}`,
          borderBottom: `1px solid ${tk.divider}`,
        }}
      >
        {c.quotes.map((quote, index) => (
          <Reveal
            key={quote}
            component="li"
            delay={index * 90}
            sx={{
              p: { xs: "26px 0", md: "36px 32px 40px" },
              pl: { md: index === 0 ? 0 : "32px" },
              borderTop: { xs: index === 0 ? "none" : `1px solid ${tk.divider}`, md: "none" },
              borderLeft: { md: index === 0 ? "none" : `1px solid ${tk.divider}` },
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <Typography component="span" aria-hidden="true" sx={{ color: tk.textMuted, fontSize: 14, fontWeight: 500, letterSpacing: "0.04em" }}>
              {String(index + 1).padStart(2, "0")}
            </Typography>
            <Box component="blockquote" sx={{ m: 0 }}>
              <Typography
                sx={{
                  m: 0,
                  fontFamily: headingFont,
                  fontWeight: 400,
                  fontSize: "clamp(1.4rem, 1.1rem + 1vw, 1.95rem)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.035em",
                  color: tk.textHeading,
                }}
              >
                &ldquo;{quote}&rdquo;
              </Typography>
            </Box>
          </Reveal>
        ))}
      </Box>

      <Reveal delay={120} sx={{ mt: { xs: "24px", md: "32px" } }}>
        <Box
          sx={{
            borderRadius: radius.card,
            bgcolor: tk.panelBg,
            color: tk.panelText,
            p: { xs: "28px 24px", md: "36px 44px" },
          }}
        >
          <Box component="span" sx={visuallyHidden}>
            {c.replyFrom}:{" "}
          </Box>
          <Typography
            sx={{
              m: 0,
              fontFamily: headingFont,
              fontWeight: 400,
              fontSize: "clamp(1.5rem, 1.1rem + 1.6vw, 2.5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.035em",
              color: "inherit",
            }}
          >
            {renderAccent(c.reply, tk.panelAccent)}
          </Typography>
        </Box>
      </Reveal>
    </Section>
  );
}
