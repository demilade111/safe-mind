import { eq, desc } from "drizzle-orm";
import { db } from "../db";
import { moderationFlags } from "../db/schema";
import { classify, topCategory, type Category } from "./classifier";
import { AppError } from "../errors/AppError";

const SELF_HARM_THRESHOLD = 0.5;
const AUTO_HIDE_THRESHOLD = 0.85;
const REVIEW_THRESHOLD = 0.4;

export type Action = "allow" | "auto_hidden" | "crisis" | "needs_review";

export type CheckResult = {
  action: Action;
  category: Category;
  confidence: number;
  crisisDetected: boolean;
};

function decide(category: Category, confidence: number): Action {
  if (category === "self_harm" && confidence >= SELF_HARM_THRESHOLD) return "crisis";
  if ((category === "harassment" || category === "spam") && confidence >= AUTO_HIDE_THRESHOLD) {
    return "auto_hidden";
  }
  if (category !== "safe" && confidence >= REVIEW_THRESHOLD) return "needs_review";
  return "allow";
}

export async function check(
  contentType: "post" | "comment",
  contentId: string,
  authorId: string,
  content: string
): Promise<CheckResult> {
  const { scores, source } = await classify(content);
  const { category, confidence } = topCategory(scores);
  const action = decide(category, confidence);

  if (action !== "allow") {
    await db.insert(moderationFlags).values({
      contentType,
      contentId,
      authorId,
      excerpt: content.slice(0, 280),
      category,
      confidence: confidence.toFixed(3),
      action,
      source,
    });
  }

  return {
    action,
    category,
    confidence,
    crisisDetected: action === "crisis",
  };
}

export async function getPendingFlags() {
  return db
    .select()
    .from(moderationFlags)
    .where(eq(moderationFlags.status, "pending"))
    .orderBy(desc(moderationFlags.createdAt));
}

export async function resolveFlag(flagId: string) {
  const [updated] = await db
    .update(moderationFlags)
    .set({ status: "resolved" })
    .where(eq(moderationFlags.id, flagId))
    .returning();

  if (!updated) throw new AppError("Flag not found", 404);
  return updated;
}
