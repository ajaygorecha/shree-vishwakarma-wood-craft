import { strings } from "./i18n.strings.js";
const KEY = "svwc-lang";

export function t(key, lang){
  return (strings[lang] && strings[lang][key]) ?? strings.gu[key] ?? key;
}

export function applyLanguage(lang, root=document){
  const html = root.documentElement || document.documentElement;
  html.dataset.lang = lang; html.setAttribute("lang", lang);
  root.querySelectorAll("[data-i18n]").forEach(el=>{
    el.textContent = t(el.getAttribute("data-i18n"), lang);
  });
  root.querySelectorAll("[data-i18n-attr]").forEach(el=>{
    // format: "attr:key,attr:key" e.g. "aria-label:cta.whatsapp,title:cta.whatsapp"
    el.getAttribute("data-i18n-attr").split(",").forEach(pair=>{
      const [attr, key] = pair.split(":");
      if(attr && key) el.setAttribute(attr.trim(), t(key.trim(), lang));
    });
  });
  try{ localStorage.setItem(KEY, lang); }catch{}
}

export function initLanguage(){
  let lang = "gu";
  try{ lang = localStorage.getItem(KEY) || "gu"; }catch{}
  applyLanguage(lang);
  document.querySelectorAll("[data-lang-toggle]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const next = (document.documentElement.dataset.lang === "gu") ? "en" : "gu";
      applyLanguage(next);
    });
  });
}
