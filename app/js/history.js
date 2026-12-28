// history.js — saved estimates & invoices: open (PDF), share, delete.
import * as store from "./store.js";
import { money, esc, toast, confirmAction } from "./ui.js";

function itemHTML(d){
  const badge = d.type === "invoice"
    ? '<span class="type-badge badge-inv">Invoice</span>'
    : '<span class="type-badge badge-est">Estimate</span>';
  const date = new Date(d.dateISO).toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" });
  const cust = d.customer?.name ? esc(d.customer.name) : "—";
  return `<div class="doc-item" data-id="${esc(d.id)}">
    <div class="doc-meta open-doc" role="button" tabindex="0">
      <div class="doc-num">${esc(d.number)} ${badge}</div>
      <div class="doc-sub" data-no-lang>${cust} · ${date}</div>
    </div>
    <span class="doc-total">${money(d.total)}</span>
    <button class="btn-icon btn-ghost share-doc" aria-label="Share"><i class="ri-share-forward-line"></i></button>
    <button class="btn-icon btn-danger del-doc" aria-label="Delete"><i class="ri-delete-bin-line"></i></button>
  </div>`;
}

export function render(el){
  const docs = store.getDocs();
  el.innerHTML = `
    <div class="view-head"><div><h1>History</h1><p class="view-sub">Saved estimates & invoices.</p></div></div>
    ${docs.length
      ? `<div id="doc-list">${docs.map(itemHTML).join("")}</div>`
      : `<div class="empty"><i class="ri-inbox-2-line"></i><p>No saved documents yet.<br>Create an estimate or invoice.</p></div>`}`;

  el.querySelector("#doc-list")?.addEventListener("click", async (e)=>{
    const item = e.target.closest(".doc-item");
    if(!item) return;
    const id = item.dataset.id;
    if(e.target.closest(".del-doc")){
      if(confirmAction("Delete this document?")){ store.deleteDoc(id); render(el); toast("Deleted"); }
    } else if(e.target.closest(".share-doc")){
      await generate(store.getDoc(id), true);
    } else if(e.target.closest(".open-doc")){
      await generate(store.getDoc(id), false);
    }
  });
}

async function generate(doc, share){
  if(!doc) return;
  try{
    const pdf = await import("./pdf.js");
    const settings = store.getSettings();
    const blob = await (doc.type === "invoice" ? pdf.invoicePDF(doc, settings) : pdf.estimatePDF(doc, settings));
    const name = pdf.pdfFilename(doc);
    if(share) await pdf.sharePDF(blob, name); else pdf.downloadPDF(blob, name);
  }catch(err){ console.error(err); toast("Couldn't create the PDF. Refresh the page and try again."); }
}
