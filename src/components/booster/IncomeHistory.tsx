"use client";

import { CopyButton } from "@/components/ui/CopyButton";
import { SectionHeader } from "@/components/ui/PageHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { INCOME } from "@/lib/mock-data";
import type { IncomeStatus, IncomeTransaction, IncomeType } from "@/lib/types";
import { cn, formatDateTime, formatMoney } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Coins,
  RefreshCw,
  Search,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

const TYPE_META: Record<
  IncomeType,
  { icon: typeof Coins; className: string; short: string }
> = {
  "Cycle Reward": { icon: RefreshCw, className: "bg-cyan-400/10 text-cyan-400 border-cyan-400/25", short: "Cycle" },
  "Direct Booster": { icon: UserPlus, className: "bg-[#00d5a0]/10 text-[#00d5a0] border-[#00d5a0]/25", short: "Direct" },
  "Recycle Bonus": { icon: Coins, className: "bg-purple-700/15 text-[#c4a7ff] border-purple-600/40", short: "Recycle" },
  "Team Override": { icon: Users, className: "bg-blue-500/10 text-[#7cc0ff] border-blue-500/25", short: "Team" },
};

const TYPES: IncomeType[] = ["Cycle Reward", "Direct Booster", "Recycle Bonus", "Team Override"];
const STATUSES: IncomeStatus[] = ["completed", "pending", "processing"];
const PAGE_SIZE = 6;

export function IncomeHistory({
  onSelect,
  compact = false,
}: {
  onSelect: (transaction: IncomeTransaction) => void;
  compact?: boolean;
}) {
  if (compact) return <RecentIncome onSelect={onSelect} />;

  return <IncomeLedger onSelect={onSelect} />;
}

