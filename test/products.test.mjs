import { test } from "node:test";
import assert from "node:assert/strict";
import { products, getProduct } from "../js/data/products.js";

test("door handle is perInch at ₹10", () => {
  const p = getProduct("door-handle");
  assert.equal(p.priceModel, "perInch");
  assert.equal(p.rate, 10);
});
test("beading strip has 6 sizes with full & bGrade", () => {
  const p = getProduct("beading-strip");
  assert.equal(p.priceModel, "perFoot");
  assert.equal(p.sizes.length, 6);
  const s = p.sizes.find(x=>x.code==="1x0l");
  assert.deepEqual([s.full, s.bGrade], [5.50, 3.50]);
});
test("gurmala has 10 per-piece sizes", () => {
  const p = getProduct("gurmala-handle");
  assert.equal(p.priceModel, "perPiece");
  assert.equal(p.sizes.length, 10);
  assert.equal(p.sizes.find(x=>x.code==="24x6").price, 240);
});
