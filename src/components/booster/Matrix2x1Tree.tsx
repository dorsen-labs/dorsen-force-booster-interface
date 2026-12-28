"use client";

import {
  FUNDING_TYPE_LABELS,
  POSITION_STATUS_LABELS,
  formatUsdtCompact,
} from "@/config/contracts";
import type { PositionData } from "@/lib/types";
import { cn, shortAddress } from "@/lib/utils";
import { ArrowUp, CheckCircle2, Clock3, Crown, Layers3, Plus, Sparkles } from "lucide-react";

function statusTone(status: number) {
  if (status === 2) {
    return {
      ring: "border-[#00d5a0]/70 shadow-[0_0_30px_-10px_rgba(0,213,160,0.65)]",
      badge: "badge-green",
      dot: "bg-[#00d5a0]",
    };
  }
  if (status === 1) {
    return {
      ring: "border-[#f5c852]/75 shadow-[0_0_32px_-8px_rgba(245,200,82,0.52)]",
      badge: "badge-green",
      dot: "bg-[#00d5a0]",
    };
  }
  return {
    ring: "border-purple-400/55 shadow-[0_0_26px_-10px_rgba(139,61,255,0.55)]",
    badge: "badge-violet",
    dot: "bg-[#c4a7ff]",
  };
}

