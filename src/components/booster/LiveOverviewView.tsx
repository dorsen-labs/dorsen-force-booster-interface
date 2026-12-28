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
  BookOpen,
  Coins,
  Layers3,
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
    (sum, s) => (s.canClaim ? sum + s.claimReward : sum),
    0n,
  );
  const totalRefClaimable = referralLevels.reduce((sum, l) => sum + l.claimable, 0n);
  const totalClaimable = totalCycleClaimable + totalRefClaimable;

  const allUserPositions = Object.values(positionsBySlot).flat();

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeading
        eyebrow="Live on-chain · Polygon Amoy · 2×1 FIFO Matrix"
        title={
          <>
            Booster <span className="text-cyan-gradient">Protocol</span>
          </>
        }
        description={
          <>
            Slot-wise <span className="font-semibold text-cyan-400">2×1 matrix engine</span> with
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
              <BookOpen className="h-4 w-4" />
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
                <span className="rounded-full bg-black/40 px-2 py-0.5 text-[11px] font-bold">
                  {formatUsdtCompact(totalClaimable)}
                </span>
              )}
            </button>
          </>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Your Total Earned",
            value: `${formatUsdt(user?.totalEarned)} USDT`,
            sub: `Cycle ${formatUsdtCompact(user?.totalCycleRewardEarned)} · Ref ${formatUsdtCompact(user?.totalReferralRewardEarned)}`,
            icon: TrendingUp,
            accent: "text-cyan-400",
            border: "border-cyan-500/35",
          },
          {
            label: "Claimable Now",
            value: `${formatUsdt(totalClaimable)} USDT`,
            sub: `Cycle ${formatUsdtCompact(totalCycleClaimable)} · Ref ${formatUsdtCompact(totalRefClaimable)}`,
            icon: Coins,
            accent: "text-[#00d5a0]",
            border: "border-[#00d5a0]/35",
          },
          {
            label: "Wallet USDT Balance",
            value: `${formatUsdt(usdtBalance)} USDT`,
            sub: `${user ? user.totalSlotsJoined.toString() : "0"} slots joined`,
            icon: Wallet,
            accent: "text-[#c4a7ff]",
            border: "border-purple-500/35",
          },
          {
            label: "Protocol Liquidity",
            value: `${formatUsdt(stats?.contractUsdtBalance)} USDT`,
            sub: `${stats ? stats.totalSlots.toString() : "0"} slots · ${stats ? stats.totalPositions.toString() : "0"} positions`,
            icon: ShieldCheck,
            accent: "text-[#7fb6ff]",
            border: "border-blue-500/35",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={cn(
                "relative overflow-hidden rounded-[24px] border bg-black p-5 transition hover:-translate-y-0.5",
                card.border,
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                    {card.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold leading-none text-white tabular sm:text-[26px]">
                    {loading ? "…" : card.value}
                  </p>
                  <p className="mt-2 text-[11px] text-white/45">{card.sub}</p>
                </div>
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]",
                    card.accent,
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slot Switcher Pills */}
      {slots.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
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
                    ? "df-pill-active border-white/20 text-white"
                    : "border-white/12 bg-black text-white/65 hover:border-cyan-400/50 hover:text-white",
                )}
              >
                <Layers3 className="h-3.5 w-3.5" />
                <span>
                  #{slot.id} {slot.name.trim()}
                </span>
                <span className="rounded-full bg-black/40 px-2 py-0.5 text-[10px] tabular">
                  {formatUsdtCompact(slot.entryFee)} USDT
                </span>
                {joined && <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0]" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Split: 2x1 Live Matrix + Slot Join/Claim Card */}
      {activeSlot && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
          <section className="relative overflow-hidden rounded-[28px] border border-cyan-500/70 bg-black/90 p-5 md:p-7 xl:col-span-7">
            <div
              className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(0,213,245,0.12), transparent 70%)",
              }}
              aria-hidden
            />
            <div className="relative flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
                    Slot #{activeSlot.id} live tree
                  </p>
                  <span className="badge badge-green">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0]" />
                    On-chain
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold leading-none text-white sm:text-3xl">
                  2×1 <span className="text-cyan-gradient">Matrix Position</span>
                </h2>
                <p className="mt-1.5 text-[12px] text-white/45">
                  Participants: <strong className="text-white">{activeSlot.totalParticipants.toString()}</strong>{" "}
                  · Positions: <strong className="text-white">{activeSlot.totalPositions.toString()}</strong>{" "}
                  · Completed Cycles: <strong className="text-[#00d5a0]">{activeSlot.totalCompletedMatrices.toString()}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("network")}
                className="btn btn-outline h-9 px-3.5 text-xs"
              >
                Full Explorer
                <ArrowUpRight className="h-3.5 w-3.5" />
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
              className="mt-4"
            />

            <div className="mt-4 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-4 text-[11px]">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-3 py-2">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/35">
                  Placement Queue
                </p>
                <p className="mt-1 font-bold text-cyan-300 tabular">
                  {activeSlot.placementPending.toString()} pending
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-3 py-2">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/35">
                  Parent Queue
                </p>
                <p className="mt-1 font-bold text-[#c4a7ff] tabular">
                  {activeSlot.parentPending.toString()} open
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-3 py-2">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/35">
                  Slot Earned
                </p>
                <p className="mt-1 font-bold text-[#00d5a0] tabular">
                  {formatUsdtCompact(activeSlot.totalEarned)} USDT
                </p>
              </div>
            </div>
          </section>

          <div className="space-y-5 xl:col-span-5">
            <SlotJoinCard
              slot={activeSlot}
              userSlot={activeUserSlot}
              usdtBalance={usdtBalance}
              usdtAllowance={usdtAllowance}
              dorsenForceUser={dorsenForceUser}
              onInspectPosition={onInspectPosition}
            />

            <div className="rounded-[24px] border border-[#311745] bg-black p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-400">
                    <RefreshCw className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">Auto Re-entry Engine</p>
                    <p className="text-[11px] text-white/40">
                      Every 2 fills completes & re-enqueues your next cycle
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("positions")}
                  className="text-xs font-semibold text-cyan-400 hover:text-white"
                >
                  All slots <ArrowRight className="inline h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent User Positions */}
      <section className="rounded-[28px] border border-[#311745] bg-black p-5 sm:p-6">
        <SectionHeader
          title="Your recent positions"
          subtitle="Live position history across all joined slots"
          action={
            <button
              type="button"
              onClick={() => onNavigate("positions")}
              className="btn btn-outline h-9 px-3.5 text-xs"
            >
              View all slots
            </button>
          }
        />

        {allUserPositions.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-white/15 py-8 text-center text-sm text-white/40">
            {userAddress
              ? "No positions yet. Select a slot above and join to start your first 2×1 cycle."
              : "Connect your wallet to see your live positions."}
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-[13px]">
              <thead className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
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
                    <tr key={pos.id.toString()} className="hover:bg-white/[0.02]">
                      <td className="py-3 pr-3 font-mono font-bold text-white">
                        #{pos.id.toString()}
                      </td>
                      <td className="py-3 px-3 text-cyan-300">Slot #{pos.slotId.toString()}</td>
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
