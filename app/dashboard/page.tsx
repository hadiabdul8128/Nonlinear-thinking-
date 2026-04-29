import Link from "next/link";
import { ProgressDashboard } from "@/components/ProgressDashboard";

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <div className="border-b border-zinc-900 px-6 py-5">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500 hover:text-[#ff9a93]"
        >
          ← Nonlinear Founder
        </Link>
      </div>
      <ProgressDashboard />
    </div>
  );
}
