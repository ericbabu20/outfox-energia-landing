import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { fmt } from "../../lib/format";
import { purpleEdge, purpleFill } from "../../theme";
import { CheckIcon, Reveal, Section, cardSx, headingFont } from "./ui";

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
          gap: { xs: "16px", md: "22px" },
        }}
      >
        {c.steps.map((step, index) => (
          <Reveal key={step.title} component="li" delay={index * 110} sx={{ display: "flex" }}>
            <Box sx={{ ...cardSx, width: "100%", display: "flex", flexDirection: "column", gap: "14px" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <Box
                  aria-hidden="true"
                  sx={{
                    width: 44,
                    height: 44,
                    flex: "none",
                    display: "grid",
                    placeItems: "center",
                    borderRadius: "50%",
                    background: purpleFill,
                    border: `1px solid ${purpleEdge}`,
                    boxShadow: "0 6px 16px -6px rgba(132, 69, 255, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.28)",
                    fontFamily: headingFont,
                    fontWeight: 500,
                    fontSize: 20,
                  }}
                >
                  {index + 1}
                </Box>
                <Typography sx={{ m: 0, color: "#bdf7ee", fontSize: 14, fontWeight: 500 }}>
                  {fmt(c.stepLabel, { n: index + 1 })}
                </Typography>
              </Box>
              <Typography
                component="h3"
                sx={{ m: 0, fontFamily: headingFont, fontWeight: 380, fontSize: "clamp(1.5rem, 1.25rem + 0.8vw, 1.875rem)", lineHeight: 1.12, letterSpacing: "-0.035em" }}
              >
                {step.title}
              </Typography>
              <Typography sx={{ m: 0, color: "#e6e5e8", fontSize: 16, lineHeight: 1.5 }}>{step.text}</Typography>
            </Box>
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
                bgcolor: "rgba(159, 240, 236, 0.08)",
                border: "1px solid rgba(189, 247, 238, 0.36)",
              }}
            >
              <CheckIcon />
              <Typography sx={{ m: 0, fontSize: 16, fontWeight: 500 }}>{text}</Typography>
            </Box>
          ))}
        </Box>
      </Reveal>
    </Section>
  );
}
