"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getProgress } from "@/lib/progress";

export function Navbar() {
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setStreak(getProgress().dailyStreak);
  }, []);

  return (
    <header className="flex items-start justify-between gap-6 border-b border-zinc-900/80 px-6 py-5">
      <div>
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-white"
        >
          Nonlinear Founder
        </Link>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
          Issue N°004 · Ref. NF-MVP-042026-R01
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-4">
        <div className="text-right">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Streak
          </p>
          <p className="text-2xl font-black leading-none text-[#ff3b30]">
            {streak}
          </p>
        </div>
        <Link
          href="/dashboard"
          className="border border-zinc-700 px-3 py-2 font-mono text-xs uppercase tracking-wider text-zinc-300 hover:border-[#ff3b30]/70 hover:text-white"
        >
          Dashboard
        </Link>
      </div>
    </header>
  );
}
