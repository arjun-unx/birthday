import assert from "node:assert/strict";
import { test } from "node:test";
import { validateFeedback } from "@/lib/feedbackValidation";

test("rejects an empty note", () => {
  assert.equal(validateFeedback({}).ok, false);
  assert.equal(validateFeedback({ message: "   " }).ok, false);
  assert.equal(validateFeedback(null).ok, false);
  assert.equal(validateFeedback("text").ok, false);
});

test("accepts a message and trims it", () => {
  const r = validateFeedback({ message: "  I loved it  " });
  assert.ok(r.ok && r.value.message === "I loved it");
});

test("only known questions and reactions are kept", () => {
  const r = validateFeedback({ answers: { favourite: "the lanterns", hacker: "x" }, reactions: ["Made me smile", "<script>", "Made me smile"] });
  assert.ok(r.ok);
  if (r.ok) {
    assert.deepEqual(r.value.answers, { favourite: "the lanterns" });
    assert.deepEqual(r.value.reactions, ["Made me smile"]);
  }
});

test("caps very long input", () => {
  const r = validateFeedback({ message: "a".repeat(20000) });
  assert.ok(r.ok && r.value.message.length === 5000);
});

test("idempotency key must be a UUID", () => {
  const good = validateFeedback({ message: "hi", clientId: "3f2b8c1e-4d5a-4b6c-8d7e-9f0a1b2c3d4e" });
  const bad = validateFeedback({ message: "hi", clientId: "'; drop table feedback; --" });
  assert.ok(good.ok && good.value.clientId);
  assert.ok(bad.ok && bad.value.clientId === null);
});

test("honeypot marks spam", () => {
  const r = validateFeedback({ message: "buy now", website: "http://spam" });
  assert.ok(r.ok && r.spam);
});
