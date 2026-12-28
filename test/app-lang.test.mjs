import { test } from "node:test";
import assert from "node:assert/strict";
import { toGujarati } from "../app/js/lang.js";

test("translates labels and number patterns, keeps surrounding space", () => {
  assert.equal(toGujarati("Name *"), "નામ *");
  assert.equal(toGujarati(" Bundles "), " બંડલ ");
  assert.equal(toGujarati("160 pieces · 1175 feet"), "160 નંગ · 1175 ફૂટ");
  assert.equal(toGujarati("Delete “Wooden Door Handle”?"), "“લાકડાનું ડોર હેન્ડલ” ડિલીટ કરવું છે?");
});

test("leaves unknown text such as names and sizes alone", () => {
  for(const s of ["Akshar Enterprise", "1lx0l", "₹40", "constructor", ""]) assert.equal(toGujarati(s), s);
});
