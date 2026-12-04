import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";
import { selfServiceItems } from "../../config/selfService";
import { ph } from "../../lib/dev";
import { signupPreviewHref } from "../../lib/routes";
import { radius, tk } from "../../styles/tokens";
import { Reveal, Section, cardSx, focusRing, headingFont } from "./ui";

const svgProps = { width: 28, height: 28, viewBox: "0 0 32 32", fill: "none", "aria-hidden": "true" };
const line = { stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };

const icons = {
  // Dar de alta: a house with a plus
  signup: (
    <svg {...svgProps}>
      <path d="M5 15 16 6l11 9" {...line} />
      <path d="M8 13v13h16V13" {...line} />
      <path d="M16 17v6M13 20h6" {...line} />
    </svg>
  ),
  // Cambiarme a Outfox: swap arrows
  switch: (
    <svg {...svgProps}>
      <path d="M6 12h17m0 0-4-4m4 4-4 4" {...line} />
      <path d="M26 21H9m0 0 4-4m-4 4 4 4" {...line} />
    </svg>
  ),
  // Enviar lectura: a meter dial
  reading: (
    <svg {...svgProps}>
      <circle cx="16" cy="16" r="10" {...line} />
      <path d="M16 16l5-5" {...line} />
      <path d="M9.5 20h13" {...line} />
    </svg>
  ),
  // Facturas: a page with lines
  invoices: (
    <svg {...svgProps}>
      <path d="M8 4.5h16v23l-3-2-2.5 2-2.5-2-2.5 2-2.5-2-3 2v-23Z" {...line} />
      <path d="M12 11h8M12 15.5h8M12 20h4" {...line} />
    </svg>
  ),
  // Cambiar titular: two people
  holder: (
    <svg {...svgProps}>
      <circle cx="12" cy="11" r="4" {...line} />
      <path d="M4.5 25c.8-4.2 4-6 7.5-6s6.7 1.8 7.5 6" {...line} />
      <path d="M21 8.5a3.6 3.6 0 0 1 0 7M24 19.5c2 .8 3.2 2.6 3.5 5" {...line} />
    </svg>
  ),
  // Reclamación: a speech bubble with a mark
  complaint: (
    <svg {...svgProps}>
      <path d="M6 7h20v14H15l-5 4v-4H6V7Z" {...line} />
      <path d="M16 11v4.5M16 18.2v.2" {...line} />
    </svg>
  ),
};

const cardLinkSx = {
  ...cardSx,
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  height: "100%",
  textDecoration: "none",
  color: tk.text,
};

/** "¿Qué necesitas hacer?": six icon cards. A card without a destination yet says "Próximamente" and does nothing. */
export function SelfServiceGrid({ copy, locale }) {
  const c = copy.selfService;
  return (
    <Section id="que-necesitas" title={c.title} lead={c.lead}>
      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))", md: "repeat(3, minmax(0, 1fr))" },
          gap: { xs: "14px", md: "20px" },
        }}
      >
        {selfServiceItems.map((item, index) => {
          const text = c.items.find((entry) => entry.id === item.id);
          const href = item.to === "signup" ? signupPreviewHref(locale) : item.href;
          const body = (
            <>
              <Box
                aria-hidden="true"
                sx={{ width: 52, height: 52, display: "grid", placeItems: "center", borderRadius: radius.control, color: tk.iconStroke, bgcolor: tk.accentFill, border: `1px solid ${tk.accentBorder}` }}
              >
                {icons[item.id]}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography component="h3" sx={{ m: 0, fontFamily: headingFont, fontWeight: 500, fontSize: 20, lineHeight: 1.25, letterSpacing: "-0.025em" }}>
                  {text.title}
                </Typography>
                <Typography sx={{ m: "6px 0 0", color: tk.textMuted, fontSize: 15, lineHeight: 1.45 }}>{text.text}</Typography>
              </Box>
              {!href && (
                <Box component="span" sx={{ mt: "auto", alignSelf: "flex-start", px: "10px", py: "2px", borderRadius: radius.pill, bgcolor: tk.chipBg, border: `1px solid ${tk.chipBorder}`, color: tk.chipText, fontSize: 13, fontWeight: 600 }}>
                  {c.soon}
                </Box>
              )}
            </>
          );
          return (
            <Reveal key={item.id} component="li" delay={index * 70}>
              {!href ? (
                <Box {...ph(`${item.id}: link to the customer portal page when it exists (src/config/selfService.js)`)} sx={{ ...cardLinkSx, opacity: 0.92 }}>
                  {body}
                </Box>
              ) : item.to === "signup" ? (
                <Box component={RouterLink} to={href} sx={{ ...cardLinkSx, "&:hover": { borderColor: tk.outlineBorder }, "&:focus-visible": focusRing }}>
                  {body}
                </Box>
              ) : (
                <Box component="a" href={href} sx={{ ...cardLinkSx, "&:hover": { borderColor: tk.outlineBorder }, "&:focus-visible": focusRing }}>
                  {body}
                </Box>
              )}
            </Reveal>
          );
        })}
      </Box>
    </Section>
  );
}
