"use client";

import { CopyButton } from "@/components/ui/CopyButton";
import { Modal } from "@/components/ui/Modal";
import { Matrix2x1Tree } from "@/components/booster/Matrix2x1Tree";
import {
  FUNDING_TYPE_LABELS,
  POSITION_STATUS_LABELS,
  explorerAddressUrl,
  formatTimestamp,
  formatUsdt,
} from "@/config/contracts";
import { usePositionTree } from "@/hooks/useBoosterData";
import { cn, shortAddress } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

export function PositionInspectorModal({
  positionId,
  userAddress,
  onClose,
  onNavigatePosition,
}: {
  positionId: bigint | null;
  userAddress?: string;
  onClose: () => void;
  onNavigatePosition: (id: bigint) => void;
}) {
  const { data, isLoading } = usePositionTree(positionId);
  const pos = data?.position ?? null;

  return (
    <Modal
      open={Boolean(positionId)}
      onClose={onClose}
      eyebrow={pos ? `Slot #${pos.slotId.toString()} · 2×1 Matrix` : "Position Inspector"}
      title={positionId ? `Position #${positionId.toString()}` : "Position"}
      subtitle={
        pos
          ? `${FUNDING_TYPE_LABELS[pos.fundingType] ?? "Position"} · Cycle ${String(pos.cycleNumber).padStart(2, "0")}`
          : "Loading live on-chain position data…"
      }
      maxWidth="max-w-2xl"
    >
      <Matrix2x1Tree
        position={pos}
        parent={data?.parent}
        leftChild={data?.leftChild ?? null}
        rightChild={data?.rightChild ?? null}
        userAddress={userAddress}
        loading={isLoading}
        onSelectPosition={(id) => {
          if (id !== positionId) onNavigatePosition(id);
        }}
      />

      {pos && (
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[12px]">
            <span className="text-white/40">Owner</span>
            <span className="flex items-center gap-1.5 font-mono text-white">
              {shortAddress(pos.owner, 6, 4)}
              <CopyButton value={pos.owner} label="Owner copied" />
              <a
                href={explorerAddressUrl(pos.owner)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[12px]">
            <span className="text-white/40">Status</span>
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
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[12px]">
            <span className="text-white/40">Cycle Reward</span>
            <span className="font-bold text-[#00d5a0] tabular">
              {formatUsdt(pos.cycleReward)} USDT
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[12px]">
            <span className="text-white/40">Treasury Fee</span>
            <span className="font-medium text-white tabular">
              {formatUsdt(pos.treasuryFee)} USDT
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[12px]">
            <span className="text-white/40">Created</span>
            <span className="text-white/80">{formatTimestamp(pos.createdAt)}</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[12px]">
            <span className="text-white/40">Completed</span>
            <span className="text-white/80">{formatTimestamp(pos.completedAt)}</span>
          </div>
        </div>
      )}
    </Modal>
  );
}
