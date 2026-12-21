"use client";

import { DorsenForceLogo } from "@/components/brand/DorsenForceLogo";
import { cn } from "@/lib/utils";
import type { ViewKey } from "@/lib/types";
import {
  ArrowUpRight,
  BookOpen,
  Gem,
  History,
  Layers3,
  LayoutDashboard,
  Network,
  WalletCards,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Fragment } from "react";

export interface NavItem {
  key: ViewKey;
  label: string;
  shortLabel: string;
  icon: typeof LayoutDashboard;
  badge?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "dashboard", label: "Booster Income", shortLabel: "Booster", icon: LayoutDashboard },
  { key: "network", label: "Tree Network", shortLabel: "Network", icon: Network, badge: "7" },
  { key: "positions", label: "My Booster Positions", shortLabel: "Positions", icon: Layers3 },
  { key: "history", label: "Income History", shortLabel: "History", icon: History },
  { key: "withdrawals", label: "Withdrawals", shortLabel: "Withdraw", icon: WalletCards },
];

const DIAMOND_AUTOPOOL_URL = "https://dorsenforce.com/dashboard/daimond";

function SidebarContent({
  active,
  onNavigate,
  onHowItWorks,
  onClose,
  mobile = false,
}: {
  active: ViewKey;
  onNavigate: (view: ViewKey) => void;
  onHowItWorks: () => void;
  onClose?: () => void;
  mobile?: boolean;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="relative mt-3 flex shrink-0 items-start justify-center pb-8">
        <a href="#dashboard" onClick={() => onNavigate("dashboard")} aria-label="Dorsen Force home">
          <DorsenForceLogo priority className="w-36" />
        </a>
        {mobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="absolute right-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-cyan-400/50 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="space-y-2.5" aria-label="Booster Income">
        {NAV_ITEMS.map((item, index) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <Fragment key={item.key}>
              <button
                type="button"
                onClick={() => {
                  onNavigate(item.key);
                  onClose?.();
                }}
                className={cn("df-nav-link w-full text-left", isActive && "df-nav-link-active")}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className="h-5 w-5 shrink-0" strokeWidth={1.8} />
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {item.badge && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-bold leading-none",
                      isActive ? "bg-white/20 text-white" : "bg-white/[0.07] text-white/55",
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </button>

              {/* {index === 0 && (
                <a
                  href={DIAMOND_AUTOPOOL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="df-nav-link group"
                >
                  <Gem className="h-5 w-5 shrink-0" strokeWidth={1.8} />
                  <span className="min-w-0 flex-1 truncate">Diamond Autopool</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/45 transition group-hover:text-white" />
                </a>
              )} */}
            </Fragment>
          );
        })}

        <button
          type="button"
          onClick={() => {
            onHowItWorks();
            onClose?.();
          }}
          className="df-nav-link w-full text-left"
        >
          <BookOpen className="h-5 w-5 shrink-0" strokeWidth={1.8} />
          <span className="min-w-0 flex-1 truncate">How it works</span>
        </button>
      </nav>

      <div className="mt-8">
        <button
          type="button"
          onClick={() => {
            onNavigate("network");
            onClose?.();
          }}
          className="w-full rounded-3xl border border-purple-700/60 bg-black p-4 text-left shadow-[0_0_30px_rgba(123,25,216,0.16)] transition hover:border-cyan-400/50"
        >
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30">Booster income</p>
          <h3 className="mt-1 text-xl font-bold leading-tight text-cyan-400">Cycle status</h3>
          <div className="mt-2 space-y-1 text-[14px] leading-snug">
            <p className="text-white">Cycle 04 · 5 of 7 IDs</p>
            <p className="text-white/40">Next auto-recycle in 2d 14h</p>
          </div>
          <div className="mt-3 flex gap-1" aria-hidden>
            {Array.from({ length: 7 }).map((_, index) => (
              <span
                key={index}
                className={cn(
                  "h-1.5 flex-1 rounded-full",
                  index < 5 ? "df-pill-active" : "bg-white/10",
                )}
              />
            ))}
          </div>
          <p className="mt-2.5 flex items-center gap-1.5 text-[12px] uppercase tracking-[0.12em] text-white/35">
            <span className="h-1 w-1 rounded-full bg-[#00d5a0]" />
            UI preview · demo data
          </p>
        </button>
      </div>
    </div>
  );
}

export function Sidebar({
  active,
  onNavigate,
  onHowItWorks,
}: {
  active: ViewKey;
  onNavigate: (view: ViewKey) => void;
  onHowItWorks: () => void;
}) {
  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col overflow-y-auto border-r border-[#311745] bg-black p-5 lg:flex">
      <SidebarContent active={active} onNavigate={onNavigate} onHowItWorks={onHowItWorks} />
    </aside>
  );
}

export function MobileSidebar({
  open,
  active,
  onClose,
  onNavigate,
  onHowItWorks,
}: {
  open: boolean;
  active: ViewKey;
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
            className="absolute inset-y-0 left-0 flex w-64 flex-col overflow-y-auto border-r border-[#311745] bg-black p-5 shadow-[30px_0_80px_-40px_rgba(0,0,0,0.9)]"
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
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#311745] bg-black/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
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
                isActive ? "text-white" : "text-white/55 hover:text-white",
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <span
                className={cn(
                  "flex h-7 w-10 items-center justify-center rounded-full transition-colors",
                  isActive && "df-pill-active",
                )}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </span>
              {item.shortLabel}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
