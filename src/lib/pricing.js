/**
 * Price maths for the signup prototype. Pure functions: the tariff and the
 * assumptions are passed in, so this file never imports the config.
 *
 * The estimate is always all-in: energy + power + electricity tax + meter
 * rental, then VAT on top. Nothing is hidden and there are no introductory
 * discounts.
 */

const round2 = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

/**
 * @param {{ energyPerKwh: number, powerP1PerKwDay: number, powerP2PerKwDay: number }} tariff
 * @param {{ kwP1: number, kwP2: number, kwhPerMonth: number }} usage
 * @param {{ billingDays: number, electricityTaxRate: number, vatRate: number, meterRentalPerMonth: number }} assumptions
 */
export function estimateMonthly(tariff, usage, assumptions) {
  const { kwP1, kwP2, kwhPerMonth } = usage;
  const { billingDays, electricityTaxRate, vatRate, meterRentalPerMonth } = assumptions;

  const power = (kwP1 * tariff.powerP1PerKwDay + kwP2 * tariff.powerP2PerKwDay) * billingDays;
  const energy = kwhPerMonth * tariff.energyPerKwh;
  const electricityTax = (power + energy) * electricityTaxRate;
  const beforeVat = power + energy + electricityTax + meterRentalPerMonth;
  const vat = beforeVat * vatRate;

  return {
    power: round2(power),
    energy: round2(energy),
    electricityTax: round2(electricityTax),
    meterRental: round2(meterRentalPerMonth),
    vat: round2(vat),
    total: round2(beforeVat + vat),
  };
}

/** Factor that turns a pre-tax unit rate into one with electricity tax and VAT. */
export function taxFactor({ electricityTaxRate, vatRate }) {
  return (1 + electricityTaxRate) * (1 + vatRate);
}

/** Unit rates as shown on a tariff card, with or without taxes. */
export function unitRates(tariff, withTax, assumptions) {
  const factor = withTax ? taxFactor(assumptions) : 1;
  return {
    energyPerKwh: tariff.energyPerKwh * factor,
    powerP1PerKwDay: tariff.powerP1PerKwDay * factor,
    powerP2PerKwDay: tariff.powerP2PerKwDay * factor,
  };
}
