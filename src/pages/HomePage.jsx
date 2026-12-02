import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import { useSearchParams } from "react-router";
import { Footer } from "../components/Footer";
import { footerLinks } from "../config/footerLinks";
import { Hero } from "../features/hero/Hero";
import { BillExplainer } from "../features/landing/BillExplainer";
import { Faq } from "../features/landing/Faq";
import { Frustrations } from "../features/landing/Frustrations";
import { HowItWorks } from "../features/landing/HowItWorks";
import { Promises } from "../features/landing/Promises";
import { RealPeople } from "../features/landing/RealPeople";
import { SiteHeader } from "../features/landing/SiteHeader";
import { Tariffs } from "../features/landing/Tariffs";
import { sheetSx } from "../features/landing/ui";
import { setMeta, usePageShell } from "../lib/document";
import { playHeroEntrance } from "../lib/heroMotion";
import { landingMessages } from "../lib/i18n/landing";
import { messages } from "../lib/i18n/messages";
import { signupPreviewHref } from "../lib/routes";

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const locale = searchParams.get("lang") === "en" ? "en" : "es";
  const isPreview = searchParams.get("preview") === "1";
  const copy = messages[locale];
  const landing = landingMessages[locale];
  // Holds the day / night CSS variables (--k, --sink, ...) that the hero writes and the header reads.
  const scopeRef = useRef(null);

  usePageShell("home", locale);

  useEffect(() => {
    document.title = copy.metaTitle;
    setMeta('meta[name="description"]', copy.metaDescription);
    setMeta('meta[property="og:title"]', copy.metaTitle);
    setMeta('meta[property="og:description"]', copy.metaDescription);
    setMeta('meta[property="og:locale"]', locale === "es" ? "es_ES" : "en_GB");
    setMeta('meta[property="og:image"]', new URL("/media/artwork.webp", location.origin).href);
    setMeta('meta[property="og:image:alt"]', copy.ogImageAlt);
  }, [copy, locale]);

  useEffect(() => {
    if (!scopeRef.current) return;
    return playHeroEntrance(scopeRef.current);
  }, []);

  // Switch language but keep everything else in the address (like ?preview=1).
  const selectLocale = (next) => {
    const params = new URLSearchParams(searchParams);
    if (next === "en") params.set("lang", "en");
    else params.delete("lang");
    setSearchParams(params, { replace: true });
  };

  const extraLinks = footerLinks.map((link) => ({
    ...link,
    label: landing.footer[link.id],
    soon: landing.footer.soon,
  }));

  return (
    <>
      <Link
        className="skip"
        href="#content"
        sx={{
          position: "absolute",
          left: 12,
          top: 12,
          zIndex: 40,
          display: "inline-flex",
          alignItems: "center",
          minHeight: 44,
          px: 1.5,
          py: 1,
          bgcolor: "#fff",
          color: "#0d0c11",
          textDecoration: "none",
          transform: "translateY(-140%)",
          "&:focus": { transform: "none" },
        }}
      >
        {copy.skip}
      </Link>

      <Box ref={scopeRef} className="ox-scope" id="top">
        <SiteHeader locale={locale} copy={copy} landing={landing} onSelectLocale={selectLocale} />

        <Box component="main" id="content" tabIndex={-1} sx={{ outline: "none" }}>
          <Hero scopeRef={scopeRef} copy={copy} landing={landing} signupHref={signupPreviewHref(locale)} />

          <Box className="sheet" sx={sheetSx}>
            <Frustrations copy={landing} />
            <Promises copy={landing} />
            <Tariffs copy={landing} locale={locale} isPreview={isPreview} />
            <BillExplainer copy={landing} locale={locale} />
            <HowItWorks copy={landing} />
            <RealPeople copy={landing} locale={locale} />
            <Faq copy={landing} />
          </Box>
        </Box>

        <Box sx={{ ...sheetSx, py: "28px", px: "clamp(20px, 4vw, 48px)" }}>
          <Footer locale={locale} extraLinks={extraLinks} />
        </Box>
      </Box>
    </>
  );
}
