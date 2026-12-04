import assert from "node:assert/strict";
import { test } from "node:test";
import { recommendedTariffId } from "./recommend.js";

const tariffs = [
  { id: "a", recommendedFor: ["medio"] },
  { id: "b", recommendedFor: ["alto"] },
  { id: "c", recommendedFor: ["bajo"] },
];

test("each usage level recommends its own tariff", () => {
  assert.equal(recommendedTariffId(tariffs, "bajo"), "c");
  assert.equal(recommendedTariffId(tariffs, "medio"), "a");
  assert.equal(recommendedTariffId(tariffs, "alto"), "b");
});

test("the badge moves when the usage level changes", () => {
  const picks = new Set(["bajo", "medio", "alto"].map((level) => recommendedTariffId(tariffs, level)));
  assert.equal(picks.size, 3);
});

test("no recommendation when nothing matches", () => {
  assert.equal(recommendedTariffId(tariffs, "enorme"), null);
  assert.equal(recommendedTariffId([], "medio"), null);
});

test("config/tariffs.ts: every usage level has exactly one recommended tariff", async () => {
  const { tariffs, usageLevels } = await import("../config/tariffs.ts");
  for (const level of Object.keys(usageLevels)) {
    const matches = tariffs.filter((tariff) => tariff.recommendedFor.includes(level));
    assert.equal(matches.length, 1, `usage "${level}" is recommended by ${matches.length} tariffs`);
  }
});
