# Shree Vishwakarma Wood Craft Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fast, bilingual (Gujarati-default / English-toggle), SEO-friendly, static lead-generation website for Shree Vishwakarma Wood Craft that gates pricing behind a lead form and hands leads off via a prefilled WhatsApp message.

**Architecture:** Multi-page static site — plain HTML/CSS/vanilla JS, no framework, no build step, hosted as static files. Three logic modules (`i18n`, `products`, `pricing`) are authored as ES modules so they run unchanged in the browser (`<script type="module">`) and are importable by Node's built-in test runner for automated tests. Header/footer/nav HTML is written into each page directly (crawlable) rather than JS-injected.

**Tech Stack:** HTML5, CSS3 (custom properties), vanilla JS ES modules, Remix Icons (CDN), Google Fonts (Noto Sans Gujarati + a Latin face). Tests: `node:test` + `node:assert` (built into Node ≥18). Local preview: `python3 -m http.server`.

## Global Constraints

- No frameworks, no bundler, no build step for shipped assets. Vanilla JS only.
- Fully responsive; WCAG-accessible; Lighthouse target 95+; CLS < 0.1.
- **Gujarati is the default language** and must be present in the HTML source for SEO. English is a JS toggle persisted in `localStorage`.
- All product images lazy-loaded, served as WebP with explicit `width`/`height`.
- WhatsApp number: `+91 9723900494` → `https://wa.me/919723900494`.
- Business address: `1/2, Behind Nexa Showroom, Maliya Highway, Halvad – 363330`.
- Prices are NEVER rendered as static numbers before the lead form is submitted.
- Palette: navy `#0B1F3C`, gold `#E6B24C`, warm wood browns, bg `#FAF8F5`, text `#222`.
- Every user-visible string has a `data-i18n` key present in both `gu` and `en` dictionaries.
- Commit after each task. Commit messages end with the Co-Authored-By trailer.

---

### Task 1: Project scaffold, git, design tokens & base styles

**Files:**
- Create: `.gitignore`, `.nojekyll`
- Create: `css/styles.css`
- Create: `index.html` (skeleton only — expanded in Task 6)
- Create: `js/main.js` (empty stub with a console log)

**Interfaces:**
- Produces: CSS custom properties `--navy`, `--gold`, `--wood`, `--bg`, `--text`, plus utility classes `.container`, `.btn`, `.btn-primary`, `.btn-secondary`, `.sr-only`, `.section`. Later tasks consume these class names verbatim.

- [ ] **Step 1: Initialize git**

```bash
cd "/Users/ajay/Documents/Projects/Vishavakarma Wood Craft"
git init
printf '.DS_Store\nnode_modules/\n*.log\n' > .gitignore
touch .nojekyll   # so GitHub Pages serves /assets etc. verbatim if used
```

- [ ] **Step 2: Write `css/styles.css` design tokens + reset + base**

```css
:root{
  --navy:#0B1F3C; --navy-800:#0f2a52; --gold:#E6B24C; --gold-600:#c9942f;
  --wood:#9c6b3f; --wood-light:#c89b6f; --bg:#FAF8F5; --surface:#ffffff;
  --text:#222222; --muted:#5b5b5b; --radius:14px; --maxw:1200px;
  --shadow:0 6px 24px rgba(11,31,60,.08); --font-gu:"Noto Sans Gujarati",sans-serif;
  --font-en:"Poppins",system-ui,sans-serif;
}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--text);
  font-family:var(--font-gu);line-height:1.6;-webkit-font-smoothing:antialiased}
html[data-lang="en"] body{font-family:var(--font-en)}
img{max-width:100%;height:auto;display:block}
a{color:inherit;text-decoration:none}
h1,h2,h3{color:var(--navy);line-height:1.2;margin:0 0 .5em}
.container{width:min(100% - 2rem,var(--maxw));margin-inline:auto}
.section{padding:clamp(2.5rem,6vw,5rem) 0}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);border:0}
.btn{display:inline-flex;align-items:center;gap:.5rem;padding:.8rem 1.4rem;
  border-radius:var(--radius);font-weight:600;cursor:pointer;border:2px solid transparent;
  transition:transform .15s ease,box-shadow .15s ease}
.btn:hover{transform:translateY(-2px)}
.btn-primary{background:var(--gold);color:var(--navy)}
.btn-secondary{background:transparent;color:var(--navy);border-color:var(--navy)}
```

