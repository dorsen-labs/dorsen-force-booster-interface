"use client";

import { PageHeading, SectionHeader } from "@/components/ui/PageHeading";
import { formatTimestamp, formatUsdt } from "@/config/contracts";
import type { TxHistoryData } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Coins, History, Layers3, Percent } from "lucide-react";
import { useMemo, useState } from "react";

export function LiveHistoryView({
  txHistory,
  userAddress,
}: {
  txHistory: TxHistoryData[];
  userAddress?: string;
}) {
  const [filter, setFilter] = useState<"all" | "cycle" | "referral">("all");

  const filtered = useMemo(() => {
    return txHistory.filter((item) => {
      const isCycle = item.incomeType.toUpperCase().includes("CYCLE");
      if (filter === "cycle") return isCycle;
      if (filter === "referral") return !isCycle;
      return true;
    });
  }, [txHistory, filter]);

  const totals = useMemo(() => {
    return txHistory.reduce(
      (acc, item) => {
        const isCycle = item.incomeType.toUpperCase().includes("CYCLE");
        acc.gross += item.amount;
        acc.fees += item.fee;
        if (isCycle) acc.cycle += item.amount;
        else acc.referral += item.amount;
        return acc;
      },
      { gross: 0n, fees: 0n, cycle: 0n, referral: 0n },
    );
  }, [txHistory]);

  return (
    <div className="space-y-5">
      <PageHeading
        eyebrow="On-chain claim ledger"
        title={
          <>
            Income <span className="text-cyan-gradient">History</span>
          </>
        }
        description="Every cycle reward claim and referral reward claim recorded directly inside DorsenForceBooster."
      />

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Claimed (Gross)", value: `${formatUsdt(totals.gross)} USDT`, icon: Coins, color: "text-cyan-400" },
          { label: "Cycle Rewards", value: `${formatUsdt(totals.cycle)} USDT`, icon: Layers3, color: "text-[#00d5a0]" },
          { label: "Referral Rewards", value: `${formatUsdt(totals.referral)} USDT`, icon: History, color: "text-[#c4a7ff]" },
          { label: "Treasury Fees Paid", value: `${formatUsdt(totals.fees)} USDT`, icon: Percent, color: "text-[#7fb6ff]" },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="flex items-center justify-between rounded-[22px] border border-[#311745] bg-black p-4"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
                  {kpi.label}
                </p>
                <p className="mt-1.5 font-display text-xl font-bold text-white tabular">
                  {kpi.value}
                </p>
              </div>
              <span className={cn("flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]", kpi.color)}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
          );
        })}
      </div>

      <section className="rounded-[28px] border border-[#311745] bg-black p-5 sm:p-6">
        <SectionHeader
          title="Transaction history"
          subtitle={`${filtered.length} on-chain claim record${filtered.length === 1 ? "" : "s"}`}
          action={
            <div className="flex gap-1.5">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "cycle", label: "Cycle" },
                  { id: "referral", label: "Referral" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-bold transition",
                    filter === tab.id
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                      : "border-white/10 bg-white/[0.02] text-white/50 hover:text-white",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          }
        />

        {!userAddress ? (
          <p className="mt-4 rounded-2xl border border-dashed border-white/15 py-8 text-center text-sm text-white/40">
            Connect your wallet to load your claim history.
          </p>
        ) : filtered.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-white/15 py-8 text-center text-sm text-white/40">
            No claims recorded yet. Completed cycle and referral claims appear here automatically.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[13px]">
              <thead className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
                <tr>
                  <th className="py-2.5 pr-3">#</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Slot / Level</th>
                  <th className="py-2.5 px-3">Gross Amount</th>
                  <th className="py-2.5 px-3">Treasury Fee</th>
                  <th className="py-2.5 pl-3 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((tx) => {
                  const isCycle = tx.incomeType.toUpperCase().includes("CYCLE");
                  return (
                    <tr key={tx.index} className="hover:bg-white/[0.02]">
                      <td className="py-3 pr-3 font-mono text-white/45">#{tx.index + 1}</td>
                      <td className="py-3 px-3">
                        <span className={cn("badge", isCycle ? "badge-cyan" : "badge-violet")}>
                          {tx.incomeType}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-white/80">
                        {isCycle
                          ? `Slot #${tx.slotId.toString()} · Cycle ${tx.cycle.toString()}`
                          : `Level ${tx.level}`}
                      </td>
                      <td className="py-3 px-3 font-bold text-[#00d5a0] tabular">
                        +{formatUsdt(tx.amount)} USDT
                      </td>
                      <td className="py-3 px-3 text-white/60 tabular">
                        {formatUsdt(tx.fee)} USDT
                      </td>
                      <td className="py-3 pl-3 text-right text-white/45">
                        {formatTimestamp(tx.time)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
