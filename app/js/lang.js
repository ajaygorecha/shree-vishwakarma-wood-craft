// lang.js — Gujarati / English for the tool's screens. PDFs always stay in English.
// Screens are written in English; this swaps the visible text in place, so
// switching language never clears a half-typed bill or changes saved data.
const KEY = "svwc-app:lang";

const GU = {
  // tabs + header
  "Products":"પ્રોડક્ટ", "Estimate":"એસ્ટિમેટ", "Invoice":"ઇન્વોઇસ", "Prices":"ભાવ", "History":"હિસ્ટરી", "Install":"ઇન્સ્ટોલ",
  "New version ready — save your bill, then tap to refresh":"નવું વર્ઝન તૈયાર છે — બિલ સેવ કરો, પછી રિફ્રેશ કરવા અહીં દબાવો",
  // default products
  "Wooden Door Handle":"લાકડાનું ડોર હેન્ડલ", "Beading Strip (Bidding Patti)":"બિડિંગ પટ્ટી", "Wood Plastering Trowel":"વુડ પ્લાસ્ટરિંગ ટ્રોવેલ (ગુરમાલા)",
  // buttons
  "Add":"ઉમેરો", "Edit":"ફેરફાર", "Save":"સેવ કરો", "Delete":"ડિલીટ કરો", "Share":"શેર કરો",
  "Add item":"આઇટમ ઉમેરો", "Add length":"લંબાઈ ઉમેરો", "Add size":"સાઇઝ ઉમેરો",
  // bill builder
  "Customer":"ગ્રાહક", "(optional)":"(વૈકલ્પિક)", "Name":"નામ", "Name *":"નામ *", "Phone":"ફોન", "Phone *":"ફોન *", "Address":"સરનામું",
  "Items":"આઇટમ", "No items yet — tap “Add item”.":"હજી કોઈ આઇટમ નથી — “આઇટમ ઉમેરો” દબાવો.",
  "Select product…":"પ્રોડક્ટ પસંદ કરો…", "Product":"પ્રોડક્ટ", "Size":"સાઇઝ", "Grade":"ગ્રેડ", "Grade A":"ગ્રેડ A", "Grade B":"ગ્રેડ B",
  "Qty":"નંગ", "Rate / foot":"ભાવ (ફૂટ પ્રમાણે)", "Amount":"રકમ", "Length":"લંબાઈ", "Pieces":"નંગ", "Feet":"ફૂટ", "Bundles":"બંડલ",
  "Discount":"ડિસ્કાઉન્ટ", "Subtotal":"પેટા સરવાળો", "Total":"કુલ",
  "Remove item":"આઇટમ કાઢો", "Remove length":"લંબાઈ કાઢો", "Remove size":"સાઇઝ કાઢો", "Length in feet":"લંબાઈ (ફૂટ)",
  "Fraction of a foot":"પા, અડધો કે પોણો ફૂટ", "Number of pieces":"કેટલા નંગ", "Bundles (optional)":"બંડલ (વૈકલ્પિક)",
  // products
  "Tap Edit to change sizes & prices.":"સાઇઝ અને ભાવ બદલવા “ફેરફાર” દબાવો.", "Edit product":"પ્રોડક્ટમાં ફેરફાર", "Product name":"પ્રોડક્ટનું નામ",
  "Default":"ડિફોલ્ટ", "Two grades (A / B)":"બે ગ્રેડ (A / B)", "Price":"ભાવ", "Size — e.g. 12x5":"સાઇઝ — દા.ત. 12x5",
  "No sizes yet":"હજી કોઈ સાઇઝ નથી", "Back to products":"પ્રોડક્ટ પર પાછા જાઓ", "New Product":"નવી પ્રોડક્ટ", "Sections":"વિભાગો",
  // price list
  "Price List":"ભાવપત્રક", "Tick the products to include, then export.":"જોઈતી પ્રોડક્ટ પર ટિક કરો, પછી PDF બનાવો.", "Select all":"બધું પસંદ કરો",
  // history
  "Saved estimates & invoices.":"સેવ કરેલા એસ્ટિમેટ અને ઇન્વોઇસ.", "No saved documents yet.":"હજી કંઈ સેવ કરેલું નથી.",
  "Create an estimate or invoice.":"એસ્ટિમેટ કે ઇન્વોઇસ બનાવો.",
  // messages
  "Saved":"સેવ થયું", "Deleted":"ડિલીટ થયું", "Delete this document?":"આ બિલ ડિલીટ કરવું છે?",
  "Customer name & phone are required":"ગ્રાહકનું નામ અને ફોન નંબર જરૂરી છે", "Add at least one item":"ઓછામાં ઓછી એક આઇટમ ઉમેરો",
  "Fill length, pieces and rate for every Beading Strip row":"બિડિંગ પટ્ટીની દરેક લાઇનમાં લંબાઈ, નંગ અને ભાવ ભરો",
  "Select at least one product":"ઓછામાં ઓછી એક પ્રોડક્ટ પસંદ કરો",
  "Couldn't create the PDF. Refresh the page and try again.":"PDF બની નહીં. પેજ રિફ્રેશ કરીને ફરી પ્રયાસ કરો.",
};
const PATTERNS = [
  [/^([\d.]+) pieces · ([\d.]+) feet$/, "$1 નંગ · $2 ફૂટ"],
  [/^(\d+) sizes? · Grade A \/ B$/, "$1 સાઇઝ · ગ્રેડ A / B"],
  [/^(\d+) sizes?( · .*)?$/, "$1 સાઇઝ$2"],
  [/^(\d+) of (\d+) selected$/, "$2 માંથી $1 પસંદ કર્યા"],
  [/^· build items, save & share$/, "· આઇટમ ઉમેરો, સેવ અને શેર કરો"],
  [/^Estimate (EST-\d+) saved$/, "એસ્ટિમેટ $1 સેવ થયું"],
  [/^Invoice (INV-\d+) saved$/, "ઇન્વોઇસ $1 સેવ થયું"],
  [/^(\d+) inch$/, "$1 ઇંચ"],
  [/^Delete “(.*)”\?$/, (_, name) => `“${GU[name] || name}” ડિલીટ કરવું છે?`],
];

