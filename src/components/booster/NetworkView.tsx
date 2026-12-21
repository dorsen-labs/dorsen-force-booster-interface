"use client";

import { RecycleEngineCard } from "@/components/booster/RecycleEngineCard";
import { SevenIdTree } from "@/components/booster/SevenIdTree";
import { PageHeading, SectionHeader } from "@/components/ui/PageHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useToast } from "@/components/ui/Toast";
import { POSITIONS, RECYCLE_EVENTS } from "@/lib/mock-data";
import type { BoosterPosition, TreeNodeData } from "@/lib/types";
import { cn, formatDate, formatMoney } from "@/lib/utils";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  GitFork,
  Layers,
  RefreshCw,
  Unlink,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const FEATURES = [
  {
    icon: Unlink,
    title: "No upline dependency",
    description: "Positions fill and recycle on their own. No one above you can block a cycle.",
    tone: "border-cyan-400/30 bg-cyan-400/[0.06] text-cyan-400",
  },
  {
    icon: GitFork,
    title: "No cross-line",
    description: "IDs stay inside one clean tree. There is no sideways spill between lines.",
    tone: "border-blue-500/30 bg-blue-500/[0.06] text-[#7fb6ff]",
  },
  {
    icon: Layers,
    title: "Single-tree structure",
    description: "One top ID, two second-level IDs and four third-level IDs. Exactly seven.",
    tone: "border-purple-600/40 bg-purple-700/[0.1] text-[#c4a7ff]",
  },
  {
    icon: RefreshCw,
    title: "Automatic recycle flow",
    description: "At 7/7 the tree closes, income is credited and a fresh cycle begins.",
    tone: "border-[#00d5a0]/30 bg-[#00d5a0]/[0.06] text-[#00d5a0]",
  },
];

const FLOW = [
  { title: "Position fills", text: "All 7 slots confirmed" },
  { title: "Cycle completes", text: "Rewards credited" },
  { title: "Auto recycle", text: "Fresh tree created" },
  { title: "Cycle continues", text: "Income keeps flowing" },
];

