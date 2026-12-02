import { test } from "node:test";
import assert from "node:assert/strict";
import { formatEntry } from "../src/index";

test("json format includes level, service and merged fields", () => {
  const line = JSON.parse(formatEntry("auth-service", "info", "request", [{ status: 200 }], true));
  assert.equal(line.level, "info");
  assert.equal(line.service, "auth-service");
  assert.equal(line.message, "request");
  assert.equal(line.status, 200);
  assert.ok(!Number.isNaN(Date.parse(line.time)));
});

test("errors are serialised with message and stack", () => {
  const line = JSON.parse(formatEntry("svc", "error", "failed", [new Error("nope")], true));
  assert.equal(line.error, "nope");
  assert.match(line.stack, /Error: nope/);
});

test("text format is readable and hides stacks for non-errors", () => {
  const line = formatEntry("svc", "warn", "slow", [{ durationMs: 900 }, new Error("x")], false);
  assert.equal(line, "[svc] slow durationMs=900 error=x");
});
