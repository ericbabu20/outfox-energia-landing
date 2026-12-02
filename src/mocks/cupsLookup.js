import { signupConfig } from "../config/signup.js";
import { cupsControl, normalizeId } from "../features/signup/validation.js";
import { wait } from "./wait.js";

/**
 * MOCK. Replace with the real CUPS look-up (distributor / SIPS data) before going live.
 * Nothing is sent anywhere: the answer is made up from the CUPS digits.
 */

const distributors = {
  "0021": "i-DE Redes Eléctricas",
  "0022": "UFD Distribución",
  "0031": "e-distribución",
};

const samplePowersKw = [3.45, 4.6, 5.75, 6.9];

/** A CUPS that passes validation, built from its digits. */
export function buildSampleCups(digits16) {
  return `ES${digits16}${cupsControl(digits16)}`;
}

export const sampleCups = buildSampleCups("0021000000000001");

/**
 * @param {string} cups A CUPS that has already passed validation.
 * @returns {Promise<{ distributor: string | null, accessTariff: string, currentPowerKw: number }>}
 *   `distributor` is null when the code is not one of the three we recognise; the UI then shows a generic label.
 */
export async function lookUpCups(cups) {
  await wait(signupConfig.cupsLookupDelayMs);
  const digits = normalizeId(cups).slice(2, 18);
  const sum = [...digits].reduce((total, digit) => total + Number(digit), 0);
  return {
    distributor: distributors[digits.slice(0, 4)] ?? null,
    accessTariff: "2.0TD",
    currentPowerKw: samplePowersKw[sum % samplePowersKw.length],
  };
}
