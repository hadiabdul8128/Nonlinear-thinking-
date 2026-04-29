"use client";

/** Neon brutalist centerpiece — CSS 3D cube without WebGL */
export function HeroCube() {
  return (
    <div className="nf-cube-wrap nf-float relative mx-auto h-[min(52vw,380px)] w-[min(52vw,380px)] max-w-full">
      <div
        className="nf-cube absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2"
        style={{ transformStyle: "preserve-3d" }}
      >
        {[
          { t: "translateZ(88px)", label: "Sector A", grad: "from-[#ff3b30]/30 via-black to-zinc-900 border-[#ff3b30]/40 text-[#ff9a93]" },
          { t: "rotateY(180deg) translateZ(88px)", label: "Sector B", grad: "from-cyan-400/25 via-black to-zinc-900 border-cyan-400/35 text-cyan-100" },
          { t: "rotateY(90deg) translateZ(88px)", label: "Sector C", grad: "from-fuchsia-500/25 via-black to-zinc-900 border-fuchsia-400/35 text-fuchsia-100" },
          { t: "rotateY(-90deg) translateZ(88px)", label: "Sector D", grad: "from-lime-300/20 via-black to-zinc-900 border-lime-300/35 text-lime-100" },
          { t: "rotateX(90deg) translateZ(88px)", label: "Top", grad: "from-white/15 via-black to-zinc-950 border-white/15 text-zinc-200" },
          { t: "rotateX(-90deg) translateZ(88px)", label: "Base", grad: "from-zinc-900 via-black to-black border-zinc-700 text-zinc-400" },
        ].map((face) => (
          <div
            key={face.label}
            className={`absolute flex h-44 w-44 items-center justify-center border bg-gradient-to-br ${face.grad} text-[10px] font-mono uppercase tracking-[0.35em] [backface-visibility:hidden]`}
            style={{ transform: face.t }}
          >
            {face.label}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,45,146,0.15),transparent_65%)] blur-2xl" />
    </div>
  );
}
