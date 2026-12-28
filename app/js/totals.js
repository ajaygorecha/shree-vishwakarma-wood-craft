// totals.js — line + document money math.
const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;

export function lineAmount(qty, unitPrice){
  return round2((Number(qty) || 0) * (Number(unitPrice) || 0));
}

// Beading Strip is sold by the foot; everything else by the piece.
export function soldByFeet(productId){ return productId === "beading-stripe"; }
export function qtyText(l){ return soldByFeet(l.productId) ? `${l.qty} Feet` : String(l.qty); }
// "No of Piece" column: quantity x rate, e.g. 10 feet at Rs 5 → "10x5"
export function pieceText(l){ return `${Number(l.qty) || 0}x${Number(l.unitPrice) || 0}`; }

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
