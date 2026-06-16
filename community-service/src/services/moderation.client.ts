import { createLogger } from "@safe-mind/logger";

const log = createLogger("community-service");

const MODERATION_URL = process.env.MODERATION_URL ?? "http://moderation-service:3008";

export type ModerationResult = {
  action: "allow" | "auto_hidden" | "crisis" | "needs_review";
  category: string;
  confidence: number;
  crisisDetected: boolean;
};

const ALLOW: ModerationResult = {
  action: "allow",
  category: "safe",
  confidence: 0,
  crisisDetected: false,
};

export async function checkContent(
  contentType: "post" | "comment",
  contentId: string,
  authorId: string,
  content: string
): Promise<ModerationResult> {
  try {
    const res = await fetch(`${MODERATION_URL}/check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contentType, contentId, authorId, content }),
    });

    if (!res.ok) {
      log.error(`moderation check returned ${res.status}`);
      return ALLOW;
    }

    return (await res.json()) as ModerationResult;
  } catch (err) {
    log.error("moderation service unreachable, allowing content:", err);
    return ALLOW;
  }
}
