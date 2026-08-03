// pricelist.js — Price List screen: rate-card preview + PDF/share.
import * as store from "./store.js";
import { money, esc, toast } from "./ui.js";

function groupHTML(p){
  const head = p.hasGrade
    ? '<th class="num">Grade A</th><th class="num">Grade B</th>'
    : '<th class="num">Price</th>';
  const rows = p.sizes.map(s => {
    const cells = p.hasGrade
      ? `<td class="num">${money(s.priceA)}</td><td class="num">${money(s.priceB ?? 0)}</td>`
      : `<td class="num">${money(s.priceA)}</td>`;
    return `<tr><td>${esc(s.label)}</td>${cells}</tr>`;
  }).join("");
  return `<div class="pl-group card">
    <h3>${esc(p.name)}</h3>
    <table class="pl-table"><thead><tr><th>Size</th>${head}</tr></thead><tbody>${rows}</tbody></table>
  </div>`;
}

export function render(el){
  const products = store.getProducts();
  el.innerHTML = `
    <div class="view-head"><div><h1>Price List</h1><p class="view-sub">Rate card for all products.</p></div></div>
    <div class="actions" style="margin-top:0;margin-bottom:1rem">
      <button class="btn btn-navy" id="pl-pdf"><i class="ri-file-pdf-2-line"></i>PDF</button>
      <button class="btn btn-primary" id="pl-share"><i class="ri-share-forward-line"></i>Share</button>
    </div>
    ${products.map(groupHTML).join("")}`;

  el.querySelector("#pl-pdf").addEventListener("click", ()=> generate(false));
  el.querySelector("#pl-share").addEventListener("click", ()=> generate(true));
}

async function generate(share){
  try{
    const pdf = await import("./pdf.js");
    const blob = await pdf.priceListPDF(store.getProducts(), store.getSettings());
    const name = "Price-List.pdf";
    if(share) await pdf.sharePDF(blob, name); else pdf.downloadPDF(blob, name);
  }catch(err){ console.error(err); toast("PDF module not ready"); }
}
