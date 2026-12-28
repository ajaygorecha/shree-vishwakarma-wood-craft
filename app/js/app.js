// app.js — shell: tab routing, install prompt, service worker registration.
import { initLang } from "./lang.js";

const ROUTES = {
  products:  { file: "./products.js",  fn: "render" },
  estimate:  { file: "./docs.js",      fn: "renderEstimate" },
  invoice:   { file: "./docs.js",      fn: "renderInvoice" },
  pricelist: { file: "./pricelist.js", fn: "render" },
  history:   { file: "./history.js",   fn: "render" },
};

// Load every screen (and the PDF code) up front, so an update that lands while the
// page is open can never mix old and new files.
const preload = Promise.allSettled(
  [...new Set(Object.values(ROUTES).map(r => r.file)), "./pdf.js"].map(f => import(f)));

function placeholder(el, view){
  el.innerHTML = `<div class="placeholder"><i class="ri-tools-line"></i>
    <p>“${view}” screen — coming up.</p></div>`;
}

async function renderView(view){
  const el = document.getElementById("view");
  el.innerHTML = "";
  const r = ROUTES[view] || ROUTES.products;
  try{
    const mod = await import(r.file);
    if(typeof mod[r.fn] === "function"){ mod[r.fn](el); return; }
    placeholder(el, view);
  }catch(err){
    placeholder(el, view);
  }
}

function route(){
  const hash = (location.hash.replace("#","") || "products").split("?")[0];
  const view = ROUTES[hash] ? hash : "products";
  document.querySelectorAll(".tab").forEach(t =>
    t.classList.toggle("active", t.dataset.view === view));
  renderView(view);
}

// install prompt
let deferredPrompt = null;
function initInstall(){
  const btn = document.getElementById("install-btn");
  window.addEventListener("beforeinstallprompt", e=>{
    e.preventDefault();
    deferredPrompt = e;
    if(btn) btn.hidden = false;
  });
  btn?.addEventListener("click", async ()=>{
    if(!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    btn.hidden = true;
  });
  window.addEventListener("appinstalled", ()=>{ if(btn) btn.hidden = true; });
}

function initSW(){
  if(!("serviceWorker" in navigator)) return;
  // Updated while open: offer a refresh instead of reloading over a half-typed bill.
  if(navigator.serviceWorker.controller){
    navigator.serviceWorker.addEventListener("controllerchange", ()=>{
      const btn = document.getElementById("update-btn");
      btn.hidden = false;
      btn.addEventListener("click", ()=> location.reload());
    }, { once:true });
  }
  preload.then(()=>
    navigator.serviceWorker.register("/app/sw.js", { scope: "/app" }).catch(()=>{}));
}

window.addEventListener("hashchange", route);
document.addEventListener("DOMContentLoaded", ()=>{
  initLang();
  initInstall();
  initSW();
  route();
});
