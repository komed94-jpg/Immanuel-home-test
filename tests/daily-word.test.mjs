import assert from "node:assert/strict";
import test from "node:test";
import { completeAutomaticPassage, getDailyWordSeed, getPublishDateKst } from "../lib/daily-word.ts";

const fields = ["revisedKoreanText", "newKoreanTranslationText", "nivText"];

test("every reading in the 32-day rotation includes all three translations", () => {
  const scriptures = new Set();
  for (let offset = 0; offset < 32; offset += 1) {
    const date = new Date(Date.UTC(2026, 11, 1 + offset)).toISOString().slice(0, 10);
    const seed = getDailyWordSeed(date);
    scriptures.add(seed.scripture);
    for (const field of fields) assert.ok(seed[field]?.trim(), date + " " + field);
  }
  assert.equal(scriptures.size, 32);
});

test("the 04:30 Seoul boundary switches from Romans 1:16 to Acts 1:8", () => {
  for (const [time, scripture] of [
    ["2026-12-09T19:29:59Z", "로마서 1:16"],
    ["2026-12-09T19:30:00Z", "사도행전 1:8"],
  ]) {
    assert.equal(getDailyWordSeed(getPublishDateKst(new Date(time))).scripture, scripture);
  }
});

test("older automatic entries use their own reference and preserve existing text", () => {
  const seed = getDailyWordSeed("2026-12-10");
  const row = { source: "automatic", publishedOn: "2026-10-01", scripture: seed.scripture,
    revisedKoreanText: null, newKoreanTranslationText: " ", nivText: "Reviewed text" };
  const filled = completeAutomaticPassage(row);
  assert.equal(filled.revisedKoreanText, seed.revisedKoreanText);
  assert.equal(filled.newKoreanTranslationText, seed.newKoreanTranslationText);
  assert.equal(filled.nivText, row.nivText);
  assert.deepEqual(completeAutomaticPassage(filled), filled);
  for (const entry of [{ ...row, source: "manual" }, { ...row, scripture: "사도행전 1:9" }]) {
    assert.deepEqual(completeAutomaticPassage(entry), entry);
  }
});
