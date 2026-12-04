import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ph } from "../../lib/dev";
import { fmt } from "../../lib/format";
import { CheckIcon, Reveal, Section, headingFont, visuallyHidden } from "./ui";
import { tk } from "../../styles/tokens";

/** "How it works": three steps, then the two things people worry about. */
export function HowItWorks({ copy }) {
  const c = copy.how;
  return (
    <Section id="como-funciona" title={c.title} lead={c.lead}>
      <Box
        component="ol"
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
        {c.steps.map((step, index) => (
          <Reveal
            key={step.title}
            component="li"
            delay={index * 110}
            sx={{
              p: { xs: "26px 0", md: "36px 32px 40px" },
              pl: { md: index === 0 ? 0 : "32px" },
              borderTop: { xs: index === 0 ? "none" : `1px solid ${tk.divider}`, md: "none" },
              borderLeft: { md: index === 0 ? "none" : `1px solid ${tk.divider}` },
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <Typography component="span" aria-hidden="true" sx={{ fontFamily: headingFont, fontWeight: 400, fontSize: "clamp(2.5rem, 2rem + 2vw, 3.5rem)", lineHeight: 1, letterSpacing: "-0.035em", color: tk.accentHeading }}>
              {String(index + 1).padStart(2, "0")}
            </Typography>
            <Typography component="span" sx={visuallyHidden}>
              {fmt(c.stepLabel, { n: index + 1 })}
            </Typography>
            <Typography component="h3" sx={{ m: 0, fontFamily: headingFont, fontWeight: 400, fontSize: "clamp(1.4rem, 1.2rem + 0.8vw, 1.8rem)", lineHeight: 1.12, letterSpacing: "-0.035em", color: tk.textHeading }}>
              {step.title}
            </Typography>
            <Typography sx={{ m: 0, color: tk.textMuted, fontSize: 16, lineHeight: 1.5 }}>{step.text}</Typography>
          </Reveal>
        ))}
      </Box>

      <Reveal sx={{ mt: { xs: "24px", md: "32px" } }}>
        <Box
          component="ul"
          aria-label={c.assurancesLabel}
          sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexWrap: "wrap", gap: "12px" }}
        >
          {c.assurances.map((text) => (
            <Box
              component="li"
              key={text}
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                minHeight: 48,
                px: "20px",
                borderRadius: 999,
                bgcolor: tk.accentFill,
                border: `1px solid ${tk.accentBorder}`,
              }}
            >
              <CheckIcon />
              <Typography sx={{ m: 0, fontSize: 16, fontWeight: 500 }}>{text}</Typography>
            </Box>
          ))}
        </Box>
        <Box sx={{ mt: "16px", display: "flex", alignItems: "flex-start", gap: "10px", maxWidth: "46em" }}>
          <Box sx={{ mt: "2px" }}>
            <CheckIcon />
          </Box>
          <Typography {...ph("sign-up confirmation promise: Legal / Operations to confirm")} sx={{ m: 0, color: tk.textSoft, fontSize: 16, lineHeight: 1.5 }}>
            {c.confirmation}
          </Typography>
        </Box>
      </Reveal>
    </Section>
  );
}
