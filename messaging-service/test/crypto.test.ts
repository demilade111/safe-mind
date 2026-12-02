import { test } from "node:test";
import assert from "node:assert/strict";
import { createMessageCipher } from "../src/lib/crypto";

const secret = "test-secret-that-is-at-least-32-characters";

test("encrypt then decrypt returns the original message", () => {
  const cipher = createMessageCipher(secret);
  const text = "First winter is hard. You are not alone 💚";
  assert.equal(cipher.decrypt(cipher.encrypt(text)), text);
});

test("ciphertext does not contain the plaintext", () => {
  const cipher = createMessageCipher(secret);
  const stored = cipher.encrypt("homesick tonight");
  assert.ok(stored.startsWith("enc:v1:"));
  assert.ok(!stored.includes("homesick"));
});

test("the same message encrypts differently every time", () => {
  const cipher = createMessageCipher(secret);
  assert.notEqual(cipher.encrypt("hello"), cipher.encrypt("hello"));
});

test("tampered ciphertext is rejected", () => {
  const cipher = createMessageCipher(secret);
  const stored = cipher.encrypt("hello");
  const parts = stored.split(":");
  const data = Buffer.from(parts[4], "base64");
  data[0] = data[0] ^ 0xff;
  parts[4] = data.toString("base64");
  assert.throws(() => cipher.decrypt(parts.join(":")));
});

test("a different key cannot read the message", () => {
  const stored = createMessageCipher(secret).encrypt("private");
  const other = createMessageCipher("another-secret-that-is-at-least-32-chars");
  assert.throws(() => other.decrypt(stored));
});

test("legacy plaintext rows pass through unchanged", () => {
  assert.equal(createMessageCipher(secret).decrypt("old message"), "old message");
});

test("short keys are refused", () => {
  assert.throws(() => createMessageCipher("short"));
});
