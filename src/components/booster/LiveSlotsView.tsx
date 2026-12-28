"use client";

import { SlotJoinCard } from "@/components/booster/SlotJoinCard";
import { PageHeading, SectionHeader } from "@/components/ui/PageHeading";
import {
  FUNDING_TYPE_LABELS,
  POSITION_STATUS_LABELS,
  formatDateShort,
  formatUsdtCompact,
} from "@/config/contracts";
import type {
  DorsenForceUserData,
  PositionData,
  SlotData,
  UserSlotData,
} from "@/lib/types";
import { cn } from "@/lib/utils";
import { BookOpen, Search } from "lucide-react";
import { useMemo, useState } from "react";

export function LiveSlotsView({
  slots,
  userSlots,
  usdtBalance,
  usdtAllowance,
  dorsenForceUser,
  positionsBySlot,
  userAddress,
  onInspectPosition,
  onHowItWorks,
}: {
  slots: SlotData[];
  userSlots: Record<number, UserSlotData>;
  usdtBalance: bigint;
  usdtAllowance: bigint;
  dorsenForceUser?: DorsenForceUserData;
  positionsBySlot: Record<number, PositionData[]>;
  userAddress?: string;
  onInspectPosition: (id: bigint) => void;
  onHowItWorks: () => void;
}) {
  const [search, setSearch] = useState("");
  const [slotFilter, setSlotFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const allPositions = useMemo(() => {
    const flat = Object.values(positionsBySlot).flat();
    return flat.sort((a, b) => (b.id > a.id ? 1 : -1));
  }, [positionsBySlot]);

  const filtered = useMemo(() => {
    return allPositions.filter((pos) => {
      if (slotFilter !== "all" && pos.slotId.toString() !== slotFilter) return false;
      if (statusFilter !== "all" && pos.status.toString() !== statusFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        if (!pos.id.toString().includes(q) && !pos.owner.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [allPositions, slotFilter, statusFilter, search]);

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Multi-slot marketplace"
        title={
          <>
            Booster <span className="text-cyan-gradient">Slots & Positions</span>
          </>
        }
        description="Browse every live slot deployed in DorsenForceBooster, approve USDT & join slot-wise, and inspect every cycle position you own."
        actions={
          <button
            type="button"
            onClick={onHowItWorks}
            className="btn btn-outline h-10 px-4 text-sm"
          >
            <BookOpen className="h-4 w-4" />
            Slot rules
          </button>
        }
      />

      {/* Slot Cards Grid */}
      {slots.length === 0 ? (
        <div className="rounded-[28px] border border-dashed border-white/15 bg-black p-10 text-center text-white/45">
          No slots created on-chain yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {slots.map((slot) => (
            <SlotJoinCard
              key={slot.id}
              slot={slot}
              userSlot={userSlots[slot.id]}
              usdtBalance={usdtBalance}
              usdtAllowance={usdtAllowance}
              dorsenForceUser={dorsenForceUser}
              onInspectPosition={onInspectPosition}
            />
          ))}
        </div>
      )}

      {/* Position Ledger */}
      <section className="rounded-[28px] border border-[#311745] bg-black p-5 sm:p-6">
        <SectionHeader
          title="My position history"
          subtitle={`${filtered.length} position${filtered.length === 1 ? "" : "s"} shown`}
          action={
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex h-9 items-center rounded-full border border-white/12 bg-black px-3 focus-within:border-cyan-400/50">
                <Search className="mr-1.5 h-3.5 w-3.5 text-white/35" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Pos ID…"
                  className="w-24 bg-transparent text-xs text-white outline-none placeholder:text-white/30"
                />
              </div>
              <select
                value={slotFilter}
                onChange={(e) => setSlotFilter(e.target.value)}
                className="h-9 rounded-full border border-white/12 bg-black px-3 text-xs text-white outline-none focus:border-cyan-400/50"
              >
                <option value="all">All slots</option>
                {slots.map((s) => (
                  <option key={s.id} value={String(s.id)}>
                    Slot #{s.id}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-9 rounded-full border border-white/12 bg-black px-3 text-xs text-white outline-none focus:border-cyan-400/50"
              >
                <option value="all">All status</option>
                <option value="0">Pending</option>
                <option value="1">Active</option>
                <option value="2">Completed</option>
              </select>
            </div>
          }
        />

        {filtered.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-white/15 py-8 text-center text-sm text-white/40">
            {userAddress
              ? "No positions match the current filters."
              : "Connect your wallet to load your on-chain position history."}
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-[13px]">
              <thead className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
                <tr>
                  <th className="py-2.5 pr-3">Pos ID</th>
                  <th className="py-2.5 px-3">Slot</th>
                  <th className="py-2.5 px-3">Cycle</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Seats</th>
                  <th className="py-2.5 px-3">Reward</th>
                  <th className="py-2.5 px-3">Created</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 pl-3 text-right">Tree</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((pos) => {
                  const seats =
                    (pos.leftChildId > 0n ? 1 : 0) + (pos.rightChildId > 0n ? 1 : 0);
                  return (
                    <tr key={pos.id.toString()} className="hover:bg-white/[0.02]">
                      <td className="py-3 pr-3 font-mono font-bold text-white">
                        #{pos.id.toString()}
                      </td>
                      <td className="py-3 px-3 text-cyan-300">Slot #{pos.slotId.toString()}</td>
                      <td className="py-3 px-3 tabular text-white/80">
                        C{String(pos.cycleNumber).padStart(2, "0")}
                      </td>
                      <td className="py-3 px-3 text-white/60">
                        {FUNDING_TYPE_LABELS[pos.fundingType]}
                      </td>
                      <td className="py-3 px-3 font-bold tabular text-white">{seats}/2</td>
                      <td className="py-3 px-3 font-bold tabular text-[#00d5a0]">
                        {pos.cycleReward > 0n ? `${formatUsdtCompact(pos.cycleReward)} USDT` : "—"}
                      </td>
                      <td className="py-3 px-3 text-white/45">{formatDateShort(pos.createdAt)}</td>
                      <td className="py-3 px-3">
                        <span
                          className={cn(
                            "badge",
                            pos.status === 2
                              ? "badge-green"
                              : pos.status === 1
                                ? "badge-cyan"
                                : "badge-violet",
                          )}
                        >
                          {POSITION_STATUS_LABELS[pos.status]}
                        </span>
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <button
                          type="button"
                          onClick={() => onInspectPosition(pos.id)}
                          className="text-xs font-semibold text-cyan-400 hover:text-white"
                        >
                          Inspect
                        </button>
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