- [ ] **Step 3: Write `index.html` skeleton** with `<!doctype html>`, `<html lang="gu" data-lang="gu">`, `<head>` linking `css/styles.css`, Google Fonts (`Noto Sans Gujarati`, `Poppins`) and Remix Icons CDN, and a `<body>` containing `<h1 data-i18n="brand.name">શ્રી વિશ્વકર્મા વુડ ક્રાફ્ટ</h1>` inside a `.container`. Add `<script type="module" src="js/main.js"></script>`.

- [ ] **Step 4: Write `js/main.js` stub**

```js
// main.js — global UI wiring (expanded in later tasks)
console.log("[SVWC] main.js loaded");
```

- [ ] **Step 5: Verify in browser**

```bash
python3 -m http.server 8000
```
Open `http://localhost:8000/` — expect the Gujarati brand heading in navy on the `#FAF8F5` background, Noto Sans Gujarati font, and the console log `[SVWC] main.js loaded`. Stop the server (Ctrl-C).

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: scaffold static site, git, design tokens and base styles"
```

---

### Task 2: i18n engine (dictionary + toggle + persistence)

**Files:**
- Create: `js/i18n.js`
- Create: `js/i18n.strings.js` (the `gu`/`en` dictionary — grows across tasks)
- Test: `test/i18n.test.mjs`

**Interfaces:**
- Produces:
  - `export const strings = { gu:{…}, en:{…} }` in `i18n.strings.js`.
  - `export function t(key, lang)` → returns `strings[lang][key]`, falling back to `strings.gu[key]`, then to `key` itself if missing.
  - `export function applyLanguage(lang, root=document)` → sets `root.documentElement.dataset.lang`, `lang` attr, and replaces `textContent` of every `[data-i18n]` in `root` with `t(key,lang)`; persists to `localStorage["svwc-lang"]`.
  - `export function initLanguage()` → reads `localStorage["svwc-lang"]` (default `"gu"`), calls `applyLanguage`, and wires any `[data-lang-toggle]` buttons to switch/persist.

- [ ] **Step 1: Write the failing test** `test/i18n.test.mjs`

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { t } from "../js/i18n.js";

test("t returns requested language", () => {
  assert.equal(t("cta.whatsapp", "en"), "Chat on WhatsApp");
  assert.equal(t("cta.whatsapp", "gu"), "વોટ્સએપ પર ચેટ કરો");
});
test("t falls back to gujarati then key", () => {
  assert.equal(t("only.gu", "en"), "ફક્ત ગુજરાતી");   // gu-only key falls back
  assert.equal(t("missing.key", "en"), "missing.key");   // unknown → key
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test test/i18n.test.mjs`
Expected: FAIL — cannot import `../js/i18n.js` / `t` undefined.

- [ ] **Step 3: Write `js/i18n.strings.js`** with at least these keys (add more later):

```js
export const strings = {
  gu: {
    "cta.whatsapp":"વોટ્સએપ પર ચેટ કરો",
    "only.gu":"ફક્ત ગુજરાતી"
  },
  en: {
    "cta.whatsapp":"Chat on WhatsApp"
  }
};
```

- [ ] **Step 4: Write `js/i18n.js`**

```js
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
```

- [ ] **Step 5: Run test to verify it passes**

Run: `node --test test/i18n.test.mjs`
Expected: PASS (both tests).

- [ ] **Step 6: Wire into `main.js`**

