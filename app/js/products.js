// products.js — Products screen: compact card list → tap Edit to open the size/price editor.
import * as store from "./store.js";
import { $, $$, money, esc, toast, confirmAction } from "./ui.js";

// ---------- list view ----------
function summary(p){
  const n = p.sizes.length;
  if(!n) return "No sizes yet";
  if(p.hasGrade) return `${n} ${n === 1 ? "size" : "sizes"} · Grade A / B`;
  const prices = p.sizes.map(s => s.priceA).filter(x => x > 0);
  if(!prices.length) return `${n} ${n === 1 ? "size" : "sizes"}`;
  const min = Math.min(...prices), max = Math.max(...prices);
  return `${n} ${n === 1 ? "size" : "sizes"} · ${money(min)}${min !== max ? "–" + money(max) : ""}`;
}

function rowHTML(p){
  return `<div class="prod-row card" data-id="${esc(p.id)}">
    <div class="prod-info">
      <div class="prod-name">${esc(p.name)}
        ${p.locked ? '<span class="chip lock" title="Default"><i class="ri-lock-2-line"></i></span>' : ""}
        ${p.hasGrade ? '<span class="chip">A / B</span>' : ""}
      </div>
      <div class="prod-sum muted">${summary(p)}</div>
    </div>
    <div class="prod-actions">
      <button class="btn btn-navy btn-sm edit-prod"><i class="ri-pencil-line"></i>Edit</button>
      ${p.locked ? "" : '<button class="btn-icon btn-danger del-prod" aria-label="Delete"><i class="ri-delete-bin-line"></i></button>'}
    </div>
  </div>`;
}

function renderList(el){
  const products = store.getProducts();
  el.innerHTML = `
    <div class="view-head">
      <div><h1>Products</h1><p class="view-sub">Tap Edit to change sizes & prices.</p></div>
      <button class="btn btn-primary btn-sm" id="add-product"><i class="ri-add-line"></i>Add</button>
    </div>
    <div id="prod-list">${products.map(rowHTML).join("")}</div>`;

  el.querySelector("#add-product").addEventListener("click", ()=>{
    const p = { id: store.newProductId(), name:"New Product", hasGrade:false, locked:false, sizes:[{ label:"", priceA:0 }] };
    store.saveProduct(p);
    renderEditor(el, p.id);
  });

  el.querySelector("#prod-list").addEventListener("click", (e)=>{
    const row = e.target.closest(".prod-row");
    if(!row) return;
    const id = row.dataset.id;
    if(e.target.closest(".edit-prod")){
      renderEditor(el, id);
    } else if(e.target.closest(".del-prod")){
      const p = store.getProduct(id);
      if(confirmAction(`Delete “${p.name}”?`)){ store.deleteProduct(id); renderList(el); toast("Deleted"); }
    }
  });
}

// ---------- editor view ----------
function priceField(cls, val){
  return `<div class="price-field"><span class="cur">₹</span>
    <input class="${cls}" type="number" inputmode="decimal" step="0.01" min="0" value="${val ?? ""}" placeholder="0"></div>`;
}
function sizeRowHTML(hasGrade, s = { label:"", priceA:"", priceB:"" }){
  return `<div class="size-row">
    <input class="grow s-label" value="${esc(s.label)}" placeholder="e.g. 12x5">
    ${priceField("s-a", s.priceA)}
    ${hasGrade ? priceField("s-b", s.priceB) : ""}
    <button class="icon-x remove-size" aria-label="Remove size"><i class="ri-close-line"></i></button>
  </div>`;
}

function editorBodyHTML(p){
  return `<div class="editor-top">
      <div class="field" style="margin:0;flex:1">
        <label>Product name</label>
        <input class="p-name" value="${esc(p.name)}" placeholder="Product name">
      </div>
      ${p.locked ? '<span class="chip lock"><i class="ri-lock-2-line"></i>Default</span>' : ""}
    </div>
    <label class="grade-toggle-row"><input type="checkbox" class="p-grade" ${p.hasGrade ? "checked" : ""}><span>Two grades (A / B)</span></label>
    <div class="size-table">
      <div class="size-head">
        <span class="grow">Size</span>
        <span class="price-col-label">${p.hasGrade ? "Grade A" : "Price"}</span>
        ${p.hasGrade ? '<span class="price-col-label">Grade B</span>' : ""}
        <span class="x-col"></span>
      </div>
      <div class="size-rows">${p.sizes.map(s => sizeRowHTML(p.hasGrade, s)).join("")}</div>
    </div>
    <button class="btn btn-ghost btn-sm add-size" style="margin-top:.7rem"><i class="ri-add-line"></i>Add size</button>`;
}

function collectEditor(cardEl){
  const id = cardEl.dataset.id;
  const existing = store.getProduct(id);
  const hasGrade = $(".p-grade", cardEl).checked;
  const sizes = $$(".size-row", cardEl).map(r => {
    const label = $(".s-label", r).value.trim();
    const size = { label, priceA: Number($(".s-a", r).value) || 0 };
    const b = $(".s-b", r);
    if(hasGrade && b) size.priceB = Number(b.value) || 0;
    return size;
  }).filter(s => s.label);
  return { id, name: $(".p-name", cardEl).value.trim() || "Untitled", hasGrade, locked: existing?.locked || false, sizes };
}

function renderEditor(el, id){
  const p = store.getProduct(id);
  if(!p) return renderList(el);
  el.innerHTML = `
    <div class="view-head" style="align-items:center">
      <div class="row" style="gap:.6rem">
        <button class="back-btn" id="back-list" aria-label="Back to products"><i class="ri-arrow-left-line"></i></button>
        <h1 style="font-size:1.3rem">Edit product</h1>
      </div>
    </div>
    <div class="card product-card" data-id="${esc(p.id)}">${editorBodyHTML(p)}</div>
    <div class="actions">
      <button class="btn btn-navy grow save-product"><i class="ri-save-3-line"></i>Save</button>
      ${p.locked ? "" : '<button class="btn btn-ghost delete-product" style="color:var(--danger)"><i class="ri-delete-bin-line"></i>Delete</button>'}
    </div>`;

  const card = $(".product-card", el);

  el.querySelector("#back-list").addEventListener("click", ()=> renderList(el));

  card.addEventListener("click", (e)=>{
    if(e.target.closest(".add-size")){
      $(".size-rows", card).insertAdjacentHTML("beforeend", sizeRowHTML($(".p-grade", card).checked));
    } else if(e.target.closest(".remove-size")){
      e.target.closest(".size-row").remove();
    }
  });
  // grade toggle rebuilds the editor body (add/remove Grade B) keeping edits
  card.addEventListener("change", (e)=>{
    if(!e.target.classList.contains("p-grade")) return;
    card.innerHTML = editorBodyHTML(collectEditor(card));
  });

  el.querySelector(".save-product").addEventListener("click", ()=>{
    store.saveProduct(collectEditor(card));
    renderList(el);
    toast("Saved");
  });
  el.querySelector(".delete-product")?.addEventListener("click", ()=>{
    if(confirmAction(`Delete “${collectEditor(card).name}”?`)){ store.deleteProduct(id); renderList(el); toast("Deleted"); }
  });
}

export function render(el){ renderList(el); }