export function NetworkView({
  onOpenPosition,
  onOpenMember,
  onHowItWorks,
  onBack,
}: {
  onOpenPosition: (position: BoosterPosition) => void;
  onOpenMember: (member: TreeNodeData, positionId: string) => void;
  onHowItWorks: () => void;
  onBack: () => void;
}) {
  const { notify } = useToast();
  const [selectedId, setSelectedId] = useState(POSITIONS[0].id);
  const [recycling, setRecycling] = useState(false);
  const timer = useRef<number | null>(null);
  const selected = POSITIONS.find((position) => position.id === selectedId) ?? POSITIONS[0];

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const previewRecycle = () => {
    if (recycling) return;
    setRecycling(true);
    timer.current = window.setTimeout(() => {
      setRecycling(false);
      notify(`${selected.id} would recycle into a fresh 7-ID cycle. Preview complete.`, "success");
    }, 2400);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeading
        eyebrow="System architecture"
        title={
          <>
            Single-Tree <span className="text-cyan-gradient">7 ID</span> Recycle System
          </>
        }
        description="One closed tree with three levels. When all seven IDs are filled, the cycle completes and automatically renews — without upline dependency or cross-line spill."
        actions={
          <>
            <button type="button" onClick={onHowItWorks} className="btn btn-outline h-11 px-5 text-[15px]">
              <BookOpen className="h-4 w-4" />
              How it works
            </button>
            <button type="button" onClick={() => onOpenPosition(selected)} className="btn btn-primary h-11 px-5 text-[15px]">
              Position details
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </>
        }
      />

      <div className="flex flex-col gap-3 rounded-full border border-[#311745] bg-black px-5 py-3.5 sm:flex-row sm:items-center">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-400/25 bg-cyan-400/[0.07] text-cyan-400">
          <RefreshCw className="h-4 w-4" />
        </span>
        <p className="text-[13px] leading-relaxed text-white/50">
          “When a position fills, it automatically recycles according to the Single-Tree 7 ID
          Recycle System.”
        </p>
        <span className="shrink-0 rounded-full border border-[#00d5a0]/35 bg-[#00d5a0]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#00d5a0] sm:ml-auto">
          Rules locked
        </span>
        <button
          type="button"
          onClick={onBack}
          className="btn btn-ghost h-9 shrink-0 px-3 text-[12px] text-cyan-400"
        >
          Back to overview
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <section className="relative overflow-hidden rounded-[28px] border border-cyan-500 bg-black/90 p-5 md:p-7 xl:col-span-8">
          <div
            className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(123,25,216,0.1), transparent 70%)" }}
            aria-hidden
          />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
                  Tree explorer
                </p>
                <span className="flex items-center gap-1.5 rounded-full border border-[#00d5a0]/30 bg-[#00d5a0]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#00d5a0]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0]" />
                  Live
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold leading-none text-white sm:text-3xl md:text-4xl">
                Position <span className="text-cyan-gradient">Network</span>
              </h2>
              <div className="relative mt-3 flex flex-wrap items-center gap-3">
                <div className="relative">
                  <select
                    value={selected.id}
                    onChange={(event) => setSelectedId(event.target.value)}
                    aria-label="Select booster position"
                    className="h-10 appearance-none rounded-full border border-white/10 bg-black pl-4 pr-9 font-mono text-[12px] text-white focus:border-cyan-400/60 focus:outline-none"
                  >
                    {POSITIONS.map((position) => (
                      <option key={position.id} value={position.id}>
                        {position.id} · L{position.level} · {position.filled}/7
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/35" />
                </div>
                <span className="text-[12px] text-white/35">
                  Cycle {String(selected.cycle).padStart(2, "0")} · {formatMoney(selected.income)} earned
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={previewRecycle}
              disabled={recycling}
              className="btn btn-outline h-9 px-4 text-[13px]"
            >
              <RefreshCw className={cn("h-3.5 w-3.5", recycling && "animate-spin")} />
              {recycling ? "Recycling…" : "Preview recycle"}
            </button>
          </div>

          <SevenIdTree
            key={selected.id}
            nodes={selected.slots}
            onSelect={(node) => onOpenMember(node, selected.id)}
            recycling={recycling}
            className="mt-4"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.1em] text-white/40">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0]" />
                Active
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                Filling
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                Open
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpenPosition(selected)}
              className="flex items-center gap-1.5 text-[13px] font-medium text-cyan-400 hover:text-white"
            >
              Inspect this position
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        <div className="space-y-5 xl:col-span-4">
          <RecycleEngineCard
            filled={selected.filled}
            total={selected.members}
            recycling={recycling}
            onPreview={previewRecycle}
            onViewNetwork={onBack}
          />

          <section className="rounded-3xl border border-[#311745] bg-black p-5">
            <SectionHeader title="Recycle flow" subtitle="What happens at 7/7" />
            <div className="mt-4 space-y-0">
              {FLOW.map((step, index) => (
                <div key={step.title} className="relative flex gap-3 pb-4 last:pb-0">
                  {index < FLOW.length - 1 && (
                    <span className="absolute bottom-0 left-[11px] top-5 w-px bg-gradient-to-b from-cyan-400/30 to-white/5" aria-hidden />
                  )}
                  <span className="relative flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-full border border-cyan-400/25 bg-cyan-400/[0.06] text-[10px] font-bold text-cyan-400">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-white">{step.title}</p>
                    <p className="mt-0.5 text-[11px] text-white/35">{step.text}</p>
                  </div>
                  {index === FLOW.length - 1 && <RefreshCw className="ml-auto h-3 w-3 text-purple-400/70" />}
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-2xl border border-[#00d5a0]/20 bg-[#00d5a0]/[0.04] px-3.5 py-2.5 text-[11px] text-[#a6f5e0]/75">
              {selected.filled}/7 slots filled · auto recycle armed
            </div>
          </section>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className="rounded-3xl border border-[#311745] bg-black p-4">
              <span className={cn("flex h-9 w-9 items-center justify-center rounded-full border", feature.tone)}>
                <Icon className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-[15px] font-semibold text-white">{feature.title}</h3>
              <p className="mt-1 text-[12px] leading-relaxed text-white/35">{feature.description}</p>
            </div>
          );
        })}
      </div>

      <section className="rounded-[28px] border border-[#311745] bg-black p-5 sm:p-6">
        <SectionHeader
          title="Cycle history"
          subtitle="Every completed and current cycle for this tree"
          action={
            <span className="flex items-center gap-1.5 rounded-full border border-purple-600/45 bg-purple-700/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#c4a7ff]">
              <RefreshCw className="h-3 w-3" />
              {RECYCLE_EVENTS.filter((event) => event.status === "completed").length} completed
            </span>
          }
        />
        <div className="mt-4 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4">
          {RECYCLE_EVENTS.map((event) => (
            <div
              key={event.cycle}
              className={cn(
                "rounded-2xl border p-4",
                event.status === "current"
                  ? "border-cyan-500/60 bg-cyan-950/20"
                  : "border-white/10 bg-black",
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-bold text-white">
                  Cycle {String(event.cycle).padStart(2, "0")}
                </span>
                <StatusBadge
                  status={event.status === "current" ? "processing" : "completed"}
                  label={event.status === "current" ? "Current" : "Complete"}
                />
              </div>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-white/30">Reward</p>
                  <p className="text-[17px] font-bold text-[#00d5a0] tabular">{formatMoney(event.reward)}</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-white/30">IDs</p>
                  <p className="text-[13px] font-medium text-white">{event.ids}/7</p>
                </div>
              </div>
              <p className="mt-2.5 border-t border-white/10 pt-2 text-[11px] text-white/30">
                {formatDate(event.date)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
