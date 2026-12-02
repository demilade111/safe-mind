import { test } from "node:test";
import assert from "node:assert/strict";
import { sendMessageSchema, MAX_MESSAGE_LENGTH } from "../src/validators/messaging.validator";

const roomId = "3f1c2a8e-4b5d-4c6e-8f7a-9b0c1d2e3f4a";

test("accepts a normal message and trims it", () => {
  const parsed = sendMessageSchema.parse({ roomId, content: "  hi there  " });
  assert.equal(parsed.content, "hi there");
});

test("rejects blank messages", () => {
  assert.equal(sendMessageSchema.safeParse({ roomId, content: "   " }).success, false);
});

test("rejects messages over the length limit", () => {
  const content = "a".repeat(MAX_MESSAGE_LENGTH + 1);
  assert.equal(sendMessageSchema.safeParse({ roomId, content }).success, false);
});

test("rejects a room id that is not a uuid", () => {
  assert.equal(sendMessageSchema.safeParse({ roomId: "room-1", content: "hi" }).success, false);
});
