"use client";

import { formatMoney } from "@/lib/utils";
import { OVERVIEW } from "@/lib/mock-data";
import { ArrowUpRight, Wallet } from "lucide-react";

export function QuickWithdrawCard({ onWithdraw }: { onWithdraw: () => void }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-cyan-500/60 bg-cyan-950/20 p-5">
      <div
        className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(0,213,245,0.16), transparent 68%)" }}
        aria-hidden
      />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
            Payout balance
          </p>
          <h2 className="mt-1 text-xl font-bold text-white">Ready to withdraw</h2>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-400/10 text-cyan-400">
          <Wallet className="h-4 w-4" />
        </span>
      </div>

      <p className="font-display relative mt-4 text-4xl font-bold leading-none text-[#00d5a0] tabular">
        {formatMoney(OVERVIEW.available)}
      </p>
      <p className="relative mt-2 flex items-center gap-1.5 text-[12px] text-white/45">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0]" />
        USDT · BNB Smart Chain
      </p>

      <div className="relative mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-[12px]">
        <span className="text-white/40">Pending withdrawals</span>
        <span className="font-semibold text-white">{formatMoney(OVERVIEW.pendingWithdrawals)}</span>
      </div>

      <button
        type="button"
        onClick={onWithdraw}
        className="btn btn-primary relative mt-4 h-11 w-full px-4 text-[15px]"
      >
        Withdraw funds
        <ArrowUpRight className="h-4 w-4" />
      </button>
      <p className="relative mt-2.5 text-center text-[11px] leading-relaxed text-white/30">
        Withdrawals are preview-only in this UI build.
      </p>
    </section>
  );
}
