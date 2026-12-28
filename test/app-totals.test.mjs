import { test } from "node:test";
import assert from "node:assert/strict";
import { lineAmount, computeTotals, qtyText, pieceText } from "../app/js/totals.js";

test("lineAmount multiplies and rounds to 2dp", () => {
  assert.equal(lineAmount(2, 5.5), 11);
  assert.equal(lineAmount(3, 12.5), 37.5);
  assert.equal(lineAmount(3, 12.333), 37); // 36.999 rounds to 2dp → 37
});

test("subtotal sums line amounts", () => {
  const lines = [{ qty:2, unitPrice:5.5 }, { qty:3, unitPrice:240 }];
  const r = computeTotals(lines, null);
  assert.equal(r.subtotal, 731);
  assert.equal(r.discountAmount, 0);
  assert.equal(r.total, 731);
});

test("percent discount", () => {
  const r = computeTotals([{ qty:1, unitPrice:1000 }], { mode:"percent", value:10 });
  assert.equal(r.discountAmount, 100);
  assert.equal(r.total, 900);
});

test("flat amount discount", () => {
  const r = computeTotals([{ qty:1, unitPrice:1000 }], { mode:"amount", value:150 });
  assert.equal(r.discountAmount, 150);
  assert.equal(r.total, 850);
});

test("discount larger than subtotal clamps total to 0", () => {
  const r = computeTotals([{ qty:1, unitPrice:100 }], { mode:"amount", value:500 });
  assert.equal(r.discountAmount, 100);
  assert.equal(r.total, 0);
});

test("uses precomputed line.amount when present", () => {
  const r = computeTotals([{ amount: 11 }, { amount: 60 }], null);
  assert.equal(r.subtotal, 71);
});

test("beading strip quantity is in feet, other products are plain", () => {
  assert.equal(qtyText({ productId:"beading-stripe", qty:2085 }), "2085 Feet");
  assert.equal(qtyText({ productId:"door-handle", qty:5 }), "5");
});

test("pieceText prints quantity x rate", () => {
  assert.equal(pieceText({ qty:10, unitPrice:5 }), "10x5");
  assert.equal(pieceText({ qty:2085, unitPrice:11.8 }), "2085x11.8");
});
