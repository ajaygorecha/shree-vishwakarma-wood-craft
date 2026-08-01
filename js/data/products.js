export const products = [
  { id:"door-handle", category:"handles", nameKey:"prod.doorHandle.name",
    descKey:"prod.doorHandle.desc",
    image:"assets/products/wooden-door-handle-1", priceModel:"perInch", rate:10, sizes:[] },

  { id:"beading-strip", category:"strips", nameKey:"prod.beading.name",
    descKey:"prod.beading.desc",
    image:"assets/products/bidding-stripe-1", priceModel:"perFoot", sizes:[
      { code:"1x0l",    mm:"25×12", full:5.50,  bGrade:3.50 },
      { code:"1lx0l",   mm:"38×12", full:7.20,  bGrade:4.80 },
      { code:"1llx0l",  mm:"50×12", full:9.50,  bGrade:5.80 },
      { code:"1x0ll",   mm:"25×25", full:8.40,  bGrade:5.20 },
      { code:"1llx0ll", mm:"50×25", full:12.50, bGrade:7.50 },
      { code:"2x0ll",   mm:"50×25", full:16.00, bGrade:10.50 },
  ]},

  { id:"gurmala-handle", category:"handles", nameKey:"prod.gurmala.name",
    descKey:"prod.gurmala.desc",
    image:"assets/products/wooden-gurmala-mustard", priceModel:"perPiece", sizes:[
      { code:"12x5", price:80  }, { code:"15x5", price:100 }, { code:"18x5", price:120 },
      { code:"24x5", price:160 }, { code:"9x4",  price:60  }, { code:"9x5",  price:70  },
      { code:"12x6", price:120 }, { code:"15x6", price:150 }, { code:"18x6", price:180 },
      { code:"24x6", price:240 },
  ]},

  { id:"wooden-planner", category:"tools", nameKey:"prod.planner.name",
    descKey:"prod.planner.desc",
    image:"assets/products/wooden-door-handle-2", priceModel:"enquiry", sizes:[] },

  { id:"construction-tools", category:"tools", nameKey:"prod.tools.name",
    descKey:"prod.tools.desc",
    image:"assets/products/wooden-door-handle-3", priceModel:"enquiry", sizes:[] },
];

export function getProduct(id){ return products.find(p=>p.id===id); }
