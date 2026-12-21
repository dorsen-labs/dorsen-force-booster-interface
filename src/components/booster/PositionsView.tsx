"use client";

import { PositionsTable } from "@/components/booster/PositionsTable";
import { PageHeading } from "@/components/ui/PageHeading";
import { POSITIONS, OVERVIEW } from "@/lib/mock-data";
import type { BoosterPosition } from "@/lib/types";
import { formatMoney } from "@/lib/utils";
import { ArrowUpRight, BookOpen, Layers3, RefreshCw, Wallet } from "lucide-react";

export function PositionsView({
  onOpenPosition,
  onHowItWorks,
}: {
  onOpenPosition: (position: BoosterPosition) => void;
  onHowItWorks: () => void;
}) {
  const idsPlaced = POSITIONS.reduce((sum, position) => sum + position.filled, 0);

  const stats = [
    { label: "Total positions", value: POSITIONS.length.toString(), note: "3 levels", icon: Layers3, color: "text-cyan-400", border: "linear-gradient(135deg,#00d5f5,#287bff)" },
    { label: "Active boosters", value: OVERVIEW.activeIds.toString(), note: "compounding now", icon: RefreshCw, color: "text-[#00d5a0]", border: "linear-gradient(135deg,#00d5a0,#00d5f5)" },
    { label: "IDs placed", value: idsPlaced.toString(), note: "across all trees", icon: Layers3, color: "text-[#c4a7ff]", border: "linear-gradient(135deg,#7b19d8,#b794ff)" },
    { label: "Lifetime income", value: formatMoney(OVERVIEW.totalIncome), note: "booster only", icon: Wallet, color: "text-[#7fb6ff]", border: "linear-gradient(135deg,#287bff,#7b19d8)" },
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeading
        eyebrow="Position management"
        title={
          <>
            My Booster <span className="text-cyan-gradient">Positions</span>
          </>
        }
        description="Every tree you own, its filled slots, income earned and recycle state. Positions renew automatically at 7/7."
        actions={
          <>
            <button type="button" onClick={onHowItWorks} className="btn btn-outline h-11 px-5 text-[15px]">
              <BookOpen className="h-4 w-4" />
              How it works
            </button>
            <button
              type="button"
              onClick={() => onOpenPosition(POSITIONS[0])}
              className="btn btn-primary h-11 px-5 text-[15px]"
            >
              Open latest position
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-2xl p-px" style={{ backgroundImage: stat.border }}>
              <div className="h-full rounded-[15px] bg-black p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/40">
                    {stat.label}
                  </p>
                  <Icon className={`h-4 w-4 shrink-0 ${stat.color}`} />
                </div>
                <p className="mt-2 font-display text-[24px] font-bold leading-none text-white tabular sm:text-[28px]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[11px] text-white/30">{stat.note}</p>
              </div>
            </div>
          );
        })}
      </div>

      <PositionsTable onViewDetails={onOpenPosition} />

      <div className="flex flex-col gap-3 rounded-full border border-[#311745] bg-black px-5 py-4 sm:flex-row sm:items-center">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-purple-600/40 bg-purple-700/15 text-[#c4a7ff]">
          <RefreshCw className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[13px] font-medium text-white">Automatic recycle at 7/7</p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-white/35">
            Completed trees are archived and renewed. Slot ownership and income history remain
            available in every position.
          </p>
        </div>
        <button
          type="button"
          onClick={onHowItWorks}
          className="btn btn-ghost ml-auto h-9 shrink-0 px-3 text-[12px] text-cyan-400"
        >
          System rules
          <ArrowUpRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
