# Three-Product Focus + SEO/AEO/GEO Product Pages — Design Spec

**Date:** 2026-08-05
**Status:** Approved (design), pending implementation

## Goal

Reposition the site from "custom furniture, made to order" to a focused **3-product woodcraft workshop**. Remove all made-to-order furniture and the (dead) furniture-repair link. Give each of the 3 products its own SEO/AEO/GEO-optimised, bilingual detail page.

## The 3 products (the only products on the site)

| id (existing) | Page | Names (EN / GU) | Price model (hidden) |
|---|---|---|---|
| `door-handle` | `wooden-door-handle.html` | Wooden Door Handle / લાકડાનું ડોર હેન્ડલ | per inch (₹/inch) |
| `bidding-stripe` | `bidding-patti.html` | Beading Strip (Bidding Patti) / બિડિંગ પટ્ટી | per foot, Grade A & B |
| `plastering-trowel` | `wood-plastering-trowel.html` | Wood Plastering Trowel (Gurmala / Kadiya na Randha) / કડિયાનો રંધો | per piece |

Existing photos in `assets/products/` cover all three. **No prices appear in HTML source** (per PRD). Sizes/dimensions may appear; ₹ values may not.

## Changes by file

### Data — `js/data/products.js`
- Delete the 7 `furniture` entries. Keep the 3 hardware products.
- Add a `page` field to each (its detail URL). Keep `nameKey`, `descKey`, `image`, `priceModel`, `sizes` as-is.
- `furniture` export removed; update `hardware`/`products` consumers.

### Products page — `products.html` + `js/products-page.js`
- Remove the category filter bar and (with only 3 items) the search box.
- Render 3 cards; each card title/image links to its detail page; keep the **Request Price** lead-gate button.
- Update `<title>`, meta description, OG, and the ItemList / breadcrumb JSON-LD to the 3 products only (drop all furniture entries).

### NEW: 3 product detail pages (one template, three instances)
Each page shares header/footer, the i18n script chain, lead-gate, WhatsApp FAB. Structure:
- Unique `<title>`, meta description, canonical, hreflang, OG/Twitter.
- **JSON-LD:** BreadcrumbList (Home › Products › Product) + Product + FAQPage.
  - Product schema: `name`, `image`, `description`, `brand`, `category`, `areaServed`, and an `offers` object with `priceCurrency:"INR"`, `availability:"InStock"`, and `url` → `pricing-request.html`. **No `price` value** (keeps prices out of source; accepted tradeoff vs. Google price-field warning).
- **Content (bilingual via `data-i18n`):**
  1. H1 + breadcrumb.
  2. **Definitional opening sentence** (AEO/GEO): e.g. "બિડિંગ પટ્ટી (beading strip) is a thin wooden finishing strip used to cover joints and edges in furniture and doors."
  3. What it's for / who uses it (carpenters, masons, furniture makers).
  4. **Sizes available** — size codes + approx mm/inch dimensions (from PRD table). No ₹ prices.
  5. Material & finish.
  6. Service area (Halvad + 50 km; Gujarat via IndiaMART).
  7. **FAQ** (2–4 Q&As, matching FAQPage schema).
  8. CTAs: WhatsApp + Request Price (triggers lead gate).
- Keywords woven naturally: Wooden Door Handle Gujarat, લાકડાના હેન્ડલ, બિડિંગ પટ્ટી, carpenter tools, wood craft Halvad, gurmala / kadiya na randha, plus per-product long-tail.

### Homepage — `index.html`
- Hero: rewrite eyebrow/title/sub around the 3 products (workshop making wooden hardware for the trade). Secondary CTA → `products.html` (drop `#furniture` + "See Furniture").
- Remove the "Furniture, made to order" showcase section entirely.
- "Why choose us" and craftsmanship band: keep, retune copy from "furniture" → "woodcraft / products".
- Keep the existing hardware showcase section (already lists the 3, with images); make card titles link to detail pages.
- Update meta/OG, drop `FurnitureStore` from schema type (keep `LocalBusiness`), replace furniture `makesOffer`/FAQ entries with the 3 products.
- FAQ section: replace furniture/repair Q&As with product + ordering + area + IndiaMART questions.

### Nav & footer — `partials/header.html`, `partials/footer.html`, and inline copies in every page
- Remove the `furniture-repair.html` nav link and the `products.html#furniture` "Furniture" links (header + footer, in `index.html`, `products.html`, `about.html`, `contact.html`, `pricing-request.html`, `privacy.html`, `404.html` wherever present).
- Footer quick links point to the 3 product pages + Products + About + Get Price + Privacy.

### `sitemap.xml`
- Add the 3 product pages (priority ~0.8). Keep home/products/about/contact. lastmod 2026-08-05.

### `llms.txt`
- Rewrite: drop furniture and repair; describe the workshop + the 3 products with their sizes, service area, IndiaMART, WhatsApp. Update the Pages list (add 3 product pages, retitle the catalogue).

### `about.html`
- Light copy edit: reflect the woodcraft/hardware focus; remove furniture-building framing. No structural change.

### i18n — `js/i18n.strings.js`
- Add new keys for the product-page long-form copy (EN + GU) and any retuned home copy.
- Remove now-unused furniture product keys and furniture-only home keys (or leave harmless; prefer removing furniture product entries to avoid confusion).

## Out of scope
- Visual redesign / CSS overhaul (reuse existing components: `.pcard`, `.section`, `.faq`, etc.).
- The `/app/` internal billing tool.
- Contact / pricing-request / privacy content beyond link fixes.
- Real IndiaMART URL and social links (remain owner TODOs already in code).

## Testing / verification
- `node --test` (existing tests: products, i18n, pricing) must pass; update `test/products.test.mjs` and `test/i18n.test.mjs` for the new product set / keys.
- Manually load each new page + products/home; confirm language toggle works, lead gate opens on Request Price, no ₹ price appears in `view-source`, and JSON-LD validates (structure check).
