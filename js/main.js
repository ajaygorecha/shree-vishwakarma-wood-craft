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

document.addEventListener("DOMContentLoaded", ()=>{
  initLanguage();
  initChrome();
});
