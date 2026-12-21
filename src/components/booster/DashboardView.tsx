"use client";

import { OverviewCards } from "@/components/booster/OverviewCards";
import { PositionsTable } from "@/components/booster/PositionsTable";
import { QuickWithdrawCard } from "@/components/booster/QuickWithdrawCard";
import { RecentIncome } from "@/components/booster/IncomeHistory";
import { RecycleEngineCard } from "@/components/booster/RecycleEngineCard";
import { SevenIdTree } from "@/components/booster/SevenIdTree";
import { PageHeading } from "@/components/ui/PageHeading";
import { useToast } from "@/components/ui/Toast";
import { POSITIONS } from "@/lib/mock-data";
import type {
  BoosterPosition,
  IncomeTransaction,
  TreeNodeData,
  ViewKey,
} from "@/lib/types";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  RefreshCw,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function DashboardView({
  onNavigate,
  onOpenPosition,
  onOpenMember,
  onOpenTransaction,
  onHowItWorks,
}: {
  onNavigate: (view: ViewKey) => void;
  onOpenPosition: (position: BoosterPosition) => void;
  onOpenMember: (member: TreeNodeData, positionId: string) => void;
  onOpenTransaction: (transaction: IncomeTransaction) => void;
  onHowItWorks: () => void;
}) {
  const { notify } = useToast();
  const [recycling, setRecycling] = useState(false);
  const timer = useRef<number | null>(null);
  const tree = POSITIONS[0];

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
      notify("Cycle preview complete — this tree would renew as cycle 05.", "success");
    }, 2400);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeading
        eyebrow="Single-tree 7 ID recycle system"
        title={
          <>
            Booster <span className="text-cyan-gradient">Income</span>
          </>
        }
        description={
          <>
            Welcome back, Alex. Your single-tree is{" "}
            <span className="font-semibold text-cyan-400">71% through cycle 04</span>. Five IDs
            are active, one is joining, and the next auto-recycle is{" "}
            <span className="font-semibold text-white">2d 14h</span> away.
          </>
        }
        actions={
          <>
            <button
              type="button"
              onClick={onHowItWorks}
              className="btn btn-outline h-11 px-5 text-[15px]"
            >
              <BookOpen className="h-4 w-4" />
              How it works
            </button>
            <button
              type="button"
              onClick={() => onNavigate("withdrawals")}
              className="btn btn-primary h-11 px-5 text-[15px]"
            >
              Withdraw
              <ArrowDownToLine className="h-4 w-4" />
            </button>
          </>
        }
      />

      <OverviewCards onNavigate={onNavigate} />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <section className="relative overflow-hidden rounded-[28px] border border-cyan-500 bg-black/90 p-5 md:p-7 xl:col-span-8">
          <div
            className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(0,213,245,0.1), transparent 70%)" }}
            aria-hidden
          />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
                  Position network
                </p>
                <span className="flex items-center gap-1.5 rounded-full border border-[#00d5a0]/30 bg-[#00d5a0]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#00d5a0]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00d5a0] opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00d5a0]" />
                  </span>
                  Live tree
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold leading-none text-white sm:text-3xl md:text-4xl">
                Your 7-ID <span className="text-cyan-gradient">Single Tree</span>
              </h2>
              <p className="mt-2 text-[13px] text-white/50">
                <span className="font-mono text-cyan-400">{tree.id}</span> · Cycle{" "}
                {String(tree.cycle).padStart(2, "0")} · {tree.filled} of {tree.members} IDs filled
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={previewRecycle}
                disabled={recycling}
                className="btn btn-outline h-9 px-4 text-[13px]"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${recycling ? "animate-spin" : ""}`} />
                <span className="hidden sm:inline">{recycling ? "Recycling…" : "Preview recycle"}</span>
                <span className="sm:hidden">Recycle</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("network")}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white/60 transition hover:border-cyan-400/60 hover:text-white"
                aria-label="Open full network"
              >
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <SevenIdTree
            nodes={tree.slots}
            onSelect={(node) => onOpenMember(node, tree.id)}
            recycling={recycling}
            className="mt-4"
          />

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {[
              { level: 1, label: "Top ID", tone: "text-cyan-400", total: 1 },
              { level: 2, label: "Two IDs", tone: "text-[#7fb6ff]", total: 2 },
              { level: 3, label: "Four IDs", tone: "text-[#c4a7ff]", total: 4 },
            ].map((item) => {
              const active = tree.slots.filter(
                (node) => node.level === item.level && node.status === "active",
              ).length;
              return (
                <div
                  key={item.level}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.02] px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/35">
                      Level {item.level}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-white/30">{item.label}</p>
                  </div>
                  <p className={cn("font-display text-lg font-bold leading-none tabular", item.tone)}>
                    {active}
                    <span className="text-white/25">/{item.total}</span>
                  </p>
                </div>
              );
            })}
          </div>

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
                Open slot
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("network")}
              className="group flex items-center gap-1.5 text-[13px] font-medium text-cyan-400 transition hover:text-white"
            >
              Explore the full network
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </button>
          </div>
        </section>

        <div className="space-y-5 xl:col-span-4">
          <RecycleEngineCard
            filled={tree.filled}
            total={tree.members}
            recycling={recycling}
            onPreview={previewRecycle}
            onViewNetwork={() => onNavigate("network")}
          />
          <QuickWithdrawCard onWithdraw={() => onNavigate("withdrawals")} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <PositionsTable
            compact
            onViewDetails={onOpenPosition}
            onViewAll={() => onNavigate("positions")}
          />
        </div>
        <div className="xl:col-span-4">
          <RecentIncome onSelect={onOpenTransaction} />
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-3xl border border-[#311745] bg-black px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-400">
            <RefreshCw className="h-4 w-4" />
          </span>
          <p className="text-[13px] leading-snug text-white/55">
            When a position fills, it automatically recycles according to the Single-Tree 7 ID
            Recycle System.
          </p>
        </div>
        <button
          type="button"
          onClick={onHowItWorks}
          className="btn btn-ghost ml-auto h-9 shrink-0 px-3 text-[12px] text-cyan-400"
        >
          Read the system rules
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