export function toGujarati(text){
  const key = text.trim();
  if(!key) return text;
  let out = Object.hasOwn(GU, key) ? GU[key] : null;
  for(const [re, to] of PATTERNS){ if(out != null) break; if(re.test(key)) out = key.replace(re, to); }
  return out == null ? text : text.replace(key, () => out);
}

let lang = "gu";
try{ if(localStorage.getItem(KEY) === "en") lang = "en"; }catch{ /* no storage */ }
export const tr = text => lang === "gu" ? toGujarati(text) : text;

const ATTRS = ["placeholder", "aria-label", "title"];
const seen = new WeakMap();   // node → { slot: { en, shown } }
function paint(node, slot, cur, set){
  const slots = seen.get(node) || {};
  // text we didn't write ourselves is fresh English from a screen
  const en = slots[slot] && slots[slot].shown === cur ? slots[slot].en : cur;
  const shown = tr(en);
  slots[slot] = { en, shown };
  seen.set(node, slots);
  if(shown !== cur) set(shown);
}
function paintTree(root){
  if(root.nodeType === 3){ paint(root, "text", root.data, v => { root.data = v; }); return; }
  if(root.nodeType !== 1 || root.matches("script,style,[data-no-lang]")) return;
  for(const a of ATTRS) if(root.hasAttribute(a)) paint(root, a, root.getAttribute(a), v => root.setAttribute(a, v));
  root.childNodes.forEach(paintTree);
}

export function initLang(){
  const btn = document.getElementById("lang-btn");
  const apply = () => {
    document.documentElement.lang = lang;
    btn.textContent = lang === "gu" ? "English" : "ગુજરાતી";
    paintTree(document.body);
  };
  btn.addEventListener("click", ()=>{
    lang = lang === "gu" ? "en" : "gu";
    try{ localStorage.setItem(KEY, lang); }catch{ /* no storage */ }
    apply();
  });
  apply();
  new MutationObserver(list => list.forEach(m => {
    if(m.type === "childList") m.addedNodes.forEach(n => { if(!n.parentElement?.closest("[data-no-lang]")) paintTree(n); });
    else if(!(m.target.parentElement?.closest("[data-no-lang]"))){
      if(m.type === "characterData") paintTree(m.target);
      else paint(m.target, m.attributeName, m.target.getAttribute(m.attributeName) ?? "", v => m.target.setAttribute(m.attributeName, v));
    }
  })).observe(document.body, { childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:ATTRS });
}
