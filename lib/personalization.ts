import type { Difficulty, Scores, UserProgress } from "@/types";
import { calculateAverageScores } from "@/lib/progress";

export interface PersonalizationInsight {
  headline: string;
  recommendedTechnique: string;
  recommendedDifficulty: Difficulty;
  recommendedCategory: string;
  rationale: string[];
}

type Dim = keyof Scores;

const DIM_TO_TECHNIQUE: Partial<Record<Dim, string>> = {
  originality: "Random Word Injection",
  feasibility: "First Principles",
  distributionThinking: "Distribution-First Thinking",
  depth: "Failure Mode Reversal",
  marketInsight: "Market Inversion",
  divergence: "Opposite Thinking",
};

const CATEGORIES = [
  "consumer growth",
  "B2B productivity",
  "healthcare cost",
  "education outcomes",
  "climate incentives",
  "AI workflow trust",
] as const;

function lowestDimension(avgs: Scores): Dim {
  const entries = Object.entries(avgs) as [Dim, number][];
  entries.sort((a, b) => a[1] - b[1]);
  return entries[0][0];
}

/** Lightweight heuristic personalization — no ML yet */
export function personalize(progress: UserProgress): PersonalizationInsight {
  const history = progress.scoreHistory;
  const avgs = calculateAverageScores(history);

  const rationale: string[] = [];

  if (!history.length) {
    return {
      headline:
        "Complete your first drill — personalization activates after one scored session.",
      recommendedTechnique: "Distribution-First Thinking",
      recommendedDifficulty: "intermediate",
      recommendedCategory: "consumer growth",
      rationale: [
        "Baseline calibration pending — start with a sharp distribution-first sprint.",
      ],
    };
  }

  const weakDim = lowestDimension(avgs);
  const strongDim = (Object.entries(avgs) as [Dim, number][]).sort(
    (a, b) => b[1] - a[1],
  )[0][0];

  const recommendedTechnique =
    DIM_TO_TECHNIQUE[weakDim] ?? "First Principles";

  const diffGap =
    avgs[strongDim] > 0 ? avgs[strongDim] - avgs[weakDim] : 0;

  if (diffGap >= 2 && weakDim === "originality") {
    rationale.push(
      `Your originality score is lagging behind ${strongDim}. Today's recommended drill: ${recommendedTechnique}.`,
    );
  } else if (weakDim === "distributionThinking") {
    rationale.push(
      "Acquisition narratives score lower — bias drills toward loops before features.",
    );
  } else if (weakDim === "feasibility") {
    rationale.push(
      "Ideation breadth exists — tighten falsifiable next-step granularity.",
    );
  } else {
    rationale.push(
      `Lowest signal dimension is ${weakDim}; steer drills through ${recommendedTechnique}.`,
    );
  }

  const recent = history.slice(0, 5);
  const avgImprove =
    recent.reduce((s, e) => s + e.improvement, 0) / (recent.length || 1);

  let recommendedDifficulty: Difficulty = "intermediate";
  if (avgImprove >= 8 && progress.sessionsCompleted >= 3)
    recommendedDifficulty = "advanced";
  else if (avgImprove <= 0 && progress.sessionsCompleted >= 2)
    recommendedDifficulty = "beginner";

  const seed =
    progress.sessionsCompleted % CATEGORIES.length;
  const recommendedCategory = CATEGORIES[seed];

  const headline =
    diffGap >= 2
      ? `${weakDim} trails strongest axes — prioritize ${recommendedTechnique}.`
      : `Balanced profile — deepen leverage via ${recommendedTechnique}.`;

  return {
    headline,
    recommendedTechnique,
    recommendedDifficulty,
    recommendedCategory,
    rationale,
  };
}
