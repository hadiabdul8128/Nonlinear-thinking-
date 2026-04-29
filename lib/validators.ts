import type { Critique, Scenario } from "@/types";
import { TECHNIQUES } from "@/lib/techniques";

function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null;
}

function coerceTechnique(raw: unknown): Scenario["technique"] | null {
  if (!isRecord(raw)) return null;
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const catalog = TECHNIQUES[name];
  if (catalog) return catalog;
  if (
    typeof raw.instruction === "string" &&
    typeof raw.example === "string"
  ) {
    return {
      name: name || "First Principles",
      instruction: raw.instruction,
      example: raw.example,
    };
  }
  return null;
}

export function parseScenarioPayload(raw: unknown): Scenario | null {
  if (!isRecord(raw)) return null;
  const difficultyRaw = raw.difficulty;
  const difficulty =
    difficultyRaw === "beginner" ||
    difficultyRaw === "intermediate" ||
    difficultyRaw === "advanced"
      ? difficultyRaw
      : "intermediate";

  const technique = coerceTechnique(raw.technique);
  if (!technique) return null;

  const title = typeof raw.title === "string" ? raw.title.trim() : "";
  const context = typeof raw.context === "string" ? raw.context.trim() : "";
  const targetUser =
    typeof raw.targetUser === "string" ? raw.targetUser.trim() : "";
  const constraint =
    typeof raw.constraint === "string" ? raw.constraint.trim() : "";
  const successGoal =
    typeof raw.successGoal === "string" ? raw.successGoal.trim() : "";

  if (!title || !context || !targetUser || !constraint || !successGoal)
    return null;

  return {
    title,
    context,
    targetUser,
    constraint,
    successGoal,
    difficulty,
    technique,
  };
}

export function parseCritiquePayload(raw: unknown): Critique | null {
  if (!isRecord(raw)) return null;
  const scoresIn = raw.scores;
  if (!isRecord(scoresIn)) return null;

  const keys = [
    "divergence",
    "originality",
    "feasibility",
    "depth",
    "marketInsight",
    "distributionThinking",
  ] as const;

  const scores = {} as Critique["scores"];
  for (const k of keys) {
    const n = Number(scoresIn[k]);
    if (!Number.isFinite(n)) return null;
    scores[k] = Math.min(10, Math.max(1, Math.round(n)));
  }

  const avgTen =
    keys.reduce((s, k) => s + scores[k], 0) / keys.length;
  const fallbackOverall = Math.min(
    100,
    Math.max(1, Math.round((avgTen / 10) * 100)),
  );
  const rawOverall = Number(raw.overallScore);
  const overallScore = Number.isFinite(rawOverall) && rawOverall >= 1
    ? Math.min(100, Math.max(1, Math.round(rawOverall)))
    : fallbackOverall;
  const summary = typeof raw.summary === "string" ? raw.summary.trim() : "";
  const strengths = Array.isArray(raw.strengths)
    ? raw.strengths.filter((x): x is string => typeof x === "string")
    : [];
  const weaknesses = Array.isArray(raw.weaknesses)
    ? raw.weaknesses.filter((x): x is string => typeof x === "string")
    : [];
  const missedOpportunities = Array.isArray(raw.missedOpportunities)
    ? raw.missedOpportunities.filter((x): x is string => typeof x === "string")
    : [];
  const specificSuggestions = Array.isArray(raw.specificSuggestions)
    ? raw.specificSuggestions.filter((x): x is string => typeof x === "string")
    : [];

  const nt = raw.nextTechnique;
  if (!isRecord(nt)) return null;
  const nextName =
    typeof nt.name === "string" ? nt.name.trim() : "First Principles";
  const nextTechnique = {
    name: nextName,
    instruction:
      typeof nt.instruction === "string"
        ? nt.instruction
        : TECHNIQUES[nextName]?.instruction ?? "",
    reason: typeof nt.reason === "string" ? nt.reason : "",
  };

  const challengePrompt =
    typeof raw.challengePrompt === "string"
      ? raw.challengePrompt
      : `Improve using ${nextTechnique.name}.`;

  if (!summary) return null;

  return {
    scores,
    overallScore,
    summary,
    strengths,
    weaknesses,
    missedOpportunities,
    specificSuggestions,
    nextTechnique,
    challengePrompt,
  };
}
