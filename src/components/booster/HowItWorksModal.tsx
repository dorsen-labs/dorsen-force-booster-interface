"use client";

import { Modal } from "@/components/ui/Modal";
import { Coins, GitFork, Layers3, RefreshCw, ShieldCheck } from "lucide-react";

const STEPS = [
  {
    icon: Layers3,
    title: "1. Choose & Join a Slot",
    body: "Each slot has its own entry fee, cycle reward, treasury fee, and optional multi-level referral pool. Approve USDT and call joining(slotId, referrer).",
  },
  {
    icon: GitFork,
    title: "2. FIFO 2×1 Matrix Placement",
    body: "Every position enters the slot's global FIFO placement queue. It fills the next open Left or Right seat under the head parent position — regardless of who referred you.",
  },
  {
    icon: RefreshCw,
    title: "3. Auto-Complete & Automatic Re-entry",
    body: "As soon as a parent's Left AND Right seats fill, that position marks Completed, credits its Cycle Reward, and automatically enqueues a fresh Re-entry position (cycleNumber + 1).",
  },
  {
    icon: Coins,
    title: "4. Claim Cycle & Referral Rewards",
    body: "Cycle rewards are claimed FIFO per slot via claimCycleCompletedEarning(slotId). Referral rewards are claimed per level via claimReferralRewardEarning(level) with a 20% treasury fee.",
  },
  {
    icon: ShieldCheck,
    title: "5. Slot Access Types",
    body: "DorsenForce-Only slots require a registered ID in the DorsenForce contract (referrals come from DorsenForce). Open slots validate referrer directly inside the Booster contract.",
  },
];

export function HowItWorksModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="Smart contract flow"
      title="How DorsenForceBooster works"
      subtitle="Live 2×1 FIFO matrix & slot-wise reward rules on Polygon Amoy."
      maxWidth="max-w-xl"
    >
      <div className="space-y-3">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.02] p-3.5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-400">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-white">{step.title}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-white/55">{step.body}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