```js
import { initLanguage } from "./i18n.js";
document.addEventListener("DOMContentLoaded", initLanguage);
```

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: bilingual i18n engine with persistence and tests"
```

---

### Task 3: Product catalog data module

**Files:**
- Create: `js/data/products.js`
- Test: `test/products.test.mjs`

**Interfaces:**
- Produces:
  - `export const products` — array of product objects. Each: `{ id, category, nameKey, image, priceModel, sizes }` where `priceModel` ∈ `"perInch" | "perFoot" | "perPiece" | "enquiry"`.
  - `perFoot` products: `sizes` = `[{ code, mm, full, bGrade }]`.
  - `perPiece` products: `sizes` = `[{ code, price }]`.
  - `perInch` products: `sizes` = `[]`, plus `rate` number (10).
  - `export function getProduct(id)` → product or `undefined`.

- [ ] **Step 1: Write the failing test** `test/products.test.mjs`

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { products, getProduct } from "../js/data/products.js";

test("door handle is perInch at ₹10", () => {
  const p = getProduct("door-handle");
  assert.equal(p.priceModel, "perInch");
  assert.equal(p.rate, 10);
});
test("beading strip has 6 sizes with full & bGrade", () => {
  const p = getProduct("beading-strip");
  assert.equal(p.priceModel, "perFoot");
  assert.equal(p.sizes.length, 6);
  const s = p.sizes.find(x=>x.code==="1x0l");
  assert.deepEqual([s.full, s.bGrade], [5.50, 3.50]);
});
test("gurmala has 10 per-piece sizes", () => {
  const p = getProduct("gurmala-handle");
  assert.equal(p.priceModel, "perPiece");
  assert.equal(p.sizes.length, 10);
  assert.equal(p.sizes.find(x=>x.code==="24x6").price, 240);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test test/products.test.mjs`
Expected: FAIL — module not found.

- [ ] **Step 3: Write `js/data/products.js`** (all data from spec §6):

```js
export const products = [
  { id:"door-handle", category:"handles", nameKey:"prod.doorHandle.name",
    image:"assets/products/wooden-door-handle-1", priceModel:"perInch", rate:10, sizes:[] },
  { id:"beading-strip", category:"strips", nameKey:"prod.beading.name",
    image:"assets/products/bidding-stripe-1", priceModel:"perFoot", sizes:[
      { code:"1x0l",   mm:"25×12", full:5.50, bGrade:3.50 },
      { code:"1lx0l",  mm:"38×12", full:7.20, bGrade:4.80 },
      { code:"1llx0l", mm:"50×12", full:9.50, bGrade:5.80 },
      { code:"1x0ll",  mm:"25×25", full:8.40, bGrade:5.20 },
      { code:"1llx0ll",mm:"50×25", full:12.50, bGrade:7.50 },
      { code:"2x0ll",  mm:"50×25", full:16.00, bGrade:10.50 },
  ]},
  { id:"gurmala-handle", category:"handles", nameKey:"prod.gurmala.name",
    image:"assets/products/wooden-gurmala-mustard", priceModel:"perPiece", sizes:[
      { code:"12x5", price:80 }, { code:"15x5", price:100 }, { code:"18x5", price:120 },
      { code:"24x5", price:160 }, { code:"9x4", price:60 }, { code:"9x5", price:70 },
      { code:"12x6", price:120 }, { code:"15x6", price:150 }, { code:"18x6", price:180 },
      { code:"24x6", price:240 },
  ]},
  { id:"wooden-planner", category:"tools", nameKey:"prod.planner.name",
    image:"assets/products/wooden-door-handle-2", priceModel:"enquiry", sizes:[] },
  { id:"construction-tools", category:"tools", nameKey:"prod.tools.name",
    image:"assets/products/wooden-door-handle-3", priceModel:"enquiry", sizes:[] },
];
export function getProduct(id){ return products.find(p=>p.id===id); }
```

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test test/products.test.mjs`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: product catalog data module with tests"
```

---

### Task 4: Pricing calculator + WhatsApp message builder

**Files:**
- Create: `js/pricing.js`
- Test: `test/pricing.test.mjs`

