import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Reveal, Section, cardSx, headingFont } from "./ui";

function Chevron() {
  return (
    <svg className="faq-chevron" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="m5.5 8.5 5.5 5.5 5.5-5.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Frequently asked questions. Native <details>, so the keyboard and screen readers work without extra code. */
export function Faq({ copy }) {
  const c = copy.faq;
  return (
    <Section id="preguntas" title={c.title} lead={c.lead}>
      <Box sx={{ display: "grid", gap: "12px", maxWidth: 860 }}>
        {c.items.map((item, index) => (
          <Reveal key={item.q} delay={index * 50}>
            <Box
              component="details"
              sx={{
                ...cardSx,
                p: 0,
                "&[open]": { bgcolor: "rgba(255, 255, 255, 0.08)" },
                "&[open] .faq-chevron": { transform: "rotate(180deg)" },
                "& summary::-webkit-details-marker": { display: "none" },
              }}
            >
              <Box
                component="summary"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  minHeight: 56,
                  px: { xs: "18px", sm: "24px" },
                  py: "14px",
                  cursor: "pointer",
                  listStyle: "none",
                  borderRadius: "20px",
                  "&:focus-visible": { outline: "2px solid #fff", outlineOffset: -2 },
                  "& .faq-chevron": { flex: "none", transition: "transform 200ms ease" },
                }}
              >
                <Typography
                  component="h3"
                  sx={{ m: 0, fontFamily: headingFont, fontWeight: 400, fontSize: { xs: 17, sm: 20 }, lineHeight: 1.3, letterSpacing: "-0.02em" }}
                >
                  {item.q}
                </Typography>
                <Chevron />
              </Box>
              <Typography sx={{ m: 0, px: { xs: "18px", sm: "24px" }, pb: "20px", color: "#e6e5e8", fontSize: 16, lineHeight: 1.6 }}>
                {item.a}
              </Typography>
            </Box>
          </Reveal>
        ))}
      </Box>
    </Section>
  );
}
