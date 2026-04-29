export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Technique {
  name: string;
  instruction: string;
  example: string;
}

export interface Scenario {
  title: string;
  context: string;
  targetUser: string;
  constraint: string;
  successGoal: string;
  difficulty: Difficulty;
  technique: Technique;
}

export interface Scores {
  divergence: number;
  originality: number;
  feasibility: number;
  depth: number;
  marketInsight: number;
  distributionThinking: number;
}

export interface Critique {
  scores: Scores;
  overallScore: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  missedOpportunities: string[];
  specificSuggestions: string[];
  nextTechnique: {
    name: string;
    instruction: string;
    reason: string;
  };
  challengePrompt: string;
}

export interface PreviousCritique extends Critique {
  attemptNumber: number;
}

export interface ScoreHistoryEntry {
  date: string;
  scenarioTitle: string;
  technique: string;
  attemptOneScore: number;
  attemptTwoScore: number;
  improvement: number;
  scores: Scores;
}

export interface TechniqueStat {
  uses: number;
  averageScore: number;
}

export type TechniqueStats = Record<string, TechniqueStat>;

export interface UserProgress {
  sessionsCompleted: number;
  dailyStreak: number;
  lastTrainingDate: string;
  scoreHistory: ScoreHistoryEntry[];
  techniqueStats: TechniqueStats;
}

export interface TrainingSessionPayload {
  scenarioTitle: string;
  techniqueName: string;
  techniquePrimary: string;
  attemptOneOverall: number;
  attemptTwoOverall: number;
  scoresAggregate: Scores;
}
