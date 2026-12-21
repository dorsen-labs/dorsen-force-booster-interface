"use client";

import { useToast } from "@/components/ui/Toast";
import { Modal } from "@/components/ui/Modal";
import { CopyButton } from "@/components/ui/CopyButton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { IncomeTransaction } from "@/lib/types";
import { formatDateTime, formatMoney } from "@/lib/utils";
import { CheckCircle2, Clock3, ExternalLink, ShieldCheck } from "lucide-react";

export function TransactionModal({
  transaction,
  onClose,
}: {
  transaction: IncomeTransaction | null;
  onClose: () => void;
}) {
  const { notify } = useToast();

  return (
    <Modal
      open={Boolean(transaction)}
      onClose={onClose}
      eyebrow="Income receipt"
      title="Transaction details"
      subtitle={transaction ? `${transaction.type} · ${transaction.positionId}` : undefined}
      maxWidth="max-w-md"
    >
      {transaction && (
        <div>
          <div className="rounded-2xl border border-[#311745] bg-gradient-to-b from-cyan-400/[0.05] to-transparent p-5 text-center">
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">Amount credited</p>
            <p className="font-display mt-1.5 text-4xl font-bold text-[#00d5a0] tabular">
              +{formatMoney(transaction.amount)}
            </p>
            <div className="mt-2 flex justify-center">
              <StatusBadge status={transaction.status} />
            </div>
            <p className="mt-2 text-[11px] text-white/30">{formatDateTime(transaction.date)}</p>
          </div>

          <div className="mt-4 space-y-0 rounded-2xl border border-white/10 bg-black px-4">
            <DetailRow label="Transaction ID" value={transaction.id} copy />
            <DetailRow label="Income type" value={transaction.type} />
            <DetailRow label="Position" value={transaction.positionId} copy />
            <DetailRow label="Network" value={`${transaction.network} · BNB Smart Chain`} />
            <DetailRow label="Transaction hash" value={transaction.txHash} copy mono />
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#00d5a0]/20 bg-[#00d5a0]/[0.04] px-3.5 py-3">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00d5a0]/80" />
            <p className="text-[11px] leading-relaxed text-[#a6f5e0]/70">
              {transaction.status === "completed"
                ? "This reward is marked as confirmed in the demo ledger. Production status will be verified against the Booster Income API."
                : "This reward is still pending in the demo ledger. No funds have been settled."}
            </p>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-[10px] text-white/30">
              {transaction.status === "completed" ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-[#00d5a0]" />
              ) : (
                <Clock3 className="h-3.5 w-3.5 text-cyan-400" />
              )}
              Ledger state
            </span>
            <button
              type="button"
              onClick={() => notify("Block explorer links are disabled in this UI preview.", "info")}
              className="btn btn-ghost ml-auto h-8 px-2.5 text-[11px]"
            >
              BscScan
              <ExternalLink className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}

function DetailRow({
  label,
  value,
  copy = false,
  mono = false,
}: {
  label: string;
  value: string;
  copy?: boolean;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/10 py-2.5 last:border-0">
      <span className="shrink-0 text-[11px] text-white/35">{label}</span>
      <span className="flex min-w-0 items-center gap-1">
        <span
          className={`truncate text-right text-[12px] text-white ${mono ? "max-w-[160px] font-mono text-[10px]" : ""}`}
          title={value}
        >
          {mono && value.length > 22 ? `${value.slice(0, 14)}…${value.slice(-8)}` : value}
        </span>
        {copy && <CopyButton value={value} label={`${label} copied`} />}
      </span>
    </div>
  );
}
