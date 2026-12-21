"use client";

import { DashboardView } from "@/components/booster/DashboardView";
import { HistoryView } from "@/components/booster/HistoryView";
import { HowItWorksModal } from "@/components/booster/HowItWorksModal";
import { MemberDetailsModal } from "@/components/booster/MemberDetailsModal";
import { NetworkView } from "@/components/booster/NetworkView";
import { PositionDetailsModal } from "@/components/booster/PositionDetailsModal";
import { PositionsView } from "@/components/booster/PositionsView";
import { TransactionModal } from "@/components/booster/TransactionModal";
import { WithdrawalsView } from "@/components/booster/WithdrawalsView";
import { MobileBottomNav, MobileSidebar, NAV_ITEMS, Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { WalletModal } from "@/components/wallet/WalletModal";
import { useToast } from "@/components/ui/Toast";
import type { BoosterPosition, IncomeTransaction, TreeNodeData, ViewKey } from "@/lib/types";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function BoosterApp() {
  const { notify } = useToast();
  const [view, setView] = useState<ViewKey>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [walletConnected, setWalletConnected] = useState(true);
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [position, setPosition] = useState<BoosterPosition | null>(null);
  const [member, setMember] = useState<{ node: TreeNodeData; positionId: string } | null>(null);
  const [transaction, setTransaction] = useState<IncomeTransaction | null>(null);

  useEffect(() => {
    const applyHash = () => {
      const key = window.location.hash.replace("#", "");
      if (NAV_ITEMS.some((item) => item.key === key)) setView(key as ViewKey);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  const navigate = (next: ViewKey) => {
    setView(next);
    if (next !== view) window.history.replaceState(null, "", `#${next}`);
  };

  const openTransaction = (next: IncomeTransaction) => {
    setPosition(null);
    setMember(null);
    setTransaction(next);
  };

  return (
    <div className="min-h-dvh">
      <Sidebar active={view} onNavigate={navigate} onHowItWorks={() => setHowItWorksOpen(true)} />
      <MobileSidebar
        open={mobileOpen}
        active={view}
        onClose={() => setMobileOpen(false)}
        onNavigate={navigate}
        onHowItWorks={() => setHowItWorksOpen(true)}
      />

      <div className="lg:pl-64">
        <Topbar
          view={view}
          connected={walletConnected}
          onMenu={() => setMobileOpen(true)}
          onConnect={() => setWalletModalOpen(true)}
          onDisconnect={() => {
            setWalletConnected(false);
            notify("Wallet disconnected from the UI preview.", "info");
          }}
        />

        <main className="mx-auto w-full max-w-[1600px] px-4 pb-28 pt-6 sm:px-6 sm:pt-7 lg:px-8 lg:pb-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {view === "dashboard" && (
                <DashboardView
                  onNavigate={navigate}
                  onOpenPosition={setPosition}
                  onOpenMember={(node, positionId) => setMember({ node, positionId })}
                  onOpenTransaction={setTransaction}
                  onHowItWorks={() => setHowItWorksOpen(true)}
                />
              )}
              {view === "network" && (
                <NetworkView
                  onOpenPosition={setPosition}
                  onOpenMember={(node, positionId) => setMember({ node, positionId })}
                  onHowItWorks={() => setHowItWorksOpen(true)}
                  onBack={() => navigate("dashboard")}
                />
              )}
              {view === "positions" && (
                <PositionsView
                  onOpenPosition={setPosition}
                  onHowItWorks={() => setHowItWorksOpen(true)}
                />
              )}
              {view === "history" && <HistoryView onOpenTransaction={openTransaction} />}
              {view === "withdrawals" && <WithdrawalsView />}
            </motion.div>
          </AnimatePresence>

          <footer className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-4 text-[10px] uppercase tracking-[0.1em] text-white/25 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-cyan-400" />
              Dorsen Force · Booster Income
            </p>
            <p>Single-Tree 7 ID Recycle System · UI preview build</p>
          </footer>
        </main>
      </div>

      <MobileBottomNav active={view} onNavigate={navigate} />

      <PositionDetailsModal
        position={position}
        onClose={() => setPosition(null)}
        onOpenTransaction={openTransaction}
        onViewHistory={() => {
          setPosition(null);
          navigate("history");
          notify("Opened your full income ledger.", "info");
        }}
      />
      <MemberDetailsModal
        member={member?.node ?? null}
        positionId={member?.positionId ?? "BI-1001"}
        onClose={() => setMember(null)}
      />
      <TransactionModal transaction={transaction} onClose={() => setTransaction(null)} />
      <HowItWorksModal open={howItWorksOpen} onClose={() => setHowItWorksOpen(false)} />
      <WalletModal
        open={walletModalOpen}
        onClose={() => setWalletModalOpen(false)}
        onConnect={() => setWalletConnected(true)}
      />
    </div>
  );
}
