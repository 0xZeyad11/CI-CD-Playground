import assert from "node:assert/strict";
import test from "node:test";
import { calculateQuote } from "../src/pricing.js";

test("calculates a quote without a discount", () => {
  assert.deepEqual(
    calculateQuote({ unitPrice: 1_250, quantity: 4 }),
    { subtotal: 5_000, discount: 0, total: 5_000 }
  );
});

test("applies a percentage discount and rounds to cents", () => {
  assert.deepEqual(
    calculateQuote({ unitPrice: 999, quantity: 3, discountPercent: 10 }),
    { subtotal: 2_997, discount: 300, total: 2_697 }
  );
});

test("allows a 100 percent discount", () => {
  assert.deepEqual(
    calculateQuote({ unitPrice: 2_500, quantity: 2, discountPercent: 100 }),
    { subtotal: 5_000, discount: 5_000, total: 0 }
  );
});

test("rejects a negative unit price", () => {
  assert.throws(
    () => calculateQuote({ unitPrice: -1, quantity: 1 }),
    { name: "RangeError" }
  );
});

test("rejects a non-positive quantity", () => {
  assert.throws(
    () => calculateQuote({ unitPrice: 100, quantity: 0 }),
    { name: "RangeError" }
  );
});

test("rejects a discount outside the supported range", () => {
  assert.throws(
    () => calculateQuote({ unitPrice: 100, quantity: 1, discountPercent: 101 }),
    { name: "RangeError" }
  );
});
