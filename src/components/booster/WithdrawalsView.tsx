"use client";

import { PageHeading } from "@/components/ui/PageHeading";
import { WithdrawalView } from "@/components/booster/WithdrawalView";
import { ShieldCheck } from "lucide-react";

export function WithdrawalsView() {
  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeading
        eyebrow="Payouts"
        title={
          <>
            Withdraw <span className="text-cyan-gradient">Booster Income</span>
          </>
        }
        description="Move available booster earnings to your wallet. Fee, net amount and the destination address are validated before any confirmation."
        actions={
          <span className="flex items-center gap-1.5 rounded-full border border-purple-600/40 bg-purple-700/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#c4a7ff]">
            <ShieldCheck className="h-3 w-3" />
            UI preview · no live payouts
          </span>
        }
      />
      <WithdrawalView />
    </div>
  );
}
