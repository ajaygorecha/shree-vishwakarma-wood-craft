import { test } from "node:test";
import assert from "node:assert/strict";
import { lineAmount, computeTotals, cutTotals, cutAmounts, biddingTable } from "../app/js/totals.js";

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

// Real slips from the workshop: [length, pieces] rows, then pieces / feet / rate / amount.
const cuts = rows => rows.map(([length, pieces]) => ({ length, pieces }));
const SLIPS = [
  { name:"2x0ll", rows:[[8.25,10],[8,40],[7.5,20],[7.25,10],[7,60],[6.5,20]], pieces:160, feet:1175, rate:11.8, amount:13865 },
  { name:"1lx0l", rows:[[7,110],[7.25,40],[7.5,10]], pieces:160, feet:1135, rate:5.4, amount:6129 },
  { name:"1x0l", rows:[[5.75,10],[5.5,20],[5.25,10],[5,10],[4.75,10],[4.5,10],[4.25,10],[4,20],[3.75,20],[3.5,10],[3.25,10],[3,50]],
    pieces:190, feet:777.5, rate:3.4, amount:2643.5 },
  { name:"1llx0ll", rows:[[6.75,10],[7.5,10]], pieces:20, feet:142.5, rate:8, amount:1140 },
];
for(const s of SLIPS) test(`slip ${s.name}: pieces, feet and amount match`, () => {
  const t = cutTotals(cuts(s.rows));
  assert.deepEqual(t, { pieces:s.pieces, feet:s.feet });
  assert.equal(lineAmount(t.feet, s.rate), s.amount);
});

test("cut amounts always add up to the line amount", () => {
  assert.deepEqual(cutAmounts({ cuts:cuts([[10,15],[5,2]]), unitPrice:10, amount:1600 }), [1500, 100]);
  const l = { cuts:cuts([[1.25,1],[1.25,1],[1.25,1]]), unitPrice:3.33, amount:12.49 };
  assert.equal(Math.round(cutAmounts(l).reduce((a, b) => a + b, 0) * 100), 1249);
});

test("biddingTable matches the hand-drawn layout", () => {
  const line = (length, pieces) => ({ sizeLabel:"1x0l", cuts:[{ length, pieces }], unitPrice:4, amount:length * pieces * 4 });
  const t = biddingTable([line(6.5,30), line(8,120), line(7,40)]);
  assert.deepEqual(t.rows.map(r => [r.length, r.pieces, r.feet, r.rate, r.amount]),
    [[6.5,30,195,4,780], [8,120,960,4,3840], [7,40,280,4,1120]]);
  assert.deepEqual(t.total, { pieces:190, feet:1435, amount:5740 });
});

test("biddingTable still handles bills saved without lengths", () => {
  const t = biddingTable([{ sizeLabel:"2x0ll", qty:2085, unitPrice:11.8, amount:24603 }]);
  assert.equal(t.rows[0].length, null);
  assert.deepEqual(t.total, { pieces:0, feet:2085, amount:24603 });
});
