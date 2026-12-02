import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { signupConfig } from "../../../config/signup.js";
import { pricingAssumptions, usageLevels } from "../../../config/tariffs";
import { Note, Pill } from "../components/Bits";
import { TextInput } from "../components/Fields";
import {
  bodySx,
  choiceSx,
  colors,
  innerCardSx,
  legendSx,
  primaryButtonSx,
  selectedChoiceSx,
  subheadingSx,
  textButtonSx,
} from "../components/fieldSx";
import { InfoTip } from "../components/InfoTip";
import { StepShell } from "../components/StepShell";
import { useStepForm } from "../components/useStepForm";
import { fmt, formatMoney, formatNumber, formatPercent, formatRate } from "../format";
import { errorMessage } from "../helpers";
import { suggestLowerPower, yearlySaving } from "../powerAdvice";
import { unitRates } from "../pricing";
import { useSignup } from "../SignupContext";
import { knownPowerKw, validatePrice } from "../stepValidators";

const usageButtonSx = {
  flexDirection: "column",
  alignItems: "flex-start",
  textAlign: "left",
  gap: "2px",
  minHeight: 64,
  px: { xs: 1.25, sm: 2 },
  py: 1,
  color: colors.text,
  textTransform: "none",
  borderColor: colors.border,
  "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
  "&.Mui-selected": { ...selectedChoiceSx, "&:hover": selectedChoiceSx["&:hover"] },
  "&.Mui-focusVisible": { outline: "2px solid #fff", outlineOffset: -4, zIndex: 1 },
};

