const BANNED_WORDS = ["spamword", "buynow"];

const SPAM_PATTERNS = [
  /\$\s?\d+\s*\/?\s*(day|week|hour)/i,
  /\bmake money\b/i,
];

export function ruleCheck(content: string): string | null {
  const text = content.toLowerCase();

  if (BANNED_WORDS.some((w) => text.includes(w))) {
    return "Your post contains language that isn't allowed here.";
  }

  if (SPAM_PATTERNS.some((re) => re.test(content))) {
    return "Your post looks like spam and can't be shared.";
  }

  return null;
}
