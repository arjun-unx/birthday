import assert from "node:assert/strict";
import { test } from "node:test";
import { BIRTHDAY_END_MS, BIRTHDAY_START_MS, letterReleaseMs } from "@/data/site";
import { getTimeZoneOffsetMs, getZonedParts, remainingUntil, zonedTimeToUtc } from "@/utils/time";

const H = 3_600_000;

test("birthday starts at 00:00 on 7 Dec 2026 in Melbourne (AEDT, UTC+11) = 13:00 UTC on 6 Dec", () => {
  assert.equal(new Date(BIRTHDAY_START_MS).toISOString(), "2026-12-06T13:00:00.000Z");
});

test("…which is 18:30 on 6 Dec in India", () => {
  const p = getZonedParts(BIRTHDAY_START_MS, "Asia/Kolkata");
  assert.deepEqual([p.year, p.month, p.day, p.hour, p.minute], [2026, 12, 6, 18, 30]);
});

test("the birthday lasts exactly 24 hours in Melbourne", () => {
  assert.equal(BIRTHDAY_END_MS - BIRTHDAY_START_MS, 24 * H);
});

test("no hardcoded offsets: Melbourne is +10 in winter and +11 in summer", () => {
  assert.equal(getTimeZoneOffsetMs(Date.UTC(2026, 6, 1), "Australia/Melbourne"), 10 * H);
  assert.equal(getTimeZoneOffsetMs(Date.UTC(2026, 11, 7), "Australia/Melbourne"), 11 * H);
});

test("zonedTimeToUtc handles the DST start day (4 Oct 2026, 02:00 → 03:00 in Melbourne)", () => {
  // 01:00 AEST (+10) and 04:00 AEDT (+11) on the same day
  assert.equal(new Date(zonedTimeToUtc(2026, 10, 4, 1, 0, "Australia/Melbourne")).toISOString(), "2026-10-03T15:00:00.000Z");
  assert.equal(new Date(zonedTimeToUtc(2026, 10, 4, 4, 0, "Australia/Melbourne")).toISOString(), "2026-10-03T17:00:00.000Z");
});

test("remainingUntil splits correctly and never goes negative", () => {
  const r = remainingUntil(BIRTHDAY_START_MS, BIRTHDAY_START_MS - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000);
  assert.deepEqual([r.days, r.hours, r.minutes, r.seconds], [2, 3, 4, 5]);
  const one = remainingUntil(BIRTHDAY_START_MS, BIRTHDAY_START_MS - 1000);
  assert.deepEqual([one.days, one.hours, one.minutes, one.seconds], [0, 0, 0, 1]);
  const at = remainingUntil(BIRTHDAY_START_MS, BIRTHDAY_START_MS);
  assert.equal(at.totalMs, 0);
  const after = remainingUntil(BIRTHDAY_START_MS, BIRTHDAY_START_MS + 5000);
  assert.deepEqual([after.totalMs, after.days, after.hours, after.minutes, after.seconds], [0, 0, 0, 0, 0]);
});

test("eight letters: every 3 hours from 00:00 to 21:00 Melbourne time, in order", () => {
  const times = Array.from({ length: 8 }, (_, i) => letterReleaseMs(i));
  times.forEach((t, i) => {
    const p = getZonedParts(t, "Australia/Melbourne");
    assert.deepEqual([p.year, p.month, p.day, p.hour, p.minute], [2026, 12, 7, i * 3, 0], `letter ${i + 1}`);
    if (i) assert.equal(t - times[i - 1], 3 * H);
  });
  assert.equal(times[0], BIRTHDAY_START_MS, "letter 1 opens the moment the birthday begins");
  assert.ok(times[7] < BIRTHDAY_END_MS);
});

test("delayed visit: 7 hours after midnight, exactly letters 1–3 are open", () => {
  const visit = BIRTHDAY_START_MS + 7 * H;
  const open = Array.from({ length: 8 }, (_, i) => visit >= letterReleaseMs(i));
  assert.deepEqual(open, [true, true, true, false, false, false, false, false]);
});
