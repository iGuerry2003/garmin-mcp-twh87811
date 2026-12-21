import assert from "node:assert/strict";
import { test } from "node:test";
import { chunkRange, daySpan, mergeChunks } from "../src/ranges.ts";

// All values here are made up.

test("daySpan counts both ends, also across a leap day", () => {
  assert.equal(daySpan("2026-01-01", "2026-01-01"), 1);
  assert.equal(daySpan("2028-02-28", "2028-03-01"), 3);
});

test("chunkRange keeps a 28-day range in one piece", () => {
  assert.deepEqual(chunkRange("2026-01-01", "2026-01-28"), [["2026-01-01", "2026-01-28"]]);
});

test("chunkRange splits day 29 into a second piece without gaps or overlaps", () => {
  assert.deepEqual(chunkRange("2026-01-01", "2026-01-29"), [
    ["2026-01-01", "2026-01-28"],
    ["2026-01-29", "2026-01-29"],
  ]);
});

test("mergeChunks joins lists and sorts them by date", () => {
  const merged = mergeChunks([[{ calendarDate: "2026-01-02" }], [{ calendarDate: "2026-01-01" }]]);
  assert.deepEqual(merged, [{ calendarDate: "2026-01-01" }, { calendarDate: "2026-01-02" }]);
});

test("mergeChunks drops per-piece figures that would be wrong for the whole range", () => {
  const merged = mergeChunks([
    { unit: "steps", average: 10, days: [1] },
    { unit: "steps", average: 20, days: [2] },
  ]);
  assert.deepEqual(merged, { unit: "steps", days: [1, 2] });
});
