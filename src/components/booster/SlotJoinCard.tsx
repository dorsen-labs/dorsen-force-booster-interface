"use client";

import { CopyButton } from "@/components/ui/CopyButton";
import {
  ZERO_ADDRESS,
  bpsToPercent,
  formatUsdt,
  isValidAddress,
} from "@/config/contracts";
import { useBoosterActions } from "@/hooks/useBoosterActions";
import { useValidReferrerCheck } from "@/hooks/useBoosterData";
import type { DorsenForceUserData, SlotData, UserSlotData } from "@/lib/types";
import { cn, shortAddress } from "@/lib/utils";
import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import {
  AlertTriangle,
  CheckCircle2,
  Coins,
  Loader2,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Wallet,
} from "lucide-react";
import { useState } from "react";

export function SlotJoinCard({
  slot,
  userSlot,
  usdtBalance = 0n,
  usdtAllowance = 0n,
  dorsenForceUser,
  onInspectPosition,
}: {
  slot: SlotData;
  userSlot?: UserSlotData;
  usdtBalance?: bigint;
  usdtAllowance?: bigint;
  dorsenForceUser?: DorsenForceUserData;
  onInspectPosition?: (positionId: bigint) => void;
}) {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const actions = useBoosterActions();
  const [customReferrer, setCustomReferrer] = useState<string>("");

  const effectiveReferrer = slot.isDorsenForceUserOnly
    ? ZERO_ADDRESS
    : (customReferrer.trim() || slot.root);

  const { data: referrerValid, isFetching: checkingRef } = useValidReferrerCheck(
    slot.isDorsenForceUserOnly ? null : slot.id,
    effectiveReferrer,
  );

  const alreadyJoined = Boolean(userSlot && userSlot.totalCyclesCreated > 0n);
  const needsApproval = usdtAllowance < slot.entryFee;
  const hasEnoughBalance = usdtBalance >= slot.entryFee;
  const dfRegistered = Boolean(dorsenForceUser && dorsenForceUser.id > 0n);
  const isBusy = actions.pendingAction !== null;

  const handleRegisterDf = async () => {
    if (!address) return open();
    await actions.registerDummyUser(address as `0x${string}`, slot.root, 0n);
  };

  const handleApprove = async () => {
    await actions.approveUsdt(slot.entryFee);
  };

  const handleJoin = async () => {
    if (!slot.isDorsenForceUserOnly && !isValidAddress(effectiveReferrer)) return;
    await actions.joinSlot(slot.id, effectiveReferrer as `0x${string}`);
  };

  const handleClaim = async () => {
    await actions.claimCycleReward(slot.id);
  };

  return (
    <section className="luxury-card-purple overflow-hidden rounded-[28px] p-5 sm:p-6">
      <div
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(139,61,255,0.28), rgba(245,200,82,0.08) 55%, transparent 72%)",
        }}
        aria-hidden
      />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#f5c852]/85">
            Slot #{slot.id} · {slot.isDorsenForceUserOnly ? "DF Members Only" : "Open Access"}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-white">
            {slot.name.trim() || `Slot ${slot.id}`}
          </h3>
        </div>
        <span className={cn("badge", slot.active ? "badge-violet" : "badge-red")}>
          {slot.active ? "Active" : "Paused"}
        </span>
      </div>

      {/* Key Metrics 2×2 */}
      <div className="relative mt-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border border-white/10 bg-[#0b0918]/85 p-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/45">
            Entry Fee
          </p>
          <p className="mt-1 font-display text-xl font-bold text-white tabular">
            {formatUsdt(slot.entryFee)} <span className="text-xs text-white/45">USDT</span>
          </p>
        </div>
        <div className="rounded-2xl border border-[#f5c852]/30 bg-[#f5c852]/[0.06] p-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#f5c852]/80">
            Cycle Reward
          </p>
          <p className="mt-1 font-display text-xl font-bold text-[#ffe58f] tabular">
            {formatUsdt(slot.cycleReward)} <span className="text-xs text-[#f5c852]/65">USDT</span>
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0b0918]/85 p-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/45">
            Treasury Fee
          </p>
          <p className="mt-1 font-display text-lg font-bold text-white tabular">
            {formatUsdt(slot.treasuryFee)} <span className="text-xs text-white/45">USDT</span>
          </p>
        </div>
        <div className="rounded-2xl border border-purple-500/30 bg-purple-700/[0.12] p-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#d4baff]">
            Ref. Pool
          </p>
          <p className="mt-1 font-display text-lg font-bold text-[#e5d6ff] tabular">
            {slot.isReferralRewardProvide
              ? `${formatUsdt(slot.referralRewardProvideFee)} USDT`
              : "None"}
          </p>
        </div>
      </div>

      {/* Referral Levels Breakdown */}
      {slot.isReferralRewardProvide && slot.referralRewardPercentages.length > 0 && (
        <div className="relative mt-3 flex flex-wrap gap-1.5">
          {slot.referralRewardPercentages.map((lvl, idx) => (
            <span
              key={idx}
              className="rounded-full border border-purple-400/35 bg-gradient-to-r from-[#581c87]/70 to-[#7e22ce]/55 px-2.5 py-0.5 text-[10px] font-bold text-[#f0e6ff]"
            >
              L{idx + 1}: {bpsToPercent(lvl.percent)} ({lvl.requiredDirect}d)
            </span>
          ))}
        </div>
      )}

      {/* Root Info */}
      <div className="relative mt-3 flex items-center justify-between rounded-2xl border border-white/10 bg-[#090714]/90 px-3 py-2 text-[11px]">
        <span className="text-white/45">Slot Root</span>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-white/85">{shortAddress(slot.root, 6, 4)}</span>
          <CopyButton value={slot.root} label="Root copied" />
        </div>
      </div>

      {/* Action Area */}
      <div className="relative mt-4 space-y-3">
        {!isConnected ? (
          <button type="button" onClick={() => open()} className="btn btn-primary h-11 w-full">
            <Wallet className="h-4 w-4" />
            Connect Wallet to Join
          </button>
        ) : alreadyJoined && userSlot ? (
          <div className="space-y-3">
            <div className="rounded-2xl border border-[#00d5a0]/35 bg-[#00d5a0]/[0.07] p-3.5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#8cffe1]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Joined · Pos #{userSlot.currentPositionId.toString()}
                </span>
                {onInspectPosition && userSlot.currentPositionId > 0n && (
                  <button
                    type="button"
                    onClick={() => onInspectPosition(userSlot.currentPositionId)}
                    className="text-[11px] font-semibold text-[#ffe58f] hover:text-white"
                  >
                    Inspect tree
                  </button>
                )}
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2 text-center text-[11px]">
                <div className="rounded-xl bg-black/45 py-1.5">
                  <p className="text-white/40">Created</p>
                  <p className="font-bold text-white tabular">
                    {userSlot.totalCyclesCreated.toString()}
                  </p>
                </div>
                <div className="rounded-xl bg-black/45 py-1.5">
                  <p className="text-white/40">Completed</p>
                  <p className="font-bold text-[#00d5a0] tabular">
                    {userSlot.totalCyclesCompleted.toString()}
                  </p>
                </div>
                <div className="rounded-xl bg-black/45 py-1.5">
                  <p className="text-white/40">Claimed</p>
                  <p className="font-bold text-[#ffe58f] tabular">
                    {userSlot.claimedCycleCount.toString()}
                  </p>
                </div>
              </div>
            </div>

            {userSlot.canClaim ? (
              <button
                type="button"
                onClick={handleClaim}
                disabled={isBusy}
                className="btn btn-primary h-11 w-full"
              >
                {actions.pendingAction === `claim-cycle-${slot.id}` ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Coins className="h-4 w-4" />
                )}
                Claim {formatUsdt(userSlot.claimReward)} USDT (Cycle #
                {userSlot.claimCycleNumber.toString()})
              </button>
            ) : (
              <p className="rounded-2xl border border-white/10 bg-[#0b0918]/75 px-3.5 py-2.5 text-center text-[11px] text-white/50">
                Fill both Left & Right seats on your active position to unlock{" "}
                <span className="font-bold text-[#ffe58f]">{formatUsdt(slot.cycleReward)} USDT</span>{" "}
                + auto re-entry.
              </p>
            )}
          </div>
        ) : (
          <>
            {/* DF-Only gate */}
            {slot.isDorsenForceUserOnly && !dfRegistered && (
              <div className="rounded-2xl border border-[#f5c852]/35 bg-[#f5c852]/[0.07] p-3">
                <div className="flex items-start gap-2 text-[11px] text-[#ffe8a3]/90">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f5c852]" />
                  <p>
                    Your wallet is not registered on <strong>DorsenForceDummy</strong> yet (ID = 0).
                    Slot #{slot.id} requires registration before joining.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRegisterDf}
                  disabled={isBusy}
                  className="btn btn-outline mt-2.5 h-9 w-full text-xs"
                >
                  {actions.pendingAction === "dummy-register" ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <UserPlus className="h-3.5 w-3.5" />
                  )}
                  Register Testnet DF ID
                </button>
              </div>
            )}

            {/* Referrer input for Open slots */}
            {!slot.isDorsenForceUserOnly && (
              <div>
                <div className="mb-1.5 flex items-center justify-between text-[11px]">
                  <label htmlFor={`ref-${slot.id}`} className="text-white/60">
                    Referrer address
                  </label>
                  <button
                    type="button"
                    onClick={() => setCustomReferrer(slot.root)}
                    className="font-semibold text-[#60a5fa] hover:text-[#ffe58f]"
                  >
                    Use slot root
                  </button>
                </div>
                <div className="flex h-10 items-center rounded-2xl border border-white/15 bg-[#080612] px-3 focus-within:border-[#f5c852]/70">
                  <input
                    id={`ref-${slot.id}`}
                    value={customReferrer}
                    onChange={(e) => setCustomReferrer(e.target.value)}
                    placeholder={shortAddress(slot.root, 10, 8)}
                    className="min-w-0 flex-1 bg-transparent font-mono text-[11px] text-white outline-none placeholder:text-white/35"
                  />
                  {checkingRef ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-white/40" />
                  ) : referrerValid ? (
                    <ShieldCheck className="h-3.5 w-3.5 text-[#00d5a0]" />
                  ) : isValidAddress(effectiveReferrer) ? (
                    <AlertTriangle className="h-3.5 w-3.5 text-red-400" />
                  ) : null}
                </div>
                {referrerValid === false && isValidAddress(effectiveReferrer) && (
                  <p className="mt-1 text-[10px] text-red-300">
                    Address is neither the slot root nor a joined user.
                  </p>
                )}
              </div>
            )}

            {/* Balance & Allowance info */}
            <div className="flex items-center justify-between text-[11px] text-white/50">
              <span>
                Your USDT: <strong className="text-white tabular">{formatUsdt(usdtBalance)}</strong>
              </span>
              <span>
                Allowance:{" "}
                <strong className="text-white tabular">{formatUsdt(usdtAllowance)}</strong>
              </span>
            </div>

            {!hasEnoughBalance && (
              <p className="text-[11px] text-[#ff8fa3]">
                Need {formatUsdt(slot.entryFee)} USDT to join this slot.
              </p>
            )}

            {/* Luminous Gold Primary Action Button */}
            {needsApproval ? (
              <button
                type="button"
                onClick={handleApprove}
                disabled={isBusy || !slot.active}
                className="btn btn-primary h-12 w-full text-[15px]"
              >
                {actions.pendingAction?.startsWith("approve-") ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ShieldCheck className="h-4 w-4" />
                )}
                1. Approve {formatUsdt(slot.entryFee)} USDT
              </button>
            ) : (
              <button
                type="button"
                onClick={handleJoin}
                disabled={
                  isBusy ||
                  !slot.active ||
                  !hasEnoughBalance ||
                  (slot.isDorsenForceUserOnly && !dfRegistered) ||
                  (!slot.isDorsenForceUserOnly && referrerValid === false)
                }
                className="btn btn-primary h-12 w-full text-[15px]"
              >
                {actions.pendingAction === `join-${slot.id}` ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                Join Slot #{slot.id} · {formatUsdt(slot.entryFee)} USDT
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
