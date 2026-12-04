import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import { useSearchParams } from "react-router";
import { Hero } from "../features/hero/Hero";
import { HaldenHero, HaldenNav } from "../features/hero/HaldenHero";
import { AppPromo } from "../features/landing/AppPromo";
import { BillExplainer } from "../features/landing/BillExplainer";
import { DevBar } from "../features/landing/DevBar";
import { BowlGlow } from "../features/landing/BowlGlow";
import { Faq } from "../features/landing/Faq";
import { FinalCta } from "../features/landing/FinalCta";
import { Frustrations } from "../features/landing/Frustrations";
import { HowItWorks } from "../features/landing/HowItWorks";
import { Promises } from "../features/landing/Promises";
import { RealPeople } from "../features/landing/RealPeople";
import { ReviewCarousel } from "../features/landing/ReviewCarousel";
import { SelfServiceGrid } from "../features/landing/SelfServiceGrid";
import { SiteFooter } from "../features/landing/SiteFooter";
import { SiteHeader } from "../features/landing/SiteHeader";
import { Statement } from "../features/landing/Statement";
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
  // Prototype: which hero to show. "night" is the house scene (default); "halden" is the bowl-glow hero (?hero=halden).
  const heroStyle = searchParams.get("hero") === "halden" ? "halden" : "night";
  const copy = messages[locale];
  const landing = landingMessages[locale];
  // Holds the day / night CSS variables (--k, --sink, ...) that the hero writes and the header reads.
  const scopeRef = useRef(null);
  // The postcode typed in the hero ({ postcode, province, islands }), shown on the tariffs.
  const [quote, setQuote] = useState(null);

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
  }, [heroStyle]);

  // Switch language but keep everything else in the address (like ?preview=1 or ?theme=light).
  const selectLocale = (next) => {
    const params = new URLSearchParams(searchParams);
    if (next === "en") params.set("lang", "en");
    else params.delete("lang");
    setSearchParams(params, { replace: true });
  };

  // Prototype switch (DEV bar): keep everything else in the address, only change the hero.
  const selectHero = (next) => {
    const params = new URLSearchParams(searchParams);
    if (next === "halden") params.set("hero", "halden");
    else params.delete("hero");
    setSearchParams(params, { replace: true });
    window.scrollTo(0, 0);
  };

  // "Calcular mi precio" in the hero: keep the postcode, move to the tariffs and put focus on their heading.
  const calculate = (nextQuote) => {
    setQuote(nextQuote);
    const section = document.getElementById("tarifas");
    if (!section) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    document.getElementById("tarifas-title")?.focus({ preventScroll: true });
  };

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
          bgcolor: "#ffffff",
          color: "#0b1d3a",
          textDecoration: "none",
          transform: "translateY(-140%)",
          "&:focus": { transform: "none" },
        }}
      >
        {copy.skip}
      </Link>

      <BowlGlow />

      <Box ref={scopeRef} className="ox-scope" id="top">
        {heroStyle === "halden" ? (
          <HaldenNav locale={locale} copy={copy} landing={landing} onSelectLocale={selectLocale} />
        ) : (
          <SiteHeader locale={locale} copy={copy} landing={landing} onSelectLocale={selectLocale} />
        )}

        <Box component="main" id="content" tabIndex={-1} sx={{ outline: "none" }}>
          {heroStyle === "halden" ? (
            <HaldenHero landing={landing} signupHref={signupPreviewHref(locale)} onCalculate={calculate} />
          ) : (
            <Hero scopeRef={scopeRef} copy={copy} landing={landing} signupHref={signupPreviewHref(locale)} onCalculate={calculate} />
          )}

          <Box className="sheet ox-page" sx={sheetSx}>
            <Statement copy={landing} />
            <Promises copy={landing} />
            <Frustrations copy={landing} />
            <Tariffs copy={landing} locale={locale} isPreview={isPreview} quote={quote} />
            <BillExplainer copy={landing} locale={locale} />
            <HowItWorks copy={landing} />
            <ReviewCarousel copy={landing} locale={locale} />
            <SelfServiceGrid copy={landing} locale={locale} />
            <AppPromo copy={landing} locale={locale} />
            <RealPeople copy={landing} locale={locale} />
            <Faq copy={landing} />
            <FinalCta copy={landing} />
          </Box>
        </Box>

        <SiteFooter copy={landing} locale={locale} />
      </Box>

      <DevBar heroStyle={heroStyle} onHeroStyle={selectHero} />
    </>
  );
}
