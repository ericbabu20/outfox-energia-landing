import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { estimateMonthly, taxFactor, unitRates } from "./pricing.js";
import {
  cupsControl,
  latestAdultBirthDate,
  maskIban,
  parsePower,
  validateBirthDate,
  validateCups,
  validateDocument,
  validateEmail,
  validateIban,
  validateMobile,
  validatePostcode,
  validatePower,
  validateSmsCode,
} from "./validation.js";

describe("documents", () => {
  it("accepts a DNI with the right check letter", () => {
    assert.equal(validateDocument("dni", "12345678Z"), null);
    assert.equal(validateDocument("dni", " 12345678-z "), null);
  });
  it("rejects a DNI with the wrong letter or shape", () => {
    assert.equal(validateDocument("dni", "12345678A"), "dniLetter");
    assert.equal(validateDocument("dni", "1234567Z"), "dniFormat");
    assert.equal(validateDocument("dni", ""), "required");
  });
  it("accepts and rejects NIE numbers", () => {
    assert.equal(validateDocument("nie", "X1234567L"), null);
    assert.equal(validateDocument("nie", "X1234567A"), "nieLetter");
    assert.equal(validateDocument("nie", "A1234567L"), "nieFormat");
  });
  it("checks the passport shape only", () => {
    assert.equal(validateDocument("passport", "AB123456"), null);
    assert.equal(validateDocument("passport", "AB1"), "passportFormat");
  });
});

describe("CUPS", () => {
  const digits = "0021000000000001";
  const valid = `ES${digits}${cupsControl(digits)}`;

  it("accepts a CUPS whose control letters match", () => {
    assert.equal(validateCups(valid), null);
    assert.equal(validateCups(`${valid}0F`), null);
    assert.equal(validateCups(valid.toLowerCase().replace(/(.{4})/g, "$1 ")), null);
  });
  it("rejects wrong control letters, shape and length", () => {
    const wrong = `ES${digits}${cupsControl(digits) === "AA" ? "BB" : "AA"}`;
    assert.equal(validateCups(wrong), "cupsControl");
    assert.equal(validateCups("ES12"), "cupsFormat");
    assert.equal(validateCups(`PT${digits}${cupsControl(digits)}`), "cupsFormat");
    assert.equal(validateCups(""), "required");
  });
});

describe("IBAN", () => {
  it("accepts a valid Spanish IBAN, with or without spaces", () => {
    assert.equal(validateIban("ES9121000418450200051332"), null);
    assert.equal(validateIban("ES91 2100 0418 4502 0005 1332"), null);
  });
  it("rejects bad checksums, other countries and wrong lengths", () => {
    assert.equal(validateIban("ES9121000418450200051333"), "ibanChecksum");
    assert.equal(validateIban("GB82WEST12345698765432"), "ibanCountry");
    assert.equal(validateIban("ES91210004184502000513"), "ibanLength");
    assert.equal(validateIban("ES91-2100"), "ibanFormat");
  });
  it("masks all but the last four characters", () => {
    assert.match(maskIban("ES9121000418450200051332"), /^ES91 •+ ?[•\s]*1332$/);
    assert.ok(maskIban("ES9121000418450200051332").endsWith("1332"));
  });
});

describe("personal data", () => {
  const today = new Date(2026, 11, 1);

  it("enforces 18+", () => {
    assert.equal(validateBirthDate("1990-05-20", today), null);
    assert.equal(validateBirthDate("2008-12-01", today), null);
    assert.equal(validateBirthDate("2008-12-02", today), "underage");
    assert.equal(validateBirthDate("2027-01-01", today), "dateFuture");
    assert.equal(validateBirthDate("1990-02-31", today), "dateFormat");
    assert.equal(validateBirthDate("", today), "required");
  });
  it("gives the latest adult birth date", () => {
    assert.equal(latestAdultBirthDate(today), "2008-12-01");
  });
  it("accepts Spanish mobiles only", () => {
    assert.equal(validateMobile("612 345 678"), null);
    assert.equal(validateMobile("+34 712345678"), null);
    assert.equal(validateMobile("912345678"), "phoneFormat");
    assert.equal(validateMobile("61234"), "phoneFormat");
  });
  it("checks email shape", () => {
    assert.equal(validateEmail("lucia@example.com"), null);
    assert.equal(validateEmail("lucia@example"), "emailFormat");
  });
  it("checks postcode and its province", () => {
    assert.equal(validatePostcode("28013", "28"), null);
    assert.equal(validatePostcode("28013", "08"), "postcodeProvince");
    assert.equal(validatePostcode("99999"), "postcodeFormat");
    assert.equal(validatePostcode("2801"), "postcodeFormat");
  });
  it("checks power range and accepts a decimal comma", () => {
    const range = { min: 1, max: 15 };
    assert.equal(parsePower("4,6"), 4.6);
    assert.equal(validatePower("4,6", range), null);
    assert.equal(validatePower("0.5", range), "powerRange");
    assert.equal(validatePower("16", range), "powerRange");
    assert.equal(validatePower("abc", range), "powerNumber");
  });
  it("checks the SMS code shape", () => {
    assert.equal(validateSmsCode("123456"), null);
    assert.equal(validateSmsCode("12345"), "codeFormat");
  });
});

describe("pricing", () => {
  const tariff = { energyPerKwh: 0.14, powerP1PerKwDay: 0.09, powerP2PerKwDay: 0.04 };
  const assumptions = { billingDays: 30, electricityTaxRate: 0.05, vatRate: 0.21, meterRentalPerMonth: 0.8 };

  it("adds everything up, with taxes, into one all-in total", () => {
    const result = estimateMonthly(tariff, { kwP1: 4, kwP2: 4, kwhPerMonth: 250 }, assumptions);
    // power: (4*0.09 + 4*0.04) * 30 = 15.6; energy: 250 * 0.14 = 35
    assert.equal(result.power, 15.6);
    assert.equal(result.energy, 35);
    // tax: 50.6 * 0.05 = 2.53; before VAT: 50.6 + 2.53 + 0.8 = 53.93; VAT 11.3253
    assert.equal(result.electricityTax, 2.53);
    assert.equal(result.vat, 11.33);
    assert.equal(result.total, 65.26);
  });
  it("shows unit rates with and without taxes", () => {
    const withTax = unitRates(tariff, true, assumptions);
    const without = unitRates(tariff, false, assumptions);
    assert.equal(without.energyPerKwh, 0.14);
    assert.ok(Math.abs(withTax.energyPerKwh - 0.14 * taxFactor(assumptions)) < 1e-12);
    assert.ok(withTax.powerP1PerKwDay > without.powerP1PerKwDay);
  });
});
