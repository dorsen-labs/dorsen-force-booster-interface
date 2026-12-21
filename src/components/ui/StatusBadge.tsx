import { cn } from "@/lib/utils";
import type { BoosterStatus, IncomeStatus, TreeStatus, WithdrawalStatus } from "@/lib/types";

type AnyStatus = BoosterStatus | IncomeStatus | TreeStatus | WithdrawalStatus;

const STYLES: Record<AnyStatus, { label: string; className: string; dot: string }> = {
  active: { label: "Active", className: "badge-green", dot: "bg-[#00d5a0]" },
  filling: { label: "Filling", className: "badge-cyan", dot: "bg-cyan-400" },
  completed: { label: "Completed", className: "badge-blue", dot: "bg-blue-400" },
  recycled: { label: "Recycled", className: "badge-violet", dot: "bg-[#b794ff]" },
  pending: { label: "Pending", className: "badge-cyan", dot: "bg-cyan-400" },
  processing: { label: "Processing", className: "badge-blue", dot: "bg-blue-400" },
  failed: { label: "Failed", className: "badge-red", dot: "bg-red-400" },
};

export function StatusBadge({
  status,
  label,
  dot = true,
  className,
}: {
  status: AnyStatus;
  label?: string;
  dot?: boolean;
  className?: string;
}) {
  const style = STYLES[status];
  return (
    <span className={cn("badge", style.className, className)}>
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} aria-hidden />}
      {label ?? style.label}
    </span>
  );
}

export function statusLabel(status: AnyStatus) {
  return STYLES[status].label;
}
