import type { Critique } from "@/types";

const LABELS: { key: keyof Critique["scores"]; label: string }[] = [
  { key: "divergence", label: "Divergence" },
  { key: "originality", label: "Originality" },
  { key: "feasibility", label: "Feasibility" },
  { key: "depth", label: "Depth" },
  { key: "marketInsight", label: "Market insight" },
  { key: "distributionThinking", label: "Distribution" },
];

export function DimensionCompare({
  first,
  second,
}: {
  first: Critique;
  second: Critique;
}) {
  return (
    <div className="overflow-x-auto border border-zinc-800">
      <table className="min-w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-800 bg-zinc-950/80 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            <th className="px-4 py-3">Dimension</th>
            <th className="px-4 py-3">Attempt 1</th>
            <th className="px-4 py-3">Attempt 2</th>
            <th className="px-4 py-3">Δ</th>
          </tr>
        </thead>
        <tbody>
          {LABELS.map(({ key, label }) => {
            const a = first.scores[key];
            const b = second.scores[key];
            const d = b - a;
            return (
              <tr key={key} className="border-b border-zinc-900">
                <td className="px-4 py-3 text-zinc-300">{label}</td>
                <td className="px-4 py-3 font-semibold text-zinc-100">{a}</td>
                <td className="px-4 py-3 font-semibold text-[#ff9a93]">{b}</td>
                <td
                  className={`px-4 py-3 font-mono text-xs ${
                    d > 0 ? "text-emerald-400" : d < 0 ? "text-rose-400" : "text-zinc-500"
                  }`}
                >
                  {d > 0 ? "+" : ""}
                  {d}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
