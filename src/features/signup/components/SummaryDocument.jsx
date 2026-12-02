import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { legal } from "../../../config/legal.js";
import { pricingAssumptions } from "../../../config/tariffs";
import { fmt, formatMoney, formatNumber, formatRate } from "../format";
import { addressLine, documentLine, fullName } from "../helpers";
import { unitRates } from "../pricing";
import { useSignup } from "../SignupContext";
import { DefinitionList } from "./Bits";
import { bodySx, colors, innerCardSx, subheadingSx } from "./fieldSx";

/**
 * The "Documento resumen": the key facts of this customer's contract, then the
 * standard sections. The wording is a placeholder until Legal approves it.
 * The customer has to scroll to the last line before the consents unlock.
 */
export function SummaryDocument() {
  const { copy, locale, state, selectedTariff, power, kwhPerMonth, estimateFor } = useSignup();
  const doc = copy.docs.summary;
  const tariffCopy = selectedTariff ? copy.tariffs[selectedTariff.id] : null;
  const rates = selectedTariff ? unitRates(selectedTariff, true, pricingAssumptions) : null;
  const estimate = selectedTariff ? estimateFor(selectedTariff) : null;
  const supply = state.home.supply;
  const vars = { company: legal.companyName, nif: legal.nif, address: legal.address };
  const taxNote = ` (${doc.taxIncluded})`;
  const kw = (value) => `${formatNumber(value, locale)} kW`;

  const methodLabel = state.payment.method === "debit" ? copy.review.methodDebit : copy.review.methodTransfer;
  const supplyLabel = [supply?.cups, supply?.address ? addressLine(supply.address, copy, locale) : null].filter(Boolean).join(" · ");
  const durationLabel = selectedTariff?.fixedMonths
    ? `${doc.facts.durationValue}. ${fmt(copy.price.fixed, { months: selectedTariff.fixedMonths })}`
    : doc.facts.durationValue;

  return (
    <Box>
      <Box sx={{ ...innerCardSx, mb: 3 }}>
        <Typography component="h3" sx={{ ...subheadingSx, mb: 1.5 }}>
          {doc.factsTitle}
        </Typography>
        <DefinitionList
          rows={[
            [doc.facts.holder, fullName(state.details)],
            [doc.facts.document, documentLine(state.details, copy)],
            [doc.facts.supply, supplyLabel],
            [doc.facts.tariff, tariffCopy?.name],
            [doc.facts.energy, rates && `${formatRate(rates.energyPerKwh, locale)} ${copy.price.unitKwh}${taxNote}`],
            [doc.facts.power1, rates && `${formatRate(rates.powerP1PerKwDay, locale)} ${copy.price.unitKwDay}${taxNote}`],
            [doc.facts.power2, rates && `${formatRate(rates.powerP2PerKwDay, locale)} ${copy.price.unitKwDay}${taxNote}`],
            [doc.facts.contractedPower, `P1 ${kw(power.kw)} · P2 ${kw(power.kw)}`],
            [
              doc.facts.estimate,
              estimate && `${fmt(copy.price.estimateValue, { amount: formatMoney(estimate.total, locale) })} (${formatNumber(kwhPerMonth, locale, 0)} kWh)`,
            ],
            [doc.facts.duration, durationLabel],
            [doc.facts.payment, methodLabel],
          ]}
        />
      </Box>

      {doc.sections.map((section) => (
        <Box key={section.heading} component="section" sx={{ mb: 2.5 }}>
          <Typography component="h3" sx={{ ...subheadingSx, mb: 0.75 }}>
            {section.heading}
          </Typography>
          {section.paragraphs.map((paragraph) => (
            <Typography key={paragraph} sx={{ ...bodySx, color: colors.text, mb: 1 }}>
              {fmt(paragraph, vars)}
            </Typography>
          ))}
        </Box>
      ))}

      <Typography
        id="summary-document-end"
        sx={{ ...bodySx, mt: 3, pt: 2, borderTop: `1px solid ${colors.hairline}`, color: colors.mint, fontWeight: 600 }}
      >
        {doc.end}
      </Typography>
    </Box>
  );
}
