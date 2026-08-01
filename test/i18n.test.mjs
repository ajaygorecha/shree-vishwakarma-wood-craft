import { test } from "node:test";
import assert from "node:assert/strict";
import { t } from "../js/i18n.js";

test("t returns requested language", () => {
  assert.equal(t("cta.whatsapp", "en"), "Chat on WhatsApp");
  assert.equal(t("cta.whatsapp", "gu"), "વોટ્સએપ પર ચેટ કરો");
});
test("t falls back to gujarati then key", () => {
  assert.equal(t("only.gu", "en"), "ફક્ત ગુજરાતી");   // gu-only key falls back
  assert.equal(t("missing.key", "en"), "missing.key");   // unknown → key
});
