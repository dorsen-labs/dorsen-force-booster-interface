"use client";

import {
  BOOSTER_ADDRESS,
  bpsToPercent,
  explorerAddressUrl,
  formatUsdtCompact,
} from "@/config/contracts";
import type { SlotData, ViewKey } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Coins,
  Crown,
  GitFork,
  Layers3,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import type { ReactNode } from "react";

const HIGHLIGHTS = [
  {
    title: "2×1 FIFO Matrix",
    body: "Every position holds two seats — Left and Right. New positions fill the next open seat through a global first-in-first-out placement queue.",
    icon: GitFork,
    ring: "border-[#f5c852]/55 bg-[#f5c852]/12 text-[#ffe58f] shadow-[0_0_20px_-6px_rgba(245,200,82,0.75)]",
  },
  {
    title: "Automatic Re-entry",
    body: "When both seats of a position are filled, it completes, credits its cycle reward, and automatically queues the next cycle for you.",
    icon: RefreshCw,
    ring: "border-[#00d5f5]/50 bg-[#00d5f5]/10 text-[#7dd3fc] shadow-[0_0_20px_-6px_rgba(0,213,245,0.7)]",
  },
  {
    title: "Dual Reward Streams",
    body: "Earn cycle rewards from completed 2×1 matrices plus multi-level referral rewards from your downline across every slot.",
    icon: Coins,
    ring: "border-[#00d5a0]/50 bg-[#00d5a0]/12 text-[#8cffe1] shadow-[0_0_20px_-6px_rgba(0,213,160,0.75)]",
  },
  {
    title: "Fully On-Chain",
    body: "Every join, placement, completion and claim is executed and verifiable on the DorsenForceBooster contract on Polygon Amoy.",
    icon: ShieldCheck,
    ring: "border-[#8b3dff]/55 bg-[#8b3dff]/15 text-[#d8b4fe] shadow-[0_0_20px_-6px_rgba(139,61,255,0.75)]",
  },
] as const;

const MATRIX_POINTS = [
  {
    title: "Shared matrix per slot",
    body: "Each slot runs its own single 2×1 matrix tree, rooted at the slot's root position. Multiple slots run side by side with independent params.",
  },
  {
    title: "Placement is FIFO — not referral based",
    body: "New positions enter the slot's placement queue and fill the next open seat under the queue's head parent, Left seat first then Right.",
  },
  {
    title: "Referrals drive rewards, not placement",
    body: "Your referrer determines who earns referral rewards from your join. Where your position sits in the matrix is purely first-in-first-out.",
  },
  {
    title: "Complete → reward → re-enter",
    body: "Both seats filled means the parent position becomes Completed, its cycle reward is credited for claiming, and a re-entry position (cycleNumber + 1) is enqueued.",
  },
] as const;

