"use client";

import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Clock3,
  GitFork,
  Layers,
  Play,
  RefreshCw,
  ShieldCheck,
  Unlink,
} from "lucide-react";
import { motion } from "framer-motion";

const FEATURES = [
  { label: "No upline dependency", icon: Unlink },
  { label: "No cross-line", icon: GitFork },
  { label: "Single-tree structure", icon: Layers },
  { label: "Automatic recycle", icon: RefreshCw },
];

export function RecycleEngineCard({
  filled = 5,
  total = 7,
  recycling = false,
  onPreview,
  onViewNetwork,
}: {
  filled?: number;
  total?: number;
  recycling?: boolean;
  onPreview?: () => void;
  onViewNetwork?: () => void;
}) {
  const percent = Math.round((filled / total) * 100);
  const joining = filled < total ? 1 : 0;
  const open = Math.max(0, total - filled - joining);
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const dash = (percent / 100) * circumference;

  return (
    <section className="relative overflow-hidden rounded-3xl border border-[#4b1e78] bg-black p-5 shadow-[0_0_40px_-16px_rgba(123,25,216,0.35)]">
      <div
        className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(0,213,245,0.1), transparent 68%)" }}
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
            Cycle engine
          </p>
          <h2 className="mt-1 text-xl font-bold text-white">Recycle progress</h2>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-[#00d5a0]/35 bg-[#00d5a0]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#00d5a0]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00d5a0] opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00d5a0]" />
          </span>
          Auto on
        </span>
      </div>

      <div className="relative mt-4 flex items-center gap-4">
        <div className="relative h-[116px] w-[116px] shrink-0">
          <svg viewBox="0 0 124 124" className="h-full w-full -rotate-90" aria-hidden>
            <defs>
              <linearGradient id="gauge-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00d5f5" />
                <stop offset="60%" stopColor="#287bff" />
                <stop offset="100%" stopColor="#7b19d8" />
              </linearGradient>
              <filter id="gauge-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <circle cx="62" cy="62" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
            <motion.circle
              cx="62"
              cy="62"
              r={radius}
              fill="none"
              stroke="url(#gauge-gradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${circumference}`}
              filter="url(#gauge-glow)"
              initial={{ strokeDasharray: `0 ${circumference}` }}
              animate={{ strokeDasharray: `${dash} ${circumference}` }}
              transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
            />
            <circle
              cx="62"
              cy="62"
              r={radius - 12}
              fill="none"
              stroke="rgba(0,213,245,0.12)"
              strokeWidth="1"
              strokeDasharray="2 5"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="font-display text-2xl font-bold leading-none text-white tabular">
              {filled}
              <span className="text-sm font-medium text-white/35">/{total}</span>
            </p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white/35">
              IDs filled
            </p>
            <p className="mt-1 text-[13px] font-bold text-cyan-400">{percent}%</p>
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="flex items-center gap-1.5 text-white/40">
              <Clock3 className="h-3 w-3" /> Next recycle
            </span>
            <span className="font-medium text-white">2d 14h</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="text-white/40">Cycle</span>
            <span className="font-mono text-[12px] text-cyan-400">04</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="text-white/40">Est. reward</span>
            <span className="font-bold text-[#00d5a0]">$1,240.00</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="text-white/40">Rules</span>
            <span className="flex items-center gap-1 text-[#00d5a0]">
              <ShieldCheck className="h-3 w-3" /> Locked
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.12em] text-white/35">
          <span>Position slots</span>
          <span>{filled} confirmed · {joining} joining · {open} open</span>
        </div>
        <div className="mt-2 flex gap-1.5">
          {Array.from({ length: total }).map((_, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scaleX: 0.4 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className={cn(
                "h-2 flex-1 rounded-full",
                index < filled
                  ? index < 2
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500"
                    : "bg-gradient-to-r from-blue-500 to-purple-600"
                  : "bg-white/[0.08]",
                index === filled && "border border-dashed border-cyan-400/50 bg-cyan-400/10",
              )}
            />
          ))}
        </div>
        <p className="mt-2 text-[12px] text-white/40">
          {filled >= total
            ? "Tree complete · auto recycle armed"
            : open > 0
              ? `1 member joining · ${open} open ${open === 1 ? "slot" : "slots"} in this cycle`
              : "Final slot joining · recycle armed"}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-1.5 min-[420px]:grid-cols-2">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.label}
              className="flex items-center gap-1.5 text-[12px] leading-tight text-white/45"
            >
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-cyan-400/20 bg-cyan-400/[0.06] text-cyan-400/80">
                <Icon className="h-2.5 w-2.5" />
              </span>
              {feature.label}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={onPreview}
          disabled={recycling}
          className="btn btn-outline h-9 flex-1 px-3 text-[13px]"
        >
          {recycling ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
          {recycling ? "Recycling…" : "Preview recycle"}
        </button>
        <button
          type="button"
          onClick={onViewNetwork}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-cyan-400/50 hover:text-white"
          aria-label="View network"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
