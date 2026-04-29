import type { Technique } from "@/types";

export function TechniqueCard({
  title = "Assigned technique",
  technique,
}: {
  title?: string;
  technique: Technique;
}) {
  return (
    <section className="relative overflow-hidden border border-zinc-800 bg-gradient-to-br from-zinc-950/90 via-black to-zinc-950/80 p-6">
      <div className="pointer-events-none absolute -right-16 top-0 h-48 w-48 rounded-full bg-[#ff3b30]/10 blur-3xl" />
      <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
        {title}
      </p>
      <h3 className="mt-3 text-xl font-bold text-[#ff9a93]">
        {technique.name}
      </h3>
      <p className="mt-4 text-sm leading-relaxed text-zinc-200">
        {technique.instruction}
      </p>
      <div className="mt-5 border-l-2 border-[#22d3ee]/50 pl-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
          Example reframing
        </p>
        <p className="mt-2 text-sm text-zinc-400">{technique.example}</p>
      </div>
    </section>
  );
}
