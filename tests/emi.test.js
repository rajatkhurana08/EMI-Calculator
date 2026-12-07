import { test } from "node:test";
import assert from "node:assert/strict";
import { computeEmi } from "../src/lib/emi.js";

test("matches a known EMI (10 lakh, 9.5%, 5 years)", () => {
  const { emi, interest } = computeEmi(1000000, 9.5, 60);
  assert.ok(emi > 21000 && emi < 21005);
  assert.ok(Math.abs(interest - (emi * 60 - 1000000)) < 0.01);
});

test("handles a 0% rate", () => {
  const { emi, interest } = computeEmi(120000, 0, 12);
  assert.equal(emi, 10000);
  assert.equal(interest, 0);
});
