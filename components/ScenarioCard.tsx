import type { Scenario } from "@/types";

export function ScenarioCard({ scenario }: { scenario: Scenario }) {
  return (
    <section className="border border-zinc-800 bg-zinc-950/40 p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
            Scenario
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            {scenario.title}
          </h2>
        </div>
        <span className="border border-[#ff3b30]/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-[#ff9a93]">
          {scenario.difficulty}
        </span>
      </div>
      <dl className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
            Context
          </dt>
          <dd className="mt-2 text-sm leading-relaxed text-zinc-200">
            {scenario.context}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
            Target user
          </dt>
          <dd className="mt-2 text-sm leading-relaxed text-zinc-200">
            {scenario.targetUser}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
            Constraint
          </dt>
          <dd className="mt-2 text-sm leading-relaxed text-zinc-200">
            {scenario.constraint}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
            Success goal
          </dt>
          <dd className="mt-2 text-sm leading-relaxed text-zinc-200">
            {scenario.successGoal}
          </dd>
        </div>
      </dl>
    </section>
  );
}
