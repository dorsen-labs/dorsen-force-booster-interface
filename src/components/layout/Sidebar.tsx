"use client";

import { DorsenForceLogo } from "@/components/brand/DorsenForceLogo";
import { BOOSTER_ADDRESS, explorerAddressUrl } from "@/config/contracts";
import type { ViewKey } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ExternalLink,
  History,
  Layers3,
  LayoutDashboard,
  Network,
  Shield,
  WalletCards,
  X,
} from "lucide-react";

export interface NavItem {
  key: ViewKey;
  label: string;
  shortLabel: string;
  icon: typeof LayoutDashboard;
  badge?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "dashboard", label: "Overview", shortLabel: "Home", icon: LayoutDashboard },
  { key: "network", label: "2×1 Matrix", shortLabel: "Matrix", icon: Network, badge: "2×1" },
  { key: "positions", label: "Slots & Positions", shortLabel: "Slots", icon: Layers3 },
  { key: "history", label: "TX History", shortLabel: "History", icon: History },
  { key: "withdrawals", label: "Claim Rewards", shortLabel: "Claims", icon: WalletCards },
];

const ADMIN_ITEM: NavItem = {
  key: "admin",
  label: "Owner Admin",
  shortLabel: "Admin",
  icon: Shield,
  badge: "Owner",
};

function SidebarContent({
  active,
  isOwner = false,
  totalSlots = 0,
  totalPositions = 0,
  onNavigate,
  onHowItWorks,
  onClose,
  mobile = false,
}: {
  active: ViewKey;
  isOwner?: boolean;
  totalSlots?: number;
  totalPositions?: number;
  onNavigate: (view: ViewKey) => void;
  onHowItWorks: () => void;
  onClose?: () => void;
  mobile?: boolean;
}) {
  const items = isOwner ? [...NAV_ITEMS, ADMIN_ITEM] : NAV_ITEMS;

  return (
    <div className="relative flex h-full flex-col">
      {/* Golden Crown Artwork at Sidebar Bottom */}
      <div
        className="pointer-events-none absolute -bottom-5 -left-5 -right-5 h-72 overflow-hidden"
        aria-hidden
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/sidebar-crown.jpg"
          alt=""
          className="h-full w-full object-cover object-bottom opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #07060d 0%, rgba(7,6,13,0.45) 36%, rgba(7,6,13,0.08) 72%, rgba(7,6,13,0.35) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mt-1 flex shrink-0 items-start justify-center pb-6">
        <a href="#dashboard" onClick={() => onNavigate("dashboard")} aria-label="Dorsen Force home">
          <DorsenForceLogo priority />
        </a>
        {mobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="absolute right-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#f5c852]/30 text-white/75 transition hover:border-[#f5c852] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="relative z-10 space-y-2" aria-label="Booster Income">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                onNavigate(item.key);
                onClose?.();
              }}
              className={cn("df-nav-link w-full text-left", isActive && "df-nav-link-active")}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="h-5 w-5 shrink-0" strokeWidth={isActive ? 2.1 : 1.8} />
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-bold leading-none",
                    isActive
                      ? "bg-[#191002]/20 text-[#191002]"
                      : "border border-white/10 bg-white/[0.06] text-white/65",
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            onHowItWorks();
            onClose?.();
          }}
          className={cn(
            "df-nav-link w-full text-left",
            active === "how-it-works" && "df-nav-link-active",
          )}
          aria-current={active === "how-it-works" ? "page" : undefined}
        >
          <BookOpen
            className="h-5 w-5 shrink-0"
            strokeWidth={active === "how-it-works" ? 2.1 : 1.8}
          />
          <span className="min-w-0 flex-1 truncate">How it works</span>
        </button>
      </nav>

      <div className="relative z-10 mt-6">
        <a
          href={explorerAddressUrl(BOOSTER_ADDRESS)}
          target="_blank"
          rel="noopener noreferrer"
          className="luxury-card block w-full rounded-3xl p-4 text-left transition hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
              Live contract
            </p>
            <ExternalLink className="h-3.5 w-3.5 text-[#f5c852]/80" />
          </div>
          <h3 className="text-gold-gradient mt-1 text-xl font-bold leading-tight">Polygon Amoy</h3>
          <div className="mt-2 space-y-1 text-[13px] leading-snug">
            <p className="text-white tabular">
              {totalSlots} Slot{totalSlots === 1 ? "" : "s"} · {totalPositions} Position
              {totalPositions === 1 ? "" : "s"}
            </p>
            <p className="font-mono text-[11px] text-white/45">0xb00f…13a0</p>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8cffe1]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0] shadow-[0_0_8px_rgba(0,213,160,0.9)]" />
            Verified on PolygonScan
          </p>
        </a>
      </div>

      {/* Spacer so crown artwork peeks cleanly at bottom */}
      <div className="min-h-[150px] flex-1" aria-hidden />
    </div>
  );
}

export function Sidebar({
  active,
  isOwner,
  totalSlots,
  totalPositions,
  onNavigate,
  onHowItWorks,
}: {
  active: ViewKey;
  isOwner?: boolean;
  totalSlots?: number;
  totalPositions?: number;
  onNavigate: (view: ViewKey) => void;
  onHowItWorks: () => void;
}) {
  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col overflow-x-hidden overflow-y-auto border-r border-[#f5c852]/20 bg-[#07060d] p-5 shadow-[10px_0_40px_-20px_rgba(0,0,0,0.9)] lg:flex">
      <SidebarContent
        active={active}
        isOwner={isOwner}
        totalSlots={totalSlots}
        totalPositions={totalPositions}
        onNavigate={onNavigate}
        onHowItWorks={onHowItWorks}
      />
    </aside>
  );
}

export function MobileSidebar({
  open,
  active,
  isOwner,
  totalSlots,
  totalPositions,
  onClose,
  onNavigate,
  onHowItWorks,
}: {
  open: boolean;
  active: ViewKey;
  isOwner?: boolean;
  totalSlots?: number;
  totalPositions?: number;
  onClose: () => void;
  onNavigate: (view: ViewKey) => void;
  onHowItWorks: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <motion.div
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.aside
            className="absolute inset-y-0 left-0 flex w-64 flex-col overflow-x-hidden overflow-y-auto border-r border-[#f5c852]/25 bg-[#07060d] p-5 shadow-[30px_0_80px_-40px_rgba(0,0,0,0.95)]"
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", stiffness: 330, damping: 32 }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
          >
            <SidebarContent
              active={active}
              isOwner={isOwner}
              totalSlots={totalSlots}
              totalPositions={totalPositions}
              onNavigate={onNavigate}
              onHowItWorks={onHowItWorks}
              onClose={onClose}
              mobile
            />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export function MobileBottomNav({
  active,
  onNavigate,
}: {
  active: ViewKey;
  onNavigate: (view: ViewKey) => void;
}) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#f5c852]/20 bg-[#07060d]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
      aria-label="Quick navigation"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigate(item.key)}
              className={cn(
                "relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors",
                isActive ? "text-[#ffe58f]" : "text-white/55 hover:text-white",
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <span
                className={cn(
                  "flex h-7 w-10 items-center justify-center rounded-full transition-colors",
                  isActive && "df-pill-active",
                )}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.1 : 1.8} />
              </span>
              {item.shortLabel}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