**Interfaces:**
- Consumes: `getProduct` from `js/data/products.js`.
- Produces:
  - `export function estimate({ productId, sizeCode, grade, quantity })` → `{ unit, rate, quantity, total }`. `perInch`: quantity=inches, total=inches×rate. `perFoot`: rate=full|bGrade by `grade`, total=feet×rate. `perPiece`: rate=size.price, total=qty×price. `enquiry`: total=null. Rounds `total` to 2 decimals.
  - `export function buildWhatsappUrl({ lead, productName, sizeCode, grade, quantity, total })` → `https://wa.me/919723900494?text=<encoded>` where the message contains name, phone, product, size, grade, quantity, and estimate lines.

- [ ] **Step 1: Write the failing test** `test/pricing.test.mjs`

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, buildWhatsappUrl } from "../js/pricing.js";

test("perFoot full grade: 2ft × 5.50 = 11", () => {
  const r = estimate({ productId:"beading-strip", sizeCode:"1x0l", grade:"full", quantity:2 });
  assert.equal(r.rate, 5.50); assert.equal(r.total, 11);
});
test("perInch door handle: 6in × 10 = 60", () => {
  const r = estimate({ productId:"door-handle", quantity:6 });
  assert.equal(r.total, 60);
});
test("perPiece gurmala: 3 × 240 = 720", () => {
  const r = estimate({ productId:"gurmala-handle", sizeCode:"24x6", quantity:3 });
  assert.equal(r.total, 720);
});
test("whatsapp url encodes lead + estimate", () => {
  const url = buildWhatsappUrl({ lead:{name:"Raj", phone:"98…"}, productName:"Door Handle",
    sizeCode:"-", grade:"-", quantity:6, total:60 });
  assert.ok(url.startsWith("https://wa.me/919723900494?text="));
  assert.ok(decodeURIComponent(url).includes("Raj"));
  assert.ok(decodeURIComponent(url).includes("60"));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test test/pricing.test.mjs`
Expected: FAIL — module not found.

- [ ] **Step 3: Write `js/pricing.js`**

```js
import { getProduct } from "./data/products.js";
const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;

export function estimate({ productId, sizeCode, grade="full", quantity=1 }){
  const p = getProduct(productId); const qty = Number(quantity) || 0;
  if(!p) return { unit:null, rate:0, quantity:qty, total:null };
  if(p.priceModel === "perInch")
    return { unit:"inch", rate:p.rate, quantity:qty, total:round2(qty*p.rate) };
  if(p.priceModel === "perFoot"){
    const s = p.sizes.find(x=>x.code===sizeCode) || p.sizes[0];
    const rate = grade === "bGrade" ? s.bGrade : s.full;
    return { unit:"foot", rate, quantity:qty, total:round2(qty*rate) };
  }
  if(p.priceModel === "perPiece"){
    const s = p.sizes.find(x=>x.code===sizeCode) || p.sizes[0];
    return { unit:"piece", rate:s.price, quantity:qty, total:round2(qty*s.price) };
  }
  return { unit:null, rate:0, quantity:qty, total:null }; // enquiry
}

export function buildWhatsappUrl({ lead, productName, sizeCode, grade, quantity, total }){
  const lines = [
    "Hello Shree Vishwakarma Wood Craft, I'd like a price/quote.",
    `Name: ${lead?.name ?? "-"}`, `Phone: ${lead?.phone ?? "-"}`,
    `Product: ${productName}`, `Size: ${sizeCode ?? "-"}`, `Grade: ${grade ?? "-"}`,
    `Quantity: ${quantity}`, total!=null ? `Estimated: ₹${total}` : "Estimated: (on request)",
  ];
  return "https://wa.me/919723900494?text=" + encodeURIComponent(lines.join("\n"));
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test test/pricing.test.mjs`
Expected: PASS (4 tests).

- [ ] **Step 5: Run the whole suite**

Run: `node --test`
Expected: all tests across `test/` PASS.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: pricing estimator and WhatsApp lead-bundling builder with tests"
```

---

### Task 5: Shared header, footer, floating WhatsApp, back-to-top

**Files:**
- Create: `partials/header.html`, `partials/footer.html` (reference copies to paste into pages)
- Modify: `css/styles.css` (header/footer/nav/floating-cta styles)
- Modify: `js/main.js` (mobile nav toggle, back-to-top, sticky behavior)
- Modify: `index.html` (paste header + footer to validate)

**Interfaces:**
- Consumes: `.container`, `.btn` from Task 1; `initLanguage` / `[data-lang-toggle]` from Task 2.
- Produces: canonical header markup (sticky `<header class="site-header">` with logo `assets/brand/logo.png`, nav links to all pages, `[data-lang-toggle]` button, WhatsApp CTA) and footer markup (quick links, address, WhatsApp, IndiaMART placeholder link, social placeholders, copyright). A floating `.whatsapp-fab` anchor and a `.back-to-top` button. These exact blocks are pasted into every page in later tasks.

- [ ] **Step 1: Write `partials/header.html`** — sticky header: logo image (with width/height), `<nav>` with `data-i18n` links (Home, Products, Furniture Repair, About, Contact), a language toggle button `<button data-lang-toggle data-i18n="nav.lang">English</button>`, and a WhatsApp `.btn-primary` linking to `https://wa.me/919723900494`. Include a hamburger `<button class="nav-toggle" aria-label="Menu">`.

- [ ] **Step 2: Write `partials/footer.html`** — four columns (quick links, address block with the Halvad address, contact/WhatsApp, IndiaMART + social placeholders) + copyright line with `data-i18n`. Add `<a class="whatsapp-fab" href="https://wa.me/919723900494" aria-label="WhatsApp">` (Remix icon) and `<button class="back-to-top" aria-label="Back to top">`.

- [ ] **Step 3: Add styles** to `css/styles.css` for `.site-header`(position:sticky;top:0;z-index:50;background:var(--navy)), nav layout + mobile `.nav-toggle` behavior, `.site-footer`(background:var(--navy);color:#fff), `.whatsapp-fab`(position:fixed;right:1rem;bottom:1rem), `.back-to-top`. Ensure header has a fixed height to avoid CLS.

- [ ] **Step 4: Extend `js/main.js`**

```js
function initChrome(){
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  toggle?.addEventListener("click", ()=> nav?.classList.toggle("open"));
  const top = document.querySelector(".back-to-top");
  window.addEventListener("scroll", ()=>{
    top?.classList.toggle("show", window.scrollY > 500);
  }, { passive:true });
  top?.addEventListener("click", ()=> window.scrollTo({top:0,behavior:"smooth"}));
}
document.addEventListener("DOMContentLoaded", initChrome);
```

- [ ] **Step 5: Paste header + footer into `index.html`** and verify in browser (`python3 -m http.server 8000`): sticky navy header, working language toggle (GU↔EN flips nav text), mobile hamburger opens nav at ≤768px (use devtools responsive), floating WhatsApp button visible, back-to-top appears after scrolling. Confirm no layout shift on load.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: shared sticky header, footer, WhatsApp FAB and back-to-top"
```

---

### Task 6: Home page — all sections + content + schema

**Files:**
- Modify: `index.html` (full build-out)
- Modify: `js/i18n.strings.js` (add all home-page keys, GU + EN)
- Modify: `css/styles.css` (hero, cards, grids, testimonial, FAQ styles)

**Interfaces:**
- Consumes: header/footer partials (Task 5), design tokens (Task 1), i18n (Task 2).
- Produces: `#products` category anchors and `.product-card` markup pattern reused by Task 7.

- [ ] **Step 1: Build sections in order** per spec §7: Hero (Gujarati `<h1>` in source, WhatsApp primary + "View Products" secondary CTA, hero image `assets/products/wooden-door-handle-1` full-bleed), Why Choose Us (icon feature grid), Product Categories (5 cards linking to `products.html`), Featured Products (3 cards with "Request Price" buttons — button markup: `<button class="btn btn-secondary request-price" data-product="door-handle" data-i18n="cta.requestPrice">`), Furniture Repair teaser (link to page), IndiaMART CTA band, Testimonials (3 placeholder cards), FAQ (`<details>`/`<summary>` accordion, 5 Q&A), Contact teaser, footer.

- [ ] **Step 2: Add all home i18n keys** to `js/i18n.strings.js` in both `gu` and `en` (hero headline/subhead, section titles, CTA labels `cta.requestPrice`, `cta.viewProducts`, why-choose points, FAQ Q&A, testimonials). Gujarati is authoritative in HTML; EN mirrors it.

- [ ] **Step 3: Add JSON-LD** in `<head>`: `Organization`, `LocalBusiness` (name, address, geo placeholder, `telephone` +919723900494, `openingHours`, `areaServed` Halvad +50km), and `FAQPage` matching the visible FAQ. Add `<meta>` description + OpenGraph + Twitter tags in Gujarati.

- [ ] **Step 4: Verify in browser** (`python3 -m http.server 8000`): all 10 homepage sections render top-to-bottom, images lazy-load, FAQ accordions open, language toggle flips every section, "Request Price" buttons present (wired in Task 8). Run Lighthouse (Chrome devtools) — note score; defer fixes to Task 13.

- [ ] **Step 5: Validate structured data** — paste each JSON-LD block into a schema validator mentally/manually confirm required fields present (name, address, telephone). Confirm no JS errors in console.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: complete bilingual homepage with sections and schema"
```

---

### Task 7: Products page — search, category filter, cards

**Files:**
- Create: `products.html`
- Create: `js/products-page.js`
- Modify: `js/i18n.strings.js` (product names/descriptions, search/filter labels)
- Modify: `css/styles.css` (product grid, filter bar, search input)

**Interfaces:**
- Consumes: `products`, `getProduct` (Task 3); `.product-card` pattern (Task 6).
- Produces: `.request-price[data-product]` buttons consumed by Task 8; renders cards from the `products` array.

- [ ] **Step 1: Build `products.html`** with header/footer, a search input `<input id="product-search">`, a category filter bar (buttons `data-category="all|handles|strips|tools"`), and a `<div id="product-grid">` populated by JS.

- [ ] **Step 2: Write `js/products-page.js`** (ES module) that imports `products`, renders a card per product (image `<picture>` with WebP + `loading="lazy"` + width/height, name via `data-i18n`, a "Request Price" button `data-product="<id>"`), and wires the search box (filter by translated name) + category buttons (filter by `category`). Re-apply i18n after render via `applyLanguage(document.documentElement.dataset.lang)`.

- [ ] **Step 3: Add `Product` + `BreadcrumbList` JSON-LD** and per-page meta/OG (Gujarati) to `products.html`.

- [ ] **Step 4: Verify in browser**: grid shows all 5 products, typing in search filters live, category buttons filter, language toggle updates names, "Request Price" buttons present. No console errors.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: products page with live search and category filtering"
```

---

### Task 8: Lead gate + calculator modal + WhatsApp handoff

**Files:**
- Create: `pricing-request.html`
- Create: `js/lead-gate.js`
- Modify: `js/i18n.strings.js` (form labels, validation messages, calculator labels)
- Modify: `css/styles.css` (modal, form, calculator, estimate display)

**Interfaces:**
- Consumes: `estimate`, `buildWhatsappUrl` (Task 4); `getProduct` (Task 3); `.request-price[data-product]` buttons (Tasks 6–7).
- Produces: a reusable modal opened by any `.request-price` button and by `pricing-request.html`.

- [ ] **Step 1: Build the gate + calculator markup** — a hidden `<dialog class="lead-modal">` (or ARIA modal fallback) containing: Step A the lead form (Name, Email, Phone — all `required`, phone pattern `[0-9+\- ]{7,}`), and Step B (hidden until valid submit) the calculator: a size `<select>` (from the product's `sizes`), a grade toggle (only for `perFoot`), a quantity/length `<input type="number" min="1">`, a live estimate line, and a "Confirm on WhatsApp" button.

- [ ] **Step 2: Write `js/lead-gate.js`**: open modal on `.request-price` click (read `data-product`), populate size/grade controls from `getProduct(id)`, validate the form, on valid submit reveal Step B and store `lead={name,email,phone}`, recompute `estimate(...)` on any input change and render `total` (or "on request" for `enquiry`), and set the WhatsApp button `href` via `buildWhatsappUrl(...)`. Bundle lead into the message. Ensure ESC/overlay closes the modal and focus is trapped.

- [ ] **Step 3: Make `pricing-request.html`** render the same flow inline (not modal) with a product `<select>` at the top; reuse `lead-gate.js` logic.

- [ ] **Step 4: Verify the full flow in browser**: click "Request Price" on a Featured Product → form appears → submit empty shows validation → fill valid data → calculator unlocks → pick size/grade/qty → estimate updates live (spot-check beading 2ft full = ₹11) → "Confirm on WhatsApp" opens `wa.me/919723900494` with name/phone/product/size/qty/estimate in the prefilled text. Confirm no price numbers are visible in the page source before submitting (view-source shows only rates inside `js/data/products.js`, per accepted tradeoff).

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: lead-gated calculator with WhatsApp lead handoff"
```

---

### Task 9: Furniture Repair page + before/after gallery

**Files:**
- Create: `furniture-repair.html`
- Modify: `js/i18n.strings.js` (services + gallery copy)
- Modify: `css/styles.css` (before/after slider styles)

- [ ] **Step 1: Build `furniture-repair.html`** with header/footer, a services list (Furniture Repair, Wooden Furniture Maintenance, Custom Wood Turning, Door Handle Manufacturing, Carpenter Support Products, Halvad + 50 KM onsite), a before/after gallery (CSS range-input slider or simple side-by-side with `loading="lazy"` images — use existing product images as placeholders, labeled TODO-swap), a `Service` JSON-LD block, WhatsApp CTA, and per-page meta.

- [ ] **Step 2: Verify in browser**: services render, gallery interaction works, language toggle updates copy, WhatsApp CTA works.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: furniture repair page with before/after gallery"
```

---

### Task 10: About, Contact, Privacy, 404 pages

**Files:**
- Create: `about.html`, `contact.html`, `privacy.html`, `404.html`
- Modify: `js/i18n.strings.js`

- [ ] **Step 1: `about.html`** — brand story, why-choose, values; header/footer; meta/OG.
- [ ] **Step 2: `contact.html`** — address block (Halvad), WhatsApp button, a Google Maps `<iframe>` embed (use the Halvad address query; `loading="lazy"`), a simple contact form that hands off to WhatsApp via `buildWhatsappUrl` (reuse Task 4), and `LocalBusiness` JSON-LD.
- [ ] **Step 3: `privacy.html`** — privacy policy covering the lead form data usage and WhatsApp handoff (no server storage).
- [ ] **Step 4: `404.html`** — friendly bilingual not-found with links home.
- [ ] **Step 5: Verify** each page renders, header/footer consistent, language toggle works, map loads.
- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: about, contact (map), privacy and 404 pages"
```

---

### Task 11: Image optimization — WebP + lazy-loading + dimensions

**Files:**
- Create: WebP versions in `assets/products/` and `assets/brand/`
- Modify: all `<img>`/`<picture>` usages to reference WebP with dimensions

- [ ] **Step 1: Generate WebP** for every image in `assets/`:

```bash
# uses cwebp if available; otherwise sips (macOS) to webp is limited — prefer cwebp
for f in assets/products/*.png assets/brand/*.png; do
  cwebp -q 82 "$f" -o "${f%.png}.webp"; done
```
If `cwebp` is missing, install via `brew install webp` first (ask the user before installing).

- [ ] **Step 2: Convert `<img>` to `<picture>`** everywhere product/brand images appear:

```html
<picture>
  <source type="image/webp" srcset="assets/products/wooden-door-handle-1.webp">
  <img src="assets/products/wooden-door-handle-1.png" width="1240" height="1240"
       loading="lazy" decoding="async" alt="…">
</picture>
```
Hero image above the fold uses `loading="eager"` + `fetchpriority="high"`; everything below uses `loading="lazy"`. Set real `width`/`height` (read from the source files) to keep CLS < 0.1.

- [ ] **Step 3: Verify** in browser Network tab that `.webp` variants load and no image causes layout shift (Lighthouse "Cumulative Layout Shift").

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "perf: WebP images, lazy-loading, explicit dimensions"
```

---

### Task 12: SEO finalization — sitemap, robots, hreflang, manifest, favicons

**Files:**
- Create: `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, favicon set
- Modify: every page `<head>` (canonical, hreflang, OG image)

- [ ] **Step 1: `robots.txt`** allowing all + `Sitemap:` line.
- [ ] **Step 2: `sitemap.xml`** listing all 7 public pages with `<lastmod>`.
- [ ] **Step 3:** Add `<link rel="canonical">` and `<link rel="alternate" hreflang="gu">` / `hreflang="en">` / `hreflang="x-default">` to every page head.
- [ ] **Step 4:** Generate favicons from the logo (`favicon.ico`, 180×180 apple-touch, 192/512 PNG) and `manifest.webmanifest` with theme color `#0B1F3C`; link them in each head.
- [ ] **Step 5: Verify** — `robots.txt` and `sitemap.xml` load; each page has canonical + hreflang; favicon shows in tab.
- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: SEO — sitemap, robots, hreflang, manifest, favicons"
```

---

### Task 13: Performance, accessibility & minification pass

**Files:**
- Create: `css/styles.min.css`, minified `js/*.min.js` (optional) — or document that hosting gzips
- Modify: pages to reference minified assets (if produced)

- [ ] **Step 1: Run Lighthouse** (Performance, Accessibility, Best Practices, SEO) on Home, Products, Contact via Chrome devtools against `python3 -m http.server`. Record scores.
- [ ] **Step 2: Fix accessibility findings** — color contrast (navy/gold combos), all images have `alt`, form labels associated, focus states visible, `aria-label` on icon buttons, heading order, `lang` correct per toggle.
- [ ] **Step 3: Minify CSS/JS** (use a no-dependency tool or manual): produce `styles.min.css`; keep ES modules readable or minify with `--minify` capable tool only if available without a build pipeline. If minification adds tooling burden, instead document that the static host serves gzip/brotli and keep sources.
- [ ] **Step 4: Re-run Lighthouse** — confirm Performance & SEO ≥ 95, CLS < 0.1, Accessibility ≥ 95. Iterate on the biggest offenders only.
- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "perf: accessibility fixes and Lighthouse 95+ pass"
```

---

### Task 14: Final end-to-end verification

- [ ] **Step 1: Run full test suite** — `node --test` → all PASS.
- [ ] **Step 2: Click-through every page** at desktop + mobile widths: nav, language toggle persistence across pages (reload keeps chosen lang), lead gate → calculator → WhatsApp on each priced product, search/filter, map, back-to-top, FAB.
- [ ] **Step 3: View-source check** — confirm Gujarati primary content is in HTML source on every page and no bare price numbers appear outside `js/data/products.js`.
- [ ] **Step 4:** Confirm all 7 pages in `sitemap.xml` resolve (no 404s), and `404.html` shows for a bad path.
- [ ] **Step 5: Commit** any final fixes.

```bash
git add -A && git commit -m "chore: final end-to-end verification pass"
```

---

## Self-Review Notes

- **Spec coverage:** §3 architecture→T1,5; §4 visual→T1,5,6; §5 i18n→T2 (used in every page task); §6 lead/calc/WhatsApp→T3,4,8; §7 pages/sections→T6,7,8,9,10; §8 SEO/perf→T6(schema),11,12,13; §9 constants→T5,8,10; §11 assumptions→placeholders flagged in T5,9,10. All spec sections map to tasks.
- **Type consistency:** `estimate()` return `{unit,rate,quantity,total}` and `buildWhatsappUrl()` param names are used identically in T4 (definition) and T8 (consumer). `getProduct(id)` consistent across T3/T4/T8. `applyLanguage(lang)` / `[data-lang-toggle]` / `data-i18n` / `.request-price[data-product]` consistent across tasks.
- **Placeholders:** Real content given for all logic/code steps. Owner-supplied items (IndiaMART URL, social links, real testimonials, map pin, before/after photos) are explicitly flagged as placeholders per spec §11, not plan gaps.
