// products-page.js — render catalog cards, live search + category filter.
import { products } from "./data/products.js";
import { t, applyLanguage } from "./i18n.js";

const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("product-search");
const filterBtns = [...document.querySelectorAll(".filter-btn")];

let activeCategory = "all";
let query = "";

function currentLang(){
  return document.documentElement.dataset.lang || localStorage.getItem("svwc-lang") || "gu";
}

function chipsFor(p){
  if(p.priceModel === "perFoot")
    return p.sizes.slice(0,4).map(s=>`<span class="rule-chip">${s.mm}</span>`).join("");
  if(p.priceModel === "perPiece")
    return p.sizes.slice(0,4).map(s=>`<span class="rule-chip">${s.code}</span>`).join("");
  return "";
}

function cardHTML(p){
  const chips = chipsFor(p);
  return `<article class="pcard" data-category="${p.category}" data-id="${p.id}">
    <div class="pcard-media"><img src="${p.image}.webp" alt="" width="1240" height="930" loading="lazy" data-i18n-attr="alt:${p.nameKey}"></div>
    <div class="pcard-body">
      <h3 data-i18n="${p.nameKey}"></h3>
      <p data-i18n="${p.descKey}"></p>
      ${chips ? `<div class="pcard-chips">${chips}</div>` : ""}
      <div class="pcard-foot">
        <span class="price-hint"><i class="ri-lock-2-line"></i><span data-i18n="home.priceHidden"></span></span>
        <button class="btn btn-secondary request-price" data-product="${p.id}" data-i18n="cta.requestPrice"></button>
      </div>
    </div>
  </article>`;
}

function render(){
  const lang = currentLang();
  const q = query.trim().toLowerCase();
  const list = products.filter(p=>{
    const inCat = activeCategory === "all" || p.category === activeCategory;
    const hay = (t(p.nameKey,"gu") + " " + t(p.nameKey,"en") + " " + p.id).toLowerCase();
    const inQuery = !q || hay.includes(q);
    return inCat && inQuery;
  });
  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<p class="no-results" data-i18n="products.none"></p>`;
  applyLanguage(lang); // localize freshly rendered nodes
}

function setCategory(cat){
  activeCategory = cat;
  filterBtns.forEach(b=> b.classList.toggle("active", b.dataset.category === cat));
  render();
}

function init(){
  const hash = location.hash.replace("#","");
  const valid = ["handles","strips","tools"];
  const start = valid.includes(hash) ? hash : "all";

  filterBtns.forEach(b=> b.addEventListener("click", ()=> setCategory(b.dataset.category)));
  searchInput?.addEventListener("input", e=>{ query = e.target.value; render(); });
  // re-render after a language toggle so chips + labels stay consistent
  document.querySelectorAll("[data-lang-toggle]").forEach(btn=>
    btn.addEventListener("click", ()=> setTimeout(render, 0)));

  setCategory(start);
}

document.addEventListener("DOMContentLoaded", init);
