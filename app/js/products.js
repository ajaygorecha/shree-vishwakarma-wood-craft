// products.js — Products screen: edit locked defaults, full CRUD on custom products.
import * as store from "./store.js";
import { $, $$, esc, toast, confirmAction } from "./ui.js";

function sizeRowHTML(hasGrade, s = { label:"", priceA:"", priceB:"" }){
  return `<div class="row size-row" style="margin-top:.4rem">
    <input class="grow s-label" value="${esc(s.label)}" placeholder="e.g. 12x5">
    <input class="pcol s-a" type="number" inputmode="decimal" step="0.01" min="0" value="${s.priceA ?? ""}" placeholder="0">
    ${hasGrade ? `<input class="pcol s-b" type="number" inputmode="decimal" step="0.01" min="0" value="${s.priceB ?? ""}" placeholder="0">` : ""}
    <button class="btn-icon btn-danger remove-size" aria-label="Remove size"><i class="ri-close-line"></i></button>
  </div>`;
}

function cardHTML(p){
  return `<div class="card product-card" data-id="${esc(p.id)}">
    <div class="row">
      <input class="grow p-name" value="${esc(p.name)}" placeholder="Product name">
      ${p.locked ? '<span class="chip lock"><i class="ri-lock-2-line"></i>Default</span>' : ""}
    </div>
    <label class="grade-toggle-row"><input type="checkbox" class="p-grade" ${p.hasGrade ? "checked" : ""}> Two grades (A / B)</label>
    <div class="size-table">
      <div class="size-head row" style="font-size:.72rem;font-weight:700;color:var(--muted)">
        <span class="grow">Size</span>
        <span class="pcol">${p.hasGrade ? "Grade A" : "Price"}</span>
        ${p.hasGrade ? '<span class="pcol">Grade B</span>' : ""}
        <span style="width:40px"></span>
      </div>
      <div class="size-rows">${p.sizes.map(s => sizeRowHTML(p.hasGrade, s)).join("")}</div>
    </div>
    <button class="btn btn-ghost btn-sm add-size" style="margin-top:.5rem"><i class="ri-add-line"></i>Add size</button>
    <div class="row" style="margin-top:.8rem;gap:.5rem">
      <button class="btn btn-navy btn-sm grow save-product"><i class="ri-save-3-line"></i>Save</button>
      ${p.locked ? "" : '<button class="btn btn-sm delete-product btn-danger" style="border-color:var(--line)"><i class="ri-delete-bin-line"></i></button>'}
    </div>
  </div>`;
}

function collectCard(cardEl){
  const id = cardEl.dataset.id;
  const existing = store.getProduct(id);
  const hasGrade = $(".p-grade", cardEl).checked;
  const sizes = $$(".size-row", cardEl).map(r => {
    const label = $(".s-label", r).value.trim();
    const size = { label, priceA: Number($(".s-a", r).value) || 0 };
    const b = $(".s-b", r);
    if (hasGrade && b) size.priceB = Number(b.value) || 0;
    return size;
  }).filter(s => s.label);
  return { id, name: $(".p-name", cardEl).value.trim() || "Untitled", hasGrade, locked: existing?.locked || false, sizes };
}

export function render(el){
  const products = store.getProducts();
  el.innerHTML = `
    <div class="view-head">
      <div><h1>Products</h1><p class="view-sub">Edit prices, sizes, or add your own products.</p></div>
      <button class="btn btn-primary btn-sm" id="add-product"><i class="ri-add-line"></i>Add</button>
    </div>
    <div id="product-list">${products.map(cardHTML).join("")}</div>`;

  const list = $("#product-list", el);

  $("#add-product", el).addEventListener("click", ()=>{
    const p = { id: store.newProductId(), name:"New Product", hasGrade:false, locked:false,
      sizes:[{ label:"", priceA:0 }] };
    store.saveProduct(p);
    render(el);
    el.querySelector(`[data-id="${p.id}"] .p-name`)?.focus();
  });

  list.addEventListener("click", (e)=>{
    const card = e.target.closest(".product-card");
    if(!card) return;
    if(e.target.closest(".add-size")){
      const hasGrade = $(".p-grade", card).checked;
      $(".size-rows", card).insertAdjacentHTML("beforeend", sizeRowHTML(hasGrade));
    } else if(e.target.closest(".remove-size")){
      e.target.closest(".size-row").remove();
    } else if(e.target.closest(".save-product")){
      store.saveProduct(collectCard(card));
      toast("Saved");
    } else if(e.target.closest(".delete-product")){
      const p = collectCard(card);
      if(confirmAction(`Delete “${p.name}”?`)){
        store.deleteProduct(p.id);
        render(el);
        toast("Deleted");
      }
    }
  });

  // grade toggle re-renders that card (add/remove Grade B column) keeping edits
  list.addEventListener("change", (e)=>{
    if(!e.target.classList.contains("p-grade")) return;
    const card = e.target.closest(".product-card");
    const p = collectCard(card); // reads the new hasGrade
    card.outerHTML = cardHTML(p);
  });
}
