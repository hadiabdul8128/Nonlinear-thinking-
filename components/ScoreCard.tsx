export function ScoreCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: number;
  hint?: string;
}) {
  return (
    <div className="border border-zinc-800 bg-black/50 px-4 py-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
        {label}
      </p>
      <div className="mt-2 flex items-end justify-between gap-2">
        <p className="text-3xl font-black text-white">
          {value}
        </p>
        <span className="text-[10px] text-zinc-600">/10</span>
      </div>
      {hint ? (
        <p className="mt-2 text-[11px] leading-snug text-zinc-500">{hint}</p>
      ) : null}
    </div>
  );
}
