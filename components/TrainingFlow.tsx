"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CritiquePanel } from "@/components/CritiquePanel";
import { Navbar } from "@/components/Navbar";
import { ScenarioCard } from "@/components/ScenarioCard";
import { DimensionCompare } from "@/components/DimensionCompare";
import { TechniqueCard } from "@/components/TechniqueCard";
import { Button } from "@/components/Button";
import { Textarea } from "@/components/Textarea";
import { getTechnique } from "@/lib/techniques";
import { personalize } from "@/lib/personalization";
import {
  getProgress,
  saveTrainingSession,
} from "@/lib/progress";
import type { Critique, Scenario, Technique } from "@/types";

function techniqueFromNext(c: Critique["nextTechnique"]): Technique {
  const catalog = getTechnique(c.name);
  return {
    name: c.name,
    instruction: c.instruction || catalog?.instruction || "",
    example: catalog?.example ?? "",
  };
}

export function TrainingFlow() {
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const [demoMode, setDemoMode] = useState(false);
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [loadingScenario, setLoadingScenario] = useState(false);
  const [response1, setResponse1] = useState("");
  const [response2, setResponse2] = useState("");
  const [critique1, setCritique1] = useState<Critique | null>(null);
  const [critique2, setCritique2] = useState<Critique | null>(null);
  const [loadingCritique, setLoadingCritique] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const personalization = useMemo(() => personalize(getProgress()), []);

  useEffect(() => {
    fetch("/api/config")
      .then((r) => r.json())
      .then((j: { aiConfigured?: boolean }) =>
        setAiConfigured(Boolean(j.aiConfigured)),
      )
      .catch(() => setAiConfigured(false));
  }, []);

  const iterationTechnique = critique1
    ? techniqueFromNext(critique1.nextTechnique)
    : null;

  const reset = () => {
    setScenario(null);
    setResponse1("");
    setResponse2("");
    setCritique1(null);
    setCritique2(null);
    setError(null);
    setSaved(false);
    setDemoMode(false);
  };

  const generateScenario = async () => {
    setLoadingScenario(true);
    setError(null);
    setCritique1(null);
    setCritique2(null);
    setResponse1("");
    setResponse2("");
    setSaved(false);
    try {
      const res = await fetch("/api/generate-scenario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          difficulty: personalization.recommendedDifficulty,
          category: personalization.recommendedCategory,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "Could not generate scenario");
      }
      setScenario(data.scenario as Scenario);
      setDemoMode(Boolean(data.demoMode));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoadingScenario(false);
    }
  };

  const submitCritique = useCallback(
    async (attempt: 1 | 2) => {
      if (!scenario) return;
      setLoadingCritique(attempt);
      setError(null);

      const techniqueForAttempt: Technique =
        attempt === 1
          ? scenario.technique
          : iterationTechnique ?? scenario.technique;

      const payload = {
        scenario,
        technique: techniqueForAttempt,
        userResponse: attempt === 1 ? response1 : response2,
        attemptNumber: attempt,
        previousCritique: attempt === 2 ? critique1 : undefined,
      };

      try {
        const res = await fetch("/api/critique", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Critique failed");
        const c = data.critique as Critique;
        if (attempt === 1) setCritique1(c);
        else setCritique2(c);
        setDemoMode((dm) => dm || Boolean(data.demoMode));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Unknown error");
      } finally {
        setLoadingCritique(null);
      }
    },
    [
      scenario,
      iterationTechnique,
      response1,
      response2,
      critique1,
    ],
  );

  const saveSession = () => {
    if (!scenario || !critique1 || !critique2) return;
    saveTrainingSession({
      scenarioTitle: scenario.title,
      techniqueName: scenario.technique.name,
      scores: critique2.scores,
      attemptOneOverall: critique1.overallScore,
      attemptTwoOverall: critique2.overallScore,
    });
    setSaved(true);
  };

  const improvement =
    critique1 && critique2
      ? critique2.overallScore - critique1.overallScore
      : 0;

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 py-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
              Training bay
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-white">
              Nonlinear sprint
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              disabled={loadingScenario}
              onClick={generateScenario}
            >
              {loadingScenario ? "Generating…" : "Generate challenge"}
            </Button>
            <Button variant="ghost" onClick={reset}>
              Reset
            </Button>
          </div>
        </div>

        {aiConfigured === false ? (
          <div className="mb-8 border border-amber-500/40 bg-amber-500/5 px-4 py-3 text-sm text-amber-100">
            AI is not configured yet. Add{" "}
            <code className="font-mono text-amber-50">OPENAI_API_KEY</code> and{" "}
            <code className="font-mono text-amber-50">OPENAI_MODEL</code> to{" "}
            <code className="font-mono text-amber-50">.env.local</code>.
          </div>
        ) : null}

        {demoMode ? (
          <div className="mb-8 border border-[#22d3ee]/40 bg-[#22d3ee]/5 px-4 py-3 font-mono text-xs uppercase tracking-[0.25em] text-[#a5f3fc]">
            Demo mode: AI not configured or fallback active — labels stay visible for QA.
          </div>
        ) : null}

        {error ? (
          <div className="mb-8 border border-red-500/40 bg-red-500/5 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        ) : null}

        <AnimatePresence mode="wait">
          {!scenario ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="border border-dashed border-zinc-800 bg-zinc-950/40 px-8 py-16 text-center"
            >
              <p className="text-lg font-semibold text-white">
                Ready when you are.
              </p>
              <p className="mt-3 max-w-xl mx-auto text-sm text-zinc-400">
                Generate a scenario to force nonlinear thinking before any AI
                suggestions land — you ship ideas first, critique sharpens them.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="flow"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-10"
            >
              <ScenarioCard scenario={scenario} />
              <TechniqueCard technique={scenario.technique} />

              <section className="space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
                  Attempt 1 — user-generated solutions first
                </p>
                <Textarea
                  value={response1}
                  onChange={(e) => setResponse1(e.target.value)}
                  placeholder="Write 3–5 possible startup solutions. Push past the obvious."
                  disabled={Boolean(critique1)}
                />
                <Button
                  variant="primary"
                  disabled={
                    !response1.trim() ||
                    Boolean(critique1) ||
                    loadingCritique !== null
                  }
                  onClick={() => submitCritique(1)}
                >
                  {loadingCritique === 1 ? "Critiquing…" : "Submit for critique"}
                </Button>
              </section>

              {critique1 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-10 border border-zinc-800 bg-black/30 p-6"
                >
                  <CritiquePanel critique={critique1} attemptLabel="Attempt 1" />

                  {iterationTechnique ? (
                    <TechniqueCard
                      title="Iteration technique (required)"
                      technique={iterationTechnique}
                    />
                  ) : null}

                  <section className="space-y-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
                      Attempt 2 — different nonlinear lens
                    </p>
                    <Textarea
                      value={response2}
                      onChange={(e) => setResponse2(e.target.value)}
                      placeholder="Rewrite using the new technique — tighten mechanisms + distribution."
                      disabled={Boolean(critique2)}
                    />
                    <Button
                      variant="primary"
                      disabled={
                        !response2.trim() ||
                        Boolean(critique2) ||
                        loadingCritique !== null
                      }
                      onClick={() => submitCritique(2)}
                    >
                      {loadingCritique === 2
                        ? "Critiquing iteration…"
                        : "Submit improved version"}
                    </Button>
                  </section>
                </motion.div>
              ) : null}

              {critique2 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-zinc-800 bg-black/25 p-6"
                >
                  <CritiquePanel critique={critique2} attemptLabel="Attempt 2" />
                </motion.div>
              ) : null}

              {critique1 && critique2 ? (
                <motion.section
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8 border border-[#ff3b30]/40 bg-gradient-to-br from-[#ff3b30]/10 via-black to-black p-8"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-400">
                      Final comparison
                    </p>
                    <h2 className="mt-3 text-3xl font-black text-white">
                      Improvement telemetry
                    </h2>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="border border-zinc-800 bg-black/40 px-4 py-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                        Attempt 1 overall
                      </p>
                      <p className="mt-2 text-4xl font-black text-zinc-100">
                        {critique1.overallScore}
                      </p>
                    </div>
                    <div className="border border-zinc-800 bg-black/40 px-4 py-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                        Attempt 2 overall
                      </p>
                      <p className="mt-2 text-4xl font-black text-[#ff3b30]">
                        {critique2.overallScore}
                      </p>
                    </div>
                    <div className="border border-zinc-800 bg-black/40 px-4 py-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                        Delta
                      </p>
                      <p
                        className={`mt-2 text-4xl font-black ${improvement >= 0 ? "text-emerald-400" : "text-rose-400"}`}
                      >
                        {improvement > 0 ? "+" : ""}
                        {improvement}
                      </p>
                    </div>
                  </div>

                  <DimensionCompare first={critique1} second={critique2} />

                  <div className="rounded-none border border-zinc-800 bg-zinc-950/60 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
                      Coach summary
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-200">
                      {critique2.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <Button
                      variant="primary"
                      onClick={saveSession}
                      disabled={saved}
                    >
                      {saved ? "Session saved" : "Save session"}
                    </Button>
                    <Button variant="ghost" onClick={generateScenario}>
                      Generate new challenge
                    </Button>
                  </div>

                  {saved ? (
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-emerald-400">
                      Saved to local progress — streak updated.
                    </p>
                  ) : null}
                </motion.section>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
