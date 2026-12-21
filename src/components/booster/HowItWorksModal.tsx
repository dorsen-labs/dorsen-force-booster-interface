"use client";

import { Modal } from "@/components/ui/Modal";
import { DorsenForceLogo } from "@/components/brand/DorsenForceLogo";
import {
  ArrowDown,
  GitFork,
  Layers,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Unlink,
  Users,
} from "lucide-react";

const FEATURES = [
  {
    icon: Unlink,
    title: "No upline dependency",
    description: "Your cycle is not blocked by anyone above you. The tree fills on its own.",
  },
  {
    icon: GitFork,
    title: "No cross-line",
    description: "Members never spill sideways. Every ID belongs to one clean tree.",
  },
  {
    icon: Layers,
    title: "Single-tree structure",
    description: "One top ID, two on level two and four on level three. Exactly seven.",
  },
  {
    icon: RefreshCw,
    title: "Automatic recycle flow",
    description: "A completed tree recycles into a fresh cycle without manual intervention.",
  },
];

const STEPS = [
  { number: "01", title: "A position fills", text: "All seven ID slots are occupied and confirmed." },
  { number: "02", title: "Cycle completes", text: "The tree closes, income is credited and the cycle is archived." },
  { number: "03", title: "Auto recycle", text: "A fresh 7-ID tree is created for the next cycle." },
  { number: "04", title: "Income continues", text: "The new tree starts filling while your history stays intact." },
];

const LEVELS = [
  { level: "Level 1", count: 1, label: "Top ID", tone: "border-cyan-400/40 bg-cyan-400/[0.07] text-cyan-400" },
  { level: "Level 2", count: 2, label: "Two IDs", tone: "border-blue-500/40 bg-blue-500/[0.07] text-[#7fb6ff]" },
  { level: "Level 3", count: 4, label: "Four IDs", tone: "border-purple-600/45 bg-purple-700/[0.1] text-[#c4a7ff]" },
];

export function HowItWorksModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="The system"
      title="Single-Tree 7 ID Recycle System"
      subtitle="A closed seven-slot tree that completes and renews itself."
      maxWidth="max-w-3xl"
      footer={
        <div className="flex items-center justify-between gap-3">
          <p className="hidden text-[11px] text-white/30 sm:block">
            Dorsen Force · Booster Income · UI preview
          </p>
          <button type="button" onClick={onClose} className="btn btn-primary h-10 px-5 text-[13px] sm:ml-auto">
            Got it
          </button>
        </div>
      }
    >
      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/50 bg-black p-5">
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,213,245,0.16), transparent 68%)" }}
          aria-hidden
        />
        <div className="relative flex items-center justify-between gap-4">
          <div className="max-w-md">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-cyan-400">
              <Sparkles className="h-3 w-3" />
              One tree · Seven IDs
            </span>
            <h3 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
              Built to complete.
              <br />
              <span className="text-cyan-gradient">Designed to renew.</span>
            </h3>
            <p className="mt-2.5 text-[12px] leading-relaxed text-white/45">
              The booster tree has exactly seven positions. When the last slot fills, the tree
              completes and automatically recycles into a new cycle — no upline, no cross-line and no
              manual reset.
            </p>
          </div>
          <DorsenForceLogo className="hidden h-auto w-28 shrink-0 drop-shadow-[0_12px_30px_rgba(0,213,245,0.18)] sm:block" />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {LEVELS.map((item) => (
          <div key={item.level} className={`rounded-2xl border p-3 text-center ${item.tone}`}>
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] opacity-75">{item.level}</p>
            <p className="font-display mt-2 text-2xl font-bold tabular">{item.count}</p>
            <p className="text-[10px] opacity-70">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-center gap-2 text-[10px] text-white/30">
        <ArrowDown className="h-3 w-3" />
        1 + 2 + 4 = 7 IDs in one complete tree
      </div>

      <div className="mt-5 rounded-2xl border border-[#311745] bg-purple-950/[0.12] p-4">
        <div className="flex gap-2.5">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cyan-400/25 bg-cyan-400/10 text-cyan-400">
            <RefreshCw className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[13px] font-medium leading-relaxed text-[#d9c9ff]">
              “When a position fills, it automatically recycles according to the Single-Tree 7 ID
              Recycle System.”
            </p>
            <p className="mt-1 text-[11px] text-white/30">
              The recycle rules shown here are configurable and will follow the final Dorsen Force
              business logic.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <h4 className="text-base font-bold text-white">How a cycle flows</h4>
        <div className="mt-3 grid grid-cols-1 gap-2 min-[520px]:grid-cols-2">
          {STEPS.map((step) => (
            <div key={step.number} className="flex gap-2.5 rounded-2xl border border-white/10 bg-black p-3">
              <span className="font-display text-lg font-bold text-cyan-400/45">{step.number}</span>
              <div>
                <p className="text-[13px] font-medium text-white">{step.title}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-white/35">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <h4 className="text-base font-bold text-white">Why single-tree</h4>
        <div className="mt-3 grid grid-cols-1 gap-2 min-[520px]:grid-cols-2">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="flex gap-2.5 rounded-2xl border border-white/10 bg-black p-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] text-cyan-400/80">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[13px] font-medium text-white">{feature.title}</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-white/35">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-black px-3.5 py-2.5 text-[11px] text-white/35">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#00d5a0]/80" />
          Transparent cycle history
        </span>
        <span className="flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5 text-cyan-400/70" />
          7 IDs per tree
        </span>
        <span className="flex items-center gap-1.5">
          <RefreshCw className="h-3.5 w-3.5 text-purple-400/80" />
          Automatic renewal
        </span>
      </div>
    </Modal>
  );
}
