/**
 * ILLUSTRATIVE PRICES. PROTOTYPE ONLY.
 *
 * Every number in this file is a placeholder. None of them is an offer.
 * Commercial: replace the prices here and nothing else needs to change.
 * Names, taglines and "ver detalles" wording live in src/lib/i18n/signup.js
 * under `tariffs`, keyed by the same `id`.
 *
 * Prices here are BEFORE taxes. The site adds electricity tax and VAT (see
 * `pricingAssumptions`) and shows the all-in monthly estimate first.
 * Do not add introductory discounts: the estimate must be the real price.
 */

export type UsageLevelId = "bajo" | "medio" | "alto";

export interface Tariff {
  /** Key into `tariffs` in src/lib/i18n/signup.js. */
  id: string;
  /** Energy price, € per kWh, before taxes. */
  energyPerKwh: number;
  /** Contracted power P1 (peak and standard hours), € per kW per day, before taxes. */
  powerP1PerKwDay: number;
  /** Contracted power P2 (off-peak hours), € per kW per day, before taxes. */
  powerP2PerKwDay: number;
  /** Months the price is fixed, or null when the price can be reviewed. */
  fixedMonths: number | null;
  /** Always true today: no tariff has a lock-in period. */
  noLockIn: boolean;
}

/** How much electricity a household uses in a month. Drives the estimate. */
export const usageLevels: Record<UsageLevelId, { kwhPerMonth: number }> = {
  bajo: { kwhPerMonth: 150 },
  medio: { kwhPerMonth: 270 },
  alto: { kwhPerMonth: 450 },
};

export const defaultUsage: UsageLevelId = "medio";

/** Assumptions behind every monthly estimate. They are shown to the customer under the price. */
export const pricingAssumptions = {
  /** Days in the month used for the power charge. */
  billingDays: 30,
  /** Electricity tax (impuesto sobre la electricidad), applied to energy + power. */
  electricityTaxRate: 0.0511269632,
  /** VAT (IVA), applied to everything. */
  vatRate: 0.21,
  /** Meter rental (alquiler del contador), € per month, before VAT. */
  meterRentalPerMonth: 0.81,
};

/** Power used for the estimates on the home page, until the customer says what they have (kW). */
export const typicalPowerKw = 4.6;

/** Up to three tariffs are shown. Extra entries are ignored. */
export const tariffs: Tariff[] = [
  {
    id: "estable",
    energyPerKwh: 0.1389,
    powerP1PerKwDay: 0.0912,
    powerP2PerKwDay: 0.0371,
    fixedMonths: 12,
    noLockIn: true,
  },
  {
    id: "flexible",
    energyPerKwh: 0.1259,
    powerP1PerKwDay: 0.0912,
    powerP2PerKwDay: 0.0371,
    fixedMonths: null,
    noLockIn: true,
  },
  {
    id: "compacta",
    energyPerKwh: 0.1519,
    powerP1PerKwDay: 0.0742,
    powerP2PerKwDay: 0.0301,
    fixedMonths: 12,
    noLockIn: true,
  },
];
