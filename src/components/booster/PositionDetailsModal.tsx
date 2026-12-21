"use client";

import { Modal } from "@/components/ui/Modal";
import { SectionHeader } from "@/components/ui/PageHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CopyButton } from "@/components/ui/CopyButton";
import { SevenIdTree } from "@/components/booster/SevenIdTree";
import { INCOME, RECYCLE_EVENTS } from "@/lib/mock-data";
import type { BoosterPosition, IncomeTransaction, TreeNodeData } from "@/lib/types";
import { cn, formatDate, formatDateTime, formatMoney } from "@/lib/utils";
import {
  ArrowUpRight,
  CalendarDays,
  Coins,
  History,
  Layers3,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

export function PositionDetailsModal({
  position,
  onClose,
  onOpenTransaction,
  onViewHistory,
}: {
  position: BoosterPosition | null;
  onClose: () => void;
  onOpenTransaction: (transaction: IncomeTransaction) => void;
  onViewHistory: (position: BoosterPosition) => void;
}) {
  const [selected, setSelected] = useState<TreeNodeData | null>(null);

  useEffect(() => {
    setSelected(null);
  }, [position?.id]);

  const income = position ? INCOME.filter((transaction) => transaction.positionId === position.id) : [];

  return (
    <Modal
      open={Boolean(position)}
      onClose={onClose}
      eyebrow="Booster position"
      title={position ? position.id : "Position details"}
      subtitle={position ? `Single-tree ownership · cycle ${position.cycle} · joined ${formatDate(position.joined)}` : undefined}
      maxWidth="max-w-6xl"
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="hidden items-center gap-1.5 text-[11px] text-white/30 sm:flex">
            <Sparkles className="h-3 w-3 text-cyan-400" />
            Seven slots. One tree. Automatic recycle.
          </p>
          <div className="flex gap-2 sm:justify-end">
            <button type="button" onClick={onClose} className="btn btn-outline h-9 flex-1 px-4 text-[12px] sm:flex-none">
              Close
            </button>
            <button
              type="button"
              onClick={() => position && onViewHistory(position)}
              className="btn btn-primary h-9 flex-1 px-4 text-[12px] sm:flex-none"
            >
              View income
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      }
    >
      {position && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <Metric label="Level" value={`Level ${position.level}`} icon={Layers3} />
            <Metric label="IDs filled" value={`${position.filled} / ${position.members}`} icon={Layers3} />
            <Metric label="Income earned" value={formatMoney(position.income)} icon={Coins} accent />
            <Metric label="Recycle status" value={<StatusBadge status={position.status} />} icon={RefreshCw} />
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.32fr_0.68fr]">
            <section className="rounded-2xl border border-[#311745] bg-black p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white">Complete 7-ID tree</h3>
                  <p className="mt-0.5 text-[11px] text-white/30">
                    Click any node to inspect its slot ownership
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center gap-1 text-[10px] text-white/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0]" /> Active
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-white/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Filling
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-white/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/25" /> Open
                  </span>
                </div>
              </div>

              {selected && (
                <div className="mt-3 flex flex-wrap items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-400/[0.05] px-3.5 py-2 text-[11px]">
                  <span className="font-medium text-white">{selected.name}</span>
                  <span className="font-mono text-cyan-400">{selected.id}</span>
                  <StatusBadge status={selected.status} className="!px-2 !py-0 !text-[9px]" />
                  <span className="ml-auto text-white/30">
                    {selected.joined ? `Joined ${formatDate(selected.joined)}` : "Open slot"}
                  </span>
                </div>
              )}

              <SevenIdTree nodes={position.slots} onSelect={setSelected} className="mt-2" />
            </section>

            <div className="space-y-4">
              <section className="rounded-2xl border border-[#311745] bg-black p-4">
                <SectionHeader title="Recycle history" subtitle="Completed and current cycles" />
                <div className="mt-3 space-y-0">
                  {RECYCLE_EVENTS.map((event, index) => (
                    <div key={event.cycle} className="relative flex gap-2.5 pb-3 last:pb-0">
                      {index < RECYCLE_EVENTS.length - 1 && (
                        <span className="absolute bottom-0 left-[9px] top-4 w-px bg-white/10" aria-hidden />
                      )}
                      <span
                        className={cn(
                          "relative mt-0.5 flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border",
                          event.status === "current"
                            ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-400"
                            : "border-purple-600/40 bg-purple-700/15 text-[#c4a7ff]",
                        )}
                      >
                        {event.status === "current" ? (
                          <RefreshCw className="h-2.5 w-2.5" />
                        ) : (
                          <History className="h-2.5 w-2.5" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[12px] font-medium text-white">
                            Cycle {String(event.cycle).padStart(2, "0")}
                          </p>
                          <span
                            className={cn(
                              "text-[9px] uppercase tracking-[0.08em]",
                              event.status === "current" ? "text-cyan-400" : "text-white/25",
                            )}
                          >
                            {event.status === "current" ? "Current" : "Completed"}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[10px] text-white/30">
                          {event.ids}/7 IDs · {formatDate(event.date)}
                        </p>
                        <p className="text-[11px] font-medium text-[#00d5a0]">{formatMoney(event.reward)} reward</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-[#311745] bg-black p-4">
                <SectionHeader title="Income from this position" subtitle={`${income.length} transactions`} />
                <div className="mt-2 divide-y divide-white/10">
                  {income.slice(0, 4).map((transaction) => (
                    <button
                      key={transaction.id}
                      type="button"
                      onClick={() => onOpenTransaction(transaction)}
                      className="group flex w-full items-center justify-between gap-2 py-2.5 text-left"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[12px] text-white group-hover:text-cyan-400">
                          {transaction.type}
                        </p>
                        <p className="text-[10px] text-white/30">{formatDateTime(transaction.date)}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[12px] font-semibold text-[#00d5a0] tabular">
                          +{formatMoney(transaction.amount)}
                        </span>
                        <ArrowUpRight className="h-3 w-3 text-white/25" />
                      </div>
                    </button>
                  ))}
                  {income.length === 0 && (
                    <div className="py-6 text-center">
                      <p className="text-[12px] text-white/30">No income recorded for this position yet.</p>
                    </div>
                  )}
                </div>
              </section>

              <div className="flex items-center justify-between rounded-full border border-white/10 bg-black px-3.5 py-2.5">
                <span className="flex items-center gap-1.5 text-[10px] text-white/30">
                  <CalendarDays className="h-3 w-3" />
                  Position created
                </span>
                <span className="text-[11px] text-white">{formatDate(position.joined)}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-black px-3.5 py-3">
            <span className="text-[10px] text-white/30">Position ID</span>
            <span className="font-mono text-[11px] text-white">{position.id}</span>
            <CopyButton value={position.id} label="Position ID copied" />
            <span className="ml-auto flex items-center gap-1 text-[10px] text-white/30">
              <span className="h-1 w-1 rounded-full bg-[#00d5a0]" />
              Synced from demo data
            </span>
          </div>
        </div>
      )}
    </Modal>
  );
}

function Metric({
  label,
  value,
  icon: Icon,
  accent = false,
}: {
  label: string;
  value: ReactNode;
  icon: typeof Layers3;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black p-3">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/30">{label}</p>
        <Icon className="h-3.5 w-3.5 text-white/25" />
      </div>
      <div className={cn("mt-1.5 text-[13px] font-semibold text-white", accent && "text-[#00d5a0]")}>
        {value}
      </div>
    </div>
  );
}
