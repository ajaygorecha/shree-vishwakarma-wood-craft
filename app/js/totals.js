// totals.js — line + document money math.
const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;

export function lineAmount(qty, unitPrice){
  return round2((Number(qty) || 0) * (Number(unitPrice) || 0));
}

// Beading Strip is sold by the foot; everything else by the piece.
export function soldByFeet(productId){ return productId === "beading-stripe"; }
export function qtyText(l){ return soldByFeet(l.productId) ? `${l.qty} Feet` : String(l.qty); }
// Beading strips are cut to different lengths: each cut is { length (feet), pieces }.
export function cutFeet(c){ return round2((Number(c.length) || 0) * (Number(c.pieces) || 0)); }
export function cutText(c){ return `${Number(c.length) || 0}x${Number(c.pieces) || 0}`; }
export function cutTotals(cuts){
  return {
    pieces: (cuts || []).reduce((s, c) => s + (Number(c.pieces) || 0), 0),
    feet: round2((cuts || []).reduce((s, c) => s + cutFeet(c), 0)),
  };
}

// Amount per cut; the last one absorbs paise rounding so the rows always add up to the line.
export function cutAmounts(l){
  const out = l.cuts.map(c => lineAmount(cutFeet(c), l.unitPrice));
  const rest = out.slice(0, -1).reduce((s, a) => s + a, 0);
  out[out.length - 1] = round2(l.amount - rest);
  return out;
}

// discount: { mode:"amount"|"percent", value:number }
export function computeTotals(lines, discount){
  const subtotal = round2((lines || []).reduce((s, l) =>
    s + (l.amount != null ? Number(l.amount) : lineAmount(l.qty, l.unitPrice)), 0));

  let discountAmount = 0;
  if (discount && Number(discount.value) > 0){
    discountAmount = discount.mode === "percent"
      ? round2(subtotal * (Number(discount.value) || 0) / 100)
      : round2(Number(discount.value) || 0);
  }
  discountAmount = Math.min(discountAmount, subtotal); // never below zero total
  const total = round2(Math.max(0, subtotal - discountAmount));
  return { subtotal, discountAmount, total };
}
