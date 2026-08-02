// lead-gate.js — gate pricing behind a lead form, then show a calculator that
// hands the lead off to WhatsApp with a prefilled message.
import { estimate, buildWhatsappUrl } from "./pricing.js";
import { getProduct, products } from "./data/products.js";
import { t, applyLanguage } from "./i18n.js";

let currentLead = null;   // { name, phone }
let modal = null;
let modalProduct = null;
let uid = 0;

function currentLang(){
  return document.documentElement.dataset.lang || localStorage.getItem("svwc-lang") || "gu";
}
function showErr(el, msg){ el.textContent = msg; el.hidden = false; }

function field(key, name, type){
  const id = `lf-${name}-${++uid}`;
  const auto = name === "name" ? "name" : "tel";
  return `<div class="field">
    <label for="${id}" data-i18n="${key}"></label>
    <input id="${id}" name="${name}" type="${type}" autocomplete="${auto}" required>
  </div>`;
}

function formHTML(){
  return `<form class="lead-form" novalidate>
    <p class="lm-note" data-i18n="lead.note"></p>
    ${field("lead.name","name","text")}
    ${field("lead.phone","phone","tel")}
    <p class="form-error" role="alert" hidden></p>
    <button class="btn btn-primary" type="submit" data-i18n="lead.submit"></button>
  </form>`;
}

function noteKeyFor(p){ return p && p.category === "furniture" ? "lead.noteFurniture" : "lead.note"; }

function calcInnerHTML(p){
  const sizeRow = (p.priceModel === "perFoot" || p.priceModel === "perPiece") ? `
    <div class="calc-row">
      <label class="calc-size-label" data-i18n="calc.size"></label>
      <select class="calc-size">${p.sizes.map(s=>
        `<option value="${s.code}">${s.code}</option>`).join("")}</select>
    </div>` : "";
  const gradeRow = p.priceModel === "perFoot" ? `
    <div class="calc-row">
      <span data-i18n="calc.grade"></span>
      <div class="grade-toggle">
        <label><input type="radio" name="grade" value="full" checked><span data-i18n="calc.gradeFull"></span></label>
        <label><input type="radio" name="grade" value="bGrade"><span data-i18n="calc.gradeB"></span></label>
      </div>
    </div>` : "";
  const qtyKey = p.priceModel === "perInch" ? "calc.qtyInch"
    : p.priceModel === "perFoot" ? "calc.qtyFoot" : "calc.qtyPiece";
  const qtyRow = p.priceModel === "enquiry" ? "" : `
    <div class="calc-row">
      <label class="calc-qty-label" data-i18n="${qtyKey}"></label>
      <input class="calc-qty" type="number" min="1" step="1" value="1" inputmode="numeric">
    </div>`;
  const estimateBlock = p.priceModel === "enquiry" ? `
    <p class="calc-note" data-i18n="calc.enquiryNote"></p>` : `
    <div class="calc-estimate">
      <span class="ce-label" data-i18n="calc.estimate"></span>
      <span class="ce-value">₹0</span>
      <span class="ce-sub"></span>
    </div>
    <p class="calc-note" data-i18n="calc.approxNote"></p>`;
  return `${sizeRow}${gradeRow}${qtyRow}${estimateBlock}
    <a class="btn calc-wa" target="_blank" rel="noopener" href="#">
      <i class="ri-whatsapp-line"></i><span data-i18n="calc.confirmWa"></span>
    </a>`;
}

function setupCalc(root, p, getLead){
  const sizeEl = root.querySelector(".calc-size");
  const qtyEl = root.querySelector(".calc-qty");
  const gradeEls = [...root.querySelectorAll('input[name="grade"]')];
  const valEl = root.querySelector(".ce-value");
  const subEl = root.querySelector(".ce-sub");
  const waEl = root.querySelector(".calc-wa");

  function compute(){
    const lang = currentLang();
    const sizeCode = sizeEl ? sizeEl.value : undefined;
    const grade = gradeEls.find(r=>r.checked)?.value || "full";
    const qty = qtyEl ? (Number(qtyEl.value) || 0) : 1;
    const r = estimate({ productId:p.id, sizeCode, grade, quantity:qty });

    if(valEl){
      valEl.textContent = r.total != null ? `₹${r.total}` : "—";
      const unitWord = r.unit ? t("calc.unit" + r.unit[0].toUpperCase() + r.unit.slice(1), lang) : "";
      subEl.textContent = r.total != null ? `${r.quantity} ${unitWord} × ₹${r.rate}` : "";
    }
    const sizeLabel = sizeEl ? sizeEl.options[sizeEl.selectedIndex].text : "-";
    waEl.href = buildWhatsappUrl({
      lead:getLead(), productName:t(p.nameKey, lang), sizeCode:sizeLabel,
      grade: p.priceModel === "perFoot" ? grade : "-", quantity:qty, total:r.total
    });
  }

  [sizeEl, qtyEl, ...gradeEls].forEach(el=> el && el.addEventListener("input", compute));
  root._recompute = compute;
  compute();
}

