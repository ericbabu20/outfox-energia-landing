import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { contact } from "../../config/contact";
import { legalMarker } from "../../config/legal";
import { Reveal, Section, cardSx, focusRing, headingFont } from "./ui";

const tileTitle = { m: "0 0 6px", color: "#bdf7ee", fontSize: 14, fontWeight: 500 };
const tileText = { m: 0, color: "#fff", fontSize: 16, lineHeight: 1.45 };

function ContactValue({ value, href, locale }) {
  const clean = value.trim();
  if (!clean) {
    // Placeholder until the real contact detail is filled in (src/config/contact.js).
    return <Typography sx={tileText}>{legalMarker(locale)}</Typography>;
  }
  return (
    <Link href={href} sx={{ ...tileText, color: "#fff", textDecorationColor: "rgba(255,255,255,0.6)", "&:focus-visible": focusRing }}>
      {clean}
    </Link>
  );
}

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
              <Typography sx={tileText}>{c.hours}</Typography>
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
              <ContactValue value={contact.email} href={`mailto:${contact.email.trim()}`} locale={locale} />
            </Box>
            <Box>
              <Typography component="h3" sx={tileTitle}>
                {c.phoneTitle}
              </Typography>
              <ContactValue value={contact.phone} href={`tel:${contact.phone.replace(/\s+/g, "")}`} locale={locale} />
            </Box>
          </Box>
        </Reveal>

        <Reveal delay={110} sx={{ display: "flex" }}>
          <Box sx={{ ...cardSx, width: "100%" }}>
            <Typography
              component="h3"
              sx={{ m: "0 0 14px", fontFamily: headingFont, fontWeight: 380, fontSize: "clamp(1.5rem, 1.25rem + 0.8vw, 1.875rem)", letterSpacing: "-0.035em", lineHeight: 1.12 }}
            >
              {c.complaintsTitle}
            </Typography>
            <Box component="ol" sx={{ m: 0, pl: "22px", display: "grid", gap: "10px", color: "#e6e5e8", fontSize: 16, lineHeight: 1.5 }}>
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
            bgcolor: "rgba(113, 0, 241, 0.26)",
            border: "1px solid rgba(192, 132, 252, 0.6)",
          }}
        >
          <Box
            aria-hidden="true"
            sx={{ flex: "none", width: 44, height: 44, display: "grid", placeItems: "center", borderRadius: "14px", bgcolor: "rgba(192, 132, 252, 0.2)", border: "1px solid rgba(192, 132, 252, 0.5)" }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 3.5 21 19.5H3L12 3.5Z" stroke="#e9d5ff" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M12 10v4.2M12 16.8v.2" stroke="#e9d5ff" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography component="h3" sx={{ m: "0 0 6px", color: "#e9d5ff", fontSize: 14, fontWeight: 500 }}>
              {c.scamTitle}
            </Typography>
            <Typography sx={{ m: 0, fontFamily: headingFont, fontWeight: 380, fontSize: "clamp(1.2rem, 1rem + 0.9vw, 1.6rem)", lineHeight: 1.25, letterSpacing: "-0.02em" }}>
              {c.scam}
            </Typography>
          </Box>
        </Box>
      </Reveal>
    </Section>
  );
}
