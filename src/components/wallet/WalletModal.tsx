"use client";

import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";
import { ArrowRight, Link2, ShieldCheck, Wallet } from "lucide-react";

const OPTIONS = [
  {
    name: "MetaMask",
    description: "Browser extension",
    icon: Wallet,
    gradient: "from-[#7b19d8] to-[#287bff]",
  },
  {
    name: "WalletConnect",
    description: "Scan with mobile wallet",
    icon: Link2,
    gradient: "from-[#00d5f5] to-[#287bff]",
  },
  {
    name: "Coinbase Wallet",
    description: "Coinbase app or extension",
    icon: ShieldCheck,
    gradient: "from-[#287bff] to-[#2b1b78]",
  },
];

export function WalletModal({
  open,
  onClose,
  onConnect,
}: {
  open: boolean;
  onClose: () => void;
  onConnect: () => void;
}) {
  const { notify } = useToast();

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="Wallet access"
      title="Connect your wallet"
      subtitle="Choose a wallet to view your Booster Income dashboard."
      maxWidth="max-w-md"
    >
      <div className="mb-4 flex items-start gap-2.5 rounded-2xl border border-purple-600/35 bg-purple-700/[0.1] px-3.5 py-3">
        <span className="mt-0.5 shrink-0 rounded-full border border-purple-500/40 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#c4a7ff]">
          UI preview
        </span>
        <p className="text-[12px] leading-relaxed text-[#d9c9ff]/75">
          No signature is requested. Wallet state is simulated until the real Dorsen Force auth
          adapter is connected.
        </p>
      </div>

      <div className="space-y-2.5">
        {OPTIONS.map((option) => {
          const Icon = option.icon;
          return (
            <button
              key={option.name}
              type="button"
              onClick={() => {
                onConnect();
                onClose();
                notify(`${option.name} connected in UI preview mode.`, "success");
              }}
              className="group flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-black p-3.5 text-left transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.035]"
            >
              <span
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]",
                  option.gradient,
                )}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold text-white">{option.name}</span>
                <span className="block text-[11px] text-white/35">{option.description}</span>
              </span>
              <ArrowRight className="h-4 w-4 text-white/25 transition group-hover:translate-x-0.5 group-hover:text-cyan-400" />
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-center text-[11px] leading-relaxed text-white/25">
        By connecting, you agree to the Dorsen Force terms. This preview never signs or submits a
        transaction.
      </p>
    </Modal>
  );
}
