"use client";

import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import { Wallet } from "lucide-react";

export function ConnectWallet() {
  const { open } = useAppKit();
  const { address } = useAppKitAccount();

  if (!address) {
    return (
      <button
        type="button"
        onClick={() => open()}
        className="btn btn-primary h-10 px-4 sm:px-5"
      >
        <Wallet className="h-4 w-4" />
        <span className="hidden sm:inline">Connect Wallet</span>
        <span className="sm:hidden">Connect</span>
      </button>
    );
  }

  return (
    <div className="flex h-10 items-center rounded-full border border-[#f5c852]/35 bg-[#120e24]/90 px-1 shadow-[0_4px_20px_-8px_rgba(139,61,255,0.5)]">
      <appkit-account-button balance="hide" />
    </div>
  );
}
