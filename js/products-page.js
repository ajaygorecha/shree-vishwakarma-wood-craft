// products-page.js — render the 3-product catalogue. Each card links to the
// product's dedicated detail page and keeps the Request Price lead-gate button.
import { products } from "./data/products.js";
import { applyLanguage } from "./i18n.js";

const grid = document.getElementById("product-grid");

function currentLang(){
  return document.documentElement.dataset.lang || localStorage.getItem("svwc-lang") || "en";
}

// beading + trowel show a few of their traditional size codes as chips
function chipsFor(p){
  if(p.priceModel === "perFoot" || p.priceModel === "perPiece")
    return p.sizes.slice(0,4).map(s=>`<span class="rule-chip">${s.code}</span>`).join("");
  return "";
}

function cardHTML(p){
  const chips = chipsFor(p);
  return `<article class="pcard" data-id="${p.id}">
    <a class="pcard-media" href="${p.page}">
      <img src="${p.image}.webp" alt="" width="1240" height="930" loading="lazy" data-i18n-attr="alt:${p.nameKey}">
    </a>
    <div class="pcard-body">
      <h3><a href="${p.page}" data-i18n="${p.nameKey}"></a></h3>
      <p data-i18n="${p.descKey}"></p>
      ${chips ? `<div class="pcard-chips">${chips}</div>` : ""}
      <div class="pcard-foot">
        <a class="pcard-link" href="${p.page}" data-i18n="products.viewDetails"></a>
        <button class="btn btn-secondary request-price" data-product="${p.id}" data-i18n="cta.requestPrice"></button>
      </div>
    </div>
  </article>`;
}

function render(){
  grid.innerHTML = products.map(cardHTML).join("");
  applyLanguage(currentLang());
}

document.addEventListener("DOMContentLoaded", ()=>{
  render();
  document.querySelectorAll("[data-lang-toggle]").forEach(btn=>
    btn.addEventListener("click", ()=> setTimeout(render, 0)));
});
