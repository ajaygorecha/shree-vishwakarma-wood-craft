import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, buildWhatsappUrl } from "../js/pricing.js";

test("perFoot full grade: 2ft × 5.50 = 11", () => {
  const r = estimate({ productId:"bidding-stripe", sizeCode:"1x0l", grade:"full", quantity:2 });
  assert.equal(r.rate, 5.50); assert.equal(r.total, 11);
});
test("perFoot bGrade uses bGrade rate", () => {
  const r = estimate({ productId:"bidding-stripe", sizeCode:"1x0l", grade:"bGrade", quantity:2 });
  assert.equal(r.rate, 3.50); assert.equal(r.total, 7);
});
test("perInch door handle: 6in × 10 = 60", () => {
  const r = estimate({ productId:"door-handle", quantity:6 });
  assert.equal(r.total, 60);
});
test("perPiece plastering trowel: 3 × 240 = 720", () => {
  const r = estimate({ productId:"plastering-trowel", sizeCode:"24x6", quantity:3 });
  assert.equal(r.total, 720);
});
test("enquiry furniture returns null total", () => {
  const r = estimate({ productId:"table", quantity:5 });
  assert.equal(r.total, null);
});
test("whatsapp url encodes lead + estimate", () => {
  const url = buildWhatsappUrl({ lead:{name:"Raj", phone:"98…"}, productName:"Door Handle",
    sizeCode:"-", grade:"-", quantity:6, total:60 });
  assert.ok(url.startsWith("https://wa.me/919723900494?text="));
  assert.ok(decodeURIComponent(url).includes("Raj"));
  assert.ok(decodeURIComponent(url).includes("60"));
});
