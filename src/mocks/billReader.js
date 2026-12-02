import { signupConfig } from "../config/signup.js";
import { sampleCups } from "./cupsLookup.js";
import { wait } from "./wait.js";

/**
 * MOCK. Replace with a real document-reading service before going live.
 * The file the customer picks is never read, stored or sent: we only wait,
 * then hand back the same sample data every time.
 */

export const sampleBill = {
  person: {
    docType: "dni",
    docNumber: "12345678Z",
    name: "Lucía",
    surname1: "García",
    surname2: "Romero",
  },
  supply: {
    cups: sampleCups,
    distributor: "i-DE Redes Eléctricas",
    accessTariff: "2.0TD",
    currentPowerKw: 4.6,
    address: {
      roadType: "calle",
      roadName: "Mayor",
      number: "12",
      floor: "3",
      door: "B",
      postcode: "28013",
      town: "Madrid",
      province: "28",
    },
  },
  kwhPerMonth: 238,
};

/** @param {File} _file The chosen file. Deliberately ignored. */
export async function readBill(_file) {
  await wait(signupConfig.billReadDelayMs);
  return structuredClone(sampleBill);
}
