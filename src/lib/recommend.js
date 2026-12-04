/**
 * Which tariff gets the "Recomendada para ti" badge for a usage level (bajo / medio / alto).
 * The rule is each tariff's `recommendedFor` list in src/config/tariffs.ts. Returns the tariff id, or null.
 * @param {{ id: string, recommendedFor?: string[] }[]} tariffs
 * @param {string} usageId
 */
export function recommendedTariffId(tariffs, usageId) {
  return tariffs.find((tariff) => tariff.recommendedFor?.includes(usageId))?.id ?? null;
}
