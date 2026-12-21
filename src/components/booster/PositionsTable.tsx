"use client";

import { Avatar } from "@/components/ui/Avatar";
import { CopyButton } from "@/components/ui/CopyButton";
import { SectionHeader } from "@/components/ui/PageHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { POSITIONS } from "@/lib/mock-data";
import type { BoosterPosition, BoosterStatus } from "@/lib/types";
import { cn, formatDate, formatMoney } from "@/lib/utils";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

const FILTERS: { label: string; value: BoosterStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Filling", value: "filling" },
  { label: "Completed", value: "completed" },
  { label: "Recycled", value: "recycled" },
  { label: "Pending", value: "pending" },
];

const LEVEL_STYLES: Record<number, string> = {
  1: "border-cyan-400/40 bg-cyan-400/10 text-cyan-400",
  2: "border-blue-500/40 bg-blue-500/10 text-[#7fb6ff]",
  3: "border-purple-600/50 bg-purple-700/15 text-[#c4a7ff]",
};

export function PositionsTable({
  positions = POSITIONS,
  compact = false,
  onViewDetails,
  onViewAll,
}: {
  positions?: BoosterPosition[];
  compact?: boolean;
  onViewDetails: (position: BoosterPosition) => void;
  onViewAll?: () => void;
}) {
  const [filter, setFilter] = useState<BoosterStatus | "all">("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    let rows = positions;
    if (!compact && filter !== "all") rows = rows.filter((position) => position.status === filter);
    if (!compact && query.trim()) {
      const needle = query.trim().toLowerCase();
      rows = rows.filter((position) => position.id.toLowerCase().includes(needle));
    }
    return compact ? rows.slice(0, 4) : rows;
  }, [positions, compact, filter, query]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: positions.length };
    for (const position of positions) {
      map[position.status] = (map[position.status] ?? 0) + 1;
    }
    return map;
  }, [positions]);

  return (
    <section className="overflow-hidden rounded-[28px] border border-[#311745] bg-black p-5 sm:p-6">
      <SectionHeader
        title="My Booster Positions"
        subtitle={
          compact
            ? "Your active and recycled single-tree positions"
            : `${positions.length} positions · ${positions.reduce((sum, p) => sum + p.filled, 0)} IDs placed`
        }
        action={
          compact ? (
            <button
              type="button"
              onClick={onViewAll}
              className="btn btn-outline h-9 px-4 text-[13px]"
            >
              View all
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/30" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search position ID"
                aria-label="Search positions"
                className="h-10 w-full rounded-full border border-white/10 bg-black pl-9 pr-3.5 text-[13px] text-white placeholder:text-white/25 focus:border-cyan-400/60 focus:outline-none sm:w-56"
              />
            </div>
          )
        }
      />

      {!compact && (
        <div className="no-scrollbar mt-4 flex items-center gap-1.5 overflow-x-auto pb-1">
          <span className="mr-1 hidden items-center gap-1 text-[11px] text-white/30 sm:flex">
            <SlidersHorizontal className="h-3 w-3" />
            Filter
          </span>
          {FILTERS.map((item) => {
            const active = filter === item.value;
            const count = counts[item.value] ?? 0;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium transition",
                  active
                    ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-400"
                    : "border-white/10 bg-black text-white/45 hover:border-cyan-400/30 hover:text-white",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 text-[10px] tabular",
                    active ? "bg-cyan-400/15 text-cyan-400" : "bg-white/[0.06] text-white/35",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* desktop / tablet table */}
      <div className="mt-4 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.12em] text-white/35">
              <th className="px-3 py-3 font-bold">Position ID</th>
              <th className="px-3 py-3 font-bold">Level</th>
              <th className="px-3 py-3 font-bold">Total Members</th>
              <th className="px-3 py-3 font-bold">Filled Positions</th>
              <th className="px-3 py-3 font-bold">Income Earned</th>
              <th className="px-3 py-3 font-bold">Recycle Status</th>
              <th className="px-3 py-3 font-bold">Joined</th>
              <th className="px-3 py-3 text-right font-bold">Action</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((position) => (
              <tr
                key={position.id}
                className="group border-b border-white/10 transition-colors last:border-0 hover:bg-white/[0.025]"
              >
                <td className="px-3 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[12px] font-medium text-white">{position.id}</span>
                    <CopyButton value={position.id} label={`${position.id} copied`} />
                  </div>
                  <span className="mt-0.5 block text-[10px] text-white/30">Cycle {position.cycle}</span>
                </td>
                <td className="px-3 py-3.5">
                  <span className={cn("inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold", LEVEL_STYLES[position.level])}>
                    L{position.level}
                  </span>
                </td>
                <td className="px-3 py-3.5 text-[14px] text-white/60 tabular">{position.members}</td>
                <td className="px-3 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-medium text-white tabular">
                      {position.filled}
                      <span className="text-white/30">/{position.members}</span>
                    </span>
                    <span className="h-1.5 w-16 overflow-hidden rounded-full bg-white/20">
                      <span
                        className={cn(
                          "block h-full rounded-full",
                          position.filled === position.members
                            ? "bg-gradient-to-r from-[#00d5a0] to-[#00d5f5]"
                            : "bg-gradient-to-r from-[#00d5a0] to-[#287bff]",
                        )}
                        style={{ width: `${(position.filled / position.members) * 100}%` }}
                      />
                    </span>
                  </div>
                </td>
                <td className="px-3 py-3.5 text-[13px] font-semibold text-[#00d5a0] tabular">
                  {formatMoney(position.income)}
                </td>
                <td className="px-3 py-3.5">
                  <StatusBadge status={position.status} />
                </td>
                <td className="px-3 py-3.5 text-[12px] text-white/40">{formatDate(position.joined)}</td>
                <td className="px-3 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => onViewDetails(position)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.025] px-3 py-1.5 text-[11px] font-medium text-white/60 transition hover:border-cyan-400/50 hover:text-white"
                  >
                    View
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <EmptyPositions />}
      </div>

      {/* mobile cards */}
      <div className="mt-4 space-y-3 md:hidden">
        {visible.map((position) => {
          const member = position.slots[0];
          return (
            <article
              key={position.id}
              className="rounded-3xl border border-[#311745] bg-black p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Avatar initials={member.initials} gradient={member.gradient} size="sm" ring={false} />
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-mono text-[12px] font-semibold text-white">{position.id}</span>
                      <CopyButton value={position.id} label={`${position.id} copied`} />
                    </div>
                    <p className="text-[10px] text-white/35">
                      Cycle {position.cycle} · Joined {formatDate(position.joined)}
                    </p>
                  </div>
                </div>
                <StatusBadge status={position.status} />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/30">Level</p>
                  <span className={cn("mt-1.5 inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold", LEVEL_STYLES[position.level])}>
                    L{position.level}
                  </span>
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/30">Filled</p>
                  <p className="mt-1 text-[13px] font-medium text-white tabular">
                    {position.filled}/{position.members}
                  </p>
                  <span className="mt-1.5 block h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-[#00d5a0] to-[#00d5f5]"
                      style={{ width: `${(position.filled / position.members) * 100}%` }}
                    />
                  </span>
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/30">Income</p>
                  <p className="mt-1 text-[13px] font-semibold text-[#00d5a0] tabular">
                    {formatMoney(position.income)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onViewDetails(position)}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.025] py-2 text-[12px] font-medium text-white/55 transition hover:border-cyan-400/40 hover:text-white"
              >
                View position details
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </article>
          );
        })}
        {visible.length === 0 && <EmptyPositions />}
      </div>
    </section>
  );
}

function EmptyPositions() {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 px-4 py-10 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/30">
        <Search className="h-4 w-4" />
      </span>
      <p className="mt-2.5 text-sm font-medium text-white">No positions found</p>
      <p className="mt-1 text-[12px] text-white/35">Try a different status or position ID.</p>
    </div>
  );
}
