import { test } from "node:test";
import assert from "node:assert/strict";
import { t } from "../js/i18n.js";

test("t returns requested language", () => {
  assert.equal(t("cta.whatsapp", "en"), "Chat on WhatsApp");
  assert.equal(t("cta.whatsapp", "gu"), "વોટ્સએપ પર ચેટ કરો");
});
test("t falls back to english (primary) then key", () => {
  assert.equal(t("only.en", "gu"), "English only");   // en-only key falls back to en
  assert.equal(t("missing.key", "gu"), "missing.key"); // unknown → key
});
