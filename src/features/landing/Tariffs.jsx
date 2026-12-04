import { useId, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import Link from "@mui/material/Link";
import Switch from "@mui/material/Switch";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";
import { defaultUsage, pricingAssumptions, tariffs, typicalPowerKw, usageLevels } from "../../config/tariffs";
import { signupLive } from "../../config/launch";
import { ph } from "../../lib/dev";
import { fmt, formatMoney, formatNumber, formatPercent, formatRate } from "../../lib/format";
import { tariffCopy } from "../../lib/i18n/tariffs";
import { estimateMonthly, unitRates } from "../../lib/pricing";
import { recommendedTariffId } from "../../lib/recommend";
import { signupPreviewHref } from "../../lib/routes";
import { radius, tk } from "../../styles/tokens";
import { TariffTabs } from "./TariffTabs";
import { CheckIcon, Reveal, Section, cardSx, disabledPillSx, focusRing, headingFont, outlinePillSx, primaryPillSx, selectedSegmentSx } from "./ui";

const usageIds = Object.keys(usageLevels);
const cnmcHref = "https://comparador.cnmc.gob.es/";

const ctaSx = {
  width: "100%",
  minHeight: 48,
  fontSize: 16,
};

const chipSx = {
  display: "inline-flex",
  alignItems: "center",
  px: "10px",
  py: "3px",
  borderRadius: radius.pill,
  fontSize: 13,
  fontWeight: 500,
  lineHeight: 1.3,
  bgcolor: tk.chipBg,
  border: `1px solid ${tk.chipBorder}`,
  color: tk.chipText,
};

/**
 * Tariffs: Luz | Gas | Solar tabs; on Luz, up to three cards from src/config/tariffs.ts with the all-in monthly
 * estimate first. One card carries "Recomendada para ti" and it moves with the Bajo / Medio / Alto selector.
 * `quote` is what the visitor typed in the hero ({ postcode, province, islands }), or null.
 */
export function Tariffs({ copy, locale, isPreview, quote }) {
  const c = copy.tariffs;
  const [tab, setTab] = useState("power");
  const [usage, setUsage] = useState(defaultUsage);
  const [withTax, setWithTax] = useState(true);
  const [openDetails, setOpenDetails] = useState({});
  const usageLabelId = useId();
  const kwhPerMonth = usageLevels[usage].kwhPerMonth;
  const names = tariffCopy[locale];
  const signupHref = signupPreviewHref(locale);
  const shown = tariffs.slice(0, 3);
  const recommendedId = recommendedTariffId(shown, usage);
  const live = signupLive || isPreview;

  return (
    <Section id="tarifas" title={c.title} lead={c.lead} titleProps={{ tabIndex: -1 }}>
      <TariffTabs copy={copy} tab={tab} onChange={setTab}>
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
              <Typography id={usageLabelId} sx={{ m: "0 0 10px", color: tk.textSoft, fontSize: 15, fontWeight: 500 }}>
                {c.usageLegend}
              </Typography>
              <Box
                role="group"
                aria-labelledby={usageLabelId}
                sx={{
                  display: "inline-flex",
                  p: "3px",
                  gap: "3px",
                  borderRadius: radius.pill,
                  bgcolor: tk.controlBg,
                  border: `1px solid ${tk.controlBorder}`,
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
                        borderRadius: radius.pill,
                        fontSize: 15,
                        fontWeight: 500,
                        transition: "background-color 160ms ease, color 160ms ease",
                        ...(selected
                          ? selectedSegmentSx
                          : { color: tk.controlText, bgcolor: "transparent", "&:hover": { bgcolor: tk.controlHoverBg, color: tk.text } }),
                        "&:focus-visible": focusRing,
                      }}
                    >
                      {c.usage[id].label}
                    </Button>
                  );
                })}
              </Box>
              <Typography aria-live="polite" sx={{ m: "10px 0 0", color: tk.textMuted, fontSize: 14 }}>
                {c.usage[usage].hint} · {fmt(c.usageKwh, { kwh: formatNumber(kwhPerMonth, locale) })}
                {recommendedId ? ` · ${c.recommended}: ${names[recommendedId].name}` : ""}
              </Typography>
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <FormControlLabel
                control={<Switch checked={withTax} onChange={(event) => setWithTax(event.target.checked)} />}
                label={c.taxToggle}
                sx={{ m: 0, gap: "8px", "& .MuiFormControlLabel-label": { fontSize: 15, color: tk.textSoft } }}
              />
              <Typography aria-live="polite" sx={{ m: "4px 0 0", color: tk.textMuted, fontSize: 14 }}>
                {withTax
                  ? fmt(c.taxOnNote, {
                      vat: formatPercent(pricingAssumptions.vatRate, locale),
                      tax: formatPercent(pricingAssumptions.electricityTaxRate, locale),
                    })
                  : c.taxOffNote}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 14px", m: "0 0 24px" }}>
            <Typography sx={{ ...chipSx, m: 0, py: "6px", px: "14px", fontSize: 14 }}>{c.illustrative}</Typography>
            {quote && (
              <Typography role="status" sx={{ m: 0, color: tk.textSoft, fontSize: 14, lineHeight: 1.4 }}>
                {fmt(c.quoteFor, { province: quote.province, postcode: quote.postcode })}
                {quote.islands ? ` ${c.quoteIslands}` : ""}
              </Typography>
            )}
          </Box>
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
          {shown.map((tariff, index) => {
            const text = names[tariff.id];
            const estimate = estimateMonthly(tariff, { kwP1: typicalPowerKw, kwP2: typicalPowerKw, kwhPerMonth }, pricingAssumptions);
            const rates = unitRates(tariff, withTax, pricingAssumptions);
            const titleId = `tariff-${tariff.id}`;
            const detailsId = `tariff-details-${tariff.id}`;
            const recommended = tariff.id === recommendedId;
            const expanded = Boolean(openDetails[tariff.id]);
            return (
              <Reveal key={tariff.id} component="li" delay={index * 110} sx={{ display: "flex" }}>
                <Box
                  component="article"
                  aria-labelledby={titleId}
                  sx={{
                    ...cardSx,
                    width: "100%",
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    gap: "18px",
                    ...(recommended && { border: `2px solid ${tk.outlineBorder}`, p: { xs: "19px", sm: "25px" } }),
                  }}
                >
                  <Box>
                    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", mb: "12px", minHeight: 28 }}>
                      {recommended && (
                        <Box
                          component="span"
                          {...ph("recommendation rule: Commercial to confirm (src/config/tariffs.ts, recommendedFor)")}
                          sx={{ ...primaryPillSx, display: "inline-flex", alignItems: "center", px: "12px", py: "3px", fontSize: 13, lineHeight: 1.3 }}
                        >
                          {c.recommended}
                        </Box>
                      )}
                      {tariff.tags.map((tag) => (
                        <Box component="span" key={tag} sx={chipSx}>
                          {c.tags[tag]}
                        </Box>
                      ))}
                    </Box>
                    <Typography component="span" sx={{ display: "block", mb: "6px", color: tk.accentLilac, fontSize: 13, fontWeight: 500 }}>
                      {c.illustrativeTag}
                    </Typography>
                    <Typography
                      component="h3"
                      id={titleId}
                      sx={{
                        m: 0,
                        fontFamily: headingFont,
                        fontWeight: 400,
                        fontSize: "clamp(1.6rem, 1.3rem + 0.9vw, 2rem)",
                        lineHeight: 1.1,
                        letterSpacing: "-0.035em",
                      }}
                    >
                      {text.name}
                    </Typography>
                    <Typography sx={{ m: "6px 0 0", color: tk.textMuted, fontSize: 15, lineHeight: 1.4 }}>{text.tagline}</Typography>
                    {/* Room for two lines on wide screens, so the price starts at the same height on every card. */}
                    <Typography sx={{ m: "8px 0 0", color: tk.textSoft, fontSize: 14, lineHeight: 1.4, minHeight: { md: "2.8em" } }}>
                      <Box component="span" sx={{ fontWeight: 600 }}>
                        {c.forWhoLabel}:
                      </Box>{" "}
                      {text.forWho}
                    </Typography>
                    {recommended && (
                      <Typography sx={{ m: "8px 0 0", color: tk.accentLilac, fontSize: 14, fontWeight: 500 }}>{c.recommendedWhy[usage]}</Typography>
                    )}
                  </Box>

                  <Box sx={{ pt: "16px", borderTop: `1px solid ${tk.divider}` }}>
                    <Typography sx={{ m: 0, color: tk.accentText, fontSize: 14, fontWeight: 500 }}>{c.estimateLabel}</Typography>
                    <Typography
                      sx={{
                        m: "4px 0 2px",
                        fontFamily: headingFont,
                        fontWeight: 400,
                        fontSize: "clamp(2.25rem, 1.6rem + 1.8vw, 3rem)",
                        lineHeight: 1,
                        letterSpacing: "-0.035em",
                      }}
                    >
                      {fmt(c.estimateValue, { amount: formatMoney(estimate.total, locale) })}
                    </Typography>
                    <Typography sx={{ m: 0, color: tk.textSoft, fontSize: 14 }}>{c.estimateTax}</Typography>
                    <Typography sx={{ m: "8px 0 0", color: tk.textSubtle, fontSize: 14, lineHeight: 1.45 }}>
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
                    <Typography sx={{ m: "0 0 8px", color: tk.accentText, fontSize: 14, fontWeight: 500 }}>{c.unitPricesTitle}</Typography>
                    <Box component="dl" sx={{ m: 0, display: "grid", gap: "8px" }}>
                      <Rate label={c.rateEnergy} value={formatRate(rates.energyPerKwh, locale)} unit={c.unitKwh} />
                      <Rate label={c.ratePower1} value={formatRate(rates.powerP1PerKwDay, locale)} unit={c.unitKwDay} />
                      <Rate label={c.ratePower2} value={formatRate(rates.powerP2PerKwDay, locale)} unit={c.unitKwDay} />
                    </Box>
                  </Box>

                  <Typography sx={{ m: 0, fontSize: 15, fontWeight: 500 }}>
                    {tariff.fixedMonths ? fmt(c.fixed, { months: tariff.fixedMonths }) : c.reviewable}
                  </Typography>

                  <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                    {c.badges.map((badge) => (
                      <Box component="li" key={badge} sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <CheckIcon size={18} />
                        <Typography sx={{ m: 0, color: tk.textSoft, fontSize: 14 }}>{badge}</Typography>
                      </Box>
                    ))}
                  </Box>

                  {/* "Ver detalles" opens the full breakdown right here: no modal, no new page. */}
                  <Box id={detailsId} hidden={!expanded} sx={{ p: "16px", borderRadius: radius.control, bgcolor: tk.accentFill, border: `1px solid ${tk.accentBorder}` }}>
                    <Typography component="h4" sx={{ m: "0 0 10px", color: tk.accentText, fontSize: 14, fontWeight: 500 }}>
                      {c.detailsTitle}
                    </Typography>
                    <Box component="ul" sx={{ m: 0, pl: "20px", display: "grid", gap: "8px", color: tk.textSoft, fontSize: 15, lineHeight: 1.45 }}>
                      {text.details.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </Box>
                  </Box>

                  <Box sx={{ mt: "auto", pt: "4px", display: "grid", gap: "10px" }}>
                    {live ? (
                      <Button
                        component={RouterLink}
                        to={signupHref}
                        aria-label={`${c.contract}: ${text.name}`}
                        sx={{ ...ctaSx, ...primaryPillSx }}
                      >
                        {c.contract}
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        aria-disabled="true"
                        aria-label={`${c.soon}: ${text.name}`}
                        disableRipple
                        onClick={(event) => event.preventDefault()}
                        sx={{ ...ctaSx, ...disabledPillSx }}
                      >
                        {c.soon}
                      </Button>
                    )}
                    <Button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={detailsId}
                      aria-label={`${expanded ? c.hideDetails : c.seeDetails}: ${text.name}`}
                      onClick={() => setOpenDetails((current) => ({ ...current, [tariff.id]: !current[tariff.id] }))}
                      sx={{ ...ctaSx, ...outlinePillSx }}
                    >
                      {expanded ? c.hideDetails : c.seeDetails}
                    </Button>
                  </Box>
                </Box>
              </Reveal>
            );
          })}
        </Box>

        <Reveal>
          <Typography sx={{ m: "24px 0 0", color: tk.textMuted, fontSize: 15, lineHeight: 1.5, maxWidth: "46em" }}>{c.footnote}</Typography>
          <Link
            href={cnmcHref}
            target="_blank"
            rel="noopener noreferrer"
            {...ph("CNMC comparator link: confirm compliance wants it here")}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 44,
              mt: "6px",
              color: tk.accentLilac,
              fontSize: 15,
              fontWeight: 500,
              textUnderlineOffset: "3px",
              "&:focus-visible": focusRing,
            }}
          >
            {c.cnmcLink}
          </Link>
        </Reveal>
      </TariffTabs>
    </Section>
  );
}

function Rate({ label, value, unit }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
      <Typography component="dt" sx={{ color: tk.textMuted, fontSize: 14 }}>
        {label}
      </Typography>
      <Typography component="dd" sx={{ m: 0, fontSize: 15, fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>
        {value} {unit}
      </Typography>
    </Box>
  );
}
