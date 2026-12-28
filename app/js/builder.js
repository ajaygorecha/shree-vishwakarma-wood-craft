// builder.js — shared item builder + totals used by Estimate and Invoice screens.
import * as store from "./store.js";
import { $, $$, money, esc } from "./ui.js";
import { lineAmount, computeTotals, soldByFeet, cutFeet, cutTotals } from "./totals.js";

const BLANK_CUT = `<div class="cut">
  <input class="cut-len" type="number" inputmode="decimal" min="0" step="any" placeholder="Feet" aria-label="Length in feet">
  <select class="cut-frac" aria-label="Fraction of a foot"><option value="0">–</option><option value="0.25">¼</option><option value="0.5">½</option><option value="0.75">¾</option></select>
  <input class="cut-pcs" type="number" inputmode="numeric" min="1" step="1" placeholder="Pieces" aria-label="Number of pieces">
  <b class="cut-feet">0</b>
  <button class="rm-cut" aria-label="Remove length"><i class="ri-close-line"></i></button>
</div>`;

function lineHTML(products){
  const opts = products.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
  return `<div class="line">
    <div class="line-top">
      <div class="select-wrap grow"><select class="l-product" aria-label="Product"><option value="">Select product…</option>${opts}</select></div>
      <button class="rm-line" aria-label="Remove item"><i class="ri-delete-bin-line"></i></button>
    </div>
    <div class="line-grid" hidden>
      <label class="lc"><span>Size</span><div class="select-wrap"><select class="l-size"></select></div></label>
      <label class="lc grade-wrap" hidden><span>Grade</span><div class="select-wrap"><select class="l-grade"></select></div></label>
      <label class="lc lc-qty"><span>Qty</span><input class="qty" type="number" inputmode="numeric" min="1" step="1" value="1"></label>
      <label class="lc lc-rate" hidden><span>Rate / foot</span><input class="rate" type="number" inputmode="decimal" min="0" step="any"></label>
      <div class="lc lc-amount"><span>Amount</span><b class="amount">₹0</b></div>
    </div>
    <div class="cuts" hidden>
      <div class="cut cut-head"><span>Length</span><span></span><span>Pieces</span><span>Feet</span><span></span></div>
      <div class="cut-rows"></div>
      <button class="btn btn-ghost btn-sm add-cut" type="button"><i class="ri-add-line"></i>Add length</button>
      <div class="cut-foot">
        <span class="cut-total">0 pieces · 0 feet</span>
        <label>Bundles <input class="bundles" type="number" inputmode="numeric" min="0" step="1" aria-label="Bundles (optional)"></label>
      </div>
    </div>
  </div>`;
}

function listPrice(lineEl, p){
  const size = p.sizes.find(s => s.label === $(".l-size", lineEl).value);
  if(!size) return 0;
  return p.hasGrade && $(".l-grade", lineEl).value === "B" ? (size.priceB ?? size.priceA) : size.priceA;
}

function readCuts(lineEl){
  return $$(".cut-rows .cut", lineEl).map(r => ({
    length: (Number($(".cut-len", r).value) || 0) + Number($(".cut-frac", r).value),
    pieces: Number($(".cut-pcs", r).value) || 0,
  }));
}

function populateSize(lineEl, p){
  const grid = $(".line-grid", lineEl);
  grid.hidden = !p;
  const feet = !!p && soldByFeet(p.id);
  $(".cuts", lineEl).hidden = !feet;
  $(".lc-rate", lineEl).hidden = !feet;
  $(".lc-qty", lineEl).hidden = feet;
  $(".cut-rows", lineEl).innerHTML = feet ? BLANK_CUT : "";
  $(".bundles", lineEl).value = "";
  if(!p) return;
  $(".l-size", lineEl).innerHTML = p.sizes.map(s => `<option value="${esc(s.label)}">${esc(s.label)}</option>`).join("");
  const gradeWrap = $(".grade-wrap", lineEl);
  const gradeSel = $(".l-grade", lineEl);
  if(p.hasGrade){
    gradeWrap.hidden = false;
    gradeSel.innerHTML = `<option value="A">Grade A</option><option value="B">Grade B</option>`;
  }else{
    gradeWrap.hidden = true;
    gradeSel.innerHTML = "";
  }
  $(".rate", lineEl).value = listPrice(lineEl, p);
}

function lineData(lineEl, products){
  const p = products.find(x => x.id === $(".l-product", lineEl).value);
  if(!p) return null;
  const sizeLabel = $(".l-size", lineEl).value;
  const grade = p.hasGrade ? $(".l-grade", lineEl).value : null;
  if(soldByFeet(p.id)){
    const all = readCuts(lineEl);
    const cuts = all.filter(c => c.length > 0 && c.pieces > 0);
    // a half-filled row must never be dropped silently from a bill
    const incomplete = !cuts.length || all.some(c => (c.length > 0) !== (c.pieces > 0));
    const { pieces, feet } = cutTotals(cuts);
    const unitPrice = Number($(".rate", lineEl).value) || 0;
    return { productId:p.id, productName:p.name, sizeLabel, grade, cuts, pieces, qty: feet, unitPrice,
      bundles: Number($(".bundles", lineEl).value) || 0, amount: lineAmount(feet, unitPrice), incomplete: incomplete || !unitPrice };
  }
  const qty = Number($(".qty", lineEl).value) || 0;
  const unitPrice = listPrice(lineEl, p);
  return { productId:p.id, productName:p.name, sizeLabel, grade, qty, unitPrice, amount: lineAmount(qty, unitPrice) };
}