/** Step 2. The price, before any personal details. All-in per month first, then the unit rates. */
export function PriceStep() {
  const { copy, locale, state, set, patch, next, tariffs, power, kwhPerMonth, estimateFor, selectedTariff } = useSignup();
  const c = copy.price;
  const form = useStepForm(validatePrice(state));
  const [openDetails, setOpenDetails] = useState({});
  const range = signupConfig.powerRangeKw;
  const known = knownPowerKw(state);
  const changing = state.power.choice === "change";
  const kwText = (kw) => formatNumber(kw, locale);

  const usageText = (id) => c.usage[id].label.toLowerCase();
  const assumptions = fmt(c.assumptions, {
    power: kwText(power.kw),
    source: c.powerSource[power.source],
    usage: usageText(state.usage),
    kwh: formatNumber(kwhPerMonth, locale, 0),
    days: pricingAssumptions.billingDays,
    meter: formatMoney(pricingAssumptions.meterRentalPerMonth, locale),
  });
  const taxNote = state.taxOn
    ? fmt(c.taxOnNote, {
        vat: formatPercent(pricingAssumptions.vatRate, locale),
        tax: formatPercent(pricingAssumptions.electricityTaxRate, locale),
      })
    : c.taxOffNote;

  // Power advice: only when we know the current power and it looks high for this usage.
  const advice = suggestLowerPower({
    currentKw: known,
    usageId: state.usage,
    typicalPowerKwByUsage: signupConfig.typicalPowerKwByUsage,
  });
  const adviceApplied = Boolean(advice) && power.source === "chosen" && power.kw <= advice.suggestedKw + 0.001;
  const adviceTariff =
    selectedTariff ?? tariffs.reduce((best, tariff) => (estimateFor(tariff).total < estimateFor(best).total ? tariff : best), tariffs[0]);
  const saving = advice
    ? yearlySaving({ tariff: adviceTariff, fromKw: advice.currentKw, toKw: advice.suggestedKw, assumptions: pricingAssumptions })
    : 0;

  const choose = (tariffId) => {
    set("tariffId", tariffId);
    form.touch("tariffId");
  };
  const applyAdvice = () => patch("power", { choice: "change", custom: kwText(advice.suggestedKw) });
  const error = form.shown("tariffId");

  return (
    <StepShell
      title={c.title}
      lead={c.lead}
      fox="price"
      form={form}
      onContinue={() => {
        if (form.attempt()) next();
      }}
    >
      <Stack sx={{ gap: 3 }}>
        <Note>
          <Box component="span" sx={{ display: "block" }}>
            {c.illustrative}
          </Box>
          <Box component="span" sx={{ display: "block", fontWeight: 600, mt: 0.5 }}>
            {copy.noCalls}
          </Box>
        </Note>

        {/* Usage */}
        <Box component="fieldset" sx={{ m: 0, p: 0, border: 0, minWidth: 0 }}>
          <FormLabel component="legend" id="usage-legend" sx={legendSx}>
            {c.usageLegend}
          </FormLabel>
          <FormHelperText sx={{ ml: 0, mt: 0, mb: 1, color: colors.muted, fontSize: "0.875rem" }}>
            {state.usageFromBill ? fmt(c.usageFromBill, { kwh: formatNumber(state.usageFromBill, locale, 0) }) : c.usageHelp}
          </FormHelperText>
          <ToggleButtonGroup
            exclusive
            fullWidth
            value={state.usage}
            onChange={(_event, value) => value && set("usage", value)}
            aria-labelledby="usage-legend"
            sx={{ "& .MuiToggleButtonGroup-grouped": { borderColor: colors.border } }}
          >
            {Object.keys(usageLevels).map((id) => (
              <ToggleButton key={id} value={id} sx={usageButtonSx}>
                <Box component="span" sx={{ fontWeight: 600, fontSize: "1rem" }}>
                  {c.usage[id].label}
                </Box>
                <Box component="span" sx={{ fontSize: "0.8125rem", lineHeight: 1.3, opacity: 0.95 }}>
                  {fmt(c.usageKwh, { kwh: formatNumber(usageLevels[id].kwhPerMonth, locale, 0) })}
                </Box>
                <Box component="span" sx={{ fontSize: "0.75rem", lineHeight: 1.3, opacity: 0.85, display: { xs: "none", sm: "block" } }}>
                  {c.usage[id].hint}
                </Box>
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>

        {/* Power */}
        <Box component="section" aria-labelledby="power-title" sx={{ ...innerCardSx, display: "flex", flexDirection: "column", gap: 1.5 }}>
          <Typography id="power-title" component="h2" sx={subheadingSx}>
            {c.powerTitle}
            <InfoTip tip="power" />
          </Typography>
          <Typography sx={{ ...bodySx, fontSize: "0.9375rem" }}>
            {known ? fmt(c.powerNow, { kw: kwText(known) }) : fmt(c.powerUnknown, { kw: kwText(power.kw) })}
          </Typography>

          {advice && !adviceApplied && (
            <Note tone="warning" title={c.advice.title} role="status">
              <Typography sx={{ m: 0, color: colors.text, fontSize: "0.9375rem", lineHeight: 1.5 }}>
                {fmt(c.advice.text, {
                  usage: usageText(state.usage),
                  suggested: kwText(advice.suggestedKw),
                  current: kwText(advice.currentKw),
                  saving: formatMoney(saving, locale),
                  tariff: copy.tariffs[adviceTariff.id].name,
                })}
              </Typography>
              <Typography sx={{ m: 0, mt: 0.75, color: colors.muted, fontSize: "0.875rem", lineHeight: 1.45 }}>{c.advice.risk}</Typography>
              <Box sx={{ mt: 1.5 }}>
                <Button type="button" variant="contained" onClick={applyAdvice} sx={primaryButtonSx}>
                  {fmt(c.advice.apply, { kw: kwText(advice.suggestedKw) })}
                </Button>
              </Box>
            </Note>
          )}
          {adviceApplied && (
            <Typography role="status" sx={{ m: 0, color: colors.mint, fontWeight: 500, fontSize: "0.9375rem" }}>
              {fmt(c.advice.applied, { kw: kwText(power.kw) })}
            </Typography>
          )}

          <FormControl component="fieldset">
            <FormLabel component="legend" sx={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
              {c.powerTitle}
            </FormLabel>
            <RadioGroup row name="powerChoice" value={state.power.choice} onChange={(event) => patch("power", { choice: event.target.value })}>
              <FormControlLabel
                value="keep"
                control={<Radio sx={choiceSx} />}
                label={fmt(known ? c.powerKeep : c.powerUseTypical, { kw: kwText(known ?? power.kw) })}
                sx={{ m: 0, mr: 2, "& .MuiFormControlLabel-label": { color: colors.text } }}
              />
              <FormControlLabel
                value="change"
                control={<Radio sx={choiceSx} />}
                label={c.powerChange}
                sx={{ m: 0, "& .MuiFormControlLabel-label": { color: colors.text } }}
              />
            </RadioGroup>
          </FormControl>

          {changing && (
            <Stack sx={{ gap: 1.5 }}>
              <Box sx={{ maxWidth: 320 }}>
                <TextInput
                  id="powerKw"
                  label={c.powerLabel}
                  value={state.power.custom}
                  onChange={(value) => patch("power", { custom: value })}
                  onBlur={() => form.touch("powerKw")}
                  error={errorMessage(copy, form.shown("powerKw"))}
                  help={fmt(c.powerHelp, {
                    min: range.min,
                    max: range.max,
                    common: signupConfig.commonPowersKw.map(kwText).join(", "),
                  })}
                  info="periods"
                  inputMode="decimal"
                  autoComplete="off"
                />
              </Box>
              <Typography sx={{ ...bodySx, fontSize: "0.875rem" }}>{c.powerFee}</Typography>
            </Stack>
          )}
        </Box>

        {/* Tariffs */}
        <Box data-field="tariffId">
          <FormControl component="fieldset" error={Boolean(error)} sx={{ width: "100%" }}>
            <FormLabel component="legend" id="tariff-legend" sx={legendSx}>
              {c.groupLabel}
            </FormLabel>
            <Box sx={{ mb: 1.5 }}>
              <FormControlLabel
                sx={{ m: 0, "& .MuiFormControlLabel-label": { color: colors.text, fontSize: "0.9375rem" } }}
                control={
                  <Switch
                    checked={state.taxOn}
                    onChange={(event) => set("taxOn", event.target.checked)}
                    slotProps={{ input: { "aria-describedby": "tax-note" } }}
                    sx={{
                      "& .MuiSwitch-switchBase.Mui-checked": { color: colors.lilac },
                      "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: colors.lilac, opacity: 0.6 },
                      "& .MuiSwitch-track": { bgcolor: "#fff", opacity: 0.4 },
                      "& .Mui-focusVisible .MuiSwitch-thumb": { outline: "2px solid #fff", outlineOffset: 2 },
                    }}
                  />
                }
                label={c.taxToggle}
              />
              <Typography id="tax-note" sx={{ m: 0, ml: "58px", color: colors.muted, fontSize: "0.8125rem" }}>
                {taxNote}
              </Typography>
            </Box>

            <RadioGroup
              name="tariff"
              value={state.tariffId ?? ""}
              onChange={(event) => choose(event.target.value)}
              aria-labelledby="tariff-legend"
              aria-describedby={error ? "tariff-error" : undefined}
              sx={{ gap: 2 }}
            >
              {tariffs.map((tariff) => {
                const info = copy.tariffs[tariff.id];
                const selected = state.tariffId === tariff.id;
                const estimate = estimateFor(tariff);
                const rates = unitRates(tariff, state.taxOn, pricingAssumptions);
                const detailsOpen = Boolean(openDetails[tariff.id]);
                const detailsId = `details-${tariff.id}`;
                return (
                  <Box
                    key={tariff.id}
                    onClick={(event) => {
                      if (!event.target.closest("button, a, input, label")) choose(tariff.id);
                    }}
                    sx={{
                      ...innerCardSx,
                      border: `2px solid ${selected ? colors.lilac : "rgba(255, 255, 255, 0.16)"}`,
                      bgcolor: selected ? "rgba(192, 132, 252, 0.1)" : innerCardSx.bgcolor,
                      cursor: "pointer",
                    }}
                  >
                    <Stack direction={{ xs: "column", sm: "row" }} sx={{ justifyContent: "space-between", gap: 2 }}>
                      <Box sx={{ minWidth: 0 }}>
                        <FormControlLabel
                          value={tariff.id}
                          sx={{ m: 0, alignItems: "flex-start" }}
                          control={<Radio sx={{ ...choiceSx, mt: "-2px" }} />}
                          label={
                            <Box sx={{ pt: "6px" }}>
                              <Typography component="span" sx={{ display: "block", color: colors.text, fontSize: "1.125rem", fontWeight: 600 }}>
                                {info.name}
                              </Typography>
                              <Typography component="span" sx={{ display: "block", color: colors.muted, fontSize: "0.9375rem" }}>
                                {info.tagline}
                              </Typography>
                            </Box>
                          }
                        />
                        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mt: 1, ml: "34px" }}>
                          {tariff.noLockIn && <Pill>{c.noLockIn}</Pill>}
                          {tariff.fixedMonths ? (
                            <Pill>{fmt(c.fixed, { months: tariff.fixedMonths })}</Pill>
                          ) : (
                            <Pill tone="lilac">{c.reviewable}</Pill>
                          )}
                          {selected && <Pill tone="lilac">{c.selected}</Pill>}
                        </Stack>
                        {info.fit && (
                          <Typography sx={{ m: 0, mt: 1, ml: "34px", color: colors.muted, fontSize: "0.875rem" }}>{info.fit}</Typography>
                        )}
                      </Box>
                      <Box sx={{ textAlign: { sm: "right" }, flex: "none" }}>
                        <Typography component="span" sx={{ display: "block", color: colors.muted, fontSize: "0.8125rem" }}>
                          {c.estimateLabel}
                        </Typography>
                        <Typography
                          component="span"
                          sx={{ display: "block", fontFamily: '"DM Sans", sans-serif', fontSize: "2rem", fontWeight: 500, lineHeight: 1.15, letterSpacing: "-0.03em", color: colors.text }}
                        >
                          {fmt(c.estimateValue, { amount: formatMoney(estimate.total, locale) })}
                        </Typography>
                        <Typography component="span" sx={{ display: "block", color: colors.mint, fontSize: "0.8125rem" }}>
                          {c.estimateTax}
                        </Typography>
                      </Box>
                    </Stack>

                    <Typography sx={{ m: 0, mt: 1.5, color: colors.muted, fontSize: "0.8125rem", lineHeight: 1.45 }}>{assumptions}</Typography>

                    <Box
                      sx={{
                        mt: 2,
                        pt: 1.5,
                        borderTop: `1px solid ${colors.hairline}`,
                        display: "grid",
                        gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(3, minmax(0, 1fr))" },
                        gap: { xs: 1, sm: 2 },
                      }}
                    >
                      {[
                        [c.rateEnergy, rates.energyPerKwh, c.unitKwh, false],
                        [c.ratePower1, rates.powerP1PerKwDay, c.unitKwDay, true],
                        [c.ratePower2, rates.powerP2PerKwDay, c.unitKwDay, true],
                      ].map(([label, value, unit, periodTip]) => (
                        <Box key={label} sx={{ display: "flex", flexDirection: { xs: "row", sm: "column" }, justifyContent: "space-between", gap: "2px" }}>
                          <Typography component="span" sx={{ color: colors.faint, fontSize: "0.8125rem" }}>
                            {label}
                            {periodTip && <InfoTip tip="periods" />}
                          </Typography>
                          <Typography component="span" sx={{ color: colors.text, fontSize: "0.9375rem", fontWeight: 500 }}>
                            {formatRate(value, locale)} {unit}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    <Button
                      type="button"
                      onClick={() => setOpenDetails((current) => ({ ...current, [tariff.id]: !current[tariff.id] }))}
                      aria-expanded={detailsOpen}
                      aria-controls={detailsId}
                      sx={{ ...textButtonSx, mt: 1, ml: -1.5 }}
                    >
                      {detailsOpen ? copy.nav.hideDetails : copy.nav.seeDetails}
                    </Button>
                    <Collapse in={detailsOpen} id={detailsId} unmountOnExit>
                      <Box component="ul" sx={{ m: 0, mt: 0.5, pl: "1.25rem", color: colors.text, fontSize: "0.9375rem", lineHeight: 1.55 }}>
                        {info.details.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </Box>
                    </Collapse>
                  </Box>
                );
              })}
            </RadioGroup>
            {error && (
              <FormHelperText id="tariff-error" sx={{ ml: 0, mt: 1, color: colors.error, fontSize: "0.9375rem" }}>
                {errorMessage(copy, error)}
              </FormHelperText>
            )}
          </FormControl>
        </Box>
      </Stack>
    </StepShell>
  );
}
