import type { Critique } from "@/types";
import { ScoreCard } from "@/components/ScoreCard";

const HINTS: Record<string, string> = {
  divergence: "Distinct solution forks explored.",
  originality: "Surprise vs cliché startup tropes.",
  feasibility: "Cheap experiments possible soon.",
  depth: "Mechanism, not slogans.",
  marketInsight: "Pain, incentives, hidden demand.",
  distributionThinking: "How it spreads without magic.",
};

export function CritiquePanel({
  critique,
  attemptLabel,
}: {
  critique: Critique;
  attemptLabel: string;
}) {
  const s = critique.scores;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-900 pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
            Critique · {attemptLabel}
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-200">
            {critique.summary}
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Overall
          </p>
          <p className="text-5xl font-black leading-none text-[#ff3b30]">
            {critique.overallScore}
          </p>
          <p className="font-mono text-[10px] text-zinc-600">/100</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <ScoreCard
          label="Divergence"
          value={s.divergence}
          hint={HINTS.divergence}
        />
        <ScoreCard
          label="Originality"
          value={s.originality}
          hint={HINTS.originality}
        />
        <ScoreCard
          label="Feasibility"
          value={s.feasibility}
          hint={HINTS.feasibility}
        />
        <ScoreCard label="Depth" value={s.depth} hint={HINTS.depth} />
        <ScoreCard
          label="Market insight"
          value={s.marketInsight}
          hint={HINTS.marketInsight}
        />
        <ScoreCard
          label="Distribution thinking"
          value={s.distributionThinking}
          hint={HINTS.distributionThinking}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-emerald-400/90">
            Strong
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
            {critique.strengths.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-rose-400/90">
            Weak / gaps
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
            {critique.weaknesses.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#22d3ee]">
          Missed opportunities
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
          {critique.missedOpportunities.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>

      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-400">
          Specific upgrades
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
          {critique.specificSuggestions.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>

      <div className="border border-dashed border-zinc-700 bg-zinc-950/60 p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
          Next nonlinear method
        </p>
        <p className="mt-2 text-lg font-bold text-white">
          {critique.nextTechnique.name}
        </p>
        <p className="mt-2 text-sm text-zinc-300">{critique.nextTechnique.instruction}</p>
        <p className="mt-3 text-sm text-zinc-500">{critique.nextTechnique.reason}</p>
        <p className="mt-4 border-l-2 border-[#ff3b30]/70 pl-4 text-sm italic text-zinc-400">
          {critique.challengePrompt}
        </p>
      </div>
    </div>
  );
}
