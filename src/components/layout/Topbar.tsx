"use client";

import { NAV_ITEMS } from "@/components/layout/Sidebar";
import { ConnectWallet } from "@/components/wallet/ConnectWallet";
import { BOOSTER_CHAIN_ID } from "@/config/contracts";
import { shortAddress } from "@/lib/utils";
import type { ViewKey } from "@/lib/types";
import { useAppKitAccount, useAppKitNetwork } from "@reown/appkit/react";
import { polygonAmoy } from "@reown/appkit/networks";
import { AlertTriangle, ArrowUpRight, Menu } from "lucide-react";
import { useChainId } from "wagmi";

export function Topbar({
  view,
  onMenu,
}: {
  view: ViewKey;
  onMenu: () => void;
}) {
  const { address, isConnected } = useAppKitAccount();
  const { switchNetwork } = useAppKitNetwork();
  const chainId = useChainId();
  const wrongNetwork = isConnected && chainId !== BOOSTER_CHAIN_ID;
  const currentLabel =
    view === "how-it-works"
      ? "How it works"
      : (NAV_ITEMS.find((item) => item.key === view) ?? NAV_ITEMS[0]).label;

  return (
    <header className="sticky top-0 z-40 border-b border-[#f5c852]/18 bg-[#080711]/85 backdrop-blur-xl">
      <div className="flex min-h-[74px] items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onMenu}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#f5c852]/30 text-white/85 transition hover:border-[#f5c852] hover:text-white lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" strokeWidth={1.8} />
        </button>

        <div className="min-w-0">
          <p className="truncate text-[12px] uppercase leading-tight tracking-[0.06em] text-white sm:text-[15px]">
            Welcome to the Dorsen Force Booster{" "}
            <span className="text-gold-gradient hidden font-bold sm:inline">
              — The Wealth Machine
            </span>
          </p>
          <p className="mt-1 truncate text-[11px] uppercase tracking-[0.14em] text-white/45">
            {currentLabel}{" "}
            <span className="hidden sm:inline">
              · {isConnected && address ? shortAddress(address) : "Wallet not connected"}
            </span>
          </p>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {wrongNetwork && (
            <button
              type="button"
              onClick={() => switchNetwork(polygonAmoy)}
              className="btn h-10 border border-amber-400/45 bg-amber-500/15 px-3.5 text-xs text-amber-200 hover:bg-amber-500/25"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Switch to Amoy</span>
              <span className="sm:hidden">Amoy</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => window.open("https://farming.dorsenforce.com/", "_blank", "noopener,noreferrer")}
            className="btn btn-primary hidden h-10 px-5 text-[15px] sm:inline-flex"
          >
            Farming
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <ConnectWallet />
        </div>
      </div>
    </header>
  );
}
