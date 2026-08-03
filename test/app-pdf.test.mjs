import { test } from "node:test";
import assert from "node:assert/strict";
import { pdfFilename } from "../app/js/pdf.js";

test("pdfFilename for invoice + estimate", () => {
  assert.equal(pdfFilename({ type:"invoice", number:"INV-0003" }), "Invoice-INV-0003.pdf");
  assert.equal(pdfFilename({ type:"estimate", number:"EST-0001" }), "Estimate-EST-0001.pdf");
});

test("pdfFilename falls back gracefully", () => {
  assert.equal(pdfFilename(null), "Document.pdf");
  assert.equal(pdfFilename({}), "Document.pdf");
});
