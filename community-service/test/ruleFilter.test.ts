import { test } from "node:test";
import assert from "node:assert/strict";
import { ruleCheck } from "../src/services/ruleFilter";

test("ordinary posts pass", () => {
  assert.equal(ruleCheck("Anyone from Lagos in Vancouver want to get jollof this weekend?"), null);
});

test("banned words are blocked regardless of case", () => {
  assert.match(ruleCheck("BUYNOW cheap stuff") ?? "", /isn't allowed/);
});

test("money-per-time spam is blocked", () => {
  assert.match(ruleCheck("Earn $500/day from home") ?? "", /spam/);
});

test("make money phrasing is blocked", () => {
  assert.match(ruleCheck("Want to make money fast?") ?? "", /spam/);
});
