import assert from "node:assert/strict";
import test from "node:test";
import { validateCups } from "../features/signup/validation.js";
import { lookUpAddress } from "./addressLookup.js";
import { sampleCups, lookUpCups } from "./cupsLookup.js";

test("the sample CUPS passes the real CUPS validation", () => {
  assert.equal(validateCups(sampleCups), null);
});

test("the mock address look-up returns a supply with a valid CUPS", async () => {
  const supply = await lookUpAddress({ postcode: "28013" });
  assert.equal(validateCups(supply.cups), null);
  assert.equal(supply.accessTariff, "2.0TD");
  assert.ok(supply.currentPowerKw > 0);
  assert.ok(supply.distributor.length > 0);
});

test("the mock CUPS look-up gives the same answer for the same CUPS", async () => {
  const first = await lookUpCups(sampleCups);
  const second = await lookUpCups(sampleCups);
  assert.deepEqual(first, second);
  assert.equal(first.accessTariff, "2.0TD");
});
