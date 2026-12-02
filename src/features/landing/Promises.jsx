import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { CheckIcon, Reveal, Section, cardSx, headingFont } from "./ui";

const iconProps = { width: 26, height: 26, viewBox: "0 0 32 32", fill: "none", "aria-hidden": "true" };
const stroke = { stroke: "#9ff0ec", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };

const icons = [
  // Menos factura: a receipt
  <svg key="bill" {...iconProps}>
    <path d="M8 4.5h16v23l-3-2-2.5 2-2.5-2-2.5 2-2.5-2-3 2v-23Z" {...stroke} />
    <path d="M12 11h8M12 15.5h8M12 20h4" {...stroke} />
  </svg>,
  // Más control: sliders
  <svg key="control" {...iconProps}>
    <path d="M6 9h20M6 16h20M6 23h20" {...stroke} />
    <circle cx="12" cy="9" r="2.6" fill="#15111e" {...stroke} />
    <circle cx="21" cy="16" r="2.6" fill="#15111e" {...stroke} />
    <circle cx="14" cy="23" r="2.6" fill="#15111e" {...stroke} />
  </svg>,
  // Cero líos: a calm check
  <svg key="calm" {...iconProps}>
    <circle cx="16" cy="16" r="11" {...stroke} />
    <path d="m11 16.5 3.6 3.6L21.5 12" {...stroke} />
  </svg>,
];

/** "Our promises": the three hero stats, each as a glass card with two proof points. */
export function Promises({ copy }) {
  const c = copy.promises;
  return (
    <Section id="promesas" title={c.title} lead={c.lead}>
      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" },
          gap: { xs: "16px", md: "22px" },
        }}
      >
        {c.items.map((item, index) => (
          <Reveal key={item.title} component="li" delay={index * 110} sx={{ display: "flex" }}>
            <Box sx={{ ...cardSx, width: "100%", display: "flex", flexDirection: "column", gap: "18px" }}>
              <Box
                aria-hidden="true"
                sx={{
                  width: 48,
                  height: 48,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "14px",
                  bgcolor: "rgba(159, 240, 236, 0.06)",
                  border: "1px solid rgba(189, 247, 238, 0.28)",
                }}
              >
                {icons[index]}
              </Box>
              <Typography
                component="h3"
                sx={{
                  m: 0,
                  fontFamily: headingFont,
                  fontWeight: 380,
                  fontSize: "clamp(1.75rem, 1.3rem + 1.2vw, 2.25rem)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.04em",
                }}
              >
                {item.title}
              </Typography>
              <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                {item.points.map((point) => (
                  <Box component="li" key={point} sx={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <Box sx={{ mt: "2px" }}>
                      <CheckIcon />
                    </Box>
                    <Typography sx={{ m: 0, color: "#e6e5e8", fontSize: 16, lineHeight: 1.45 }}>{point}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Reveal>
        ))}
      </Box>
    </Section>
  );
}
