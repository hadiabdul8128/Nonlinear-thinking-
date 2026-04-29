"use client";

import { useEffect, useMemo, useState } from "react";
import {
  calculateAverageScores,
  findStrongestTechnique,
  findWeakestTechnique,
  getProgress,
} from "@/lib/progress";
import { personalize } from "@/lib/personalization";
import { LinkButton } from "@/components/LinkButton";

export function ProgressDashboard() {
  const [progress, setProgress] = useState(() => getProgress());

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const averages = useMemo(
    () => calculateAverageScores(progress.scoreHistory),
    [progress.scoreHistory],
  );

  const strongest = findStrongestTechnique(progress.techniqueStats);
  const weakest = findWeakestTechnique(progress.techniqueStats);
  const insight = personalize(progress);

  const avgOverall =
    progress.scoreHistory.length > 0
      ? Math.round(
          progress.scoreHistory.reduce(
            (s, e) => s + (e.attemptOneScore + e.attemptTwoScore) / 2,
            0,
          ) / progress.scoreHistory.length,
        )
      : 0;

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-zinc-900 pb-8">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
            Dashboard
          </p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-white">
            Progress telemetry
          </h1>
          <p className="mt-3 max-w-xl text-sm text-zinc-400">
            {insight.headline}
          </p>
          <p className="mt-3 max-w-xl text-sm text-[#22d3ee]">
            {insight.rationale[0] ??
              `Recommended drill: ${insight.recommendedTechnique} (${insight.recommendedDifficulty}).`}
          </p>
        </div>
        <LinkButton href="/train" variant="primary">
          Start training
        </LinkButton>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="border border-zinc-800 bg-black/40 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Daily streak
          </p>
          <p className="mt-2 text-5xl font-black text-[#ff3b30]">
            {progress.dailyStreak}
          </p>
        </div>
        <div className="border border-zinc-800 bg-black/40 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Challenges completed
          </p>
          <p className="mt-2 text-5xl font-black text-white">
            {progress.sessionsCompleted}
          </p>
        </div>
        <div className="border border-zinc-800 bg-black/40 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Session avg (both attempts)
          </p>
          <p className="mt-2 text-5xl font-black text-white">{avgOverall}</p>
          <p className="mt-1 font-mono text-[10px] text-zinc-600">/100 blended</p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Metric label="Average originality" value={averages.originality} />
        <Metric label="Average feasibility" value={averages.feasibility} />
        <Metric label="Average divergence" value={averages.divergence} />
        <Metric label="Average depth" value={averages.depth} />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="border border-zinc-800 bg-zinc-950/40 p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
            Strongest technique
          </p>
          <p className="mt-3 text-xl font-bold text-white">
            {strongest ?? "Need more sessions"}
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            Requires ≥2 tracked attempts per technique.
          </p>
        </div>
        <div className="border border-zinc-800 bg-zinc-950/40 p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
            Weakest technique
          </p>
          <p className="mt-3 text-xl font-bold text-white">
            {weakest ?? "Need more sessions"}
          </p>
        </div>
      </div>

      <div className="mt-10 border border-zinc-800">
        <div className="border-b border-zinc-900 px-5 py-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
            Recent attempts
          </p>
        </div>
        <div className="divide-y divide-zinc-900">
          {progress.scoreHistory.length === 0 ? (
            <p className="px-5 py-10 text-sm text-zinc-500">
              No sessions yet — finish a drill to populate telemetry.
            </p>
          ) : (
            progress.scoreHistory.slice(0, 10).map((h) => (
              <div
                key={`${h.date}-${h.scenarioTitle}`}
                className="grid gap-2 px-5 py-4 text-sm md:grid-cols-[1.4fr_1fr_1fr_auto]"
              >
                <div>
                  <p className="font-semibold text-white">{h.scenarioTitle}</p>
                  <p className="font-mono text-[11px] text-zinc-500">
                    {new Date(h.date).toLocaleString()}
                  </p>
                </div>
                <div className="text-zinc-400">{h.technique}</div>
                <div className="font-mono text-xs text-zinc-400">
                  A1 {h.attemptOneScore} → A2 {h.attemptTwoScore} · Δ{" "}
                  <span
                    className={
                      h.improvement >= 0 ? "text-emerald-400" : "text-rose-400"
                    }
                  >
                    {h.improvement > 0 ? "+" : ""}
                    {h.improvement}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-zinc-800 bg-black/30 px-5 py-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
        {label}
      </p>
      <p className="mt-2 text-3xl font-black text-white">
        {value ? value.toFixed(1) : "—"}
      </p>
      <p className="font-mono text-[10px] text-zinc-600">/10 avg</p>
    </div>
  );
}
