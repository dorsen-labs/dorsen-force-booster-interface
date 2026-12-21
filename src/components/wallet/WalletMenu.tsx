"use client";

import { Avatar } from "@/components/ui/Avatar";
import { CopyButton } from "@/components/ui/CopyButton";
import { useToast } from "@/components/ui/Toast";
import { cn, shortAddress } from "@/lib/utils";
import { DEMO_USER, OVERVIEW } from "@/lib/mock-data";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  LogOut,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function WalletMenu({
  connected,
  onConnect,
  onDisconnect,
}: {
  connected: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const { notify } = useToast();

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  if (!connected) {
    return (
      <button type="button" onClick={onConnect} className="btn btn-primary h-10 px-4 sm:px-5">
        <Wallet className="h-4 w-4" />
        <span className="hidden sm:inline">Connect Wallet</span>
        <span className="sm:hidden">Connect</span>
      </button>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={cn(
          "group flex h-10 items-center gap-2 rounded-full border p-1 pr-2.5 transition sm:pr-3",
          open
            ? "border-cyan-400/60 bg-cyan-400/[0.06]"
            : "border-white/12 bg-black hover:border-cyan-400/40",
        )}
      >
        <span className="relative">
          <Avatar initials={DEMO_USER.initials} gradient="from-[#287bff] to-[#7b19d8]" size="sm" ring={false} />
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-black bg-[#00d5a0]" />
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-[11px] font-semibold leading-tight text-white">
            {shortAddress(DEMO_USER.wallet)}
          </span>
          <span className="block text-[10px] leading-tight text-white/35 tabular">
            {OVERVIEW.walletBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })} USDT
          </span>
        </span>
        <ChevronDown
          className={cn("hidden h-3.5 w-3.5 text-white/30 transition sm:block", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.985 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute right-0 top-[calc(100%+10px)] z-50 w-[304px] overflow-hidden rounded-3xl border border-[#4b1e78] bg-black p-0 shadow-[0_30px_80px_-30px_rgba(0,0,0,1)]"
          >
            <div className="relative border-b border-white/10 px-4 py-4">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-20"
                style={{ background: "radial-gradient(280px 80px at 50% 0%, rgba(0,213,245,0.1), transparent 70%)" }}
                aria-hidden
              />
              <div className="flex items-center gap-2.5">
                <Avatar initials={DEMO_USER.initials} gradient="from-[#287bff] to-[#7b19d8]" size="md" ring={false} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">{DEMO_USER.name}</p>
                  <p className="flex items-center gap-1 text-[11px] text-[#00d5a0]">
                    <ShieldCheck className="h-3 w-3" />
                    Verified · {DEMO_USER.tier}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-full border border-white/10 bg-white/[0.025] px-3 py-2">
                <span className="font-mono text-[10px] text-white/55">{shortAddress(DEMO_USER.wallet, 10, 6)}</span>
                <CopyButton value={DEMO_USER.wallet} />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px]">
                <span className="text-white/30">Network</span>
                <span className="flex items-center gap-1.5 text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0]" />
                  {DEMO_USER.network}
                </span>
              </div>
            </div>

            <div className="p-2">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  notify("Explorer links are disabled in this UI preview.", "info");
                }}
                className="flex w-full items-center gap-2.5 rounded-full px-3 py-2.5 text-left text-[12px] text-white/50 transition hover:bg-white/5 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View on BscScan
                <span className="ml-auto rounded-full border border-purple-600/40 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] text-[#c4a7ff]">
                  Demo
                </span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onDisconnect();
                }}
                className="flex w-full items-center gap-2.5 rounded-full px-3 py-2.5 text-left text-[12px] text-white/50 transition hover:bg-red-500/10 hover:text-red-200"
              >
                <LogOut className="h-3.5 w-3.5" />
                Disconnect
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
