import type {
  ScoreHistoryEntry,
  Scores,
  TechniqueStat,
  UserProgress,
} from "@/types";

const STORAGE_KEY = "nonlinear-founder-progress-v1";

export const emptyProgress = (): UserProgress => ({
  sessionsCompleted: 0,
  dailyStreak: 0,
  lastTrainingDate: "",
  scoreHistory: [],
  techniqueStats: {},
});

export function getProgress(): UserProgress {
  if (typeof window === "undefined") return emptyProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as UserProgress;
    return {
      ...emptyProgress(),
      ...parsed,
      scoreHistory: parsed.scoreHistory ?? [],
      techniqueStats: parsed.techniqueStats ?? {},
    };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(p: UserProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

function applyStreak(p: UserProgress, trainingDateISO: string): UserProgress {
  const date = trainingDateISO || new Date().toISOString();
  const today = date.slice(0, 10);
  const last = p.lastTrainingDate?.slice(0, 10);

  if (!last) {
    p.dailyStreak = 1;
  } else if (last === today) {
    /* streak unchanged same-day */
  } else {
    const lastD = new Date(last + "T12:00:00");
    const todayD = new Date(today + "T12:00:00");
    const diffDays = Math.round(
      (todayD.getTime() - lastD.getTime()) / (1000 * 60 * 60 * 24),
    );
    if (diffDays === 1) p.dailyStreak += 1;
    else if (diffDays > 1) p.dailyStreak = 1;
  }

  p.lastTrainingDate = date;
  return p;
}

export function updateStreak(lastDateISO: string): UserProgress {
  const p = applyStreak(getProgress(), lastDateISO);
  saveProgress(p);
  return p;
}

function avg(nums: number[]): number {
  if (!nums.length) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export function calculateAverageScores(history: ScoreHistoryEntry[]): Scores {
  if (!history.length) {
    return {
      divergence: 0,
      originality: 0,
      feasibility: 0,
      depth: 0,
      marketInsight: 0,
      distributionThinking: 0,
    };
  }
  const keys: (keyof Scores)[] = [
    "divergence",
    "originality",
    "feasibility",
    "depth",
    "marketInsight",
    "distributionThinking",
  ];
  const out = {} as Scores;
  for (const k of keys) {
    out[k] =
      Math.round(
        avg(history.map((h) => h.scores[k])) * 10,
      ) / 10;
  }
  return out;
}

function bumpTechnique(
  stats: Record<string, TechniqueStat>,
  name: string,
  score: number,
): void {
  const cur = stats[name] ?? { uses: 0, averageScore: 0 };
  const uses = cur.uses + 1;
  const averageScore =
    Math.round(
      ((cur.averageScore * cur.uses + score) / uses) * 10,
    ) / 10;
  stats[name] = { uses, averageScore };
}

export function saveTrainingSession(payload: {
  scenarioTitle: string;
  techniqueName: string;
  scores: Scores;
  attemptOneOverall: number;
  attemptTwoOverall: number;
}): UserProgress {
  const p = getProgress();
  const improvement = payload.attemptTwoOverall - payload.attemptOneOverall;
  const entry: ScoreHistoryEntry = {
    date: new Date().toISOString(),
    scenarioTitle: payload.scenarioTitle,
    technique: payload.techniqueName,
    attemptOneScore: payload.attemptOneOverall,
    attemptTwoScore: payload.attemptTwoOverall,
    improvement,
    scores: payload.scores,
  };
  p.scoreHistory = [entry, ...p.scoreHistory].slice(0, 80);
  p.sessionsCompleted += 1;
  bumpTechnique(p.techniqueStats, payload.techniqueName, payload.attemptTwoOverall);
  applyStreak(p, entry.date);
  saveProgress(p);
  return p;
}

export function findStrongestTechnique(
  stats: Record<string, TechniqueStat>,
): string | null {
  let best: string | null = null;
  let bestScore = -1;
  for (const [name, s] of Object.entries(stats)) {
    if (s.uses < 2) continue;
    if (s.averageScore > bestScore) {
      bestScore = s.averageScore;
      best = name;
    }
  }
  return best;
}

export function findWeakestTechnique(
  stats: Record<string, TechniqueStat>,
): string | null {
  let worst: string | null = null;
  let worstScore = 999;
  for (const [name, s] of Object.entries(stats)) {
    if (s.uses < 2) continue;
    if (s.averageScore < worstScore) {
      worstScore = s.averageScore;
      worst = name;
    }
  }
  return worst;
}