const STEPS = [
  {
    icon: Layers3,
    title: "1. Pick your slot",
    body: "Every slot is an independent 2×1 matrix with its own entry fee, cycle reward, treasury fee, referral pool and access rules. Compare the live slots below and choose the one that fits your budget.",
    code: "slotId · entryFee · cycleReward",
    tone: "border-[#f5c852]/55 bg-[#f5c852]/12 text-[#ffe58f]",
  },
  {
    icon: Wallet,
    title: "2. Approve USDT",
    body: "The Booster settles in USDT (ERC-20). Approve at least the slot's entry fee from your wallet before joining. Your position is created when the join transaction confirms.",
    code: "USDT.approve(booster, entryFee)",
    tone: "border-[#00d5f5]/50 bg-[#00d5f5]/10 text-[#7dd3fc]",
  },
  {
    icon: UserPlus,
    title: "3. Join with a referrer",
    body: "Call joining(slotId, referrer). Open slots validate the referrer directly inside the Booster contract — use the slot root or an already-joined wallet. DorsenForce-only slots require a registered Dorsen Force ID.",
    code: "joining(slotId, referrer)",
    tone: "border-[#8b3dff]/55 bg-[#8b3dff]/15 text-[#d8b4fe]",
  },
  {
    icon: GitFork,
    title: "4. Enter the FIFO queue",
    body: "Your position joins the slot's global placement queue and takes the next open seat under the head parent. Left fills first, then Right — regardless of who referred you.",
    code: "placementQueue → Left · Right",
    tone: "border-[#f5c852]/55 bg-[#f5c852]/12 text-[#ffe58f]",
  },
  {
    icon: RefreshCw,
    title: "5. Complete & auto re-enter",
    body: "When a parent's Left AND Right seats are both filled, the position marks Completed, its cycle reward becomes claimable, and the protocol automatically enqueues a fresh re-entry position with cycleNumber + 1.",
    code: "Completed → re-entry (cycle + 1)",
    tone: "border-[#00d5f5]/50 bg-[#00d5f5]/10 text-[#7dd3fc]",
  },
  {
    icon: Coins,
    title: "6. Claim your rewards",
    body: "Cycle rewards are claimed FIFO per slot via claimCycleCompletedEarning(slotId). Referral rewards are claimed per level via claimReferralRewardEarning(level), with a 20% treasury fee on claimed referral rewards.",
    code: "claimCycleCompletedEarning · claimReferralRewardEarning",
    tone: "border-[#00d5a0]/50 bg-[#00d5a0]/12 text-[#8cffe1]",
  },
] as const;

const REWARD_CARDS = [
  {
    icon: Layers3,
    title: "Entry Fee",
    body: "Paid once in USDT when you join a slot. It funds the slot's cycle reward pool, referral reward pool and treasury fee.",
    accent: "text-[#ffe58f]",
  },
  {
    icon: TrendingUp,
    title: "Cycle Reward",
    body: "Credited to you when your 2×1 position completes both seats. Claimable FIFO per slot from the Claim Rewards page.",
    accent: "text-[#8cffe1]",
  },
  {
    icon: Users,
    title: "Referral Rewards",
    body: "A configured share of each join is split across upline levels by percentage. Each level unlocks after the required number of direct referrals.",
    accent: "text-[#d8b4fe]",
  },
  {
    icon: ShieldCheck,
    title: "Treasury Fees",
    body: "Each slot carries its own treasury fee, plus a 20% fee (2000 bps) on claimed referral rewards that goes to the protocol fee treasury.",
    accent: "text-[#7dd3fc]",
  },
] as const;

const FAQS = [
  {
    q: "Does my referrer decide where my position is placed?",
    a: "No. Placement is handled by the slot's global FIFO placement queue. Your new position fills the next open seat under the queue's head parent — Left first, then Right. Your referrer only matters for referral reward distribution.",
  },
  {
    q: "What happens when my 2×1 matrix completes?",
    a: "When both the Left and Right seats under your position are filled, the position becomes Completed. Its cycle reward is credited for you to claim, and a fresh re-entry position is automatically enqueued with cycleNumber + 1.",
  },
  {
    q: "How do I earn from referrals?",
    a: "Each slot can configure a referral reward pool split across levels. Every level has a percentage and a required direct-referral count; the level unlocks once you meet its requirement. Claim each level separately from the Claim Rewards page — a 20% treasury fee applies to claimed referral rewards.",
  },
  {
    q: "What is the difference between an open slot and a DorsenForce-only slot?",
    a: "Open slots validate your referrer directly inside the Booster contract (the slot root or an already-joined wallet). DorsenForce-only slots require your wallet to hold a registered Dorsen Force ID, and referrals come from Dorsen Force.",
  },
  {
    q: "Which network and token does the Booster use?",
    a: "The protocol runs on Polygon Amoy and settles in USDT (ERC-20). The live contract address is shown at the bottom of this page and on PolygonScan.",
  },
  {
    q: "Are rewards sent automatically to my wallet?",
    a: "No. Rewards are credited on-chain to your account and stay claimable until you claim them yourself — cycle rewards per slot and referral rewards per level from the Claim Rewards page.",
  },
] as const;

