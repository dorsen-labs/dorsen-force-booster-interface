"use client";

import { IncomeLedger } from "@/components/booster/IncomeHistory";
import { PageHeading, SectionHeader } from "@/components/ui/PageHeading";
import { INCOME, OVERVIEW } from "@/lib/mock-data";
import type { IncomeTransaction, IncomeType } from "@/lib/types";
import { cn, formatMoney } from "@/lib/utils";
import { BarChart3, Clock3, Coins, TrendingUp, Users } from "lucide-react";
import { useMemo } from "react";

const TYPE_COLORS: Record<IncomeType, string> = {
  "Cycle Reward": "bg-cyan-400",
  "Direct Booster": "bg-[#00d5a0]",
  "Recycle Bonus": "bg-purple-600",
  "Team Override": "bg-blue-500",
};

const MONTHS = [
  { month: "Jul", value: 2640 },
  { month: "Aug", value: 3180 },
  { month: "Sep", value: 2940 },
  { month: "Oct", value: 3860 },
  { month: "Nov", value: 4320 },
  { month: "Dec", value: 4860 },
];

export function HistoryView({ onOpenTransaction }: { onOpenTransaction: (transaction: IncomeTransaction) => void }) {
  const mix = useMemo(() => {
    const totals = INCOME.reduce<Record<string, number>>((acc, transaction) => {
      acc[transaction.type] = (acc[transaction.type] ?? 0) + transaction.amount;
      return acc;
    }, {});
    const total = Object.values(totals).reduce((sum, value) => sum + value, 0);
    return { totals, total };
  }, []);

  const monthIncome = INCOME.filter((transaction) => transaction.date.startsWith("2026-12")).reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );
  const pending = INCOME.filter((transaction) => transaction.status === "pending").reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );

  const stats = [
    { label: "Total booster income", value: formatMoney(OVERVIEW.totalIncome), icon: Coins, color: "text-cyan-400", note: "lifetime" },
    { label: "This month", value: formatMoney(monthIncome), icon: TrendingUp, color: "text-[#00d5a0]", note: "December cycle" },
    { label: "Pending rewards", value: formatMoney(pending || OVERVIEW.pendingIncome), icon: Clock3, color: "text-[#c4a7ff]", note: "awaiting confirmation" },
    { label: "Transactions", value: INCOME.length.toString(), icon: BarChart3, color: "text-[#7fb6ff]", note: "demo ledger" },
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeading
        eyebrow="Earnings ledger"
        title={
          <>
            Income <span className="text-cyan-gradient">History</span>
          </>
        }
        description="Every cycle reward, direct booster, recycle bonus and team override — searchable and filterable in one ledger."
        actions={
          <span className="flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-cyan-400">
            <span className="h-1 w-1 rounded-full bg-cyan-400" />
            UI demo data
          </span>
        }
      />

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const borders = [
            "linear-gradient(135deg,#00d5f5,#287bff)",
            "linear-gradient(135deg,#00d5a0,#00d5f5)",
            "linear-gradient(135deg,#7b19d8,#b794ff)",
            "linear-gradient(135deg,#287bff,#7b19d8)",
          ];
          return (
            <div key={stat.label} className="rounded-2xl p-px" style={{ backgroundImage: borders[index] }}>
              <div className="h-full rounded-[15px] bg-black p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/40">
                    {stat.label}
                  </p>
                  <Icon className={`h-4 w-4 shrink-0 ${stat.color}`} />
                </div>
                <p className="mt-2 font-display text-[24px] font-bold leading-none text-white tabular sm:text-[28px]">{stat.value}</p>
                <p className="mt-1.5 text-[11px] text-white/30">{stat.note}</p>
              </div>
            </div>
          );
        })}
      </div>

      <section className="rounded-[28px] border border-[#311745] bg-black p-5 sm:p-6">
        <SectionHeader
          title="Income analytics"
          subtitle="Recent ledger mix and six-month trend"
          action={
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white/45">
              <Users className="h-3 w-3" />
              All positions
            </span>
          }
        />

        <div className="mt-5 grid grid-cols-1 gap-7 xl:grid-cols-2">
          <div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/35">Last 14 transactions</p>
                <p className="font-display mt-1 text-[26px] font-bold leading-none text-white tabular">{formatMoney(mix.total)}</p>
              </div>
              <span className="text-[11px] text-white/30">100%</span>
            </div>
            <div className="mt-3 flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-white/10">
              {(Object.keys(mix.totals) as IncomeType[]).map((type) => {
                const width = (mix.totals[type] / mix.total) * 100;
                return (
                  <span
                    key={type}
                    className={cn("h-full", TYPE_COLORS[type])}
                    style={{ width: `${width}%` }}
                    title={`${type}: ${formatMoney(mix.totals[type])}`}
                  />
                );
              })}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {(Object.keys(mix.totals) as IncomeType[]).map((type) => {
                const percent = Math.round((mix.totals[type] / mix.total) * 100);
                return (
                  <div key={type} className="flex items-center gap-2">
                    <span className={cn("h-2 w-2 shrink-0 rounded-full", TYPE_COLORS[type])} />
                    <div className="min-w-0">
                      <p className="truncate text-[12px] text-white/45">{type}</p>
                      <p className="text-[13px] font-medium text-white tabular">
                        {formatMoney(mix.totals[type])}
                        <span className="ml-1.5 text-[10px] text-white/30">{percent}%</span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/35">Monthly income</p>
                <p className="font-display mt-1 text-[26px] font-bold leading-none text-white tabular">
                  {formatMoney(4860)}
                  <span className="ml-2 text-[12px] font-medium text-[#00d5a0]">+{OVERVIEW.monthChange}%</span>
                </p>
              </div>
              <span className="rounded-full border border-[#00d5a0]/35 bg-[#00d5a0]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#00d5a0]">
                Growing
              </span>
            </div>
            <div className="mt-4 flex h-[112px] items-end gap-2">
              {MONTHS.map((month, index) => {
                const height = (month.value / 5000) * 100;
                const isCurrent = index === MONTHS.length - 1;
                return (
                  <div key={month.month} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                    <span className="text-[9px] text-white/35 opacity-0 transition group-hover:opacity-100">
                      ${(month.value / 1000).toFixed(1)}k
                    </span>
                    <div
                      className={cn(
                        "w-full rounded-t-md transition-all duration-300",
                        isCurrent
                          ? "bg-gradient-to-t from-purple-700/40 via-blue-500/70 to-cyan-400"
                          : "bg-gradient-to-t from-cyan-400/10 via-cyan-400/25 to-cyan-400/55 group-hover:to-cyan-400/80",
                      )}
                      style={{ height: `${height}%` }}
                    />
                    <span className={cn("text-[10px]", isCurrent ? "text-cyan-400" : "text-white/30")}>
                      {month.month}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <IncomeLedger onSelect={onOpenTransaction} />

      <div className="flex flex-col gap-2.5 rounded-full border border-[#311745] bg-black px-5 py-3 sm:flex-row sm:items-center">
        <p className="text-[11px] leading-relaxed text-white/35">
          Filters, search, date range and pagination work locally against the isolated mock-data
          layer. Connect the Booster Income ledger API to replace these records.
        </p>
        <span className="shrink-0 rounded-full border border-purple-600/40 bg-purple-700/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#c4a7ff] sm:ml-auto">
          Not financial data
        </span>
      </div>
    </div>
  );
}
