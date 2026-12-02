import { estimateMonthly } from "../../lib/pricing.js";

/**
 * Contracted-power advice. Pure functions, so they can be tested without React.
 * MOCK maths: a rough "typical power for this usage" rule, not a real load study.
 */

/**
 * Suggest a lower power when the customer's current power is higher than what a home with that
 * usage typically needs.
 *
 * @param {{ currentKw: number | null, usageId: string, typicalPowerKwByUsage: Record<string, number> }} input
 * @returns {{ suggestedKw: number, currentKw: number } | null} `null` when there is nothing to suggest.
 */
export function suggestLowerPower({ currentKw, usageId, typicalPowerKwByUsage }) {
  const typical = typicalPowerKwByUsage[usageId];
  if (typeof currentKw !== "number" || !Number.isFinite(currentKw) || !typical) return null;
  if (currentKw <= typical + 0.001) return null;
  return { suggestedKw: typical, currentKw };
}

/**
 * Estimated saving in a year (euros, taxes included) from going from `fromKw` to `toKw` with a tariff.
 * Energy cancels out, so only the power charge matters. Never negative.
 */
export function yearlySaving({ tariff, fromKw, toKw, assumptions }) {
  const usage = (kw) => ({ kwP1: kw, kwP2: kw, kwhPerMonth: 0 });
  const before = estimateMonthly(tariff, usage(fromKw), assumptions).total;
  const after = estimateMonthly(tariff, usage(toKw), assumptions).total;
  return Math.max(0, Math.round((before - after) * 12 * 100) / 100);
}