function wireForm(scope, getProd, getCC){
  const form = scope.querySelector(".lead-form");
  form.addEventListener("submit", e=>{
    e.preventDefault();
    const lang = currentLang();
    const fd = new FormData(form);
    const name = (fd.get("name")||"").trim();
    const phone = (fd.get("phone")||"").trim();
    const err = form.querySelector(".form-error");
    if(!name) return showErr(err, t("lead.errName", lang));
    if(phone.replace(/\D/g,"").length < 7) return showErr(err, t("lead.errPhone", lang));
    err.hidden = true;

    currentLead = { name, phone };
    const p = getProd();
    if(!p) return;
    const cc = getCC();
    cc.innerHTML = calcInnerHTML(p);
    cc.hidden = false;
    form.hidden = true;
    applyLanguage(lang, scope);
    setupCalc(cc, p, ()=> currentLead);
    cc.scrollIntoView({ behavior:"smooth", block:"nearest" });
  });
}

function ensureModal(){
  if(modal) return modal;
  modal = document.createElement("dialog");
  modal.className = "lead-modal";
  modal.innerHTML = `
    <div class="lm-head">
      <div><div class="lm-eyebrow" data-i18n="lead.eyebrow"></div><h3 class="lm-title"></h3></div>
      <button class="lm-close" aria-label="Close"><i class="ri-close-line"></i></button>
    </div>
    <div class="lm-body">
      ${formHTML()}
      <div class="calc-container" hidden></div>
    </div>`;
  document.body.appendChild(modal);
  modal.querySelector(".lm-close").addEventListener("click", ()=> modal.close());
  modal.addEventListener("click", e=>{ if(e.target === modal) modal.close(); });
  wireForm(modal, ()=> modalProduct, ()=> modal.querySelector(".calc-container"));
  return modal;
}

function openModal(id){
  const p = getProduct(id);
  if(!p) return;
  modalProduct = p;
  const m = ensureModal();
  const lang = currentLang();
  m.querySelector(".lm-title").textContent = t(p.nameKey, lang);
  const form = m.querySelector(".lead-form");
  form.hidden = false; form.reset();
  m.querySelector(".lm-note").setAttribute("data-i18n", noteKeyFor(p));
  m.querySelector(".form-error").hidden = true;
  const cc = m.querySelector(".calc-container");
  cc.hidden = true; cc.innerHTML = "";
  applyLanguage(lang, m);
  m.showModal();
}

function mountInline(){
  const host = document.getElementById("lead-inline");
  if(!host) return;
  const lang = currentLang();
  const options = products.map(p=>`<option value="${p.id}">${t(p.nameKey, lang)}</option>`).join("");
  const id = `lf-product-${++uid}`;
  host.innerHTML = `
    <div class="field">
      <label for="${id}" data-i18n="lead.product"></label>
      <select id="${id}" class="pr-product">${options}</select>
    </div>
    ${formHTML()}
    <div class="calc-container" hidden></div>`;
  const sel = host.querySelector(".pr-product");
  const note = host.querySelector(".lm-note");
  const syncNote = ()=> note.setAttribute("data-i18n", noteKeyFor(getProduct(sel.value)));
  wireForm(host, ()=> getProduct(sel.value), ()=> host.querySelector(".calc-container"));
  sel.addEventListener("change", ()=>{
    syncNote();
    const cc = host.querySelector(".calc-container");
    const p = getProduct(sel.value);
    if(!cc.hidden && currentLead){
      cc.innerHTML = calcInnerHTML(p);
      setupCalc(cc, p, ()=> currentLead);
    }
    applyLanguage(currentLang(), host);
  });
  syncNote();
  applyLanguage(lang, host);
}

function onLangToggle(){
  document.querySelectorAll(".calc-container").forEach(cc=>{ if(cc._recompute) cc._recompute(); });
  const sel = document.querySelector(".pr-product");
  if(sel) [...sel.options].forEach(o=>{ o.textContent = t(getProduct(o.value).nameKey, currentLang()); });
  if(modal && modalProduct && modal.open)
    modal.querySelector(".lm-title").textContent = t(modalProduct.nameKey, currentLang());
}

document.addEventListener("DOMContentLoaded", ()=>{
  document.addEventListener("click", e=>{
    const btn = e.target.closest(".request-price");
    if(btn){ e.preventDefault(); openModal(btn.dataset.product); }
  });
  mountInline();
  document.querySelectorAll("[data-lang-toggle]").forEach(b=>
    b.addEventListener("click", ()=> setTimeout(onLangToggle, 0)));
});
