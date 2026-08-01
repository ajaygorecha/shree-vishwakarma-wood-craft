# Shree Vishwakarma Wood Craft — Website Design Spec

> Date: 2026-08-01
> Source PRD: `claude.md`
> Status: Approved design, pending spec review → implementation plan

## 1. Goal

A fast, responsive, SEO-friendly, bilingual (Gujarati-default / English-toggle) lead-generation
website for Shree Vishwakarma Wood Craft — a woodworking business in Halvad, Gujarat selling
wooden door handles, બિડિંગ પટ્ટી (beading strips), Gurmala handles, wooden planners (રંધા),
carpenter tools, and furniture repair services. Primary conversion goals: WhatsApp enquiries and
IndiaMART enquiries, with a lead-capture gate before pricing.

## 2. Key decisions (locked during brainstorming)

| Decision | Choice | Consequence |
|---|---|---|
| Hosting / backend | **Static only, no backend** | Pure vanilla HTML/CSS/JS; hosts anywhere. Prices live in a JS file (accepted tradeoff — not hard-secured). |
| Price reveal | **Calculator + "Confirm on WhatsApp"** | After the gate, an unlocked calculator gives an estimate, then hands off to WhatsApp to confirm. |
| Lead delivery | **Bundle into WhatsApp message** | Lead (name/phone/product/size/qty/estimate) is prefilled into the `wa.me` message. No email service. |
| Pricing gate | **Yes, gate the calculator** | Visitor must submit Name/Email/Phone before the calculator unlocks. Matches PRD "collect details before pricing." |
| Bilingual copy | **Claude drafts GU + EN; owner proofreads Gujarati** | Gujarati is the default and rendered into HTML source for crawlability. |
| Site structure | **Multi-page static** (recommended & approved) | Each page = own URL/title/keyword focus for SEO. No SPA, no build step. |

## 3. Architecture

Multi-page static site. No framework, no build step, no bundler. Plain files served statically.

```
/index.html              Home
/products.html           Products (search + categories)
/furniture-repair.html   Furniture Repair (before/after gallery)
/about.html              About
/contact.html            Contact (address + map + WhatsApp)
/pricing-request.html    Lead form page (also reused as a modal)
/privacy.html            Privacy Policy
/404.html                Not found
/assets/brand/…          logo.png (+ favicons/manifest)
/assets/products/…       existing PNGs + generated WebP versions
/css/styles.css          single stylesheet (may split later if large)
/js/i18n.js              language dictionary (GU+EN) + toggle logic
/js/main.js              sticky nav, scroll animations, search, back-to-top
/js/pricing.js           lead gate, calculator, WhatsApp message bundling
/js/data/products.js     product catalog: sizes, grades, internal rates
/robots.txt
/sitemap.xml
/manifest.webmanifest
```

## 4. Visual / brand direction

Palette derived from the logo (navy circle, gold ring/wordmark, natural wood handles):

- Navy `#0B1F3C` — header, footer, primary text, dark sections
- Gold `#E6B24C` — primary accents, CTAs, active states
- Warm wood browns — section texture / secondary accents
- Background `#FAF8F5`
- Body text `#222`

Feel: premium "dark wood inspired" craft brand. Sticky navy header, gold floating WhatsApp button,
full-bleed warm product photography in the hero, subtle scroll animations. Remix Icons for icons.
Typography: **Noto Sans Gujarati** for Gujarati + a paired Latin display/text face for English
(Google Fonts, accepted for build speed). The `frontend-design` skill will be loaded at
implementation time so the look is distinctive rather than templated.

## 5. Internationalization

- Every text node carries a `data-i18n` key; `i18n.js` holds a dictionary with `gu` and `en` values.
- **Gujarati is the default** and is written directly into the HTML source (crawlable primary
  keywords). English is applied by JS on toggle.
- Selected language persists in `localStorage`.
- `<html lang>` reflects current language; `<head>` includes hreflang alternates.
- SEO-critical text (title, meta description, `<h1>`) is present in Gujarati in the source by default.
- Future upgrade (out of scope for v1): true dual-URL `/gu/` `/en/` with separate indexable pages.

## 6. Lead gate → calculator → WhatsApp flow

1. Product prices are never shown as numbers up front — the visitor sees a **"Request Price"** button.
2. Tapping it opens the **lead form** (Name, Email, Phone). Same form powers `pricing-request.html`
   and an inline modal on product cards.
