"use client";

import { CountUp } from "@/components/ui/CountUp";
import { Sparkline } from "@/components/ui/Sparkline";
import { formatMoney } from "@/lib/utils";
import { OVERVIEW, SPARKS } from "@/lib/mock-data";
import type { ViewKey } from "@/lib/types";
import { ArrowUpRight, Layers3, RefreshCw, TrendingUp, Wallet } from "lucide-react";
import { motion } from "framer-motion";

const CARDS = [
  {
    key: "income",
    label: "Total Booster Income",
    value: OVERVIEW.totalIncome,
    format: (n: number) => formatMoney(n),
    icon: TrendingUp,
    change: "+18.4%",
    note: "vs. last month",
    color: "#00d5f5",
    border: "linear-gradient(135deg, #00d5f5 0%, #287bff 45%, #7b19d8 100%)",
    target: "history" as ViewKey,
    spark: SPARKS.income,
  },
  {
    key: "active",
    label: "Active Booster IDs",
    value: OVERVIEW.activeIds,
    format: (n: number) => Math.round(n).toString(),
    icon: Layers3,
    change: "+1",
    note: "started this cycle",
    color: "#287bff",
    border: "linear-gradient(135deg, #287bff 0%, #7b19d8 60%, #2b1b78 100%)",
    target: "positions" as ViewKey,
    spark: SPARKS.active,
  },
  {
    key: "recycled",
    label: "Total Recycled IDs",
    value: OVERVIEW.recycledIds,
    format: (n: number) => Math.round(n).toString(),
    icon: RefreshCw,
    change: "12",
    note: "across 5 cycles",
    color: "#b794ff",
    border: "linear-gradient(135deg, #7b19d8 0%, #b794ff 50%, #00d5f5 100%)",
    target: "network" as ViewKey,
    spark: SPARKS.recycled,
  },
  {
    key: "available",
    label: "Available Withdrawal",
    value: OVERVIEW.available,
    format: (n: number) => formatMoney(n),
    icon: Wallet,
    change: "Ready",
    note: "USDT · BSC network",
    color: "#00d5a0",
    border: "linear-gradient(135deg, #00d5a0 0%, #00d5f5 55%, #287bff 100%)",
    target: "withdrawals" as ViewKey,
    spark: SPARKS.available,
  },
];

export function OverviewCards({ onNavigate }: { onNavigate: (view: ViewKey) => void }) {
  return (
    <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4">
      {CARDS.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.button
            key={card.key}
            type="button"
            onClick={() => onNavigate(card.target)}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.4, ease: "easeOut" }}
            className="group rounded-[20px] p-px text-left transition duration-300 hover:-translate-y-0.5"
            style={{ backgroundImage: card.border }}
          >
            <div className="relative h-full overflow-hidden rounded-[19px] bg-black px-4 py-4 text-center">
              <div
                className="pointer-events-none absolute inset-x-0 -top-16 h-28 opacity-60"
                style={{ background: `radial-gradient(220px 70px at 50% 100%, ${card.color}22, transparent 70%)` }}
                aria-hidden
              />
              <div className="relative flex items-center justify-center gap-2">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full border"
                  style={{ borderColor: `${card.color}55`, backgroundColor: `${card.color}14`, color: card.color }}
                >
                  <Icon className="h-3 w-3" />
                </span>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
                  {card.label}
                </p>
              </div>

              <p className="relative mt-3 font-display text-[30px] font-bold leading-none tracking-tight text-white tabular sm:text-[34px]">
                <CountUp value={card.value} format={card.format} />
              </p>

              <p className="relative mt-2 flex items-center justify-center gap-1 text-[12px] font-medium" style={{ color: card.color }}>
                {card.key !== "available" && <ArrowUpRight className="h-3 w-3" />}
                <span className="font-bold">{card.change}</span>
                <span className="font-normal text-white/35">· {card.note}</span>
              </p>

              <Sparkline
                data={card.spark}
                color={card.color}
                className="mx-auto mt-3 h-6 w-24 opacity-50 transition-opacity duration-300 group-hover:opacity-90"
              />
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
