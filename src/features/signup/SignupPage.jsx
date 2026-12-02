import { useEffect } from "react";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { Link as RouterLink, Navigate, useSearchParams } from "react-router";
import { Footer } from "../../components/Footer";
import { LangToggle } from "../../components/LangToggle";
import { signupConfig } from "../../config/signup.js";
import { usePageShell } from "../../lib/document";
import { messages } from "../../lib/i18n/messages";
import { signupMessages } from "../../lib/i18n/signup.js";
import { homeHref } from "../../lib/routes";
import { PrototypeBanner } from "./components/PrototypeBanner";
import { ProgressBar } from "./components/ProgressBar";
import { STEP, SignupProvider, useSignup } from "./SignupContext";
import { DetailsStep } from "./steps/DetailsStep";
import { ExitStep } from "./steps/ExitStep";
import { HomeStep } from "./steps/HomeStep";
import { PaymentStep } from "./steps/PaymentStep";
import { PriceStep } from "./steps/PriceStep";
import { ReviewStep } from "./steps/ReviewStep";
import { WelcomeStep } from "./steps/WelcomeStep";

const steps = {
  [STEP.home]: HomeStep,
  [STEP.price]: PriceStep,
  [STEP.details]: DetailsStep,
  [STEP.payment]: PaymentStep,
  [STEP.review]: ReviewStep,
  [STEP.welcome]: WelcomeStep,
};

/**
 * /contratar: the signup prototype. With `access: "preview-only"` (src/config/signup.js) it only opens
 * from addresses ending in ?preview=1, which is what the "Elegir tarifa" buttons use. Language comes
 * from ?lang=en, like the home page.
 */
export function SignupPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const locale = searchParams.get("lang") === "en" ? "en" : "es";
  const previewOnly = signupConfig.access === "preview-only" && searchParams.get("preview") !== "1";
  const common = messages[locale];
  const copy = signupMessages[locale];

  usePageShell("signup", locale);

  useEffect(() => {
    document.title = copy.documentTitle;
    // A prototype must never show up in search results.
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
    return () => robots.remove();
  }, [copy.documentTitle]);

  const selectLocale = (next) => {
    setSearchParams(
      (current) => {
        const params = new URLSearchParams(current);
        if (next === "en") params.set("lang", "en");
        else params.delete("lang");
        return params;
      },
      { replace: true },
    );
  };

  if (previewOnly) return <Navigate to="/" replace />;

  return (
    <SignupProvider locale={locale}>
      <Link
        href="#content"
        sx={{
          position: "absolute",
          left: 12,
          top: 12,
          zIndex: 30,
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
        {common.skip}
      </Link>
      <Background />
      <Box sx={{ position: "relative", zIndex: 1, minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
        <PrototypeBanner />
        <Stack
          component="header"
          direction="row"
          sx={{
            width: "min(820px, calc(100% - 32px))",
            mx: "auto",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            py: { xs: 1.5, sm: 2.5 },
          }}
        >
          <Link
            component={RouterLink}
            to={homeHref(locale)}
            sx={{ display: "flex", alignItems: "center", minHeight: 44, textDecoration: "none" }}
          >
            <Box component="img" src="/media/logo.svg" alt="Outfox Energía" sx={{ display: "block", height: { xs: 28, sm: 36 }, width: "auto" }} />
          </Link>
          <LangToggle locale={locale} label={common.langLabel} onSelect={selectLocale} tone="home" />
        </Stack>

        <Box component="main" id="content" sx={{ width: "min(820px, calc(100% - 32px))", mx: "auto", pb: 6, flex: 1 }}>
          <Journey />
        </Box>

        <Box sx={{ pb: { xs: 2, sm: 3 } }}>
          <Footer locale={locale} newTab />
        </Box>
      </Box>
    </SignupProvider>
  );
}

function Journey() {
  const { state } = useSignup();
  const Step = state.exited ? ExitStep : steps[state.step];
  return (
    <>
      <ProgressBar />
      <Step key={state.exited ? "exit" : state.step} />
    </>
  );
}

/** Night-village picture with a dark veil, so forms stay readable (AA contrast). */
function Background() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        bgcolor: "#120c1c",
        backgroundImage: 'url("/media/outfox-panoramic-background-no-fox.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        "&::after": { content: '""', position: "absolute", inset: 0, bgcolor: "rgba(10, 6, 18, 0.72)" },
      }}
    />
  );
}
