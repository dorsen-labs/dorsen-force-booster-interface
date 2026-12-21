"use client";

import { NAV_ITEMS } from "@/components/layout/Sidebar";
import { WalletMenu } from "@/components/wallet/WalletMenu";
import { useToast } from "@/components/ui/Toast";
import type { ViewKey } from "@/lib/types";
import { Bell, Menu ,ArrowUpRight} from "lucide-react";

export function Topbar({
  view,
  connected,
  onMenu,
  onConnect,
  onDisconnect,
}: {
  view: ViewKey;
  connected: boolean;
  onMenu: () => void;
  onConnect: () => void;
  onDisconnect: () => void;
}) {
  const { notify } = useToast();
  const current = NAV_ITEMS.find((item) => item.key === view) ?? NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-40 border-b border-[#311745] bg-black/85 backdrop-blur-xl">
      <div className="flex min-h-[74px] items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onMenu}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#311745] text-white/80 transition hover:border-cyan-400/60 hover:text-white lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" strokeWidth={1.8} />
        </button>

        <div className="min-w-0">
          <p className="truncate text-[12px] uppercase leading-tight tracking-[0.03em] text-white sm:text-[15px]">
            Welcome to the Dorsen Force{" "}
            <span className="hidden text-cyan-400 sm:inline">— the wealth machine</span>
          </p>
          <p className="mt-1 truncate text-[11px] uppercase tracking-[0.14em] text-white/40">
            {current.label} <span className="hidden sm:inline">· Alex Kim · DF-884219</span>
          </p>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => window.open("https://farming.dorsenforce.com/", "_blank", "noopener,noreferrer")}
            className="btn btn-primary h-10 px-5 text-[15px]"          >
            Farming
            <ArrowUpRight className="h-4 w-4" />

            {/* <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0] shadow-[0_0_6px_rgba(0,213,160,0.8)]" /> */}
          </button>

          {/* <button
            type="button"
            onClick={() => notify("You are all caught up. 3 cycle updates are available in the demo data.", "info")}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.025] text-white/60 transition hover:border-cyan-400/40 hover:text-white"
            aria-label="Notifications"
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.8} />
            <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(0,213,245,0.9)]" />
          </button> */}

          <WalletMenu connected={connected} onConnect={onConnect} onDisconnect={onDisconnect} />
        </div>
      </div>
    </header>
  );
}
