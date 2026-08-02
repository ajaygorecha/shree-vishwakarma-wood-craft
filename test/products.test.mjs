import { test } from "node:test";
import assert from "node:assert/strict";
import { products, getProduct, furniture, hardware } from "../js/data/products.js";

test("door handle is perInch at ₹10", () => {
  const p = getProduct("door-handle");
  assert.equal(p.priceModel, "perInch");
  assert.equal(p.rate, 10);
});
test("bidding stripe has 6 sizes with code + full & bGrade (no mm)", () => {
  const p = getProduct("bidding-stripe");
  assert.equal(p.priceModel, "perFoot");
  assert.equal(p.sizes.length, 6);
  const s = p.sizes.find(x=>x.code==="1x0l");
  assert.deepEqual([s.full, s.bGrade], [5.50, 3.50]);
  assert.equal(s.mm, undefined); // mm dropped from data
});
test("plastering trowel (was gurmala) has 10 per-piece sizes", () => {
  const p = getProduct("plastering-trowel");
  assert.equal(p.priceModel, "perPiece");
  assert.equal(p.sizes.length, 10);
  assert.equal(p.sizes.find(x=>x.code==="24x6").price, 240);
});
test("furniture items are enquiry-only with no image", () => {
  assert.ok(furniture.length >= 6);
  for(const f of furniture){
    assert.equal(f.priceModel, "enquiry");
    assert.equal(f.image, null);
  }
  assert.ok(getProduct("table") && getProduct("sofa") && getProduct("wooden-door"));
});
test("hardware split holds the 3 priced products", () => {
  assert.deepEqual(hardware.map(p=>p.id).sort(),
    ["bidding-stripe","door-handle","plastering-trowel"]);
});
