import { test } from "node:test";
import assert from "node:assert/strict";
import { validate } from "../src/lib/validate.js";

const ok = { amount: "500000", rate: "8", tenure: "5", unit: "years" };

test("accepts valid input", () => {
  assert.deepEqual(validate(ok), {});
});

test("flags empty, non-numeric and out-of-range values", () => {
  assert.match(validate({ ...ok, amount: "" }).amount, /required/);
  assert.match(validate({ ...ok, rate: "abc" }).rate, /number/);
  assert.match(validate({ ...ok, rate: "55" }).rate, /exceed/);
  assert.match(validate({ ...ok, amount: "10" }).amount, /at least/);
});

test("requires a whole-number tenure within the unit's limit", () => {
  assert.match(validate({ ...ok, tenure: "2.5" }).tenure, /whole/);
  assert.match(validate({ ...ok, tenure: "41" }).tenure, /exceed/);
  assert.deepEqual(validate({ ...ok, tenure: "41", unit: "months" }), {});
});
