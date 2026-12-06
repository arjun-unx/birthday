import assert from "node:assert/strict";
import { test } from "node:test";
import { birthdayLetter, finale, hero } from "@/data/birthday";
import { letterMeta } from "@/data/letterMeta";
import { letterBodies } from "@/data/letters.server";
import { reasonCategories, TOTAL_REASONS } from "@/data/reasons";
import { chapters, confessionQuote } from "@/data/story";

test("exactly 100 distinct reasons in 10 themes of 10", () => {
  assert.equal(TOTAL_REASONS, 100);
  assert.equal(reasonCategories.length, 10);
  reasonCategories.forEach((c) => assert.equal(c.reasons.length, 10, c.title));
  const all = reasonCategories.flatMap((c) => c.reasons.map((r) => r.trim().toLowerCase()));
  assert.equal(new Set(all).size, 100, "no duplicate reasons");
});

test("the confession quote is exact wherever it appears", () => {
  assert.equal(confessionQuote, "I think we are in love.");
  const ch3 = chapters.find((c) => c.id === "ch3")!;
  assert.equal(ch3.quote, "I think we are in love.");
  assert.equal(ch3.when.includes("26 January 2019"), true);
});

test("ten chapters in order, with the key dates", () => {
  assert.deepEqual(chapters.map((c) => c.number), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.ok(chapters.find((c) => c.id === "ch9")!.when.includes("27 December 2025"));
});

test("never claims eight completed years", () => {
  const text = JSON.stringify({ birthdayLetter, finale, chapters, hero, letterBodies });
  for (const m of text.matchAll(/[^.]*\beight years\b[^.]*/gi)) {
    assert.match(m[0], /almost|approaching/i, `unqualified: "${m[0].trim()}"`);
  }
});

test("24th birthday and pet names are used consistently", () => {
  assert.match(hero.heading, /24th/);
  assert.match(hero.petNames, /my Baby, my Papa, my Shuttu, my Kutti, my Kanmani/);
  assert.ok(!/\b2[35]th birthday/i.test(JSON.stringify({ birthdayLetter, finale, hero })));
});

test("eight letters: metadata and bodies match 1–8", () => {
  assert.deepEqual(letterMeta.map((m) => m.id), [1, 2, 3, 4, 5, 6, 7, 8]);
  for (const m of letterMeta) assert.ok(letterBodies[m.id]?.length > 2, `body for letter ${m.id}`);
});
