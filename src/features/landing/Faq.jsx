import { useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { radius, tk } from "../../styles/tokens";
import { Reveal, Section, cardSx, headingFont } from "./ui";

const faqDomId = (id) => `faq-${id}`;

/**
 * Opens one question and scrolls to it. The hero's "Usa tu CUPS" link uses this (`openFaq("cups")`), and so does an
 * address ending in #faq-cups. Returns false when the question is not on the page.
 */
export function openFaq(id) {
  const item = document.getElementById(faqDomId(id));
  if (!item || item.tagName !== "DETAILS") return false;
  item.open = true;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  item.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  item.querySelector("summary")?.focus({ preventScroll: true });
  return true;
}

function Chevron() {
  return (
    <svg className="faq-chevron" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="m5.5 8.5 5.5 5.5 5.5-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Frequently asked questions. Native <details>, so the keyboard and screen readers work without extra code. */
export function Faq({ copy }) {
  const c = copy.faq;

  // Deep links such as /#faq-cups open that question.
  useEffect(() => {
    const open = () => {
      const id = window.location.hash.replace("#faq-", "");
      if (window.location.hash.startsWith("#faq-") && id) openFaq(id);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  return (
    <Section id="preguntas" title={c.title} lead={c.lead} tone="alt">
      <Box sx={{ display: "grid", gap: "12px", maxWidth: 860 }}>
        {c.items.map((item, index) => (
          <Reveal key={item.id} delay={index * 50}>
            <Box
              component="details"
              id={faqDomId(item.id)}
              sx={{
                ...cardSx,
                p: 0,
                scrollMarginTop: "96px",
                "&[open]": { bgcolor: tk.surfaceOpen },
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
                  borderRadius: radius.card,
                  "&:focus-visible": { outline: `2px solid ${tk.focus}`, outlineOffset: -2 },
                  "& .faq-chevron": { flex: "none", transition: "transform 200ms ease" },
                }}
              >
                <Typography
                  component="h3"
                  sx={{ m: 0, fontFamily: headingFont, fontWeight: 500, fontSize: { xs: 17, sm: 20 }, lineHeight: 1.3, letterSpacing: "-0.025em" }}
                >
                  {item.q}
                </Typography>
                <Chevron />
              </Box>
              <Typography sx={{ m: 0, px: { xs: "18px", sm: "24px" }, pb: "20px", color: tk.textSoft, fontSize: 16, lineHeight: 1.6 }}>
                {item.a}
              </Typography>
            </Box>
          </Reveal>
        ))}
      </Box>
    </Section>
  );
}
