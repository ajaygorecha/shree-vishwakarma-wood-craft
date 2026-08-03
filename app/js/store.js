// store.js — localStorage data layer with in-memory fallback (so it imports under Node for tests).
const NS = "svwc-app:";
const mem = new Map();
let LS = null;
try { if (typeof localStorage !== "undefined") { localStorage.getItem(NS + "_probe"); LS = localStorage; } }
catch { LS = null; }

function read(key, fb){
  try {
    const raw = LS ? LS.getItem(NS + key) : (mem.has(key) ? mem.get(key) : null);
    return raw != null ? JSON.parse(raw) : fb;
  } catch { return fb; }
}
function write(key, val){
  const raw = JSON.stringify(val);
  if (LS) LS.setItem(NS + key, raw); else mem.set(key, raw);
}
function remove(key){ if (LS) LS.removeItem(NS + key); else mem.delete(key); }

// --- defaults (3 locked products, seeded from the site's real data) ---
const DEFAULT_PRODUCTS = [
  { id:"door-handle", name:"Wooden Door Handle", hasGrade:false, locked:true, sizes:[
    { label:"4 inch", priceA:40 }, { label:"5 inch", priceA:50 },
    { label:"6 inch", priceA:60 }, { label:"8 inch", priceA:80 },
  ]},
  { id:"beading-stripe", name:"Beading Strip (Bidding Patti)", hasGrade:true, locked:true, sizes:[
    { label:"1x0l",    priceA:5.5,  priceB:3.5 },
    { label:"1lx0l",   priceA:7.2,  priceB:4.8 },
    { label:"1llx0l",  priceA:9.5,  priceB:5.8 },
    { label:"1x0ll",   priceA:8.4,  priceB:5.2 },
    { label:"1llx0ll", priceA:12.5, priceB:7.5 },
    { label:"2x0ll",   priceA:16,   priceB:10.5 },
  ]},
  { id:"plastering-trowel", name:"Wood Plastering Trowel", hasGrade:false, locked:true, sizes:[
    { label:"9x4",  priceA:60 },  { label:"9x5",  priceA:70 },
    { label:"12x5", priceA:80 },  { label:"12x6", priceA:120 },
    { label:"15x5", priceA:100 }, { label:"15x6", priceA:150 },
    { label:"18x5", priceA:120 }, { label:"18x6", priceA:180 },
    { label:"24x5", priceA:160 }, { label:"24x6", priceA:240 },
  ]},
];
const DEFAULT_SETTINGS = {
  businessName: "Shree Vishwakarma Wood Craft",
  address: "1/2, Behind Nexa Showroom, Maliya Highway, Halvad – 363330",
  phone: "+91 97239 00494",
};

function ensureSeeded(){
  if (read("seeded", false)) return;
  if (!read("products", null)) write("products", structuredClone(DEFAULT_PRODUCTS));
  if (!read("settings", null)) write("settings", DEFAULT_SETTINGS);
  if (!read("docs", null)) write("docs", []);
  if (!read("counters", null)) write("counters", { invoice:0, estimate:0 });
  write("seeded", true);
}

// --- products ---
export function getProducts(){ ensureSeeded(); return read("products", []); }
export function getProduct(id){ return getProducts().find(p => p.id === id); }
export function saveProduct(p){
  ensureSeeded();
  const list = getProducts();
  const i = list.findIndex(x => x.id === p.id);
  if (i >= 0) list[i] = p; else list.push(p);
  write("products", list);
  return p;
}
export function deleteProduct(id){
  ensureSeeded();
  const p = getProduct(id);
  if (!p) return;
  if (p.locked) throw new Error("Locked product cannot be deleted");
  write("products", getProducts().filter(x => x.id !== id));
}
export function newProductId(){ return "p-" + Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

// --- settings ---
export function getSettings(){ ensureSeeded(); return read("settings", DEFAULT_SETTINGS); }
export function saveSettings(s){ ensureSeeded(); write("settings", s); return s; }

// --- documents (estimates + invoices) ---
export function getDocs(){ ensureSeeded(); return read("docs", []); }
export function getDoc(id){ return getDocs().find(d => d.id === id); }
export function saveDoc(doc){
  ensureSeeded();
  const list = getDocs();
  const i = list.findIndex(d => d.id === doc.id);
  if (i >= 0) list[i] = doc; else list.unshift(doc);
  write("docs", list);
  return doc;
}
export function deleteDoc(id){ ensureSeeded(); write("docs", getDocs().filter(d => d.id !== id)); }
export function newDocId(){ return "d-" + Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

// --- numbering ---
function fmt(type, n){ return (type === "invoice" ? "INV" : "EST") + "-" + String(n).padStart(4, "0"); }
export function peekNumber(type){ ensureSeeded(); const c = read("counters", { invoice:0, estimate:0 }); return fmt(type, (c[type]||0) + 1); }
export function nextNumber(type){
  ensureSeeded();
  const c = read("counters", { invoice:0, estimate:0 });
  c[type] = (c[type] || 0) + 1;
  write("counters", c);
  return fmt(type, c[type]);
}

// test hook
export function _clearAll(){ ["products","settings","docs","counters","seeded"].forEach(remove); }
