"use client";

import { Matrix2x1Tree } from "@/components/booster/Matrix2x1Tree";
import { CopyButton } from "@/components/ui/CopyButton";
import { PageHeading, SectionHeader } from "@/components/ui/PageHeading";
import { explorerAddressUrl, formatUsdtCompact } from "@/config/contracts";
import { usePositionTree, useReferralTree } from "@/hooks/useBoosterData";
import type { SlotData, UserSlotData } from "@/lib/types";
import { cn, shortAddress } from "@/lib/utils";
import { ExternalLink, Layers3, Search, Users } from "lucide-react";
import { useState } from "react";

export function LiveMatrixView({
  slots,
  selectedSlotId,
  onSelectSlot,
  userSlots,
  userAddress,
  onInspectPosition,
}: {
  slots: SlotData[];
  selectedSlotId: number;
  onSelectSlot: (slotId: number) => void;
  userSlots: Record<number, UserSlotData>;
  userAddress?: string;
  onInspectPosition: (id: bigint) => void;
}) {
  const activeSlot = slots.find((s) => s.id === selectedSlotId) ?? slots[0] ?? null;
  const activeUserSlot = activeSlot ? userSlots[activeSlot.id] : undefined;

  const [manualId, setManualId] = useState("");
  const [selectedRefLevel, setSelectedRefLevel] = useState(1);

  const defaultPosId =
    activeUserSlot && activeUserSlot.currentPositionId > 0n
      ? activeUserSlot.currentPositionId
      : activeSlot?.rootPositionId ?? null;

  const [overridePosId, setOverridePosId] = useState<bigint | null>(null);
  const currentPosId = overridePosId ?? defaultPosId;

  const { data: treeData, isLoading } = usePositionTree(currentPosId);
  const { data: refTree } = useReferralTree(selectedRefLevel);

  const jumpToManual = () => {
    const cleaned = manualId.trim();
    if (/^\d+$/.test(cleaned) && BigInt(cleaned) > 0n) {
      setOverridePosId(BigInt(cleaned));
    }
  };

  return (
    <div className="space-y-5">
      <PageHeading
        eyebrow="Live matrix & queue explorer"
        title={
          <>
            2×1 <span className="text-cyan-gradient">Matrix Tree</span>
          </>
        }
        description="Inspect any position ID on-chain, walk parent/left/right links, monitor FIFO queues, and view your referral upline & downline."
      />

      {/* Slot Selector + Position ID Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {slots.map((slot) => (
            <button
              key={slot.id}
              type="button"
              onClick={() => {
                onSelectSlot(slot.id);
                setOverridePosId(null);
              }}
              className={cn(
                "flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-bold transition",
                activeSlot?.id === slot.id
                  ? "df-pill-active border-[#ffe58f]/80 text-[#191002]"
                  : "border-white/12 bg-[#0c0a18] text-white/70 hover:border-[#f5c852]/55 hover:text-white",
              )}
            >
              <Layers3 className="h-3.5 w-3.5" />
              Slot #{slot.id} · {slot.name.trim()}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex h-10 items-center rounded-full border border-white/12 bg-black px-3.5 focus-within:border-cyan-400/60">
            <Search className="mr-2 h-3.5 w-3.5 text-white/35" />
            <input
              value={manualId}
              onChange={(e) => setManualId(e.target.value.replace(/\D/g, ""))}
              onKeyDown={(e) => e.key === "Enter" && jumpToManual()}
              placeholder="Position ID…"
              className="w-28 bg-transparent font-mono text-xs text-white outline-none placeholder:text-white/30"
            />
          </div>
          <button
            type="button"
            onClick={jumpToManual}
            className="btn btn-outline h-10 px-4 text-xs"
          >
            Jump
          </button>
          {overridePosId && (
            <button
              type="button"
              onClick={() => {
                setOverridePosId(null);
                setManualId("");
              }}
              className="btn btn-ghost h-10 px-3 text-xs text-cyan-400"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Main Matrix Panel */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <section className="luxury-card overflow-hidden rounded-[28px] p-5 md:p-7 xl:col-span-8">
          <div
            className="pointer-events-none absolute inset-0 rounded-[28px] bg-cover bg-bottom opacity-55"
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
          <div className="relative">
          <SectionHeader
            title={
              currentPosId
                ? `Inspecting Position #${currentPosId.toString()}`
                : "2×1 Position Tree"
            }
            subtitle={
              activeSlot
                ? `Slot #${activeSlot.id} (${activeSlot.name.trim()}) · Click any node to navigate`
                : ""
            }
            action={
              currentPosId && (
                <button
                  type="button"
                  onClick={() => onInspectPosition(currentPosId)}
                  className="btn btn-outline h-8 px-3 text-xs"
                >
                  Details
                </button>
              )
            }
          />

          <Matrix2x1Tree
            position={treeData?.position ?? null}
            parent={treeData?.parent ?? null}
            leftChild={treeData?.leftChild ?? null}
            rightChild={treeData?.rightChild ?? null}
            userAddress={userAddress}
            loading={isLoading}
            onSelectPosition={(id) => setOverridePosId(id)}
            className="mt-4"
          />
          </div>
        </section>

        {/* FIFO Queue State */}
        <section className="space-y-4 xl:col-span-4">
          {activeSlot && (
            <div className="luxury-card rounded-[28px] p-5">
              <SectionHeader
                title="FIFO Queue State"
                subtitle={`Slot #${activeSlot.id} live pointers`}
              />
              <div className="mt-4 space-y-2.5 text-[12px]">
                <QueueRow label="Placement Head" value={activeSlot.placementHead.toString()} />
                <QueueRow label="Placement Tail" value={activeSlot.placementTail.toString()} />
                <QueueRow
                  label="Placement Pending"
                  value={activeSlot.placementPending.toString()}
                  accent="text-cyan-400"
                />
                <div className="my-2 border-t border-white/10" />
                <QueueRow label="Parent Head" value={activeSlot.parentHead.toString()} />
                <QueueRow label="Parent Tail" value={activeSlot.parentTail.toString()} />
                <QueueRow
                  label="Open Parents Waiting"
                  value={activeSlot.parentPending.toString()}
                  accent="text-[#c4a7ff]"
                />
                <div className="my-2 border-t border-white/10" />
                <QueueRow
                  label="Root Position ID"
                  value={`#${activeSlot.rootPositionId.toString()}`}
                />
                <QueueRow
                  label="Slot Entry Fee"
                  value={`${formatUsdtCompact(activeSlot.entryFee)} USDT`}
                />
                <QueueRow
                  label="Completed Matrices"
                  value={activeSlot.totalCompletedMatrices.toString()}
                  accent="text-[#00d5a0]"
                />
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Referral Upline & Downline Tree */}
      <section className="luxury-card rounded-[28px] p-5 sm:p-6">
        <SectionHeader
          title="Referral Tree (Booster Internal)"
          subtitle="Live upline chain & level-wise downline addresses from getReferralUplineTree / getDownlineReferralAtLevel"
          action={
            <div className="flex flex-wrap gap-1.5">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedRefLevel(lvl)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-[11px] font-bold transition",
                    selectedRefLevel === lvl
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                      : "border-white/10 bg-white/[0.02] text-white/50 hover:text-white",
                  )}
                >
                  L{lvl}
                </button>
              ))}
            </div>
          }
        />

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-400">
              <Users className="h-3.5 w-3.5" />
              Upline Chain (Up to 10)
            </p>
            {!userAddress ? (
              <p className="mt-3 text-xs text-white/40">Connect wallet to view uplines.</p>
            ) : !refTree?.upline.length ? (
              <p className="mt-3 text-xs text-white/40">
                No internal upline recorded yet (join an open slot to link your referrer).
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {refTree.upline.map((addr, idx) => (
                  <div
                    key={`${addr}-${idx}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-black px-3 py-2 text-[12px]"
                  >
                    <span className="text-white/45">Level {idx + 1}</span>
                    <span className="flex items-center gap-1.5 font-mono text-white">
                      {shortAddress(addr, 8, 6)}
                      <CopyButton value={addr} />
                      <a
                        href={explorerAddressUrl(addr)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400 hover:text-white"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#c4a7ff]">
              <Users className="h-3.5 w-3.5" />
              Level {selectedRefLevel} Downline
            </p>
            {!userAddress ? (
              <p className="mt-3 text-xs text-white/40">Connect wallet to view downlines.</p>
            ) : !refTree?.downline.length ? (
              <p className="mt-3 text-xs text-white/40">
                No referrals at Level {selectedRefLevel} yet.
              </p>
            ) : (
              <div className="mt-3 max-h-60 space-y-2 overflow-y-auto">
                {refTree.downline.map((addr, idx) => (
                  <div
                    key={`${addr}-${idx}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-black px-3 py-2 text-[12px]"
                  >
                    <span className="text-white/45">#{idx + 1}</span>
                    <span className="flex items-center gap-1.5 font-mono text-white">
                      {shortAddress(addr, 8, 6)}
                      <CopyButton value={addr} />
                      <a
                        href={explorerAddressUrl(addr)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400 hover:text-white"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function QueueRow({
  label,
  value,
  accent = "text-white",
}: {
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-white/45">{label}</span>
      <span className={cn("font-mono font-bold tabular", accent)}>{value}</span>
    </div>
  );
}