export function mountBuilder(el, opts = {}){
  const products = store.getProducts();
  const req = opts.requireCustomer;
  el.innerHTML = `
    <div class="card">
      <h3 style="font-size:1rem;margin-bottom:.6rem">Customer ${req ? "" : '<span class="muted" style="font-weight:400">(optional)</span>'}</h3>
      <div class="field"><label>Name${req ? " *" : ""}</label><input class="c-name" autocomplete="name"></div>
      <div class="field"><label>Phone${req ? " *" : ""}</label><input class="c-phone" type="tel" autocomplete="tel"></div>
      <div class="field" style="margin-bottom:0"><label>Address <span class="muted" style="font-weight:400">(optional)</span></label><textarea class="c-address" rows="2"></textarea></div>
    </div>
    <div class="card">
      <div class="row" style="justify-content:space-between;margin-bottom:.6rem">
        <h3 style="font-size:1rem">Items</h3>
        <button class="btn btn-ghost btn-sm add-line"><i class="ri-add-line"></i>Add item</button>
      </div>
      <div class="lines"></div>
      <p class="empty-lines muted" style="text-align:center;padding:.8rem;font-size:.9rem">No items yet — tap “Add item”.</p>
    </div>
    <div class="totals">
      <div class="discount-row">
        <span style="font-weight:600;color:var(--navy)">Discount</span>
        <div class="select-wrap d-mode-wrap"><select class="d-mode"><option value="amount">₹</option><option value="percent">%</option></select></div>
        <input class="d-value" type="number" inputmode="decimal" min="0" step="0.01" value="0">
      </div>
      <div class="trow"><span>Subtotal</span><span class="t-sub">₹0</span></div>
      <div class="trow"><span>Discount</span><span class="t-disc">−₹0</span></div>
      <div class="trow grand"><span>Total</span><b class="t-total">₹0</b></div>
    </div>`;

  const linesEl = $(".lines", el);
  const emptyEl = $(".empty-lines", el);

  function recompute(){
    emptyEl.hidden = linesEl.children.length > 0;
    const data = [];
    $$(".line", linesEl).forEach(lineEl => {
      const d = lineData(lineEl, products);
      $(".amount", lineEl).textContent = money(d ? d.amount : 0);
      if(d?.cuts){
        const cuts = readCuts(lineEl);
        $$(".cut-rows .cut", lineEl).forEach((r, i) => { $(".cut-feet", r).textContent = cutFeet(cuts[i]); });
        $(".cut-total", lineEl).textContent = `${d.pieces} pieces · ${d.qty} feet`;
      }
      data.push(d || { amount: 0 });
    });
    const discount = { mode: $(".d-mode", el).value, value: Number($(".d-value", el).value) || 0 };
    const t = computeTotals(data, discount);
    $(".t-sub", el).textContent = money(t.subtotal);
    $(".t-disc", el).textContent = "−" + money(t.discountAmount);
    $(".t-total", el).textContent = money(t.total);
  }

  $(".add-line", el).addEventListener("click", ()=>{
    linesEl.insertAdjacentHTML("beforeend", lineHTML(products));
    recompute();
  });
  linesEl.addEventListener("change", (e)=>{
    const lineEl = e.target.closest(".line");
    if(e.target.classList.contains("l-product")){
      populateSize(lineEl, products.find(p => p.id === e.target.value));
    }else if(e.target.matches(".l-size, .l-grade")){
      $(".rate", lineEl).value = listPrice(lineEl, products.find(p => p.id === $(".l-product", lineEl).value));
    }
    recompute();
  });
  linesEl.addEventListener("input", (e)=>{ if(e.target.matches("input")) recompute(); });
  linesEl.addEventListener("click", (e)=>{
    const lineEl = e.target.closest(".line");
    if(e.target.closest(".add-cut")){
      const rows = $(".cut-rows", lineEl);
      rows.insertAdjacentHTML("beforeend", BLANK_CUT);
      $(".cut-len", rows.lastElementChild).focus();
    }
    if(e.target.closest(".rm-cut")){ e.target.closest(".cut").remove(); recompute(); }
    if(e.target.closest(".rm-line")){ e.target.closest(".line").remove(); recompute(); }
  });
  $(".d-mode", el).addEventListener("change", recompute);
  $(".d-value", el).addEventListener("input", recompute);

  // start with one empty line
  linesEl.insertAdjacentHTML("beforeend", lineHTML(products));
  recompute();

  return {
    read(){
      const all = $$(".line", linesEl).map(l => lineData(l, products));
      const incomplete = all.some(d => d?.incomplete);
      all.forEach(d => { if(d) delete d.incomplete; });
      const lines = all.filter(d => d && d.sizeLabel && d.qty > 0);
      const discount = { mode: $(".d-mode", el).value, value: Number($(".d-value", el).value) || 0 };
      const totals = computeTotals(lines, discount);
      return {
        customer: {
          name: $(".c-name", el).value.trim(),
          phone: $(".c-phone", el).value.trim(),
          address: $(".c-address", el).value.trim(),
        },
        lines, discount, incomplete, ...totals,
      };
    }
  };
}
