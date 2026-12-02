import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";

const PREFIX = "enc:v1:";
const ALGORITHM = "aes-256-gcm";
const IV_BYTES = 12;

export type MessageCipher = {
  encrypt: (plaintext: string) => string;
  decrypt: (stored: string) => string;
};

export function createMessageCipher(secret: string): MessageCipher {
  if (!secret || secret.length < 32) {
    throw new Error("MESSAGE_ENCRYPTION_KEY must be at least 32 characters");
  }

  const key = createHash("sha256").update(secret).digest();

  function encrypt(plaintext: string): string {
    const iv = randomBytes(IV_BYTES);
    const cipher = createCipheriv(ALGORITHM, key, iv);
    const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
    const tag = cipher.getAuthTag();
    return `${PREFIX}${iv.toString("base64")}:${tag.toString("base64")}:${ciphertext.toString("base64")}`;
  }

  function decrypt(stored: string): string {
    if (!stored.startsWith(PREFIX)) return stored;

    const [ivPart, tagPart, dataPart] = stored.slice(PREFIX.length).split(":");
    if (!ivPart || !tagPart || dataPart === undefined) {
      throw new Error("Malformed encrypted message");
    }

    const decipher = createDecipheriv(ALGORITHM, key, Buffer.from(ivPart, "base64"));
    decipher.setAuthTag(Buffer.from(tagPart, "base64"));
    return Buffer.concat([
      decipher.update(Buffer.from(dataPart, "base64")),
      decipher.final(),
    ]).toString("utf8");
  }

  return { encrypt, decrypt };
}

let cached: MessageCipher | null = null;

export function messageCipher(): MessageCipher {
  if (!cached) cached = createMessageCipher(process.env.MESSAGE_ENCRYPTION_KEY ?? "");
  return cached;
}
