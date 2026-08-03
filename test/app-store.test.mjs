import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import * as store from "../app/js/store.js";

beforeEach(() => store._clearAll());

test("seeds 3 locked default products", () => {
  const ps = store.getProducts();
  assert.equal(ps.length, 3);
  assert.ok(ps.every(p => p.locked));
  assert.equal(store.getProduct("beading-stripe").hasGrade, true);
  assert.equal(store.getProduct("door-handle").hasGrade, false);
});

test("deleteProduct throws on a locked product", () => {
  assert.throws(() => store.deleteProduct("door-handle"), /Locked/);
  assert.equal(store.getProducts().length, 3);
});

test("add / edit / delete a custom product", () => {
  const id = store.newProductId();
  store.saveProduct({ id, name:"Custom", hasGrade:false, locked:false, sizes:[{ label:"S", priceA:5 }] });
  assert.equal(store.getProducts().length, 4);
  store.saveProduct({ id, name:"Custom Renamed", hasGrade:false, locked:false, sizes:[] });
  assert.equal(store.getProduct(id).name, "Custom Renamed");
  store.deleteProduct(id);
  assert.equal(store.getProducts().length, 3);
});

test("numbering: peek does not increment, next increments + zero-pads", () => {
  assert.equal(store.peekNumber("invoice"), "INV-0001");
  assert.equal(store.peekNumber("invoice"), "INV-0001"); // still 0001
  assert.equal(store.nextNumber("invoice"), "INV-0001");
  assert.equal(store.nextNumber("invoice"), "INV-0002");
  assert.equal(store.nextNumber("estimate"), "EST-0001");
});

test("saveDoc prepends and deleteDoc removes", () => {
  const d1 = { id: store.newDocId(), type:"invoice", number:"INV-0001", total:100 };
  const d2 = { id: store.newDocId(), type:"estimate", number:"EST-0001", total:200 };
  store.saveDoc(d1); store.saveDoc(d2);
  assert.equal(store.getDocs()[0].id, d2.id); // newest first
  store.deleteDoc(d1.id);
  assert.equal(store.getDocs().length, 1);
});