export function RecentIncome({ onSelect }: { onSelect: (transaction: IncomeTransaction) => void }) {
  const recent = INCOME.slice(0, 5);
  return (
    <section className="flex h-full flex-col rounded-[28px] border border-[#311745] bg-black p-5 sm:p-6">
      <SectionHeader
        title="Income activity"
        subtitle="Latest cycle rewards and bonuses"
        action={
          <span className="flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-cyan-400">
            <span className="h-1 w-1 rounded-full bg-cyan-400" />
            Live
          </span>
        }
      />
      <div className="mt-2 flex-1 divide-y divide-white/10">
        {recent.map((transaction) => {
          const meta = TYPE_META[transaction.type];
          const Icon = meta.icon;
          return (
            <button
              key={transaction.id}
              type="button"
              onClick={() => onSelect(transaction)}
              className="group flex w-full items-center gap-3 py-3 text-left transition first:pt-2 last:pb-0"
            >
              <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full border", meta.className)}>
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium text-white group-hover:text-cyan-400">
                  {transaction.type}
                </span>
                <span className="mt-0.5 block truncate font-mono text-[10px] text-white/30">
                  {transaction.positionId} · {formatDateTime(transaction.date)}
                </span>
              </span>
              <span className="text-right">
                <span className="block text-[13px] font-semibold text-[#00d5a0] tabular">
                  +{formatMoney(transaction.amount)}
                </span>
                <span
                  className={cn(
                    "mt-0.5 block text-[9px] uppercase tracking-[0.1em]",
                    transaction.status === "completed" ? "text-white/30" : "text-cyan-400",
                  )}
                >
                  {transaction.status}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-3 rounded-full border border-white/10 bg-black px-3.5 py-2 text-center text-[11px] text-white/30">
        Last 5 of {INCOME.length} transactions · UI demo data
      </div>
    </section>
  );
}

export function IncomeLedger({ onSelect }: { onSelect: (transaction: IncomeTransaction) => void }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<IncomeType | "all">("all");
  const [status, setStatus] = useState<IncomeStatus | "all">("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return INCOME.filter((transaction) => {
      if (type !== "all" && transaction.type !== type) return false;
      if (status !== "all" && transaction.status !== status) return false;
      if (query.trim()) {
        const needle = query.trim().toLowerCase();
        const haystack = `${transaction.id} ${transaction.positionId} ${transaction.txHash} ${transaction.type}`.toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      const time = new Date(transaction.date).getTime();
      if (from) {
        const fromTime = new Date(`${from}T00:00:00`).getTime();
        if (time < fromTime) return false;
      }
      if (to) {
        const toTime = new Date(`${to}T23:59:59`).getTime();
        if (time > toTime) return false;
      }
      return true;
    });
  }, [query, type, status, from, to]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const rows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const reset = () => {
    setQuery("");
    setType("all");
    setStatus("all");
    setFrom("");
    setTo("");
    setPage(1);
  };

  const hasFilters = query || type !== "all" || status !== "all" || from || to;

  return (
    <section className="overflow-hidden rounded-[28px] border border-[#311745] bg-black p-5 sm:p-6">
      <SectionHeader
        title="Income History"
        subtitle="Every reward credited to your Booster tree"
        action={
          <span className="flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-cyan-400">
            <Coins className="h-3 w-3" />
            {filtered.length} records
          </span>
        }
      />

      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-[1fr_150px_150px_140px_140px_auto]">
        <div className="relative sm:col-span-2 xl:col-span-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/30" />
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search ID, position or transaction…"
            aria-label="Search income history"
            className="h-10 w-full rounded-full border border-white/10 bg-black pl-9 pr-3.5 text-[13px] text-white placeholder:text-white/25 focus:border-cyan-400/60 focus:outline-none"
          />
        </div>

        <select
          value={type}
          onChange={(event) => {
            setType(event.target.value as IncomeType | "all");
            setPage(1);
          }}
          aria-label="Filter by income type"
          className="h-10 rounded-full border border-white/10 bg-black px-3 text-[12px] text-white/60 focus:border-cyan-400/60 focus:outline-none"
        >
          <option value="all">All income types</option>
          {TYPES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value as IncomeStatus | "all");
            setPage(1);
          }}
          aria-label="Filter by status"
          className="h-10 rounded-full border border-white/10 bg-black px-3 text-[12px] text-white/60 focus:border-cyan-400/60 focus:outline-none"
        >
          <option value="all">All statuses</option>
          {STATUSES.map((item) => (
            <option key={item} value={item}>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={from}
          onChange={(event) => {
            setFrom(event.target.value);
            setPage(1);
          }}
          aria-label="From date"
          className="h-10 rounded-full border border-white/10 bg-black px-3 text-[12px] text-white/60 focus:border-cyan-400/60 focus:outline-none"
        />
        <input
          type="date"
          value={to}
          onChange={(event) => {
            setTo(event.target.value);
            setPage(1);
          }}
          aria-label="To date"
          className="h-10 rounded-full border border-white/10 bg-black px-3 text-[12px] text-white/60 focus:border-cyan-400/60 focus:outline-none"
        />

        {hasFilters && (
          <button
            type="button"
            onClick={reset}
            className="btn btn-ghost h-10 border border-white/10 px-3.5 text-[12px]"
          >
            <X className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>

      <div className="mt-4 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[840px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.12em] text-white/35">
              <th className="px-3 py-3 font-bold">Transaction ID</th>
              <th className="px-3 py-3 font-bold">Income Type</th>
              <th className="px-3 py-3 font-bold">Position ID</th>
              <th className="px-3 py-3 font-bold">Amount</th>
              <th className="px-3 py-3 font-bold">Date &amp; Time</th>
              <th className="px-3 py-3 font-bold">Status</th>
              <th className="px-3 py-3 text-right font-bold">Details</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((transaction) => {
              const meta = TYPE_META[transaction.type];
              const Icon = meta.icon;
              return (
                <tr
                  key={transaction.id}
                  className="group border-b border-white/10 transition hover:bg-white/[0.025] last:border-0"
                >
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[12px] text-white">{transaction.id}</span>
                      <CopyButton value={transaction.id} label="Transaction ID copied" />
                    </div>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className={cn("flex h-7 w-7 items-center justify-center rounded-full border", meta.className)}>
                        <Icon className="h-3 w-3" />
                      </span>
                      <span className="text-[13px] text-white/55">{transaction.type}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 font-mono text-[11px] text-cyan-400">{transaction.positionId}</td>
                  <td className="px-3 py-3.5 text-[13px] font-semibold text-[#00d5a0] tabular">
                    +{formatMoney(transaction.amount)}
                  </td>
                  <td className="px-3 py-3.5 text-[12px] text-white/40">{formatDateTime(transaction.date)}</td>
                  <td className="px-3 py-3.5">
                    <StatusBadge status={transaction.status} />
                  </td>
                  <td className="px-3 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onSelect(transaction)}
                      className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.025] px-3 py-1.5 text-[11px] text-white/55 transition hover:border-cyan-400/50 hover:text-white"
                    >
                      View
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 && <EmptyIncome onReset={reset} />}
      </div>

      <div className="mt-4 space-y-3 md:hidden">
        {rows.map((transaction) => {
          const meta = TYPE_META[transaction.type];
          const Icon = meta.icon;
          return (
            <button
              key={transaction.id}
              type="button"
              onClick={() => onSelect(transaction)}
              className="block w-full rounded-3xl border border-[#311745] bg-black p-4 text-left transition hover:border-cyan-400/40"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className={cn("flex h-9 w-9 items-center justify-center rounded-full border", meta.className)}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-white">{transaction.type}</p>
                    <p className="font-mono text-[10px] text-white/30">
                      {transaction.id} · {transaction.positionId}
                    </p>
                  </div>
                </div>
                <StatusBadge status={transaction.status} />
              </div>
              <div className="mt-3 flex items-end justify-between border-t border-white/10 pt-2.5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-white/30">Amount</p>
                  <p className="text-[15px] font-semibold text-[#00d5a0] tabular">
                    +{formatMoney(transaction.amount)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-white/30">Date</p>
                  <p className="text-[11px] text-white/40">{formatDateTime(transaction.date)}</p>
                </div>
              </div>
            </button>
          );
        })}
        {rows.length === 0 && <EmptyIncome onReset={reset} />}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <p className="text-[11px] text-white/30">
          Showing{" "}
          <span className="font-medium text-white/60">
            {filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–
            {Math.min(currentPage * PAGE_SIZE, filtered.length)}
          </span>{" "}
          of {filtered.length} transactions
        </p>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            disabled={currentPage <= 1}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/45 transition hover:border-cyan-400/40 hover:text-white disabled:opacity-30"
            aria-label="Previous page"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          {Array.from({ length: pages }).map((_, index) => {
            const number = index + 1;
            return (
              <button
                key={number}
                type="button"
                onClick={() => setPage(number)}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border text-[12px] transition",
                  number === currentPage
                    ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-400"
                    : "border-white/10 text-white/35 hover:border-white/25 hover:text-white",
                )}
                aria-label={`Page ${number}`}
                aria-current={number === currentPage ? "page" : undefined}
              >
                {number}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setPage((value) => Math.min(pages, value + 1))}
            disabled={currentPage >= pages}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/45 transition hover:border-cyan-400/40 hover:text-white disabled:opacity-30"
            aria-label="Next page"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

function EmptyIncome({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center border-t border-white/10 px-4 py-12 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/30">
        <Search className="h-4 w-4" />
      </span>
      <p className="mt-2.5 text-sm font-medium text-white">No matching transactions</p>
      <p className="mt-1 text-[12px] text-white/35">Adjust your filters or clear the search.</p>
      <button type="button" onClick={onReset} className="btn btn-outline mt-3 h-9 px-4 text-[12px]">
        Clear filters
      </button>
    </div>
  );
}
