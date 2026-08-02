// Product catalog. Two categories:
//   "furniture" — made-to-order pieces (enquiry only, no fixed price, placeholder art)
//   "hardware"  — wooden hardware/tools with a size + price calculator
export const products = [
  // ---------- FURNITURE (enquiry only) ----------
  { id:"table",        category:"furniture", nameKey:"prod.table.name",  descKey:"prod.table.desc",  icon:"ri-table-line",     priceModel:"enquiry", image:null, sizes:[] },
  { id:"chair",        category:"furniture", nameKey:"prod.chair.name",  descKey:"prod.chair.desc",  icon:"ri-sofa-line",      priceModel:"enquiry", image:null, sizes:[] },
  { id:"sofa",         category:"furniture", nameKey:"prod.sofa.name",   descKey:"prod.sofa.desc",   icon:"ri-sofa-line",      priceModel:"enquiry", image:null, sizes:[] },
  { id:"tv-unit",      category:"furniture", nameKey:"prod.tvunit.name", descKey:"prod.tvunit.desc", icon:"ri-tv-2-line",      priceModel:"enquiry", image:null, sizes:[] },
  { id:"bed",          category:"furniture", nameKey:"prod.bed.name",    descKey:"prod.bed.desc",    icon:"ri-hotel-bed-line", priceModel:"enquiry", image:null, sizes:[] },
  { id:"wooden-door",  category:"furniture", nameKey:"prod.door.name",   descKey:"prod.door.desc",   icon:"ri-door-open-line", priceModel:"enquiry", image:null, sizes:[] },
  { id:"custom",       category:"furniture", nameKey:"prod.custom.name", descKey:"prod.custom.desc", icon:"ri-magic-line",     priceModel:"enquiry", image:null, sizes:[] },

  // ---------- HARDWARE / TOOLS (priced) ----------
  { id:"door-handle", category:"hardware", nameKey:"prod.doorHandle.name", descKey:"prod.doorHandle.desc",
    image:"assets/products/wooden-door-handle/wooden-door-handle-1", priceModel:"perInch", rate:10, sizes:[] },

  { id:"bidding-stripe", category:"hardware", nameKey:"prod.beading.name", descKey:"prod.beading.desc",
    image:"assets/products/bidding-stripe/bidding-stripe-1", priceModel:"perFoot", sizes:[
      { code:"1x0l",    full:5.50,  bGrade:3.50 },
      { code:"1lx0l",   full:7.20,  bGrade:4.80 },
      { code:"1llx0l",  full:9.50,  bGrade:5.80 },
      { code:"1x0ll",   full:8.40,  bGrade:5.20 },
      { code:"1llx0ll", full:12.50, bGrade:7.50 },
      { code:"2x0ll",   full:16.00, bGrade:10.50 },
  ]},

  { id:"plastering-trowel", category:"hardware", nameKey:"prod.trowel.name", descKey:"prod.trowel.desc",
    image:"assets/products/wood-plastering-trowel/wood-plastering-trowel", priceModel:"perPiece", sizes:[
      { code:"12x5", price:80  }, { code:"15x5", price:100 }, { code:"18x5", price:120 },
      { code:"24x5", price:160 }, { code:"9x4",  price:60  }, { code:"9x5",  price:70  },
      { code:"12x6", price:120 }, { code:"15x6", price:150 }, { code:"18x6", price:180 },
      { code:"24x6", price:240 },
  ]},
];

export function getProduct(id){ return products.find(p=>p.id===id); }
export const furniture = products.filter(p=>p.category==="furniture");
export const hardware  = products.filter(p=>p.category==="hardware");
