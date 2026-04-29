const ITEMS = [
  "Distribution-first iteration loops",
  "Constraint flips before feature creep",
  "Feasibility beats clever decks",
  "Opposite failure → inverted wedge",
  "10x dream · 0.1x ship cadence",
  "Missed adoption signals matter",
  "Analogies unlock category jumps",
  "Scarcity as creative forcing function",
];

export function VerticalTicker() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="relative hidden h-[420px] w-[220px] overflow-hidden border-l border-zinc-900 lg:block">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-black to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-black to-transparent" />
      <div className="nf-ticker space-y-6 px-4 py-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-zinc-600">
        {doubled.map((line, i) => (
          <p key={`${line}-${i}`} className="border border-transparent px-2 py-3 hover:border-[#ff3b30]/30 hover:text-zinc-300">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
