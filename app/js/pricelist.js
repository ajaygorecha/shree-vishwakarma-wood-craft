// pricelist.js — Price List screen: pick which products to include, preview + PDF/share.
import * as store from "./store.js";
import { $, $$, money, esc, toast } from "./ui.js";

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
  return `<div class="pl-group card" data-id="${esc(p.id)}">
    <label class="pl-head">
      <input type="checkbox" class="pl-sel" data-id="${esc(p.id)}" checked>
      <h3>${esc(p.name)}</h3>
    </label>
    <table class="pl-table"><thead><tr><th>Size</th>${head}</tr></thead><tbody>${rows}</tbody></table>
  </div>`;
}

function selectedIds(el){ return $$(".pl-sel:checked", el).map(c => c.dataset.id); }

export function render(el){
  const products = store.getProducts();
  el.innerHTML = `
    <div class="view-head"><div><h1>Price List</h1><p class="view-sub">Tick the products to include, then export.</p></div></div>
    <div class="pl-toolbar">
      <label class="pl-selall"><input type="checkbox" id="pl-all" checked> Select all</label>
      <span class="pl-count muted"></span>
    </div>
    <div class="actions" style="margin-top:0;margin-bottom:1rem">
      <button class="btn btn-navy" id="pl-pdf"><i class="ri-file-pdf-2-line"></i>PDF</button>
      <button class="btn btn-primary" id="pl-share"><i class="ri-share-forward-line"></i>Share</button>
    </div>
    ${products.map(groupHTML).join("")}`;

  const countEl = $(".pl-count", el);
  const updateCount = () => {
    const n = selectedIds(el).length;
    countEl.textContent = `${n} of ${products.length} selected`;
    $("#pl-all", el).checked = n === products.length;
  };
  updateCount();

  $("#pl-all", el).addEventListener("change", (e)=>{
    $$(".pl-sel", el).forEach(c => c.checked = e.target.checked);
    updateCount();
  });
  el.addEventListener("change", (e)=>{ if(e.target.classList.contains("pl-sel")) updateCount(); });

  $("#pl-pdf", el).addEventListener("click", ()=> generate(el, false));
  $("#pl-share", el).addEventListener("click", ()=> generate(el, true));
}

async function generate(el, share){
  const ids = selectedIds(el);
  if(!ids.length){ toast("Select at least one product"); return; }
  const products = store.getProducts().filter(p => ids.includes(p.id));
  try{
    const pdf = await import("./pdf.js");
    const blob = await pdf.priceListPDF(products, store.getSettings());
    const name = "Price-List.pdf";
    if(share) await pdf.sharePDF(blob, name); else pdf.downloadPDF(blob, name);
  }catch(err){ console.error(err); toast("Couldn't create the PDF. Refresh the page and try again."); }
}
