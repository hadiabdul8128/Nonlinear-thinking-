import type { Technique } from "@/types";

export const TECHNIQUES: Record<string, Technique> = {
  "Constraint Flip": {
    name: "Constraint Flip",
    instruction:
      "Remove one major assumption or resource. What solution becomes possible when the normal path is blocked?",
    example:
      "No budget, no team, no ads, no code, no existing network.",
  },
  "Opposite Thinking": {
    name: "Opposite Thinking",
    instruction:
      "Ask: how would I guarantee failure? Then reverse those failure conditions into a stronger solution.",
    example:
      "If failure means nobody shares it, design the product so sharing is required for value.",
  },
  "10x / 0.1x Scaling": {
    name: "10x / 0.1x Scaling",
    instruction:
      "Solve the problem as if you had 10x the resources, then solve it with 0.1x the resources. Combine the insights.",
    example: "What would you do with $10M? What would you do with $10?",
  },
  "Random Word Injection": {
    name: "Random Word Injection",
    instruction:
      "Use a random word as a forced analogy. Connect it to the startup problem and extract a new solution.",
    example:
      'Random word: "umbrella." Insight: protection, coverage, portability, weather prediction.',
  },
  "First Principles": {
    name: "First Principles",
    instruction:
      "Strip the problem down to what is fundamentally true. Ignore existing solutions and rebuild from basics.",
    example:
      "What does the customer actually need? What is the smallest unit of value?",
  },
  "Market Inversion": {
    name: "Market Inversion",
    instruction:
      "Instead of asking what customers want, ask what they tolerate, hate, avoid, or secretly hack together.",
    example: "Find the ugly workaround and turn it into the product.",
  },
  "Distribution-First Thinking": {
    name: "Distribution-First Thinking",
    instruction:
      "Design the startup backward from how it spreads, not from what the product is.",
    example:
      "What product becomes more valuable every time a user invites someone?",
  },
  "Scarcity Thinking": {
    name: "Scarcity Thinking",
    instruction:
      "Assume one key resource is extremely scarce. Build around that scarcity.",
    example:
      "No time, no money, no attention, no trust, no technical talent.",
  },
  "Analogy Mapping": {
    name: "Analogy Mapping",
    instruction:
      "Borrow a pattern from another domain and map it onto this startup problem.",
    example:
      "How would this work if it borrowed from gyms, games, insurance, dating apps, or marketplaces?",
  },
  "Failure Mode Reversal": {
    name: "Failure Mode Reversal",
    instruction:
      "List the top reasons this startup would fail. Turn each failure mode into a design requirement.",
    example:
      "If churn kills it, make the product become more valuable with continued use.",
  },
};

export const TECHNIQUE_NAMES = Object.keys(TECHNIQUES);

export function getTechnique(name: string): Technique | undefined {
  return TECHNIQUES[name];
}
