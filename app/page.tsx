import Link from "next/link";
import { HeroCube } from "@/components/HeroCube";
import { VerticalTicker } from "@/components/VerticalTicker";
import { LinkButton } from "@/components/LinkButton";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between px-6 py-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-zinc-500">
          @nonlinear_lab
        </span>
        <nav className="flex gap-6 font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-400">
          <Link href="/dashboard" className="hover:text-[#ff9a93]">
            Dashboard
          </Link>
          <Link href="/train" className="hover:text-[#ff9a93]">
            Train
          </Link>
        </nav>
      </header>

      <section className="relative grid min-h-[calc(100vh-96px)] gap-12 px-6 pb-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,440px)_220px] lg:items-center">
        <div className="relative z-10 flex flex-col justify-end lg:justify-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.45em] text-zinc-500">
            Available · April 2026
          </p>
          <div className="relative mt-6">
            <span className="nf-glitch pointer-events-none absolute -left-2 -top-8 select-none text-[clamp(5rem,22vw,13rem)] font-black leading-none text-[#ff3b30]/90 mix-blend-screen">
              NF
            </span>
            <h1 className="relative max-w-[22ch] text-[clamp(2rem,5vw,3.75rem)] font-black leading-[1.05] tracking-tight text-white">
              Train your brain to find startup ideas others miss.
            </h1>
            <p className="relative mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
              Nonlinear Founder gives you high-stakes startup scenarios, assigns a
              nonlinear thinking technique, critiques your response, and helps you
              improve through rapid iteration.
            </p>
            <div className="relative mt-10 flex flex-wrap gap-4">
              <LinkButton href="/train" variant="primary">
                Start training
              </LinkButton>
              <LinkButton href="/dashboard" variant="ghost">
                View progress
              </LinkButton>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center lg:justify-end">
          <HeroCube />
        </div>

        <VerticalTicker />
      </section>

      <section className="border-t border-zinc-900 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#22d3ee]">
            What it does
          </p>
          <h2 className="mt-4 text-3xl font-black text-white">
            Duolingo-grade reps for nonlinear startup thinking.
          </h2>
          <p className="mt-4 max-w-3xl text-zinc-400">
            You face realistic founder scenarios with brutal constraints. You
            generate solutions before AI intervenes. Structured critique scores how
            divergent, feasible, and distribution-aware your thinking is — then
            forces a second pass through a different nonlinear lens.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div className="border border-zinc-800 bg-zinc-950/40 p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
              How training works
            </p>
            <ol className="mt-6 space-y-4 text-sm text-zinc-300">
              <li>1. Generate a high-stakes startup scenario + technique.</li>
              <li>2. Write multiple solution paths — push past clichés.</li>
              <li>3. Receive sharp critique with dimensional scores.</li>
              <li>4. Iterate under a new nonlinear method you cannot skip.</li>
              <li>5. Compare attempts and save telemetry locally.</li>
            </ol>
          </div>
          <div className="border border-zinc-800 bg-gradient-to-br from-[#ff3b30]/10 via-black to-black p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
              Why nonlinear thinking
            </p>
            <p className="mt-6 text-sm leading-relaxed text-zinc-300">
              Linear ideation converges on obvious SaaS wrappers. Nonlinear drills
              weaponize constraints, invert markets, and expose distribution
              bottlenecks early — when iteration is cheap and ego damage is useful.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-900 px-6 py-20">
        <div className="mx-auto max-w-5xl border border-dashed border-[#ff3b30]/40 bg-black/40 p-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#ff9a93]">
            Example challenge
          </p>
          <h3 className="mt-4 text-2xl font-bold text-white">
            The No-Ad Growth Challenge
          </h3>
          <p className="mt-4 text-sm text-zinc-400">
            Context: shipping for college students without spend or followers.
            Constraint: no paid acquisition. Goal: 10K engaged users in seven days.
            Technique: Distribution-First Thinking — design spread mechanics before
            defining features.
          </p>
          <div className="mt-8">
            <LinkButton href="/train" variant="primary">
              Start training
            </LinkButton>
          </div>
        </div>
      </section>

      <footer className="px-6 py-12 text-center font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-600">
        Nonlinear Founder · structured drills · local-only telemetry MVP
      </footer>
    </div>
  );
}