export function HowItWorksView({
  slots,
  onNavigate,
}: {
  slots: SlotData[];
  onNavigate: (view: ViewKey) => void;
}) {
  return (
    <div className="relative isolate space-y-5 sm:space-y-6">
      {/* Full-page moody mountain background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[32px]"
        aria-hidden
      >
        <div
          className="absolute inset-0 bg-cover bg-top opacity-[0.16]"
          style={{ backgroundImage: "url('/images/matrix-mountains.jpg')" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,5,12,0.45) 0%, rgba(6,5,12,0.82) 34%, rgba(6,5,12,0.96) 100%)",
          }}
        />
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-[30px] border border-[#f5c852]/25 bg-[#080711] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.95)]">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-right bg-no-repeat opacity-95 sm:bg-[center_right_-40px] lg:bg-[right_6%_center]"
          style={{ backgroundImage: "url('/images/hero-trophy.jpg')" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,7,17,0.97) 0%, rgba(8,7,17,0.9) 36%, rgba(8,7,17,0.3) 70%, rgba(8,7,17,0.42) 100%), linear-gradient(180deg, rgba(8,7,17,0.25) 0%, rgba(8,7,17,0) 45%, rgba(8,7,17,0.92) 100%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -top-24 right-24 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "rgba(245,195,66,0.16)" }}
          aria-hidden
        />

        <div className="relative px-5 py-8 sm:px-8 sm:py-11 lg:px-11 lg:py-14">
          <p className="eyebrow flex items-center gap-2.5">
            <span
              className="h-px w-7 bg-gradient-to-r from-transparent to-[#00d5a0]"
              aria-hidden
            />
            Complete protocol guide
          </p>
          <h1 className="font-display mt-2 max-w-2xl text-[2.4rem] font-bold leading-[0.96] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)] sm:text-[3.1rem] lg:text-[3.6rem]">
            How the <span className="text-gold-gradient">Booster</span> works
          </h1>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
            Dorsen Force Booster is a multi-slot, 2×1 FIFO matrix protocol on Polygon Amoy.
            Pick a slot, join with USDT, let the queue fill your two seats — and every completed
            cycle automatically re-enters while you stack cycle and referral rewards.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "2×1 FIFO matrix",
              "Automatic re-entry",
              "Multi-level referrals",
              "USDT · Polygon Amoy",
            ].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/12 bg-[#0c0a16]/75 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/70 backdrop-blur-sm"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="relative mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate("positions")}
              className="btn btn-primary h-11 px-5 text-[15px]"
            >
              <Sparkles className="h-4 w-4" />
              Join a Slot
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("network")}
              className="btn btn-outline h-11 px-5 text-[15px]"
            >
              <GitFork className="h-4 w-4 text-[#f5c852]" />
              Explore Live Matrix
            </button>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="luxury-kpi-card rounded-[22px] p-5 transition hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
                    Core mechanic
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-bold leading-tight text-white">
                    {item.title}
                  </h2>
                </div>
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border",
                    item.ring,
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
              </div>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-white/55">{item.body}</p>
            </div>
          );
        })}
      </div>

      {/* 2x1 Matrix visual + points */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="luxury-card relative overflow-hidden rounded-[28px] p-5 sm:p-7 xl:col-span-6">
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-bottom opacity-45"
            style={{ backgroundImage: "url('/images/matrix-mountains.jpg')" }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(12,9,24,0.88) 0%, rgba(12,9,24,0.55) 55%, rgba(9,7,18,0.92) 100%)",
            }}
            aria-hidden
          />
          <div className="relative">
            <SectionTitle
              eyebrow="The 2×1 engine"
              title={
                <>
                  One position. <span className="text-gold-gradient">Two seats.</span> Endless
                  cycles.
                </>
              }
              subtitle="Every position is a parent with exactly two child seats. The matrix grows level by level as the slot's FIFO queues place new participants."
            />
            <MatrixDiagram />
          </div>
        </div>

        <div className="luxury-card flex flex-col justify-between rounded-[28px] p-5 sm:p-7 xl:col-span-6">
          <SectionTitle
            eyebrow="How placement works"
            title={
              <>
                FIFO queue, <span className="text-gold-gradient">not referral order</span>
              </>
            }
            subtitle="A fair, transparent placement engine that treats every position equally — no chasing, no manual sorting."
          />
          <ul className="mt-5 space-y-3.5">
            {MATRIX_POINTS.map((point) => (
              <li key={point.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#00d5a0]/40 bg-[#00d5a0]/10 text-[#8cffe1]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[13.5px] font-bold text-white">{point.title}</p>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-white/55">
                    {point.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#f5c852]/25 bg-[#f5c852]/[0.06] px-4 py-3">
            <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-[#ffe58f]" />
            <p className="text-[12px] leading-relaxed text-white/65">
              You can watch the live queue counts — placement pending and open parents — for
              every slot on the Overview and 2×1 Matrix pages.
            </p>
          </div>
        </div>
      </section>

      {/* Step-by-step journey */}
      <section className="luxury-card rounded-[28px] p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle
            eyebrow="Step by step"
            title={
              <>
                Your journey through the <span className="text-gold-gradient">Booster</span>
              </>
            }
            subtitle="From your first USDT approval to claiming rewards — this is exactly what happens on-chain at every stage."
          />
          <span className="badge badge-gold">6 steps</span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <article
                key={step.title}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0918]/85 p-4 transition hover:-translate-y-0.5 hover:border-[#f5c852]/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
                      step.tone,
                    )}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="font-display text-3xl font-bold leading-none text-white/10 transition group-hover:text-[#f5c852]/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-3 text-[15px] font-bold text-white">{step.title}</h3>
                <p className="mt-1.5 flex-1 text-[12.5px] leading-relaxed text-white/55">
                  {step.body}
                </p>
                <p className="mt-3 break-words rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 font-mono text-[10.5px] leading-relaxed text-[#ffe58f]/80">
                  {step.code}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Rewards & fees */}
      <section className="luxury-card rounded-[28px] p-5 sm:p-7">
        <SectionTitle
          eyebrow="Rewards & fees"
          title={
            <>
              Where your USDT <span className="text-gold-gradient">goes</span>
            </>
          }
          subtitle="Each slot carries its own on-chain fee and reward configuration. Live slot values are shown in the next section."
        />
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {REWARD_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-white/10 bg-[#0b0918]/85 p-4"
              >
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04]",
                    card.accent,
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h3 className="mt-3 text-[14px] font-bold text-white">{card.title}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/55">{card.body}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#8b3dff]/35 bg-[#8b3dff]/10 px-4 py-3">
          <Coins className="mt-0.5 h-4 w-4 shrink-0 text-[#d8b4fe]" />
          <p className="text-[12px] leading-relaxed text-white/65">
            Rewards stay credited on-chain until you claim them. Claim cycle rewards per slot and
            referral rewards per level from the{" "}
            <button
              type="button"
              onClick={() => onNavigate("withdrawals")}
              className="font-bold text-[#ffe58f] underline decoration-[#ffe58f]/40 underline-offset-2 hover:text-white"
            >
              Claim Rewards
            </button>{" "}
            page.
          </p>
        </div>
      </section>

      {/* Live slot parameters */}
      {slots.length > 0 && (
        <section className="luxury-card rounded-[28px] p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              eyebrow="Live on-chain parameters"
              title={
                <>
                  Current <span className="text-gold-gradient">slots</span>
                </>
              }
              subtitle="Read live from the DorsenForceBooster contract — entry fee, cycle reward, treasury fee, referral pool and access type for every active slot."
            />
            <button
              type="button"
              onClick={() => onNavigate("positions")}
              className="btn btn-outline h-9 px-4 text-xs"
            >
              Open slots
              <ArrowUpRight className="h-3.5 w-3.5 text-[#f5c852]" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {slots.map((slot) => (
              <SlotParameterCard key={slot.id} slot={slot} />
            ))}
          </div>
        </section>
      )}

      {/* Rules: access, lifecycle, referrals */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="luxury-card rounded-[28px] p-5 sm:p-6">
          <SectionTitle
            eyebrow="Access rules"
            title={
              <>
                Slot <span className="text-gold-gradient">types</span>
              </>
            }
          />
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl border border-[#00d5f5]/30 bg-[#00d5f5]/[0.06] p-3.5">
              <p className="flex items-center gap-2 text-[13px] font-bold text-[#7dd3fc]">
                <GitFork className="h-4 w-4" />
                Open slot
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-white/55">
                Any wallet can join. The Booster contract validates your referrer directly — use
                the slot root address or an already-joined wallet.
              </p>
            </div>
            <div className="rounded-2xl border border-[#8b3dff]/35 bg-[#8b3dff]/10 p-3.5">
              <p className="flex items-center gap-2 text-[13px] font-bold text-[#d8b4fe]">
                <LockKeyhole className="h-4 w-4" />
                DorsenForce-only slot
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-white/55">
                Requires a registered Dorsen Force ID in the Dorsen Force contract. Referrals come
                from Dorsen Force and the slot rejects wallets without a valid ID.
              </p>
            </div>
          </div>
        </div>

        <div className="luxury-card rounded-[28px] p-5 sm:p-6">
          <SectionTitle
            eyebrow="Position states"
            title={
              <>
                Position <span className="text-gold-gradient">lifecycle</span>
              </>
            }
          />
          <div className="mt-4 space-y-2.5">
            {[
              {
                badge: "badge-violet",
                label: "Pending",
                text: "Created and waiting in the placement FIFO for an open seat.",
              },
              {
                badge: "badge-gold",
                label: "Active",
                text: "Seated under a parent position, collecting Left and Right fills.",
              },
              {
                badge: "badge-green",
                label: "Completed",
                text: "Both seats filled — cycle reward credited and a re-entry queued.",
              },
            ].map((state) => (
              <div
                key={state.label}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0b0918]/80 p-3"
              >
                <span className={cn("badge mt-0.5 shrink-0", state.badge)}>{state.label}</span>
                <p className="text-[12px] leading-relaxed text-white/55">{state.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-3.5 text-[11px] leading-relaxed text-white/40">
            Funding types: System Root · External Join · Auto Re-entry.
          </p>
        </div>

        <div className="luxury-card rounded-[28px] p-5 sm:p-6">
          <SectionTitle
            eyebrow="Referral engine"
            title={
              <>
                Referral <span className="text-gold-gradient">rewards</span>
              </>
            }
          />
          <ul className="mt-4 space-y-3">
            {[
              "Each slot can enable a referral pool split across multiple upline levels by percentage.",
              "Every level has a required direct-referral count — the level stays locked until you qualify.",
              "Rewards accrue per level and are claimed separately on the Claim Rewards page.",
              "A 20% treasury fee (2000 bps) applies to claimed referral rewards.",
              "If a level is locked when a reward is distributed, that portion is recorded as missed.",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8cffe1]" />
                <p className="text-[12px] leading-relaxed text-white/60">{line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="luxury-card rounded-[28px] p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle
            eyebrow="Good to know"
            title={
              <>
                Frequently asked <span className="text-gold-gradient">questions</span>
              </>
            }
            subtitle="Quick answers to the most common questions about slots, placement, re-entry and claiming."
          />
          <BookOpen className="hidden h-5 w-5 text-[#f5c852]/70 sm:block" />
        </div>
        <div className="mt-5 grid grid-cols-1 gap-2.5 lg:grid-cols-2">
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-white/10 bg-[#0b0918]/85 p-4 transition open:border-[#f5c852]/35 open:bg-[#100c1e]/90"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[13.5px] font-bold text-white [&::-webkit-details-marker]:hidden">
                <span>{faq.q}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-[#f5c852] transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-white/55">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden rounded-[30px] border border-[#f5c852]/25 bg-[#080711] px-5 py-8 sm:px-8 sm:py-10">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-[center_right_-40px] opacity-45 sm:bg-[right_4%_center]"
          style={{ backgroundImage: "url('/images/dorsen-crest.jpg')" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,7,17,0.98) 0%, rgba(8,7,17,0.88) 42%, rgba(8,7,17,0.3) 100%)",
          }}
          aria-hidden
        />
        <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2.5">
              <span
                className="h-px w-7 bg-gradient-to-r from-transparent to-[#f5c852]"
                aria-hidden
              />
              Ready when you are
            </p>
            <h2 className="font-display mt-2 text-[1.9rem] font-bold leading-[1.02] text-white sm:text-[2.3rem]">
              Enter the matrix and start your{" "}
              <span className="text-gold-gradient">first cycle</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-[13px] leading-relaxed text-white/60 sm:text-sm">
              Connect your wallet, approve USDT and pick a slot. The FIFO queue does the rest —
              every completed cycle automatically re-enters for you.
            </p>
            <a
              href={explorerAddressUrl(BOOSTER_ADDRESS)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#ffe58f]/80 transition hover:text-white"
            >
              Verify contract on PolygonScan
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="relative flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate("positions")}
              className="btn btn-primary h-11 px-5 text-[15px]"
            >
              <Sparkles className="h-4 w-4" />
              Join a Slot
            </button>
            <button
              type="button"
              onClick={() => onNavigate("withdrawals")}
              className="btn btn-outline h-11 px-5 text-[15px]"
            >
              <Coins className="h-4 w-4 text-[#f5c852]" />
              Claim Rewards
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow flex items-center gap-2.5">
        <span className="h-px w-7 bg-gradient-to-r from-transparent to-[#f5c852]" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="font-display mt-2 text-[1.65rem] font-bold leading-[1.02] text-white sm:text-[2rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-[13px] leading-relaxed text-white/55 sm:text-sm">{subtitle}</p>
      )}
    </div>
  );
}

function MatrixDiagram() {
  return (
    <div className="mt-6">
      <div className="mx-auto flex w-full max-w-[360px] flex-col items-center">
        {/* Parent position */}
        <div className="relative w-full max-w-[230px] rounded-2xl border border-[#f5c852]/55 bg-[#1a1327]/90 px-4 py-3 text-center shadow-[0_0_34px_-12px_rgba(245,200,82,0.8)] backdrop-blur-sm">
          <span className="mx-auto mb-1.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#f5c852]/60 bg-[#f5c852]/15 text-[#ffe58f]">
            <Crown className="h-4 w-4" />
          </span>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ffe58f]/80">
            Your position
          </p>
          <p className="mt-0.5 text-sm font-bold text-white">
            Parent · Cycle <span className="tabular">01</span>
          </p>
          <p className="mt-1 text-[11px] text-white/50">Needs 2 filled seats to complete</p>
        </div>

        {/* Connectors */}
        <svg
          viewBox="0 0 320 62"
          preserveAspectRatio="none"
          className="h-14 w-full max-w-[320px]"
          fill="none"
          aria-hidden
        >
          <defs>
            <linearGradient
              id="how-it-works-line"
              x1="160"
              y1="0"
              x2="160"
              y2="62"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#f5c852" />
              <stop offset="1" stopColor="#8b3dff" />
            </linearGradient>
          </defs>
          <path
            d="M160 0V20H78V58"
            stroke="url(#how-it-works-line)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M160 20H242V58"
            stroke="url(#how-it-works-line)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="160" cy="20" r="4" fill="#f5c852" />
          <circle cx="78" cy="56" r="3.5" fill="#8b3dff" />
          <circle cx="242" cy="56" r="3.5" fill="#00d5f5" />
        </svg>

        {/* Child seats */}
        <div className="-mt-1 grid w-full max-w-[320px] grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#8b3dff]/50 bg-[#140d28]/90 px-3 py-3 text-center backdrop-blur-sm">
            <span className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#8b3dff]/55 bg-[#8b3dff]/15 text-[#d8b4fe]">
              <UserPlus className="h-4 w-4" />
            </span>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d8b4fe]/80">
              Left seat
            </p>
            <p className="mt-0.5 text-[13px] font-bold text-white">Filled first</p>
            <p className="mt-1 text-[10.5px] text-white/45">FIFO queue · seat 1</p>
          </div>
          <div className="rounded-2xl border border-[#00d5f5]/45 bg-[#0b1520]/90 px-3 py-3 text-center backdrop-blur-sm">
            <span className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#00d5f5]/50 bg-[#00d5f5]/12 text-[#7dd3fc]">
              <UserPlus className="h-4 w-4" />
            </span>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7dd3fc]/80">
              Right seat
            </p>
            <p className="mt-0.5 text-[13px] font-bold text-white">Filled second</p>
            <p className="mt-1 text-[10.5px] text-white/45">FIFO queue · seat 2</p>
          </div>
        </div>

        {/* Completion flow */}
        <div className="mt-5 flex w-full flex-col items-center gap-2 rounded-2xl border border-[#00d5a0]/35 bg-[#00d5a0]/10 px-4 py-3 text-center">
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12px] font-bold text-[#8cffe1]">
            <span>Both seats filled</span>
            <ArrowRight className="h-3.5 w-3.5" />
            <span>Matrix completed</span>
            <ArrowRight className="h-3.5 w-3.5" />
            <span>Cycle reward + auto re-entry</span>
          </p>
          <p className="text-[11px] text-white/50">
            A fresh position is queued automatically with cycleNumber + 1.
          </p>
        </div>
      </div>
    </div>
  );
}

function SlotParameterCard({ slot }: { slot: SlotData }) {
  const metrics = [
    {
      label: "Entry Fee",
      value: `${formatUsdtCompact(slot.entryFee)} USDT`,
      tone: "text-white",
    },
    {
      label: "Cycle Reward",
      value: `${formatUsdtCompact(slot.cycleReward)} USDT`,
      tone: "text-[#8cffe1]",
    },
    {
      label: "Treasury Fee",
      value: `${formatUsdtCompact(slot.treasuryFee)} USDT`,
      tone: "text-white/80",
    },
    {
      label: "Referral Pool",
      value: slot.isReferralRewardProvide
        ? `${formatUsdtCompact(slot.referralRewardProvideFee)} USDT`
        : "—",
      tone: "text-[#ffe58f]",
    },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b0918]/85 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#f5c852]/45 bg-[#f5c852]/10 font-display text-sm font-bold text-[#ffe58f]">
            #{slot.id}
          </span>
          <div>
            <p className="text-[14px] font-bold leading-tight text-white">
              {slot.name.trim() || `Slot ${slot.id}`}
            </p>
            <p className="mt-0.5 text-[10.5px] text-white/45">
              {slot.totalParticipants.toString()} participants ·{" "}
              {slot.totalCompletedMatrices.toString()} cycles completed
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={cn("badge", slot.active ? "badge-green" : "badge-red")}>
            {slot.active ? "Active" : "Paused"}
          </span>
          <span className={cn("badge", slot.isDorsenForceUserOnly ? "badge-violet" : "badge-cyan")}>
            {slot.isDorsenForceUserOnly ? "Dorsen Force only" : "Open slot"}
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-white/10 bg-black/30 px-3 py-2.5"
          >
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/40">
              {metric.label}
            </p>
            <p className={cn("mt-1 text-[13px] font-bold tabular", metric.tone)}>
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3.5 border-t border-white/10 pt-3">
        <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/40">
          Referral levels
        </p>
        {slot.isReferralRewardProvide && slot.referralRewardPercentages.length > 0 ? (
          <div className="mt-2 flex flex-wrap gap-2">
            {slot.referralRewardPercentages.map((lvl, idx) => (
              <span
                key={`${slot.id}-level-${idx}`}
                className="rounded-full border border-[#8b3dff]/45 bg-[#8b3dff]/15 px-2.5 py-1 text-[11px] font-bold text-[#e2d1ff]"
              >
                L{idx + 1} · {bpsToPercent(lvl.percent)}{" "}
                <span className="font-normal text-white/50">· {lvl.requiredDirect} direct</span>
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-1.5 text-[12px] text-white/45">
            Referral rewards are not enabled for this slot.
          </p>
        )}
      </div>
    </div>
  );
}
