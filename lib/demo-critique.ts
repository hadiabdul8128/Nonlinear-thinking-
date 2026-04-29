import type { Critique, Scenario } from "@/types";
import { TECHNIQUE_NAMES, TECHNIQUES, getTechnique } from "@/lib/techniques";

function clamp(n: number): number {
  return Math.min(10, Math.max(1, Math.round(n)));
}

function clampPercent(n: number): number {
  return Math.min(100, Math.max(1, Math.round(n)));
}

function seedFromText(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Deterministic pseudo-scores + blunt founder tone — used only without AI */
export function buildRuleBasedCritique(input: {
  scenario: Scenario;
  techniqueName: string;
  userResponse: string;
  attemptNumber: number;
}): Critique {
  const t = input.userResponse.trim();
  const words = t ? t.split(/\s+/).filter(Boolean).length : 0;
  const seed = seedFromText(`${input.scenario.title}|${t}|${input.attemptNumber}`);
  const jitter = (base: number, idx: number) =>
    clamp(base + ((seed >> (idx * 3)) % 5) - 2);

  const distThinking =
    /invite|referral|loop|viral|distribution|channel|partner|community|campus|whatsapp|telegram|discord|slack/i.test(
      t,
    );
  const depthSignals =
    /because|therefore|metric|experiment|prototype|constraint|mechanism|workflow/i.test(
      t,
    );
  const marketSignals =
    /pain|behavior|incentive|hack|workaround|budget|embarrass|avoid/i.test(t);

  let divergence = jitter(words > 180 ? 7 : words > 90 ? 5 : 3, 0);
  let originality = jitter(words > 140 ? 6 : 4, 1);
  let feasibility = jitter(words > 70 ? 6 : 4, 2);
  let depth = jitter(depthSignals ? 7 : 4, 3);
  let marketInsight = jitter(marketSignals ? 7 : 4, 4);
  let distributionThinking = jitter(distThinking ? 8 : 4, 5);

  if (!t.length) {
    divergence = originality = feasibility = depth = marketInsight = distributionThinking = 2;
  }

  const avg =
    (divergence +
      originality +
      feasibility +
      depth +
      marketInsight +
      distributionThinking) /
    6;
  const overallScore = clampPercent((avg / 10) * 100);

  const weakest = ([
    ["divergence", divergence],
    ["originality", originality],
    ["feasibility", feasibility],
    ["depth", depth],
    ["marketInsight", marketInsight],
    ["distributionThinking", distributionThinking],
  ] satisfies [keyof Critique["scores"], number][]).sort((a, b) => a[1] - b[1]);

  const mapWeakToTechnique: Record<string, string> = {
    divergence: "Random Word Injection",
    originality: "Opposite Thinking",
    feasibility: "First Principles",
    depth: "Failure Mode Reversal",
    marketInsight: "Market Inversion",
    distributionThinking: "Distribution-First Thinking",
  };

  const pickName = mapWeakToTechnique[weakest[0][0]] ?? "First Principles";

  const altNext =
    TECHNIQUE_NAMES.find((n) => n !== input.techniqueName && n !== pickName) ??
    TECHNIQUE_NAMES.find((n) => n !== input.techniqueName) ??
    pickName;

  const resolvedName =
    pickName === input.techniqueName ? altNext : pickName;

  const nextTechniqueSource =
    getTechnique(resolvedName) ?? TECHNIQUES["First Principles"];

  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const missed: string[] = [];
  const suggestions: string[] = [];

  if (distributionThinking >= 7)
    strengths.push(
      "You surfaced explicit acquisition logic instead of hoping users magically arrive.",
    );
  else
    weaknesses.push(
      "Distribution still reads optimistic — spell out who pulls others in and why.",
    );

  if (depth >= 6)
    strengths.push(
      "Some causal reasoning appears — tighten it until someone could run an experiment Monday.",
    );
  else
    weaknesses.push(
      "Mechanism-level detail is thin; name the workflow states and what changes behavior.",
    );

  if (marketInsight >= 6)
    strengths.push(
      "You gestured at real incentives — push toward proof someone pays or burns time.",
    );
  else
    missed.push(
      "Hidden workaround behaviors — document what users bolt on today without your product.",
    );

  if (!t.length) {
    weaknesses.push(
      "Empty submission tests nothing — sketch three forks before debating polish.",
    );
    suggestions.push(
      "Rewrite using bullets: buyer, wedge asset, week-one experiment, viral hook.",
    );
  } else {
    suggestions.push(
      "Stress-test one uncomfortable assumption with a cheap falsification path.",
    );
    suggestions.push(
      "Draft the invitation sentence your user forwards verbatim — no marketing fluff.",
    );
  }

  missed.push(
    "Articulate the wedge asset that stacks retention instead of one-shot novelty.",
  );

  const summary = `Demo critique (${overallScore}/100): ${weakest[0][0]} is dragging relative leverage — sharpen mechanics + incentives before layering features.`;

  return {
    scores: {
      divergence,
      originality,
      feasibility,
      depth,
      marketInsight,
      distributionThinking,
    },
    overallScore,
    summary,
    strengths,
    weaknesses,
    missedOpportunities: missed,
    specificSuggestions: suggestions,
    nextTechnique: {
      name: nextTechniqueSource.name,
      instruction: nextTechniqueSource.instruction,
      reason: `Addresses weakest dimension (${String(weakest[0][0])}) for this scenario.`,
    },
    challengePrompt: `Redo applying ${nextTechniqueSource.name}: isolate one falsifiable bet tied to ${input.scenario.successGoal}.`,
  };
}
