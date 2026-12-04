import { useId, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { appAvailableInSpain, waitlistLive } from "../../config/launch";
import { pricingAssumptions, tariffs, typicalPowerKw, usageLevels, defaultUsage } from "../../config/tariffs";
import { ph } from "../../lib/dev";
import { fmt, formatMoney, formatNumber } from "../../lib/format";
import { estimateMonthly } from "../../lib/pricing";
import { radius, tk } from "../../styles/tokens";
import { validateEmail } from "../signup/validation";
import { Reveal, Section, focusRing, headingFont, primaryPillSx } from "./ui";

/** Where the app lives in the stores once it exists in Spain. PLACEHOLDER: fill in with the real links. */
const storeLinks = { appStore: "", googlePlay: "" };

/** A phone drawn in CSS, showing a sample of the app. Illustrative: the numbers come from the sample tariff. */
function PhoneMockup({ c, locale }) {
  const kwh = usageLevels[defaultUsage].kwhPerMonth;
  const bill = estimateMonthly(tariffs[0], { kwP1: typicalPowerKw, kwP2: typicalPowerKw, kwhPerMonth: kwh }, pricingAssumptions);
  return (
    <Box
      role="img"
      aria-label={c.mockAlt}
      {...ph("app screens: replace with real app screenshots when the app exists")}
      sx={{
        position: "relative",
        width: 252,
        maxWidth: "70vw",
        aspectRatio: "9 / 18",
        p: "10px",
        boxSizing: "border-box",
        borderRadius: "36px",
        bgcolor: "#0b1d3a",
        boxShadow: "0 30px 70px rgba(11, 29, 58, 0.4), inset 0 0 0 2px rgba(255, 255, 255, 0.14)",
      }}
    >
      <Box aria-hidden="true" sx={{ position: "absolute", top: 16, left: "50%", ml: "-34px", width: 68, height: 18, borderRadius: 99, bgcolor: "#0b1d3a", zIndex: 2 }} />
      <Box
        aria-hidden="true"
        sx={{
          height: "100%",
          borderRadius: "28px",
          overflow: "hidden",
          bgcolor: "#eaf1ff",
          color: "#0b1d3a",
          p: "40px 16px 16px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <Box sx={{ fontFamily: headingFont, fontWeight: 700, fontSize: 17, color: "#2c47b8", letterSpacing: "-0.02em" }}>outfox.energía</Box>
        <Box sx={{ p: "14px", borderRadius: "16px", bgcolor: "#ffffff", boxShadow: "0 4px 14px rgba(11, 29, 58, 0.1)" }}>
          <Box sx={{ fontSize: 12, color: "#4a5b78" }}>{c.mock.month}</Box>
          <Box sx={{ fontSize: 13, fontWeight: 600, mt: "2px" }}>{c.mock.usage}</Box>
          <Box sx={{ fontFamily: headingFont, fontSize: 26, fontWeight: 400, letterSpacing: "-0.035em", lineHeight: 1.1 }}>
            {formatNumber(kwh, locale)} <Box component="span" sx={{ fontSize: 14 }}>kWh</Box>
          </Box>
          <Box sx={{ mt: "10px", height: 8, borderRadius: 99, bgcolor: "#dfe6f2" }}>
            <Box sx={{ width: "62%", height: "100%", borderRadius: 99, bgcolor: "#2c47b8" }} />
          </Box>
        </Box>
        <Box sx={{ p: "14px", borderRadius: "16px", bgcolor: "#2c47b8", color: "#ffffff" }}>
          <Box sx={{ fontSize: 12, opacity: 0.9 }}>{c.mock.bill}</Box>
          <Box sx={{ fontFamily: headingFont, fontSize: 26, fontWeight: 400, letterSpacing: "-0.035em", lineHeight: 1.15 }}>≈ {formatMoney(bill.total, locale)}</Box>
        </Box>
        <Box sx={{ mt: "auto", py: "12px", textAlign: "center", borderRadius: 99, bgcolor: "#ffffff", border: "1.5px solid #2c47b8", color: "#2c47b8", fontSize: 14, fontWeight: 600 }}>
          {c.mock.reading}
        </Box>
      </Box>
    </Box>
  );
}

function StoreBadge({ name, label, c, href }) {
  const body = (
    <>
      <Box component="span" sx={{ fontSize: 12, opacity: 0.85, lineHeight: 1.1 }}>
        {c.getOn}
      </Box>
      <Box component="span" sx={{ fontFamily: headingFont, fontSize: 20, fontWeight: 500, lineHeight: 1.15 }}>
        {name}
      </Box>
    </>
  );
  const common = {
    display: "inline-flex",
    flexDirection: "column",
    justifyContent: "center",
    minHeight: 52,
    minWidth: 150,
    px: "20px",
    py: "6px",
    borderRadius: radius.control,
    bgcolor: "#0b1d3a",
    color: "#ffffff",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    textDecoration: "none",
    boxSizing: "border-box",
  };
  if (href) {
    return (
      <Box component="a" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${c.getOn} ${name}`} sx={{ ...common, "&:focus-visible": focusRing }}>
        {body}
      </Box>
    );
  }
  return (
    <Box role="img" aria-label={label} sx={{ ...common, opacity: 0.75, cursor: "default" }}>
      {body}
    </Box>
  );
}

/** Email waitlist for the app. With `waitlistLive` false it does not save anything and says so (prototype). */
function Waitlist({ c }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const errorId = useId();
  const inputId = useId();

  const submit = (event) => {
    event.preventDefault();
    if (validateEmail(email)) {
      setError(c.errorEmail);
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <Box component="form" noValidate onSubmit={submit} aria-label={c.waitlistTitle} {...ph("email waitlist: needs a backend, consent wording and the privacy notice before it can save emails")} sx={{ display: "grid", gap: "10px", maxWidth: 460 }}>
      <Typography component="label" htmlFor={inputId} sx={{ color: tk.textSoft, fontSize: 15, fontWeight: 500 }}>
        {c.waitlistTitle}
      </Typography>
      <Box sx={{ display: "flex", gap: "10px", flexWrap: { xs: "wrap", sm: "nowrap" } }}>
        <Box
          component="input"
          id={inputId}
          type="email"
          autoComplete="email"
          placeholder={c.waitlistPlaceholder}
          aria-label={c.waitlistLabel}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : undefined}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setDone(false);
            if (error) setError("");
          }}
          sx={{
            flex: "1 1 200px",
            minWidth: 0,
            height: 52,
            px: "20px",
            boxSizing: "border-box",
            borderRadius: radius.pill,
            border: `1.5px solid ${error ? "#d93025" : tk.inputBorder}`,
            bgcolor: tk.inputBg,
            color: tk.text,
            font: "inherit",
            fontSize: 16,
            "&::placeholder": { color: tk.textSubtle },
            "&:focus-visible": focusRing,
          }}
        />
        <Button type="submit" sx={{ ...primaryPillSx, minHeight: 52, px: "26px", fontSize: 16, flex: "none" }}>
          {c.waitlistButton}
        </Button>
      </Box>
      {error && (
        <Typography id={errorId} role="alert" sx={{ m: 0, color: tk.accentLilac, fontSize: 14, fontWeight: 500 }}>
          {error}
        </Typography>
      )}
      {done && !waitlistLive && (
        <Typography role="status" sx={{ m: 0, color: tk.accentText, fontSize: 14, fontWeight: 500 }}>
          {c.thanks}
        </Typography>
      )}
      <Typography sx={{ m: 0, color: tk.textMuted, fontSize: 14 }}>{c.waitlistHelp}</Typography>
    </Box>
  );
}

/** App section: phone mockup, store badges, and (until the app is in Spain) "Próximamente" with an email waitlist. */
export function AppPromo({ copy, locale }) {
  const c = copy.app;
  return (
    <Section id="app" title={c.title} tone="alt" headingId="app-title">
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1.2fr) minmax(0, 0.8fr)" }, gap: { xs: "32px", md: "56px" }, alignItems: "center" }}>
        <Reveal sx={{ display: "grid", gap: "22px", justifyItems: "start", minWidth: 0 }}>
          <Typography sx={{ m: 0, color: tk.textMuted, fontSize: { xs: 17, md: 19 }, lineHeight: 1.45 }}>{c.lead}</Typography>
          {!appAvailableInSpain && (
            <Box
              component="span"
              {...ph('app availability: show "Próximamente" only if the app is not in the Spanish stores at launch (src/config/launch.js)')}
              sx={{ px: "14px", py: "5px", borderRadius: radius.pill, bgcolor: tk.chipBg, border: `1px solid ${tk.chipBorder}`, color: tk.chipText, fontSize: 14, fontWeight: 600 }}
            >
              {c.soonBadge}
            </Box>
          )}
          <Box role="group" aria-label={c.storesLabel} {...ph("store badges: swap for the official App Store / Google Play badges and real links when live")} sx={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <StoreBadge name={c.appStore} label={fmt(c.storeSoon, { store: c.appStore })} c={c} href={appAvailableInSpain ? storeLinks.appStore : ""} />
            <StoreBadge name={c.googlePlay} label={fmt(c.storeSoon, { store: c.googlePlay })} c={c} href={appAvailableInSpain ? storeLinks.googlePlay : ""} />
          </Box>
          {!appAvailableInSpain && <Waitlist c={c} />}
        </Reveal>
        <Reveal delay={120} sx={{ display: "flex", justifyContent: "center" }}>
          <PhoneMockup c={c} locale={locale} />
        </Reveal>
      </Box>
    </Section>
  );
}
