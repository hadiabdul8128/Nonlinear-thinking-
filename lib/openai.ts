import OpenAI from "openai";

let cached: OpenAI | null | undefined;

export function getOpenAIClient(): OpenAI | null {
  if (cached !== undefined) return cached;
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key) {
    cached = null;
    return cached;
  }
  cached = new OpenAI({ apiKey: key });
  return cached;
}

/** Throws if OPENAI_MODEL missing — caller must only invoke when API key exists */
export function getConfiguredModel(): string {
  const m = process.env.OPENAI_MODEL?.trim();
  if (!m) {
    throw new Error("OPENAI_MODEL is not configured");
  }
  return m;
}

export function isAiFullyConfigured(): boolean {
  return Boolean(
    process.env.OPENAI_API_KEY?.trim() && process.env.OPENAI_MODEL?.trim(),
  );
}
