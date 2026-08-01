import { getProduct } from "./data/products.js";

const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;

export function estimate({ productId, sizeCode, grade="full", quantity=1 }){
  const p = getProduct(productId);
  const qty = Number(quantity) || 0;
  if(!p) return { unit:null, rate:0, quantity:qty, total:null };

  if(p.priceModel === "perInch")
    return { unit:"inch", rate:p.rate, quantity:qty, total:round2(qty*p.rate) };

  if(p.priceModel === "perFoot"){
    const s = p.sizes.find(x=>x.code===sizeCode) || p.sizes[0];
    const rate = grade === "bGrade" ? s.bGrade : s.full;
    return { unit:"foot", rate, quantity:qty, total:round2(qty*rate) };
  }

  if(p.priceModel === "perPiece"){
    const s = p.sizes.find(x=>x.code===sizeCode) || p.sizes[0];
    return { unit:"piece", rate:s.price, quantity:qty, total:round2(qty*s.price) };
  }

  return { unit:null, rate:0, quantity:qty, total:null }; // enquiry
}

export function buildWhatsappUrl({ lead, productName, sizeCode, grade, quantity, total }){
  const lines = [
    "Hello Shree Vishwakarma Wood Craft, I'd like a price/quote.",
    `Name: ${lead?.name ?? "-"}`,
    `Phone: ${lead?.phone ?? "-"}`,
    `Product: ${productName}`,
    `Size: ${sizeCode ?? "-"}`,
    `Grade: ${grade ?? "-"}`,
    `Quantity: ${quantity}`,
    total != null ? `Estimated: ₹${total}` : "Estimated: (on request)",
  ];
  return "https://wa.me/919723900494?text=" + encodeURIComponent(lines.join("\n"));
}
