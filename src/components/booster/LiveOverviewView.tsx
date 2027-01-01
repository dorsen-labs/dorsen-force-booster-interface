"use client";

import { Matrix2x1Tree } from "@/components/booster/Matrix2x1Tree";
import { SlotJoinCard } from "@/components/booster/SlotJoinCard";
import { PageHeading, SectionHeader } from "@/components/ui/PageHeading";
import {
  FUNDING_TYPE_LABELS,
  POSITION_STATUS_LABELS,
  formatUsdt,
  formatUsdtCompact,
} from "@/config/contracts";
import { usePositionTree } from "@/hooks/useBoosterData";
import type {
  ContractStatsData,
  DorsenForceUserData,
  PositionData,
  ReferralLevelData,
  SlotData,
  UserGlobalData,
  UserSlotData,
  ViewKey,
} from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Coins,
  FileSearch,
  Layers3,
  Link2,
  PlayCircle,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

export function LiveOverviewView({
  stats,
  slots,
  selectedSlotId,
  onSelectSlot,
  user,
  userSlots,
  usdtBalance,
  usdtAllowance,
  dorsenForceUser,
  referralLevels,
  positionsBySlot,
  userAddress,
  loading,
  onNavigate,
  onInspectPosition,
  onHowItWorks,
}: {
  stats?: ContractStatsData;
  slots: SlotData[];
  selectedSlotId: number;
  onSelectSlot: (slotId: number) => void;
  user?: UserGlobalData;
  userSlots: Record<number, UserSlotData>;
  usdtBalance: bigint;
  usdtAllowance: bigint;
  dorsenForceUser?: DorsenForceUserData;
  referralLevels: ReferralLevelData[];
  positionsBySlot: Record<number, PositionData[]>;
  userAddress?: string;
  loading: boolean;
  onNavigate: (view: ViewKey) => void;
  onInspectPosition: (id: bigint) => void;
  onHowItWorks: () => void;
}) {
  const activeSlot = slots.find((s) => s.id === selectedSlotId) ?? slots[0] ?? null;
  const activeUserSlot = activeSlot ? userSlots[activeSlot.id] : undefined;

  const focusPositionId =
    activeUserSlot && activeUserSlot.currentPositionId > 0n
      ? activeUserSlot.currentPositionId
      : activeSlot
        ? activeSlot.rootPositionId
        : null;

  const { data: treeData, isLoading: treeLoading } = usePositionTree(focusPositionId);

  const totalCycleClaimable = Object.values(userSlots).reduce(
    (sum, s) => (s.canClaim ? (sum + s.claimReward) * (s.totalCyclesCompleted - s.claimedCycleCount) : sum),
    0n,
  );
  const totalRefClaimable = referralLevels.reduce((sum, l) => sum + l.claimable, 0n);
  const totalClaimable = totalCycleClaimable + totalRefClaimable;

  const allUserPositions = Object.values(positionsBySlot).flat();

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Luxury Hero Banner with Trophy Artwork */}
      <PageHeading
        hero
        eyebrow="Live on-chain · Polygon Amoy · 2×1 FIFO Matrix"
        title={
          <>
            Booster <span className="text-gold-gradient">Protocol</span>
          </>
        }
        description={
          <>
            Slot-wise <span className="font-semibold text-[#ffe58f]">2×1 matrix engine</span> with
            automatic FIFO placement, instant re-entry, and multi-level referral rewards.
          </>
        }
        actions={
          <>
            <button
              type="button"
              onClick={onHowItWorks}
              className="btn btn-outline h-11 px-5 text-[15px]"
            >
              <PlayCircle className="h-4 w-4 text-[#f5c852]" />
              How it works
            </button>
            <button
              type="button"
              onClick={() => onNavigate("withdrawals")}
              className="btn btn-primary h-11 px-5 text-[15px]"
            >
              <Coins className="h-4 w-4" />
              Claim Rewards
              {totalClaimable > 0n && (
                <span className="rounded-full bg-[#191002]/20 px-2 py-0.5 text-[11px] font-bold">
                  {formatUsdtCompact(totalClaimable)}
                </span>
              )}
            </button>
          </>
        }
      />

      {/* 4 Luxury KPI Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Your Total Earned",
            value: `${formatUsdt(user?.totalEarned)} USDT`,
            sub: `Cycle ${formatUsdtCompact(user?.totalCycleRewardEarned)} · Ref ${formatUsdtCompact(user?.totalReferralRewardEarned)}`,
            icon: TrendingUp,
            ring: "border-[#00d5a0]/55 bg-[#00d5a0]/12 text-[#00d5a0] shadow-[0_0_20px_-6px_rgba(0,213,160,0.8)]",
          },
          {
            label: "Claimable Now",
            value: `${formatUsdt(totalClaimable)} USDT`,
            sub: `Cycle ${formatUsdtCompact(totalCycleClaimable)} · Ref ${formatUsdtCompact(totalRefClaimable)}`,
            icon: Link2,
            ring: "border-purple-400/55 bg-purple-600/20 text-[#d8b4fe] shadow-[0_0_20px_-6px_rgba(168,85,247,0.8)]",
          },
          {
            label: "Wallet USDT Balance",
            value: `${formatUsdt(usdtBalance)} USDT`,
            sub: `${user ? user.totalSlotsJoined.toString() : "0"} slots joined`,
            icon: Wallet,
            ring: "border-violet-400/55 bg-violet-600/20 text-[#c4b5fd] shadow-[0_0_20px_-6px_rgba(139,92,246,0.8)]",
          },
          {
            label: "Protocol Liquidity",
            value: `${formatUsdt(stats?.contractUsdtBalance)} USDT`,
            sub: `${stats ? stats.totalSlots.toString() : "0"} slots · ${stats ? stats.totalPositions.toString() : "0"} positions`,
            icon: ShieldCheck,
            ring: "border-[#f5c852]/55 bg-[#f5c852]/12 text-[#ffe58f] shadow-[0_0_20px_-6px_rgba(245,200,82,0.75)]",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="luxury-kpi-card overflow-hidden rounded-[22px] p-5 transition hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
                    {card.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold leading-none text-white tabular sm:text-[26px]">
                    {loading ? "…" : card.value}
                  </p>
                  <p className="mt-2 text-[11px] text-white/50">{card.sub}</p>
                </div>
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border",
                    card.ring,
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slot Selector Pills */}
      {slots.length > 0 && (
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
            Select Slot:
          </span>
          {slots.map((slot) => {
            const active = activeSlot?.id === slot.id;
            const joined = Boolean(userSlots[slot.id]?.totalCyclesCreated > 0n);
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => onSelectSlot(slot.id)}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-bold transition",
                  active
                    ? "df-pill-active border-[#ffe58f]/80 text-[#191002]"
                    : "border-white/15 bg-[#0c0a18]/90 text-white/75 hover:border-[#f5c852]/55 hover:text-white",
                )}
              >
                <Layers3 className="h-3.5 w-3.5" />
                <span>
                  #{slot.id} {slot.name.trim()}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] tabular",
                    active ? "bg-[#191002]/20 text-[#191002]" : "bg-white/[0.08] text-white/75",
                  )}
                >
                  {formatUsdtCompact(slot.entryFee)} USDT
                </span>
                {joined && (
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      active ? "bg-[#065f46]" : "bg-[#00d5a0]",
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Split: 2×1 Live Matrix + Slot Join/Claim Card */}
      {activeSlot && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          <section className="luxury-card overflow-hidden rounded-[28px] p-5 md:p-7 xl:col-span-7">
            {/* Moody Twilight Mountain Backdrop */}
            <div
              className="pointer-events-none absolute inset-0 rounded-[28px] bg-cover bg-bottom opacity-60"
              style={{ backgroundImage: "url('/images/matrix-mountains.jpg')" }}
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-[28px]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(12,9,24,0.86) 0%, rgba(12,9,24,0.45) 55%, rgba(9,7,18,0.88) 100%)",
              }}
              aria-hidden
            />

            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
                    Slot #{activeSlot.id} live tree
                  </p>
                  <span className="badge badge-green">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0]" />
                    On-chain
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold leading-none text-white sm:text-3xl">
                  2×1 <span className="text-gold-gradient">Matrix Position</span>
                </h2>
                <p className="mt-1.5 text-[12px] text-white/55">
                  Participants:{" "}
                  <strong className="text-white">{activeSlot.totalParticipants.toString()}</strong>{" "}
                  · Positions:{" "}
                  <strong className="text-white">{activeSlot.totalPositions.toString()}</strong> ·
                  Completed Cycles:{" "}
                  <strong className="text-[#00d5a0]">
                    {activeSlot.totalCompletedMatrices.toString()}
                  </strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("network")}
                className="btn btn-outline h-9 px-3.5 text-xs"
              >
                Full Explorer
                <ArrowUpRight className="h-3.5 w-3.5 text-[#f5c852]" />
              </button>
            </div>

            <Matrix2x1Tree
              position={treeData?.position ?? null}
              parent={treeData?.parent ?? null}
              leftChild={treeData?.leftChild ?? null}
              rightChild={treeData?.rightChild ?? null}
              userAddress={userAddress}
              loading={treeLoading}
              onSelectPosition={onInspectPosition}
              className="relative mt-4"
            />

            <div className="relative mt-4 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-4 text-[11px]">
              <div className="rounded-2xl border border-white/10 bg-[#0b0918]/80 px-3 py-2.5 backdrop-blur-sm">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/45">
                  Placement Queue
                </p>
                <p className="mt-1 font-bold text-[#7dd3fc] tabular">
                  {activeSlot.placementPending.toString()} pending
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0b0918]/80 px-3 py-2.5 backdrop-blur-sm">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/45">
                  Parent Queue
                </p>
                <p className="mt-1 font-bold text-[#d8b4fe] tabular">
                  {activeSlot.parentPending.toString()} open
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0b0918]/80 px-3 py-2.5 backdrop-blur-sm">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/45">
                  Slot Earned
                </p>
                <p className="mt-1 font-bold text-[#00d5a0] tabular">
                  {formatUsdtCompact(activeSlot.totalEarned)} USDT
                </p>
              </div>
            </div>
          </section>

          <div className="space-y-4 xl:col-span-5">
            <SlotJoinCard
              slot={activeSlot}
              userSlot={activeUserSlot}
              usdtBalance={usdtBalance}
              usdtAllowance={usdtAllowance}
              dorsenForceUser={dorsenForceUser}
              onInspectPosition={onInspectPosition}
            />

            <div className="luxury-card rounded-[24px] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/12 text-[#7dd3fc]">
                    <RefreshCw className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">Auto Re-entry Engine</p>
                    <p className="text-[11px] text-white/50">
                      Every 2 fills completes & re-enqueues your next cycle
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("positions")}
                  className="text-xs font-bold text-[#ffe58f] hover:text-white"
                >
                  All slots <ArrowRight className="inline h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent User Positions Panel */}
      <section className="luxury-card overflow-hidden rounded-[28px] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#f5c852]/50 bg-[#f5c852]/12 text-[#ffe58f]">
              <Clock className="h-4 w-4" />
            </span>
            <SectionHeader
              title="Your recent positions"
              subtitle="Live position history across all joined slots"
            />
          </div>
          <button
            type="button"
            onClick={() => onNavigate("positions")}
            className="btn btn-outline h-9 px-4 text-xs"
          >
            View all slots
          </button>
        </div>

        {allUserPositions.length === 0 ? (
          <div className="relative mt-4 flex min-h-[150px] flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0918]/80 px-4 py-8 text-center">
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-bottom opacity-40"
              style={{ backgroundImage: "url('/images/matrix-mountains.jpg')" }}
              aria-hidden
            />
            <FileSearch className="relative h-8 w-8 text-[#93c5fd]/75 drop-shadow-[0_0_16px_rgba(96,165,250,0.6)]" />
            <p className="relative text-sm text-white/65">
              {userAddress
                ? "No positions yet. Select a slot above and join to start your first 2×1 cycle."
                : "Connect your wallet to see your live positions."}
            </p>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-[13px]">
              <thead className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.14em] text-white/45">
                <tr>
                  <th className="py-2.5 pr-3">Pos ID</th>
                  <th className="py-2.5 px-3">Slot</th>
                  <th className="py-2.5 px-3">Cycle</th>
                  <th className="py-2.5 px-3">Funding</th>
                  <th className="py-2.5 px-3">Seats</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 pl-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {allUserPositions.slice(0, 6).map((pos) => {
                  const seats =
                    (pos.leftChildId > 0n ? 1 : 0) + (pos.rightChildId > 0n ? 1 : 0);
                  return (
                    <tr key={pos.id.toString()} className="hover:bg-white/[0.025]">
                      <td className="py-3 pr-3 font-mono font-bold text-white">
                        #{pos.id.toString()}
                      </td>
                      <td className="py-3 px-3 text-[#ffe58f]">Slot #{pos.slotId.toString()}</td>
                      <td className="py-3 px-3 tabular text-white/80">
                        Cycle {String(pos.cycleNumber).padStart(2, "0")}
                      </td>
                      <td className="py-3 px-3 text-white/60">
                        {FUNDING_TYPE_LABELS[pos.fundingType]}
                      </td>
                      <td className="py-3 px-3 font-bold tabular text-white">{seats}/2</td>
                      <td className="py-3 px-3">
                        <span
                          className={cn(
                            "badge",
                            pos.status === 2
                              ? "badge-green"
                              : pos.status === 1
                                ? "badge-gold"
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
                          className="text-xs font-bold text-[#ffe58f] hover:text-white"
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
