import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Reveal, Section, headingFont, visuallyHidden } from "./ui";

const bubbleText = {
  m: 0,
  fontFamily: headingFont,
  fontWeight: 380,
  fontSize: "clamp(1.1rem, 0.95rem + 0.8vw, 1.5rem)",
  lineHeight: 1.3,
  letterSpacing: "-0.02em",
};

function PersonIcon() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        flex: "none",
        width: 44,
        height: 44,
        borderRadius: "50%",
        display: "grid",
        placeItems: "center",
        bgcolor: "rgba(255, 255, 255, 0.08)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="9" r="3.6" stroke="#d3d3d7" strokeWidth="1.5" />
        <path d="M5 19.5c.8-3.4 3.6-5 7-5s6.2 1.6 7 5" stroke="#d3d3d7" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </Box>
  );
}

/** "What you tell us": three customer frustrations as chat bubbles, and the fox's reply. */
export function Frustrations({ copy }) {
  const c = copy.frustrations;
  return (
    <Section id="lo-que-nos-contais" title={c.title} lead={c.lead}>
      <Box
        component="ul"
        aria-label={c.listLabel}
        sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: { xs: "14px", md: "18px" } }}
      >
        {c.quotes.map((quote, index) => (
          <Reveal
            key={quote}
            component="li"
            delay={index * 90}
            sx={{
              display: "flex",
              alignItems: "flex-end",
              gap: "12px",
              maxWidth: { xs: "100%", md: "min(640px, 100%)" },
              // Staggered on wide screens so it reads like a conversation, one column on mobile.
              ml: { md: index === 1 ? "clamp(0px, 8vw, 120px)" : 0 },
            }}
          >
            <PersonIcon />
            <Box
              component="blockquote"
              sx={{
                m: 0,
                px: { xs: "18px", sm: "24px" },
                py: { xs: "14px", sm: "16px" },
                borderRadius: "22px 22px 22px 6px",
                bgcolor: "rgba(255, 255, 255, 0.07)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                color: "#fff",
              }}
            >
              <Typography sx={bubbleText}>&ldquo;{quote}&rdquo;</Typography>
            </Box>
          </Reveal>
        ))}
      </Box>

      <Reveal
        delay={120}
        sx={{ mt: { xs: "28px", md: "36px" }, display: "flex", justifyContent: "flex-end" }}
      >
        <Box sx={{ display: "flex", alignItems: "flex-end", gap: "12px", maxWidth: { xs: "100%", md: "min(560px, 100%)" } }}>
          <Box
            sx={{
              px: { xs: "18px", sm: "26px" },
              py: { xs: "16px", sm: "20px" },
              borderRadius: "22px 22px 6px 22px",
              bgcolor: "rgba(113, 0, 241, 0.42)",
              border: "1px solid rgba(192, 132, 252, 0.55)",
              boxShadow: "0 14px 36px rgba(113, 0, 241, 0.22)",
            }}
          >
            <Box component="span" sx={visuallyHidden}>
              {c.replyFrom}:{" "}
            </Box>
            <Typography sx={{ ...bubbleText, fontSize: "clamp(1.25rem, 1rem + 1.1vw, 1.75rem)" }}>{c.reply}</Typography>
          </Box>
        </Box>
      </Reveal>
    </Section>
  );
}
