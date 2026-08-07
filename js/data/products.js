// Product catalog — a focused 3-product woodcraft range.
// All three are wooden hardware/tools with a size + price calculator.
// Each has a dedicated, SEO-optimised detail page (`page`).
export const products = [
  { id:"door-handle", category:"hardware", nameKey:"prod.doorHandle.name", descKey:"prod.doorHandle.desc",
    page:"wooden-door-handle.html",
    image:"assets/products/wooden-door-handle/wooden-door-handle-1", priceModel:"perInch", rate:10, sizes:[] },

  { id:"bidding-stripe", category:"hardware", nameKey:"prod.beading.name", descKey:"prod.beading.desc",
    page:"bidding-patti.html",
    image:"assets/products/bidding-stripe/bidding-stripe-1", priceModel:"perFoot", sizes:[
      { code:"1x0l",    full:5.50,  bGrade:3.50 },
      { code:"1lx0l",   full:7.20,  bGrade:4.80 },
      { code:"1llx0l",  full:9.50,  bGrade:5.80 },
      { code:"1x0ll",   full:8.40,  bGrade:5.20 },
      { code:"1llx0ll", full:12.50, bGrade:7.50 },
      { code:"2x0ll",   full:16.00, bGrade:10.50 },
  ]},

  { id:"plastering-trowel", category:"hardware", nameKey:"prod.trowel.name", descKey:"prod.trowel.desc",
    page:"wood-plastering-trowel.html",
    image:"assets/products/wood-plastering-trowel/wood-plastering-trowel", priceModel:"perPiece", sizes:[
      { code:"12x5", price:80  }, { code:"15x5", price:100 }, { code:"18x5", price:120 },
      { code:"24x5", price:160 }, { code:"9x4",  price:60  }, { code:"9x5",  price:70  },
      { code:"12x6", price:120 }, { code:"15x6", price:150 }, { code:"18x6", price:180 },
      { code:"24x6", price:240 },
  ]},
];

export function getProduct(id){ return products.find(p=>p.id===id); }
export const hardware = products.filter(p=>p.category==="hardware");
