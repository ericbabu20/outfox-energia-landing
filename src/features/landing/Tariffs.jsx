import { useId, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";
import { defaultUsage, pricingAssumptions, tariffs, typicalPowerKw, usageLevels } from "../../config/tariffs";
import { fmt, formatMoney, formatNumber, formatPercent, formatRate } from "../../lib/format";
import { tariffCopy } from "../../lib/i18n/tariffs";
import { signupPreviewHref } from "../../lib/routes";
import { estimateMonthly, unitRates } from "../../lib/pricing";
import { purpleButtonSx, purpleSelectedSx } from "../../theme";
import { CheckIcon, Reveal, Section, cardSx, focusRing, headingFont } from "./ui";

const usageIds = Object.keys(usageLevels);

const ctaSx = {
  width: "100%",
  minHeight: 48,
  borderRadius: 999,
  fontSize: 16,
  fontWeight: 500,
  "&:focus-visible": focusRing,
};

/** Tariffs: up to three cards from src/config/tariffs.ts, with the all-in monthly estimate first. */
export function Tariffs({ copy, locale, isPreview }) {
  const c = copy.tariffs;
  const [usage, setUsage] = useState(defaultUsage);
  const [withTax, setWithTax] = useState(true);
  const usageLabelId = useId();
  const kwhPerMonth = usageLevels[usage].kwhPerMonth;
  const names = tariffCopy[locale];
  const signupHref = signupPreviewHref(locale);

  return (
    <Section id="tarifas" title={c.title} lead={c.lead}>
      <Reveal>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: { xs: "stretch", md: "flex-end" },
            justifyContent: "space-between",
            gap: "20px 32px",
            mb: "16px",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography id={usageLabelId} sx={{ m: "0 0 10px", color: "#e6e5e8", fontSize: 15, fontWeight: 500 }}>
              {c.usageLegend}
            </Typography>
            <Box
              role="group"
              aria-labelledby={usageLabelId}
              sx={{
                display: "inline-flex",
                p: "3px",
                gap: "3px",
                borderRadius: 999,
                bgcolor: "rgba(255, 255, 255, 0.07)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                maxWidth: "100%",
              }}
            >
              {usageIds.map((id) => {
                const selected = id === usage;
                return (
                  <Button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    disableRipple
                    onClick={() => setUsage(id)}
                    sx={{
                      minHeight: 44,
                      minWidth: { xs: 84, sm: 104 },
                      px: "16px",
                      borderRadius: 999,
                      fontSize: 15,
                      fontWeight: 500,
                      transition: "background-color 160ms ease, color 160ms ease",
                      ...(selected
                        ? purpleSelectedSx
                        : { color: "#d3d3d7", bgcolor: "transparent", "&:hover": { bgcolor: "rgba(255, 255, 255, 0.1)", color: "#fff" } }),
                      "&:focus-visible": focusRing,
                    }}
                  >
                    {c.usage[id].label}
                  </Button>
                );
              })}
            </Box>
            <Typography aria-live="polite" sx={{ m: "10px 0 0", color: "#d3d3d7", fontSize: 14 }}>
              {c.usage[usage].hint} · {fmt(c.usageKwh, { kwh: formatNumber(kwhPerMonth, locale) })}
            </Typography>
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <FormControlLabel
              control={<Switch checked={withTax} onChange={(event) => setWithTax(event.target.checked)} />}
              label={c.taxToggle}
              sx={{ m: 0, gap: "8px", "& .MuiFormControlLabel-label": { fontSize: 15, color: "#e6e5e8" } }}
            />
            <Typography aria-live="polite" sx={{ m: "4px 0 0", color: "#d3d3d7", fontSize: 14 }}>
              {withTax
                ? fmt(c.taxOnNote, {
                    vat: formatPercent(pricingAssumptions.vatRate, locale),
                    tax: formatPercent(pricingAssumptions.electricityTaxRate, locale),
                  })
                : c.taxOffNote}
            </Typography>
          </Box>
        </Box>
        <Typography
          sx={{
            display: "inline-flex",
            m: "0 0 24px",
            px: "14px",
            py: "6px",
            borderRadius: 999,
            bgcolor: "rgba(192, 132, 252, 0.14)",
            border: "1px solid rgba(192, 132, 252, 0.5)",
            color: "#e9d5ff",
            fontSize: 14,
            fontWeight: 500,
          }}
        >
          {c.illustrative}
        </Typography>
      </Reveal>

      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" },
          gap: { xs: "16px", md: "22px" },
          alignItems: "stretch",
        }}
      >
        {tariffs.slice(0, 3).map((tariff, index) => {
          const text = names[tariff.id];
          const estimate = estimateMonthly(
            tariff,
            { kwP1: typicalPowerKw, kwP2: typicalPowerKw, kwhPerMonth },
            pricingAssumptions,
          );
          const rates = unitRates(tariff, withTax, pricingAssumptions);
          const titleId = `tariff-${tariff.id}`;
          return (
            <Reveal key={tariff.id} component="li" delay={index * 110} sx={{ display: "flex" }}>
              <Box
                component="article"
                aria-labelledby={titleId}
                sx={{ ...cardSx, width: "100%", display: "flex", flexDirection: "column", gap: "18px" }}
              >
                <Box>
                  <Typography
                    component="span"
                    sx={{ display: "block", mb: "10px", color: "#e9d5ff", fontSize: 13, fontWeight: 500 }}
                  >
                    {c.illustrativeTag}
                  </Typography>
                  <Typography
                    component="h3"
                    id={titleId}
                    sx={{
                      m: 0,
                      fontFamily: headingFont,
                      fontWeight: 380,
                      fontSize: "clamp(1.6rem, 1.3rem + 0.9vw, 2rem)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.035em",
                    }}
                  >
                    {text.name}
                  </Typography>
                  {/* Room for three lines on wide screens, so the price starts at the same height on every card. */}
                  <Typography sx={{ m: "6px 0 0", color: "#d3d3d7", fontSize: 15, lineHeight: 1.4, minHeight: { md: "4.2em" } }}>
                    {text.tagline}
                    {text.fit ? ` ${text.fit}` : ""}
                  </Typography>
                </Box>

                <Box sx={{ pt: "16px", borderTop: "1px solid rgba(255, 255, 255, 0.14)" }}>
                  <Typography sx={{ m: 0, color: "#bdf7ee", fontSize: 14, fontWeight: 500 }}>{c.estimateLabel}</Typography>
                  <Typography
                    sx={{
                      m: "4px 0 2px",
                      fontFamily: headingFont,
                      fontWeight: 380,
                      fontSize: "clamp(2.25rem, 1.6rem + 1.8vw, 3rem)",
                      lineHeight: 1,
                      letterSpacing: "-0.045em",
                    }}
                  >
                    {fmt(c.estimateValue, { amount: formatMoney(estimate.total, locale) })}
                  </Typography>
                  <Typography sx={{ m: 0, color: "#e6e5e8", fontSize: 14 }}>{c.estimateTax}</Typography>
                  <Typography sx={{ m: "8px 0 0", color: "#c4c3c8", fontSize: 13, lineHeight: 1.45 }}>
                    {fmt(c.assumptions, {
                      power: formatNumber(typicalPowerKw, locale),
                      usage: c.usage[usage].label.toLowerCase(),
                      kwh: formatNumber(kwhPerMonth, locale),
                      days: pricingAssumptions.billingDays,
                      meter: formatMoney(pricingAssumptions.meterRentalPerMonth, locale),
                    })}
                  </Typography>
                </Box>

                <Box>
                  <Typography sx={{ m: "0 0 8px", color: "#bdf7ee", fontSize: 14, fontWeight: 500 }}>{c.unitPricesTitle}</Typography>
                  <Box component="dl" sx={{ m: 0, display: "grid", gap: "8px" }}>
                    <Rate label={c.rateEnergy} value={formatRate(rates.energyPerKwh, locale)} unit={c.unitKwh} />
                    <Rate label={c.ratePower1} value={formatRate(rates.powerP1PerKwDay, locale)} unit={c.unitKwDay} />
                    <Rate label={c.ratePower2} value={formatRate(rates.powerP2PerKwDay, locale)} unit={c.unitKwDay} />
                  </Box>
                </Box>

                <Typography sx={{ m: 0, color: "#fff", fontSize: 15, fontWeight: 500 }}>
                  {tariff.fixedMonths ? fmt(c.fixed, { months: tariff.fixedMonths }) : c.reviewable}
                </Typography>

                <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                  {c.badges.map((badge) => (
                    <Box component="li" key={badge} sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <CheckIcon size={18} />
                      <Typography sx={{ m: 0, color: "#e6e5e8", fontSize: 14 }}>{badge}</Typography>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ mt: "auto", pt: "4px" }}>
                  {isPreview ? (
                    <Button
                      component={RouterLink}
                      to={signupHref}
                      variant="contained"
                      aria-label={`${c.choose}: ${text.name}`}
                      sx={{ ...ctaSx, ...purpleButtonSx }}
                    >
                      {c.choose}
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      aria-disabled="true"
                      aria-label={`${c.soon}: ${text.name}`}
                      disableRipple
                      onClick={(event) => event.preventDefault()}
                      sx={{
                        ...ctaSx,
                        cursor: "default",
                        color: "#e6e5e8",
                        border: "1px solid rgba(255, 255, 255, 0.28)",
                        bgcolor: "rgba(255, 255, 255, 0.06)",
                        "&:hover": { bgcolor: "rgba(255, 255, 255, 0.06)" },
                      }}
                    >
                      {c.soon}
                    </Button>
                  )}
                </Box>
              </Box>
            </Reveal>
          );
        })}
      </Box>

      <Reveal>
        <Typography sx={{ m: "24px 0 0", color: "#d3d3d7", fontSize: 15, lineHeight: 1.5, maxWidth: "46em" }}>{c.footnote}</Typography>
      </Reveal>
    </Section>
  );
}

function Rate({ label, value, unit }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
      <Typography component="dt" sx={{ color: "#d3d3d7", fontSize: 14 }}>
        {label}
      </Typography>
      <Typography component="dd" sx={{ m: 0, color: "#fff", fontSize: 15, fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>
        {value} {unit}
      </Typography>
    </Box>
  );
}
