// main.js — global UI wiring
import { initLanguage } from "./i18n.js";

function initChrome(){
  // mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  toggle?.addEventListener("click", ()=>{
    const open = nav?.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(!!open));
  });
  // close mobile nav when a link is tapped
  nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click", ()=>{
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  }));

  // back to top
  const top = document.querySelector(".back-to-top");
  window.addEventListener("scroll", ()=>{
    top?.classList.toggle("show", window.scrollY > 500);
  }, { passive:true });
  top?.addEventListener("click", ()=> window.scrollTo({ top:0, behavior:"smooth" }));

  // current year in footer
  document.querySelectorAll(".year").forEach(el=> el.textContent = new Date().getFullYear());

  // before/after sliders
  document.querySelectorAll(".ba").forEach(ba=>{
    const range = ba.querySelector(".ba-range");
    if(!range) return;
    const set = v => ba.style.setProperty("--pos", v + "%");
    set(range.value);
    range.addEventListener("input", ()=> set(range.value));
  });

  // contact form → WhatsApp message
  const cf = document.getElementById("contact-form");
  cf?.addEventListener("submit", e=>{
    e.preventDefault();
    const fd = new FormData(cf);
    const name = (fd.get("name")||"").trim();
    const phone = (fd.get("phone")||"").trim();
    const message = (fd.get("message")||"").trim();
    const text = [
      "Hello Shree Vishwakarma Wood Craft,",
      `Name: ${name||"-"}`, `Phone: ${phone||"-"}`, `Message: ${message||"-"}`
    ].join("\n");
    window.open("https://wa.me/919723900494?text=" + encodeURIComponent(text), "_blank", "noopener");
  });
}

// initContentGuard — deter casual copying/saving of product images and source.
// NOTE: this is a deterrent only. Client-side JS cannot truly prevent a
// determined user (they can disable JS, use view-source:/curl, or open DevTools
// before load). Real protection = watermarking / serving lower-res images.
function initContentGuard(){
  // block the right-click context menu (Save image as…, Copy image, Inspect)
  document.addEventListener("contextmenu", e => e.preventDefault());
  // block dragging images out to the desktop / another tab
  document.addEventListener("dragstart", e => {
    if(e.target && e.target.closest && e.target.closest("img")) e.preventDefault();
  });
  // block DevTools / view-source / save / print shortcuts
  document.addEventListener("keydown", e => {
    const key = (e.key || "").toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    if(key === "f12") return e.preventDefault();
    if(mod && e.shiftKey && (key === "i" || key === "j" || key === "c")) return e.preventDefault();
    if(mod && (key === "u" || key === "s" || key === "p")) return e.preventDefault();
  });
}

document.addEventListener("DOMContentLoaded", ()=>{
  initLanguage();
  initChrome();
  initContentGuard();
});
