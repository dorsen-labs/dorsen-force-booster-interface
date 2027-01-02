"use client";

import { PageHeading, SectionHeader } from "@/components/ui/PageHeading";
import {
  BPS_DENOMINATOR,
  POSITION_STATUS_LABELS,
  REFERRAL_CLAIM_FEE_BPS,
  bpsToPercent,
  formatTimestamp,
  formatUsdt,
  isValidAddress,
} from "@/config/contracts";
import { useBoosterActions } from "@/hooks/useBoosterActions";
import type {
  DorsenForceUserData,
  ReferralLevelData,
  SlotData,
  UserGlobalData,
  UserSlotData,
} from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import {
  CheckCircle2,
  Coins,
  FlaskConical,
  Layers3,
  Loader2,
  Lock,
  Sparkles,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { useState } from "react";

export function LiveClaimsView({
  slots,
  user,
  userSlots,
  referralLevels,
  referralLevelsBySlot,
  dorsenForceUser,
  onInspectPosition,
}: {
  slots: SlotData[];
  user?: UserGlobalData;
  userSlots: Record<number, UserSlotData>;
  referralLevels: ReferralLevelData[];
  referralLevelsBySlot: Record<number, ReferralLevelData[]>;
  dorsenForceUser?: DorsenForceUserData;
  onInspectPosition: (id: bigint) => void;
}) {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const actions = useBoosterActions();
  const isBusy = actions.pendingAction !== null;
  const [refSlotId, setRefSlotId] = useState<number | null>(null);

  // Testnet DorsenForceDummy helper state
  const [dfReferrer, setDfReferrer] = useState("");
  const [dfAddCount, setDfAddCount] = useState("2");

  const referralSlots = slots.filter(
    (slot) => slot.isReferralRewardProvide && slot.referralRewardPercentages.length > 0,
  );
  const activeRefSlot =
    slots.find((slot) => slot.id === refSlotId) ?? referralSlots[0] ?? slots[0] ?? null;
  const activeReferralLevels = activeRefSlot
    ? (referralLevelsBySlot[activeRefSlot.id] ?? [])
    : [];

  const totalCycleClaimable = Object.values(userSlots).reduce(
    (sum, s) => (s.canClaim ? (sum + s.claimReward) * (s.totalCyclesCompleted - s.claimedCycleCount) : sum),
    0n,
  );
  const totalRefClaimable = referralLevels.reduce((sum, l) => sum + l.claimable, 0n);

  const handleDummyRegister = async () => {
    if (!address) return open();
    const ref = isValidAddress(dfReferrer)
      ? (dfReferrer.trim() as `0x${string}`)
      : (slots[0]?.root ?? ("0x0000000000000000000000000000000000000000" as `0x${string}`));
    await actions.registerDummyUser(address as `0x${string}`, ref, 0n);
  };

  const handleDummyAddRef = async () => {
    if (!address) return open();
    const count = Number(dfAddCount);
    if (!Number.isInteger(count) || count <= 0) return;
    await actions.updateDummyReferrals(address as `0x${string}`, BigInt(count));
  };

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Live claim center"
        title={
          <>
            Claim <span className="text-cyan-gradient">Rewards</span>
          </>
        }
        description="Claim completed 2×1 cycle rewards slot-wise and claim referral level rewards with live 20% treasury fee calculation."
      />

      {!isConnected ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-[28px] border border-[#311745] bg-black p-10 text-center">
          <Wallet className="h-10 w-10 text-cyan-400" />
          <p className="text-lg font-bold text-white">Connect wallet to claim rewards</p>
          <button type="button" onClick={() => open()} className="btn btn-primary h-11 px-6">
            Connect Wallet
          </button>
        </div>
      ) : (
        <>
          {/* Summary KPI Row */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Claimable Cycle", value: `${formatUsdt(totalCycleClaimable)} USDT`, tone: "text-[#00d5a0]" },
              { label: "Claimable Referral", value: `${formatUsdt(totalRefClaimable)} USDT`, tone: "text-[#c4a7ff]" },
              { label: "Total Cycle Claimed", value: `${formatUsdt(user?.totalCycleRewardClaimed)} USDT`, tone: "text-cyan-300" },
              { label: "Total Ref Claimed", value: `${formatUsdt(user?.totalReferralRewardClaimed)} USDT`, tone: "text-white" },
            ].map((item) => (
              <div
                key={item.label}
                className="luxury-kpi-card rounded-[22px] p-4"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
                  {item.label}
                </p>
                <p className={cn("mt-1.5 font-display text-2xl font-bold tabular", item.tone)}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* 1. Slot-wise Cycle Reward Claims */}
          <section className="luxury-card rounded-[28px] p-5 sm:p-6">
            <SectionHeader
              title="Cycle Reward Claims (FIFO per Slot)"
              subtitle="Each completed 2×1 cycle can be claimed using claimCycleCompletedEarning(slotId)"
            />

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {slots.map((slot) => {
                const us = userSlots[slot.id];
                const joined = Boolean(us && us.totalCyclesCreated > 0n);
                const canClaim = Boolean(us?.canClaim);

                return (
                  <div
                    key={slot.id}
                    className={cn(
                      "rounded-[24px] border p-4",
                      canClaim
                        ? "border-[#00d5a0]/55 bg-[#00d5a0]/[0.05]"
                        : "border-white/10 bg-white/[0.02]",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-400">
                          <Layers3 className="h-3.5 w-3.5" />
                          Slot #{slot.id} · {slot.name.trim()}
                        </p>
                        <p className="mt-1 font-display text-2xl font-bold text-white tabular">
                          {canClaim ? formatUsdt((us.claimReward) * (us.totalCyclesCompleted - us.claimedCycleCount)) : "0.00"}{" "}
                          <span className="text-xs text-white/40">USDT claimable</span>
                        </p>
                      </div>
                      <span
                        className={cn(
                          "badge",
                          canClaim
                            ? "badge-green"
                            : joined
                              ? "badge-cyan"
                              : "badge-violet",
                        )}
                      >
                        {canClaim ? "Ready" : joined ? "Active" : "Not joined"}
                      </span>
                    </div>

                    {joined && us && (
                      <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-[12px]">
                        <div className="flex justify-between">
                          <span className="text-white/40">Cycles Completed / Claimed</span>
                          <span className="font-bold text-white tabular">
                            {us.totalCyclesCompleted.toString()} / {us.claimedCycleCount.toString()}
                          </span>
                        </div>
                        {us.hasPendingCycle && (
                          <>
                            <div className="flex justify-between">
                              <span className="text-white/40">Next Claim Position</span>
                              <button
                                type="button"
                                onClick={() => onInspectPosition(us.claimPositionId)}
                                className="font-mono font-bold text-cyan-400 hover:text-white"
                              >
                                #{us.claimPositionId.toString()} (Cycle {us.claimCycleNumber.toString()} · {POSITION_STATUS_LABELS[us.claimStatus]})
                              </button>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-white/40">Treasury Fee</span>
                              <span className="text-white/80 tabular">
                                {formatUsdt(us.claimTreasuryFee)} USDT
                              </span>
                            </div>
                          </>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={!canClaim || isBusy}
                      onClick={() => actions.claimCycleReward(slot.id)}
                      className={cn(
                        "btn mt-4 h-10 w-full text-sm",
                        canClaim ? "btn-primary" : "btn-outline opacity-50",
                      )}
                    >
                      {actions.pendingAction === `claim-cycle-${slot.id}` ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Coins className="h-4 w-4" />
                      )}
                      {canClaim
                        ? `Claim ${formatUsdt(us.claimReward)} USDT`
                        : "No completed cycle ready"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2. Level-wise Referral Reward Claims */}
          <section className="luxury-card-purple rounded-[28px] p-5 sm:p-6">
            <SectionHeader
              title="Referral Reward Claims (Level-wise)"
              subtitle="20% treasury fee applies when claiming referral rewards (net payout = 80%)"
            />

            {slots.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
                  Select Slot:
                </span>
                {slots.map((slot) => {
                  const active = activeRefSlot?.id === slot.id;
                  const enabled =
                    slot.isReferralRewardProvide && slot.referralRewardPercentages.length > 0;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setRefSlotId(slot.id)}
                      aria-pressed={active}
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
                          active
                            ? "bg-[#191002]/20 text-[#191002]"
                            : "bg-white/[0.08] text-white/75",
                        )}
                      >
                        {enabled ? `${slot.referralRewardPercentages.length} levels` : "No referral"}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {activeRefSlot && activeReferralLevels.length > 0 && (
              <p className="mt-3 text-[11px] text-white/45">
                Slot #{activeRefSlot.id} {activeRefSlot.name.trim()} · Referral Pool{" "}
                <span className="font-bold text-[#e5d6ff]">
                  {formatUsdt(activeRefSlot.referralRewardProvideFee)} USDT
                </span>{" "}
                per join · {activeReferralLevels.length} levels
              </p>
            )}

            {activeRefSlot && activeReferralLevels.length > 0 ? (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[740px] text-left text-[13px]">
                  <thead className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
                    <tr>
                      <th className="py-2.5 pr-3">Level</th>
                      <th className="py-2.5 px-3">Share / Req.</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3">Claimable</th>
                      <th className="py-2.5 px-3">Net (80%)</th>
                      <th className="py-2.5 px-3">Claimed</th>
                      <th className="py-2.5 px-3">Missed</th>
                      <th className="py-2.5 px-3">Last Claim</th>
                      <th className="py-2.5 pl-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {activeReferralLevels.map((lvl) => {
                      const fee = (lvl.claimable * REFERRAL_CLAIM_FEE_BPS) / BPS_DENOMINATOR;
                      const net = lvl.claimable - fee;
                      const canClaim = lvl.claimable > 0n;

                      return (
                        <tr key={lvl.level} className="hover:bg-white/[0.02]">
                          <td className="py-3 pr-3 font-bold text-white">Level {lvl.level}</td>
                          <td className="py-3 px-3 text-white/65">
                            {lvl.percent > 0
                              ? `${bpsToPercent(lvl.percent)} · ${lvl.requiredDirect}d`
                              : "—"}
                          </td>
                          <td className="py-3 px-3">
                            {lvl.isOpen ? (
                              <span className="badge badge-green">
                                <CheckCircle2 className="h-3 w-3" />
                                Open
                              </span>
                            ) : (
                              <span className="badge badge-violet">
                                <Lock className="h-3 w-3" />
                                Locked
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3 font-bold text-cyan-300 tabular">
                            {formatUsdt(lvl.claimable)} USDT
                          </td>
                          <td className="py-3 px-3 font-bold text-[#00d5a0] tabular">
                            {formatUsdt(net)} USDT
                          </td>
                          <td className="py-3 px-3 text-white tabular">
                            {formatUsdt(lvl.claimed)}
                          </td>
                          <td className="py-3 px-3 text-red-500 tabular">
                            {formatUsdt(lvl.missed)}
                          </td>
                          <td className="py-3 px-3 text-[11px] text-white/60">
                            {formatTimestamp(lvl.lastClaimTime)}
                          </td>
                          <td className="py-3 pl-3 text-right">
                            <button
                              type="button"
                              disabled={!canClaim || isBusy}
                              onClick={() => actions.claimReferralReward(lvl.level)}
                              className={cn(
                                "btn h-8 px-3 text-xs",
                                canClaim ? "btn-primary" : "btn-outline opacity-40",
                              )}
                            >
                              {actions.pendingAction === `claim-ref-${lvl.level}` ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <Sparkles className="h-3.5 w-3.5" />
                              )}
                              Claim
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="mt-4 flex min-h-[150px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-[#0b0918]/60 px-4 py-8 text-center">
                <Lock className="h-6 w-6 text-white/30" />
                <p className="text-sm font-bold text-white/75">
                  Referral rewards are not enabled for Slot #{activeRefSlot?.id ?? "—"}
                  {activeRefSlot ? ` (${activeRefSlot.name.trim()})` : ""}
                </p>
                <p className="max-w-md text-[12px] text-white/45">
                  {referralSlots.length > 0
                    ? `Select ${referralSlots
                      .map((slot) => `Slot #${slot.id} ${slot.name.trim()}`)
                      .join(" or ")} above to view its level-wise referral table.`
                    : "No slot currently has referral rewards enabled."}
                </p>
              </div>
            )}
          </section>

          {/* 3. Testnet DorsenForceDummy Helper */}
          <section className="rounded-[28px] border border-amber-400/30 bg-amber-500/[0.04] p-5 sm:p-6">
            <SectionHeader
              title="DorsenForceDummy (Testnet Helper)"
              subtitle="Contract 0x6651...b624 — register your wallet or simulate referral count to test DF-Only slots"
              action={
                <span className="badge border border-amber-400/35 bg-amber-500/15 text-amber-200">
                  <FlaskConical className="h-3 w-3" />
                  Amoy Testnet
                </span>
              }
            />

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/70 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-200">
                  1. Registration Status
                </p>
                <div className="mt-2.5 space-y-1.5 text-[12px]">
                  <div className="flex justify-between">
                    <span className="text-white/45">Your DF User ID</span>
                    <span className="font-mono font-bold text-white">
                      {dorsenForceUser && dorsenForceUser.id > 0n
                        ? `#${dorsenForceUser.id.toString()}`
                        : "Not registered (0)"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/45">Your DF Referral Count</span>
                    <span className="font-mono font-bold text-cyan-300">
                      {dorsenForceUser ? dorsenForceUser.referralCount.toString() : "0"}
                    </span>
                  </div>
                </div>
                <input
                  value={dfReferrer}
                  onChange={(e) => setDfReferrer(e.target.value)}
                  placeholder="Optional referrer 0x… (defaults to Slot 1 root)"
                  className="mt-3 h-10 w-full rounded-xl border border-white/12 bg-black px-3 font-mono text-[11px] text-white outline-none focus:border-amber-400/60"
                />
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={handleDummyRegister}
                  className="btn btn-outline mt-3 h-10 w-full border-amber-400/40 text-xs text-amber-200 hover:border-amber-300"
                >
                  {actions.pendingAction === "dummy-register" ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <UserPlus className="h-3.5 w-3.5" />
                  )}
                  Call setUserInfo()
                </button>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/70 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-200">
                  2. Add Referral Count
                </p>
                <p className="mt-1 text-[11px] text-white/45">
                  Increment your dummy DF referral count to unlock level thresholds on DF-only slots.
                </p>
                <div className="mt-3 flex gap-2">
                  <input
                    type="number"
                    min="1"
                    value={dfAddCount}
                    onChange={(e) => setDfAddCount(e.target.value)}
                    className="h-10 flex-1 rounded-xl border border-white/12 bg-black px-3 text-sm text-white outline-none focus:border-amber-400/60"
                  />
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={handleDummyAddRef}
                    className="btn btn-outline h-10 border-amber-400/40 px-4 text-xs text-amber-200 hover:border-amber-300"
                  >
                    {actions.pendingAction === "dummy-refcount" ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Users className="h-3.5 w-3.5" />
                    )}
                    Add Referrals
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
