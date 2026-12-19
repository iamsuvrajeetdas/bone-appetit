import { test } from "node:test";
import assert from "node:assert/strict";
import { PACKS, findItem, lookupKey, inr } from "./catalog.js";

test("monthly is 10% off one-time, rounded down to whole rupees", () => {
  for (const p of PACKS) assert.equal(p.monthly, Math.floor((p.once * 0.9) / 100) * 100);
});

test("INR price points", () => {
  assert.deepEqual(PACKS.map((p) => [p.once, p.monthly]), [[349900, 314900], [599900, 539900], [949900, 854900]]);
});

test("findItem rejects unknown input", () => {
  assert.equal(findItem("original", "7", "once"), null);
  assert.equal(findItem("bacon", "12", "once"), null);
  assert.equal(findItem("original", "12", "yearly"), null);
  assert.equal(findItem("original", "12", "monthly").key, lookupKey("original", 12, "monthly"));
});

test("inr formatting", () => {
  assert.equal(inr(349900), "₹3,499");
  assert.equal(inr(58350), "₹583.50");
});

test("wholesale tiers: 5% at 100, 10% at 250, 15% at 500", async () => {
  const { wholesaleQuote } = await import("./catalog.js");
  const q = (n) => wholesaleQuote(n);
  assert.deepEqual([100, 225, 250, 500, 1000].map((n) => [q(n).discount, q(n).unitCents, q(n).perChewCents]), [
    [5, 902400, 36100], [5, 902400, 36100], [10, 854900, 34200], [15, 807400, 32300], [15, 807400, 32300],
  ]);
  assert.equal(q(100).totalCents, 3609600);
  assert.equal(q(100).savingCents, 190000);
  assert.equal(q(1000).totalCents, 32296000);
  assert.equal(q(225).next.min, 250);
  assert.equal(q(500).next, null);
  for (const bad of [0, 25, 75, 110, 1025, "abc", 12.5]) assert.equal(q(bad), null);
});

test("subscription saving is worked out from the prices", async () => {
  const { savingPercent } = await import("./catalog.js");
  assert.deepEqual(PACKS.map(savingPercent), [10, 10, 10]);
  assert.equal(savingPercent({ once: 11900, monthly: 9900 }), 17);
});

test("ingredient list order: broth, gelatin, flavour, salt", async () => {
  const { FLAVOURS, ingredientDetail } = await import("./catalog.js");
  const pb = FLAVOURS.find((f) => f.id === "peanut");
  assert.deepEqual(ingredientDetail(pb).map((x) => x.name), ["Bone broth", "Pork gelatin", "Peanut butter", "Sea salt"]);
});