export function Matrix2x1Tree({
  position,
  parent,
  leftChild,
  rightChild,
  userAddress,
  loading = false,
  onSelectPosition,
  className,
}: {
  position: PositionData | null;
  parent?: PositionData | null;
  leftChild: PositionData | null;
  rightChild: PositionData | null;
  userAddress?: string;
  loading?: boolean;
  onSelectPosition?: (id: bigint) => void;
  className?: string;
}) {
  if (loading) {
    return (
      <div
        className={cn(
          "flex min-h-[300px] items-center justify-center rounded-3xl border border-[#f5c852]/15 bg-[#090714]/70",
          className,
        )}
      >
        <div className="flex flex-col items-center gap-3 text-white/45">
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#f5c852]/30 border-t-[#f5c852]" />
          <p className="text-xs uppercase tracking-[0.18em]">Loading 2×1 matrix…</p>
        </div>
      </div>
    );
  }

  if (!position) {
    return (
      <div
        className={cn(
          "flex min-h-[280px] flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-[#f5c852]/25 bg-[#090714]/65 p-6 text-center",
          className,
        )}
      >
        <Layers3 className="h-8 w-8 text-[#f5c852]/40" />
        <p className="text-sm font-semibold text-white/80">No position selected</p>
        <p className="max-w-xs text-xs text-white/45">
          Join this slot or enter a Position ID to inspect its live 2×1 tree on Polygon Amoy.
        </p>
      </div>
    );
  }

  const filled = (leftChild ? 1 : 0) + (rightChild ? 1 : 0);
  const pct = filled * 50;
  const isMine =
    Boolean(userAddress) && position.owner.toLowerCase() === userAddress?.toLowerCase();
  const rootTone = statusTone(position.status);

  return (
    <div className={cn("relative select-none py-3", className)}>
      {/* Optional Parent link */}
      {parent && (
        <div className="mb-3 flex justify-center">
          <button
            type="button"
            onClick={() => onSelectPosition?.(parent.id)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#f5c852]/30 bg-[#100d21]/85 px-3 py-1 text-[11px] text-white/70 transition hover:border-[#f5c852] hover:text-white"
          >
            <ArrowUp className="h-3 w-3 text-[#f5c852]" />
            Parent Pos #{parent.id.toString()} · {shortAddress(parent.owner, 5, 3)}
          </button>
        </div>
      )}

      {/* Top (Parent) Node */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => onSelectPosition?.(position.id)}
          className={cn(
            "group relative w-full max-w-[310px] rounded-[24px] border bg-[#0d0a1a]/92 p-4 text-left backdrop-blur-md transition hover:-translate-y-0.5",
            rootTone.ring,
          )}
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-20 rounded-t-[24px]"
            style={{
              background:
                "radial-gradient(240px 80px at 50% 0%, rgba(245,200,82,0.18), transparent 72%)",
            }}
            aria-hidden
          />
          <div className="relative flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#3b82f6] via-[#6d28d9] to-[#4c1d95] text-white shadow-[0_0_18px_-4px_rgba(99,102,241,0.85),inset_0_1px_0_rgba(255,255,255,0.35)]">
                {position.fundingType === 0 ? (
                  <Crown className="h-4.5 w-4.5" />
                ) : (
                  <Sparkles className="h-4.5 w-4.5" />
                )}
              </span>
              <div>
                <p className="font-mono text-[14px] font-bold text-white">
                  POS #{position.id.toString()}
                </p>
                <p className="text-[11px] text-white/50">
                  Cycle {String(position.cycleNumber).padStart(2, "0")} ·{" "}
                  {FUNDING_TYPE_LABELS[position.fundingType] ?? "Unknown"}
                </p>
              </div>
            </div>
            <span className={cn("badge text-[10px]", rootTone.badge)}>
              <span className={cn("h-1.5 w-1.5 rounded-full", rootTone.dot)} />
              {POSITION_STATUS_LABELS[position.status] ?? "Unknown"}
            </span>
          </div>

          <div className="relative mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px]">
            <span className="font-mono text-white/80">
              {shortAddress(position.owner, 6, 4)}
              {isMine && (
                <span className="ml-1.5 rounded-full bg-[#f5c852]/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#ffe58f]">
                  You
                </span>
              )}
            </span>
            <span className="font-bold text-[#ffe58f] tabular">{filled}/2 filled</span>
          </div>

          <div className="relative mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#f5c852] via-[#38bdf8] to-[#00d5a0] transition-all duration-500"
              style={{ width: `${Math.max(pct, 6)}%` }}
            />
          </div>

          {position.status === 2 && (
            <p className="relative mt-2 flex items-center justify-between text-[11px] text-[#8cffe1]">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" />
                Cycle completed
              </span>
              <span className="font-bold tabular">
                +{formatUsdtCompact(position.cycleReward)} USDT
              </span>
            </p>
          )}
        </button>
      </div>

      {/* Animated Golden Dashed SVG Branches */}
      <svg
        viewBox="0 0 400 58"
        className="mx-auto block h-14 w-full max-w-[460px]"
        fill="none"
        aria-hidden
      >
        <path
          d="M 200 0 L 200 22 Q 200 32 190 32 L 106 32 Q 96 32 96 42 L 96 58"
          stroke={leftChild ? "rgba(0,213,160,0.85)" : "rgba(245,200,82,0.55)"}
          strokeWidth={leftChild ? "2.4" : "1.6"}
          strokeDasharray="6 5"
          className="animate-flow"
        />
        <path
          d="M 200 0 L 200 22 Q 200 32 210 32 L 294 32 Q 304 32 304 42 L 304 58"
          stroke={rightChild ? "rgba(0,213,160,0.85)" : "rgba(245,200,82,0.55)"}
          strokeWidth={rightChild ? "2.4" : "1.6"}
          strokeDasharray="6 5"
          className="animate-flow"
        />
        <circle cx="200" cy="4" r="4" fill="#f5c852" />
        <circle
          cx="96"
          cy="54"
          r="3.5"
          fill={leftChild ? "#00d5a0" : "rgba(245,200,82,0.7)"}
        />
        <circle
          cx="304"
          cy="54"
          r="3.5"
          fill={rightChild ? "#00d5a0" : "rgba(245,200,82,0.7)"}
        />
      </svg>

      {/* Child Slots (Left & Right) */}
      <div className="mx-auto grid max-w-[540px] grid-cols-2 gap-3 sm:gap-5">
        <ChildSlotCard
          label="Left Seat (1/2)"
          child={leftChild}
          userAddress={userAddress}
          onSelect={onSelectPosition}
        />
        <ChildSlotCard
          label="Right Seat (2/2)"
          child={rightChild}
          userAddress={userAddress}
          onSelect={onSelectPosition}
          triggersRecycle
        />
      </div>
    </div>
  );
}

function ChildSlotCard({
  label,
  child,
  userAddress,
  onSelect,
  triggersRecycle = false,
}: {
  label: string;
  child: PositionData | null;
  userAddress?: string;
  onSelect?: (id: bigint) => void;
  triggersRecycle?: boolean;
}) {
  if (!child) {
    return (
      <div className="flex min-h-[118px] flex-col items-center justify-center gap-1.5 rounded-[22px] border border-dashed border-[#f5c852]/32 bg-[#0c091a]/72 p-3.5 text-center backdrop-blur-sm transition hover:border-[#f5c852]/55">
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white/60">
          <Plus className="h-4 w-4" />
        </span>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/75">{label}</p>
        <p className="text-[10px] text-white/40">
          {triggersRecycle ? "Completes & re-enters" : "Open FIFO seat"}
        </p>
      </div>
    );
  }

  const tone = statusTone(child.status);
  const isMine =
    Boolean(userAddress) && child.owner.toLowerCase() === userAddress?.toLowerCase();

  return (
    <button
      type="button"
      onClick={() => onSelect?.(child.id)}
      className={cn(
        "flex min-h-[118px] flex-col justify-between rounded-[22px] border bg-[#0d0a1a]/92 p-3.5 text-left backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#f5c852]",
        tone.ring,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#f5c852]/75">
            {label}
          </p>
          <p className="mt-0.5 font-mono text-[13px] font-bold text-white">
            POS #{child.id.toString()}
          </p>
        </div>
        {child.status === 2 ? (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00d5a0]" />
        ) : (
          <Clock3 className="h-4 w-4 shrink-0 text-[#f5c852]" />
        )}
      </div>

      <div className="mt-2 space-y-1">
        <p className="font-mono text-[11px] text-white/80">
          {shortAddress(child.owner, 6, 4)}
          {isMine && (
            <span className="ml-1.5 rounded-full bg-[#f5c852]/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#ffe58f]">
              You
            </span>
          )}
        </p>
        <div className="flex items-center justify-between text-[10px]">
          <span className="text-white/45">
            C{String(child.cycleNumber).padStart(2, "0")} ·{" "}
            {child.fundingType === 2 ? "Re-entry" : child.fundingType === 0 ? "Root" : "Join"}
          </span>
          <span className="font-bold text-white/75">
            {POSITION_STATUS_LABELS[child.status]}
          </span>
        </div>
      </div>
    </button>
  );
}
