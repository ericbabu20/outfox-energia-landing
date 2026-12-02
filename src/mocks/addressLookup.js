import { signupConfig } from "../config/signup.js";
import { buildSampleCups } from "./cupsLookup.js";
import { wait } from "./wait.js";

/**
 * MOCK. Replace with a real address-to-supply look-up (distributor / SIPS data) before going live.
 * Nothing is sent anywhere: the answer is made up from the postcode digits.
 */

const distributors = [
  { name: "i-DE Redes Eléctricas", code: "0021" },
  { name: "UFD Distribución", code: "0022" },
  { name: "e-distribución", code: "0031" },
];

const samplePowersKw = [3.45, 4.6, 5.75, 6.9];

/**
 * @param {{ postcode: string }} address An address that has already passed validation.
 * @returns {Promise<{ cups: string, distributor: string, accessTariff: string, currentPowerKw: number }>}
 */
export async function lookUpAddress(address) {
  await wait(signupConfig.addressLookupDelayMs);
  const digits = String(address.postcode).replace(/\D/g, "").padStart(5, "0");
  const sum = [...digits].reduce((total, digit) => total + Number(digit), 0);
  const distributor = distributors[Number(digits[1]) % distributors.length];
  const body = `${distributor.code}${digits}0000${digits.slice(0, 3)}`.slice(0, 16);
  return {
    cups: buildSampleCups(body),
    distributor: distributor.name,
    accessTariff: "2.0TD",
    currentPowerKw: samplePowersKw[sum % samplePowersKw.length],
  };
}
