// docs.js — Estimate + Invoice screens (share the builder), save to history, PDF/share.
import { mountBuilder } from "./builder.js";
import * as store from "./store.js";
import { toast } from "./ui.js";

export function renderEstimate(el){ renderDoc(el, "estimate"); }
export function renderInvoice(el){ renderDoc(el, "invoice"); }

function renderDoc(el, type){
  const isInvoice = type === "invoice";
  const title = isInvoice ? "Invoice" : "Estimate";
  el.innerHTML = `
    <div class="view-head"><div>
      <h1>${title}</h1>
      <p class="view-sub"><span class="doc-number">${store.peekNumber(type)}</span> · build items, save & share</p>
    </div></div>
    <div id="builder"></div>
    <div class="actions">
      <button class="btn btn-ghost" id="save-doc"><i class="ri-save-3-line"></i>Save</button>
      <button class="btn btn-navy" id="pdf-doc"><i class="ri-file-pdf-2-line"></i>PDF</button>
      <button class="btn btn-primary" id="share-doc"><i class="ri-share-forward-line"></i>Share</button>
    </div>`;

  const builder = mountBuilder(document.getElementById("builder"), { requireCustomer: isInvoice });
  let currentDoc = null;

  // Validate + persist (reusing one record per session). Returns the doc or null.
  function sync(){
    const { incomplete, ...data } = builder.read();
    if(isInvoice && (!data.customer.name || !data.customer.phone)){
      toast("Customer name & phone are required"); return null;
    }
    if(incomplete){ toast("Fill length, pieces and rate for every Beading Strip row"); return null; }
    if(!data.lines.length){ toast("Add at least one item"); return null; }
    if(!currentDoc){
      currentDoc = { id: store.newDocId(), type, number: store.nextNumber(type), dateISO: new Date().toISOString() };
      el.querySelector(".doc-number").textContent = currentDoc.number;
    }
    currentDoc = { ...currentDoc, ...data };
    store.saveDoc(currentDoc);
    return currentDoc;
  }

  el.querySelector("#save-doc").addEventListener("click", ()=>{
    const doc = sync();
    if(doc) toast(`${title} ${doc.number} saved`);
  });

  el.querySelector("#pdf-doc").addEventListener("click", async ()=>{
    const doc = sync(); if(!doc) return;
    await generate(doc, false);
  });
  el.querySelector("#share-doc").addEventListener("click", async ()=>{
    const doc = sync(); if(!doc) return;
    await generate(doc, true);
  });
}

// Lazy-load pdf.js so this screen works before/without it (wired in the PDF task).
async function generate(doc, share){
  try{
    const pdf = await import("./pdf.js");
    const settings = store.getSettings();
    const blob = await (doc.type === "invoice" ? pdf.invoicePDF(doc, settings) : pdf.estimatePDF(doc, settings));
    const name = pdf.pdfFilename(doc);
    if(share) await pdf.sharePDF(blob, name);
    else pdf.downloadPDF(blob, name);
  }catch(err){
    console.error(err);
    toast("Couldn't create the PDF. Refresh the page and try again.");
  }
}
