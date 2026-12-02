import assert from "node:assert/strict";
import test from "node:test";
import { suggestLowerPower, yearlySaving } from "./powerAdvice.js";

const typical = { bajo: 3.45, medio: 4.6, alto: 6.9 };
const tariff = { energyPerKwh: 0.13, powerP1PerKwDay: 0.09, powerP2PerKwDay: 0.04 };
const assumptions = { billingDays: 30, electricityTaxRate: 0.05, vatRate: 0.21, meterRentalPerMonth: 0.81 };

test("suggests a lower power when the current one is above what the usage needs", () => {
  assert.deepEqual(suggestLowerPower({ currentKw: 5.75, usageId: "bajo", typicalPowerKwByUsage: typical }), {
    suggestedKw: 3.45,
    currentKw: 5.75,
  });
  assert.deepEqual(suggestLowerPower({ currentKw: 9.2, usageId: "alto", typicalPowerKwByUsage: typical })?.suggestedKw, 6.9);
});

test("suggests nothing when the power matches or is below the usual one", () => {
  assert.equal(suggestLowerPower({ currentKw: 4.6, usageId: "medio", typicalPowerKwByUsage: typical }), null);
  assert.equal(suggestLowerPower({ currentKw: 3.45, usageId: "medio", typicalPowerKwByUsage: typical }), null);
});

test("suggests nothing when the current power is unknown or the usage is not recognised", () => {
  assert.equal(suggestLowerPower({ currentKw: null, usageId: "medio", typicalPowerKwByUsage: typical }), null);
  assert.equal(suggestLowerPower({ currentKw: 5, usageId: "enorme", typicalPowerKwByUsage: typical }), null);
});

test("yearly saving comes from the power charge only and is never negative", () => {
  const saving = yearlySaving({ tariff, fromKw: 5.75, toKw: 3.45, assumptions });
  // (5.75 - 3.45) kW * (0.09 + 0.04) EUR/kW/day * 30 days * 12 months = 107.64 EUR,
  // then electricity tax (5 %) and VAT (21 %): 107.64 * 1.05 * 1.21 = 136.76 EUR.
  assert.ok(Math.abs(saving - 136.76) < 0.5, `unexpected saving ${saving}`);
  assert.equal(yearlySaving({ tariff, fromKw: 3.45, toKw: 5.75, assumptions }), 0);
  assert.equal(yearlySaving({ tariff, fromKw: 4.6, toKw: 4.6, assumptions }), 0);
});
