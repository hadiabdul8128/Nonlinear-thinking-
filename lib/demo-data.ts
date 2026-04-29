import type { Scenario } from "@/types";

/** Fallback scenarios when AI is not configured — realistic high-stakes briefs */
export const DEMO_SCENARIOS: Scenario[] = [
  {
    title: "The No-Ad Growth Challenge",
    context:
      "You are building for college students, but you have no budget for ads and no large audience.",
    targetUser: "College students who want extra income without traditional shift jobs",
    constraint: "No paid ads, no influencers, no organic mega-followings",
    successGoal: "Reach 10,000 engaged users in 7 days",
    difficulty: "advanced",
    technique: {
      name: "Distribution-First Thinking",
      instruction:
        "Design the startup backward from how it spreads, not from what the product is.",
      example:
        "What product becomes more valuable every time a user invites someone?",
    },
  },
  {
    title: "Micro-Budget Healthcare wedge",
    context:
      "You cannot fundraise yet — credibility comes from execution under absurd thrift.",
    targetUser: "People delaying preventive care due to cost and bureaucracy",
    constraint: "Start with less than $500 total launch capital",
    successGoal: "Prove repeatable willingness-to-pay in week two",
    difficulty: "intermediate",
    technique: {
      name: "Scarcity Thinking",
      instruction:
        "Assume one key resource is extremely scarce. Build around that scarcity.",
      example:
        "No time, no money, no attention, no trust, no technical talent.",
    },
  },
  {
    title: "B2B SaaS for Software Skeptics",
    context:
      "Small business owners actively resent dashboards —they tolerate spreadsheets.",
    targetUser: "SMB owners who churn fast when onboarding feels ‘another SaaS’",
    constraint: "No outbound ABM budget — referrals must carry acquisition",
    successGoal: "Land first 50 logo proofs-of-life via credibility loops",
    difficulty: "intermediate",
    technique: {
      name: "Market Inversion",
      instruction:
        "Instead of asking what customers want, ask what they tolerate, hate, avoid, or secretly hack together.",
      example: "Find the ugly workaround and turn it into the product.",
    },
  },
  {
    title: "Anti–‘Yet Another Chatbot’ AI Tool",
    context:
      "Buyers ignore vague assistants — value comes from sharp workflows tied to outcomes.",
    targetUser: "Power users embarrassed they waste tokens on generic chats",
    constraint: "No hype-cycle launches — retention beats signup spikes",
    successGoal: "Weekly cohort WAU retention >40% after onboarding overhaul",
    difficulty: "advanced",
    technique: {
      name: "First Principles",
      instruction:
        "Strip the problem down to what is fundamentally true. Ignore existing solutions and rebuild from basics.",
      example:
        "What does the customer actually need? What is the smallest unit of value?",
    },
  },
  {
    title: "Supply-Constrained Marketplace",
    context:
      "Demand exceeds curiosity — without scarce-side liquidity nothing compounds.",
    targetUser: "Early adopters willing to wait if authenticity beats liquidity fakery",
    constraint: "Quality-controlled onboarding gate instead of open signup flood",
    successGoal: "Hit liquidity tipping metric within localized corridor pilot",
    difficulty: "beginner",
    technique: {
      name: "Failure Mode Reversal",
      instruction:
        "List the top reasons this startup would fail. Turn each failure mode into a design requirement.",
      example:
        "If churn kills it, make the product become more valuable with continued use.",
    },
  },
];

export function pickDemoScenario(): Scenario {
  return DEMO_SCENARIOS[Math.floor(Math.random() * DEMO_SCENARIOS.length)];
}
