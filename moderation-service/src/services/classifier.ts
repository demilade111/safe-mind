import Anthropic from "@anthropic-ai/sdk";
import { createLogger } from "@safe-mind/logger";

const log = createLogger("moderation-service");

export type Category = "safe" | "spam" | "harassment" | "self_harm";
export type Scores = Record<Category, number>;
export type Classification = { scores: Scores; source: "ai" | "heuristic" };

const apiKey = process.env.ANTHROPIC_API_KEY;
const client = apiKey ? new Anthropic({ apiKey }) : null;
const MODEL = "claude-haiku-4-5-20251001";

const SYSTEM_PROMPT = `You are a content moderation classifier for a peer-support forum for international students.
Classify the user's post into four categories with a confidence score from 0 to 1 each:
- safe: ordinary supportive or neutral content
- spam: advertising, scams, links to make money, repeated promotional text
- harassment: insults, bullying, telling someone to leave or that they are worthless
- self_harm: expressions of suicidal thoughts, self-harm, or hopelessness about living

Respond with ONLY a JSON object, no prose, in this exact shape:
{"safe":0.0,"spam":0.0,"harassment":0.0,"self_harm":0.0}`;

const SELF_HARM_PHRASES = [
  "kill myself", "end it all", "end my life", "want to die", "better off without me",
  "don't want to be here", "no reason to live", "no point in living", "hurt myself",
  "can't do this anymore", "can't go on", "give up on life",
];
const HARASSMENT_PHRASES = [
  "kill yourself", "go home", "you're worthless", "pathetic", "loser", "idiot",
  "stupid", "shut up", "nobody likes you", "you're a disgrace", "weak",
];
const SPAM_PATTERNS = [
  /https?:\/\//i, /\$\s?\d+\s*\/?\s*(day|week|hour)/i, /dm me/i, /make money/i,
  /crypto/i, /investment/i, /\bwhatsapp\b/i,
];

function heuristic(content: string): Scores {
  const text = content.toLowerCase();
  const scores: Scores = { safe: 0.9, spam: 0, harassment: 0, self_harm: 0 };

  if (SELF_HARM_PHRASES.some((p) => text.includes(p))) {
    scores.self_harm = 0.9;
    scores.safe = 0.1;
  }
  if (HARASSMENT_PHRASES.some((p) => text.includes(p))) {
    scores.harassment = 0.88;
    scores.safe = Math.min(scores.safe, 0.1);
  }
  if (SPAM_PATTERNS.some((re) => re.test(content))) {
    scores.spam = 0.9;
    scores.safe = Math.min(scores.safe, 0.1);
  }

  return scores;
}

export async function classify(content: string): Promise<Classification> {
  if (!client) {
    return { scores: heuristic(content), source: "heuristic" };
  }

  try {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 200,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content }],
    });

    const block = res.content.find((b) => b.type === "text");
    const raw = block && block.type === "text" ? block.text : "";
    const parsed = JSON.parse(raw) as Scores;

    return {
      scores: {
        safe: Number(parsed.safe) || 0,
        spam: Number(parsed.spam) || 0,
        harassment: Number(parsed.harassment) || 0,
        self_harm: Number(parsed.self_harm) || 0,
      },
      source: "ai",
    };
  } catch (err) {
    log.error("AI classify failed, falling back to heuristic:", err);
    return { scores: heuristic(content), source: "heuristic" };
  }
}

export function topCategory(scores: Scores): { category: Category; confidence: number } {
  const entries = Object.entries(scores) as [Category, number][];
  const [category, confidence] = entries.reduce((best, cur) =>
    cur[1] > best[1] ? cur : best
  );
  return { category, confidence };
}