3. On valid submit → the **calculator unlocks** for that product:
   - **Wooden Door Handle:** ₹10 / inch → estimate = inches × 10.
   - **બિડિંગ પટ્ટી:** per-foot rate by size + grade (Full Color / B Grade) → estimate = feet × rate.
     (12 inch ≈ 304.8 mm.) Example: 2 ft × ₹5.50 = ₹11.
   - **Natural Wood Gurmala Handle:** per-piece price by size → estimate = qty × price.
   - **રંધા / Construction tools:** gallery + enquiry (calculator optional / "Request Price" only).
4. **"Confirm on WhatsApp"** opens `https://wa.me/919723900494?text=…` with a prefilled message
   bundling: name, phone, product, chosen size/grade, quantity, and the computed estimate. This is
   how the owner receives the lead.
5. Honest tradeoff note: because the site is static, rate data exists in `products.js` and is
   technically readable. The gate is lead-capture friction, not hard price security.

### Pricing data (internal, from PRD)

- **Door handle:** ₹10 / inch.
- **બિડિંગ પટ્ટી** (per foot, Full Color / B Grade):
  1x0l 25×12mm 5.50/3.50 · 1lx0l 38×12mm 7.20/4.80 · 1llx0l 50×12mm 9.50/5.80 ·
  1x0ll 25×25mm 8.40/5.20 · 1llx0ll 50×25mm 12.50/7.50 · 2x0ll 50×25mm 16.00/10.50.
- **Gurmala Handle** (per piece): 12x5 80 · 15x5 100 · 18x5 120 · 24x5 160 · 9x4 60 · 9x5 70 ·
  12x6 120 · 15x6 150 · 18x6 180 · 24x6 240.

## 7. Pages & sections

**Home** (in order): Hero (Gujarati headline + EN toggle, WhatsApp primary CTA, View Products
secondary) → Why Choose Us → Product Categories → Featured Products → Furniture Repair → IndiaMART
CTA → Testimonials → FAQ → Contact → Footer.

**Products:** search box, category filter (Door Handle, બિડિંગ પટ્ટી, Gurmala Handle, રંધા/Planner,
Construction Tools), product cards with "Request Price".

**Furniture Repair:** services list (repair, maintenance, custom wood turning, door handle
manufacturing, carpenter support, Halvad + 50 km onsite) + before/after gallery.

**About / Contact / Pricing Request / Privacy:** per PRD. Contact shows address
(1/2, Behind Nexa Showroom, Maliya Highway, Halvad – 363330), WhatsApp +91 9723900494, Google Map embed.

Global UI: sticky header, language switch, product search, WhatsApp floating CTA, back-to-top,
scroll animations, form validation, footer (quick links, address, WhatsApp, IndiaMART, social, copyright).

## 8. SEO & performance

- Per-page `<title>`, meta description, canonical, OpenGraph, Twitter Card.
- JSON-LD: LocalBusiness, Organization, Product, FAQ, Breadcrumb schema.
- `sitemap.xml`, `robots.txt`.
- Keywords (GU + EN): Vishwakarma Wood Craft, Wooden Door Handle Gujarat, Furniture Repair Halvad,
  બિડિંગ પટ્ટી, લાકડાના હેન્ડલ, Wooden Planner, Carpenter Tools, Wood Craft Halvad, Furniture Repair Gujarat.
- Performance: WebP + lazy-loading for images, explicit width/height (CLS < 0.1), minified CSS/JS,
  target Lighthouse 95+.

## 9. Contact constants

- WhatsApp: **+91 9723900494** (`wa.me/919723900494`)
- Lead handoff channel: WhatsApp prefilled message (no email backend)
- Address: 1/2, Behind Nexa Showroom, Maliya Highway, Halvad – 363330
- Owner reference email (from PRD, informational only — not wired without backend): hi.ajaygorecha@gmail.com

## 10. Out of scope for v1

- Real backend, server-side email delivery, hard price hiding.
- Dual-URL i18n.
- IndiaMART live integration beyond a CTA link (URL to be provided).
- E-commerce checkout / payments.

## 11. Assumptions to confirm during build

- Google Map pin uses the PRD address; owner fine-tunes later.
- IndiaMART CTA target URL and social links to be supplied (placeholders until then).
- Testimonials copy: drafted as representative placeholders unless owner supplies real ones.
