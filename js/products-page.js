// products-page.js — render the combined catalogue (furniture + hardware),
// with live search + category filter. Furniture items are enquiry-only placeholders.
import { products } from "./data/products.js";
import { t, applyLanguage } from "./i18n.js";

const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("product-search");
const filterBtns = [...document.querySelectorAll(".filter-btn")];

let activeCategory = "all";
let query = "";

function currentLang(){
  return document.documentElement.dataset.lang || localStorage.getItem("svwc-lang") || "en";
}

// beading + trowel both show their traditional size codes as chips
function chipsFor(p){
  if(p.priceModel === "perFoot" || p.priceModel === "perPiece")
    return p.sizes.slice(0,4).map(s=>`<span class="rule-chip">${s.code}</span>`).join("");
  return "";
}

function cardHTML(p){
  const isFurniture = p.category === "furniture";
  const media = p.image
    ? `<div class="pcard-media"><img src="${p.image}.webp" alt="" width="1240" height="930" loading="lazy" data-i18n-attr="alt:${p.nameKey}"></div>`
    : `<div class="pcard-media"><div class="pcard-placeholder">
         <span class="made-tag" data-i18n="home.madeTag"></span>
         <i class="pp-ic ${p.icon || "ri-sofa-line"}"></i>
         <span class="pp-name" data-i18n="${p.nameKey}"></span>
       </div></div>`;
  const chips = chipsFor(p);
  const hint = isFurniture
    ? `<span class="price-hint"><i class="ri-hammer-line"></i><span data-i18n="home.madeTag"></span></span>`
    : `<span class="price-hint"><i class="ri-lock-2-line"></i><span data-i18n="home.priceHidden"></span></span>`;
  const btnKey = isFurniture ? "cta.getQuote" : "cta.requestPrice";
  return `<article class="pcard" data-category="${p.category}" data-id="${p.id}">
    ${media}
    <div class="pcard-body">
      <h3 data-i18n="${p.nameKey}"></h3>
      <p data-i18n="${p.descKey}"></p>
      ${chips ? `<div class="pcard-chips">${chips}</div>` : ""}
      <div class="pcard-foot">
        ${hint}
        <button class="btn btn-secondary request-price" data-product="${p.id}" data-i18n="${btnKey}"></button>
      </div>
    </div>
  </article>`;
}

function render(){
  const lang = currentLang();
  const q = query.trim().toLowerCase();
  const list = products.filter(p=>{
    const inCat = activeCategory === "all" || p.category === activeCategory;
    const hay = (t(p.nameKey,"en") + " " + t(p.nameKey,"gu") + " " + p.id).toLowerCase();
    const inQuery = !q || hay.includes(q);
    return inCat && inQuery;
  });
  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<p class="no-results" data-i18n="products.none"></p>`;
  applyLanguage(lang);
}

function setCategory(cat){
  activeCategory = cat;
  filterBtns.forEach(b=> b.classList.toggle("active", b.dataset.category === cat));
  render();
}

function categoryFromHash(){
  const hash = location.hash.replace("#","");
  return ["furniture","hardware"].includes(hash) ? hash : "all";
}

function init(){
  filterBtns.forEach(b=> b.addEventListener("click", ()=> setCategory(b.dataset.category)));
  searchInput?.addEventListener("input", e=>{ query = e.target.value; render(); });
  document.querySelectorAll("[data-lang-toggle]").forEach(btn=>
    btn.addEventListener("click", ()=> setTimeout(render, 0)));
  // react to Furniture/Products nav links (fragment-only navigation)
  window.addEventListener("hashchange", ()=> setCategory(categoryFromHash()));

  setCategory(categoryFromHash());
}

document.addEventListener("DOMContentLoaded", init);
