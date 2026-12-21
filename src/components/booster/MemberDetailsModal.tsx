"use client";

import { Avatar } from "@/components/ui/Avatar";
import { CopyButton } from "@/components/ui/CopyButton";
import { Modal } from "@/components/ui/Modal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatDate, formatMoney } from "@/lib/utils";
import type { TreeNodeData } from "@/lib/types";
import { CalendarDays, Coins, Layers3, LayoutGrid } from "lucide-react";

export function MemberDetailsModal({
  member,
  positionId,
  onClose,
}: {
  member: TreeNodeData | null;
  positionId: string;
  onClose: () => void;
}) {
  return (
    <Modal
      open={Boolean(member)}
      onClose={onClose}
      eyebrow="Network member"
      title={member?.isOpen ? "Open position slot" : member?.name}
      subtitle={member ? `${positionId} · slot ${member.slot} of 7` : undefined}
      maxWidth="max-w-md"
    >
      {member && (
        <div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black p-4">
            {member.isOpen ? (
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-white/20 text-lg text-white/30">
                +
              </span>
            ) : (
              <Avatar initials={member.initials} gradient={member.gradient} size="lg" ring={false} />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold text-white">{member.name}</p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="font-mono text-[11px] text-cyan-400">{member.id}</span>
                {!member.isOpen && <CopyButton value={member.id} label="Member ID copied" />}
              </div>
            </div>
            <StatusBadge status={member.status} />
          </div>

          {member.isOpen ? (
            <div className="mt-4 rounded-2xl border border-dashed border-white/15 px-4 py-7 text-center">
              <LayoutGrid className="mx-auto h-6 w-6 text-white/25" />
              <p className="mt-2 text-sm font-medium text-white">This slot is waiting to be filled</p>
              <p className="mt-1 text-[12px] leading-relaxed text-white/35">
                When the position fills, this tree completes its 7-ID cycle and automatically
                recycles into a fresh single-tree.
              </p>
            </div>
          ) : (
            <>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <InfoTile icon={Layers3} label="Level" value={`L${member.level}`} />
                <InfoTile icon={Coins} label="Income" value={formatMoney(member.income)} accent />
                <InfoTile
                  icon={CalendarDays}
                  label="Joined"
                  value={member.joined ? formatDate(member.joined) : "—"}
                />
              </div>

              <div className="mt-4 space-y-2.5 rounded-2xl border border-[#311745] bg-black p-4">
                <Row label="Tree position" value={positionId} mono />
                <Row label="Slot" value={`${member.slot} of 7`} />
                <Row label="Structure" value="Single-tree · no cross-line" />
                <Row label="Recycle" value={member.status === "filling" ? "Joining cycle 04" : "Eligible at 7/7"} />
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-white/25">
                Member identities and income values are UI demo data. Production values will come
                from the Booster Income positions API.
              </p>
            </>
          )}
        </div>
      )}
    </Modal>
  );
}

function InfoTile({
  icon: Icon,
  label,
  value,
  accent = false,
}: {
  icon: typeof Layers3;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black p-3">
      <Icon className="h-3.5 w-3.5 text-white/25" />
      <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-white/30">{label}</p>
      <p className={`mt-0.5 truncate text-[12px] font-semibold ${accent ? "text-[#00d5a0]" : "text-white"}`}>
        {value}
      </p>
    </div>
  );
}

function Row({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 text-[12px]">
      <span className="text-white/35">{label}</span>
      <span className={`text-right text-white ${mono ? "font-mono text-[11px]" : ""}`}>{value}</span>
    </div>
  );
}
