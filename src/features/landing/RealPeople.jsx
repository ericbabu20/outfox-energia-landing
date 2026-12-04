import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ph } from "../../lib/dev";
import { tk } from "../../styles/tokens";
import { ContactEmail, ContactPhone, contactTextSx } from "./ContactValue";
import { CheckIcon, Reveal, Section, cardSx, headingFont } from "./ui";

const tileTitle = { m: "0 0 6px", color: tk.accentText, fontSize: 14, fontWeight: 500 };
const tileText = contactTextSx;

/** "Real people": how to reach us, how to complain, and the warning about fake calls. */
export function RealPeople({ copy, locale }) {
  const c = copy.people;
  return (
    <Section id="ayuda" title={c.title} lead={c.lead}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
          gap: { xs: "16px", md: "22px" },
          alignItems: "stretch",
        }}
      >
        <Reveal sx={{ display: "flex" }}>
          <Box
            sx={{
              ...cardSx,
              width: "100%",
              display: "grid",
              gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" },
              gap: "22px 24px",
              alignContent: "start",
            }}
          >
            <Box>
              <Typography component="h3" sx={tileTitle}>
                {c.hoursTitle}
              </Typography>
              <Typography {...ph("support hours: Operations to confirm (suggested L–V 9:00–20:00)")} sx={tileText}>{c.hours}</Typography>
            </Box>
            <Box>
              <Typography component="h3" sx={tileTitle}>
                {c.languagesTitle}
              </Typography>
              <Typography sx={tileText}>{c.languages}</Typography>
            </Box>
            <Box>
              <Typography component="h3" sx={tileTitle}>
                {c.emailTitle}
              </Typography>
              <ContactEmail locale={locale} />
            </Box>
            <Box>
              <Typography component="h3" sx={tileTitle}>
                {c.phoneTitle}
              </Typography>
              <ContactPhone locale={locale} />
            </Box>
            <Box sx={{ gridColumn: "1 / -1", display: "flex", alignItems: "flex-start", gap: "10px", pt: "16px", borderTop: `1px solid ${tk.divider}` }}>
              <Box sx={{ mt: "2px" }}>
                <CheckIcon />
              </Box>
              <Typography {...ph("support promise (24 h): Operations to confirm")} sx={{ ...tileText, fontWeight: 500 }}>
                {c.supportPromise}
              </Typography>
            </Box>
          </Box>
        </Reveal>

        <Reveal delay={110} sx={{ display: "flex" }}>
          <Box sx={{ ...cardSx, width: "100%" }}>
            <Typography
              component="h3"
              sx={{ m: "0 0 14px", fontFamily: headingFont, fontWeight: 400, fontSize: "clamp(1.5rem, 1.25rem + 0.8vw, 1.875rem)", letterSpacing: "-0.035em", lineHeight: 1.12 }}
            >
              {c.complaintsTitle}
            </Typography>
            <Box component="ol" sx={{ m: 0, pl: "22px", display: "grid", gap: "10px", color: tk.textSoft, fontSize: 16, lineHeight: 1.5 }}>
              {c.complaints.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </Box>
          </Box>
        </Reveal>
      </Box>

      <Reveal sx={{ mt: { xs: "16px", md: "22px" } }}>
        <Box
          role="note"
          sx={{
            ...cardSx,
            display: "flex",
            gap: "16px",
            alignItems: "flex-start",
            bgcolor: tk.noteBg,
            border: `1px solid ${tk.noteBorder}`,
          }}
        >
          <Box
            aria-hidden="true"
            sx={{ flex: "none", width: 44, height: 44, display: "grid", placeItems: "center", borderRadius: "14px", bgcolor: tk.chipBg, border: `1px solid ${tk.chipBorder}` }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 3.5 21 19.5H3L12 3.5Z" stroke="var(--ox-accent-lilac)" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M12 10v4.2M12 16.8v.2" stroke="var(--ox-accent-lilac)" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography component="h3" sx={{ m: "0 0 6px", color: tk.accentLilac, fontSize: 14, fontWeight: 500 }}>
              {c.scamTitle}
            </Typography>
            <Typography sx={{ m: 0, fontFamily: headingFont, fontWeight: 500, fontSize: "clamp(1.2rem, 1rem + 0.9vw, 1.6rem)", lineHeight: 1.25, letterSpacing: "-0.025em" }}>
              {c.scam}
            </Typography>
          </Box>
        </Box>
      </Reveal>
    </Section>
  );
}
