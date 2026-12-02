import { test } from "node:test";
import assert from "node:assert/strict";
import { getCrisisLine, DEFAULT_LINE } from "../src/data/crisisLines";
import { checkinSchema } from "../src/validators/wellness.validator";

test("returns the local crisis line for a known country", () => {
  assert.equal(getCrisisLine("Canada").number, "988");
});

test("country lookup ignores case and whitespace", () => {
  assert.equal(getCrisisLine("  united kingdom ").name, "Samaritans");
});

test("unknown countries fall back to the international directory", () => {
  assert.deepEqual(getCrisisLine("Atlantis"), DEFAULT_LINE);
  assert.ok(DEFAULT_LINE.url);
});

test("mood score must be between 1 and 5", () => {
  assert.equal(checkinSchema.safeParse({ moodScore: 3 }).success, true);
  assert.equal(checkinSchema.safeParse({ moodScore: 0 }).success, false);
  assert.equal(checkinSchema.safeParse({ moodScore: 6 }).success, false);
  assert.equal(checkinSchema.safeParse({ moodScore: 2.5 }).success, false);
});

test("check-in notes are capped at 500 characters", () => {
  assert.equal(checkinSchema.safeParse({ moodScore: 4, note: "x".repeat(501) }).success, false);
});
