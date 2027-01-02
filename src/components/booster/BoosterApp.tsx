"use client";

import { HowItWorksView } from "@/components/booster/HowItWorksView";
import { LiveClaimsView } from "@/components/booster/LiveClaimsView";
import { LiveHistoryView } from "@/components/booster/LiveHistoryView";
import { LiveMatrixView } from "@/components/booster/LiveMatrixView";
import { LiveOverviewView } from "@/components/booster/LiveOverviewView";
import { LiveSlotsView } from "@/components/booster/LiveSlotsView";
import { OwnerAdminView } from "@/components/booster/OwnerAdminView";
import { PositionInspectorModal } from "@/components/booster/PositionInspectorModal";
import { MobileBottomNav, MobileSidebar, NAV_ITEMS, Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { BOOSTER_ADDRESS, explorerAddressUrl } from "@/config/contracts";
import { useBoosterOverview, useBoosterUser } from "@/hooks/useBoosterData";
import type { ViewKey } from "@/lib/types";
import { useAppKitAccount } from "@reown/appkit/react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

export function BoosterApp() {
  const { address } = useAppKitAccount();
  const [view, setView] = useState<ViewKey>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState<number>(1);
  const [inspectPositionId, setInspectPositionId] = useState<bigint | null>(null);

  const overview = useBoosterOverview();
  const slots = overview.data?.slots ?? [];
  const stats = overview.data?.stats;

  const userQuery = useBoosterUser(slots);
  const userSlots = userQuery.data?.userSlots ?? {};
  const positionsBySlot = userQuery.data?.positionsBySlot ?? {};
  const referralLevels = userQuery.data?.referralLevels ?? [];
  const referralLevelsBySlot = userQuery.data?.referralLevelsBySlot ?? {};
  const txHistory = userQuery.data?.txHistory ?? [];

  const isOwner = Boolean(
    address &&
    stats?.owner &&
    address.toLowerCase() === stats.owner.toLowerCase(),
  );

  useEffect(() => {
    const applyHash = () => {
      const key = window.location.hash.replace("#", "");
      if (
        key === "admin" ||
        key === "how-it-works" ||
        NAV_ITEMS.some((item) => item.key === key)
      ) {
        setView(key as ViewKey);
      }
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

  return (
    <div className="min-h-dvh">
      <Sidebar
        active={view}
        isOwner={isOwner}
        totalSlots={Number(stats?.totalSlots ?? 0n)}
        totalPositions={Number(stats?.totalPositions ?? 0n)}
        onNavigate={navigate}
        onHowItWorks={() => navigate("how-it-works")}
      />
      <MobileSidebar
        open={mobileOpen}
        active={view}
        isOwner={isOwner}
        totalSlots={Number(stats?.totalSlots ?? 0n)}
        totalPositions={Number(stats?.totalPositions ?? 0n)}
        onClose={() => setMobileOpen(false)}
        onNavigate={navigate}
        onHowItWorks={() => navigate("how-it-works")}
      />

      <div className="lg:pl-64">
        <Topbar view={view} onMenu={() => setMobileOpen(true)} />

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
                <LiveOverviewView
                  stats={stats}
                  slots={slots}
                  selectedSlotId={selectedSlotId}
                  onSelectSlot={setSelectedSlotId}
                  user={userQuery.data?.user}
                  userSlots={userSlots}
                  usdtBalance={userQuery.data?.usdtBalance ?? 0n}
                  usdtAllowance={userQuery.data?.usdtAllowance ?? 0n}
                  dorsenForceUser={userQuery.data?.dorsenForceUser}
                  referralLevels={referralLevels}
                  positionsBySlot={positionsBySlot}
                  userAddress={address}
                  loading={overview.isLoading}
                  onNavigate={navigate}
                  onInspectPosition={setInspectPositionId}
                  onHowItWorks={() => navigate("how-it-works")}
                />
              )}
              {view === "network" && (
                <LiveMatrixView
                  slots={slots}
                  selectedSlotId={selectedSlotId}
                  onSelectSlot={setSelectedSlotId}
                  userSlots={userSlots}
                  userAddress={address}
                  onInspectPosition={setInspectPositionId}
                />
              )}
              {view === "positions" && (
                <LiveSlotsView
                  slots={slots}
                  userSlots={userSlots}
                  usdtBalance={userQuery.data?.usdtBalance ?? 0n}
                  usdtAllowance={userQuery.data?.usdtAllowance ?? 0n}
                  dorsenForceUser={userQuery.data?.dorsenForceUser}
                  positionsBySlot={positionsBySlot}
                  userAddress={address}
                  onInspectPosition={setInspectPositionId}
                  onHowItWorks={() => navigate("how-it-works")}
                />
              )}
              {view === "history" && (
                <LiveHistoryView txHistory={txHistory} userAddress={address} />
              )}
              {view === "withdrawals" && (
                <LiveClaimsView
                  slots={slots}
                  user={userQuery.data?.user}
                  userSlots={userSlots}
                  referralLevels={referralLevels}
                  referralLevelsBySlot={referralLevelsBySlot}
                  dorsenForceUser={userQuery.data?.dorsenForceUser}
                  onInspectPosition={setInspectPositionId}
                />
              )}
              {view === "how-it-works" && (
                <HowItWorksView slots={slots} onNavigate={navigate} />
              )}
              {view === "admin" && isOwner && (
                <OwnerAdminView stats={stats} slots={slots} />
              )}
            </motion.div>
          </AnimatePresence>

          <footer className="mt-8 flex flex-col gap-2 border-t border-[#f5c852]/18 pt-4 text-[10px] uppercase tracking-[0.12em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0] shadow-[0_0_8px_rgba(0,213,160,0.8)]" />
              Dorsen Force · 2×1 Booster Protocol (Polygon Amoy)
            </p>
            <a
              href={explorerAddressUrl(BOOSTER_ADDRESS)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#f5c852]/30 bg-[#f5c852]/10 px-3 py-2 font-semibold text-[#ffe58f] transition-all hover:border-[#f5c852]/60 hover:bg-[#f5c852]/20"
            >
              <span>Dorsen Contract Address</span>
              <ExternalLink size={12} />
            </a>
          </footer>
        </main>
      </div>

      <MobileBottomNav active={view} onNavigate={navigate} />

      <PositionInspectorModal
        positionId={inspectPositionId}
        userAddress={address}
        onClose={() => setInspectPositionId(null)}
        onNavigatePosition={setInspectPositionId}
      />
    </div>
  );
}
