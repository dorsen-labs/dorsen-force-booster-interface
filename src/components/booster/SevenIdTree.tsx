"use client";

import { Avatar } from "@/components/ui/Avatar";
import { cn, formatDate, formatMoney } from "@/lib/utils";
import type { TreeNodeData } from "@/lib/types";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Crown, Plus, RefreshCw, Sparkles } from "lucide-react";

const POSITIONS = [
  { left: 50, top: 0 },
  { left: 26, top: 32 },
  { left: 74, top: 32 },
  { left: 12.5, top: 64 },
  { left: 37.5, top: 64 },
  { left: 62.5, top: 64 },
  { left: 87.5, top: 64 },
];

const CONNECTORS = [
  "M50 20 C50 28, 26 28, 26 42",
  "M50 20 C50 28, 74 28, 74 42",
  "M26 48 C26 56, 12.5 56, 12.5 72",
  "M26 48 C26 56, 37.5 56, 37.5 72",
  "M74 48 C74 56, 62.5 56, 62.5 72",
  "M74 48 C74 56, 87.5 56, 87.5 72",
];

function NodeCard({
  node,
  index,
  onSelect,
  dimmed,
}: {
  node: TreeNodeData;
  index: number;
  onSelect: (node: TreeNodeData) => void;
  dimmed: boolean;
}) {
  const isTop = index === 0;
  const isOpen = node.status === "pending";
  const isFilling = node.status === "filling";

  return (
    <motion.div
      className="group absolute z-10"
      style={{ left: `${POSITIONS[index].left}%`, top: `${POSITIONS[index].top}%` }}
      initial={{ opacity: 0, y: 12, x: "-50%" }}
      animate={{ opacity: dimmed ? 0.35 : 1, y: 0, x: "-50%" }}
      transition={{ delay: 0.08 + index * 0.06, duration: 0.45, ease: "easeOut" }}
    >
      <button
        type="button"
        onClick={() => onSelect(node)}
        aria-label={`${node.name}, position ${node.id}, ${node.status}`}
        className={cn(
          "relative flex flex-col items-center rounded-2xl border px-1.5 py-2.5 text-center transition-all duration-300 sm:px-2.5 sm:py-3",
          isTop
            ? "w-[clamp(126px,30vw,178px)] border-cyan-400/70 bg-black shadow-[0_0_40px_-12px_rgba(0,213,245,0.55)] hover:border-cyan-300"
            : "w-[clamp(76px,20vw,138px)] bg-black/95",
          !isTop && !isOpen && !isFilling && "border-[#00d5a0]/35 hover:border-cyan-400/70",
          !isTop && isFilling && "border-cyan-400/55 bg-cyan-950/25 hover:border-cyan-300",
          !isTop && isOpen && "border-dashed border-white/15 hover:border-cyan-400/50",
          index === 1 && "w-[clamp(92px,24vw,150px)]",
          index === 2 && "w-[clamp(92px,24vw,150px)]",
          dimmed && "pointer-events-none",
        )}
      >
        {isTop && (
          <span className="absolute -top-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-cyan-400/50 bg-black px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-cyan-400 shadow-[0_0_16px_rgba(0,213,245,0.35)]">
            <Crown className="h-2.5 w-2.5" />
            You · Top ID
          </span>
        )}

        {isOpen ? (
          <>
            <span className="mt-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-dashed border-white/25 text-white/35 transition group-hover:border-cyan-400/60 group-hover:text-cyan-400 sm:h-9 sm:w-9">
              <Plus className="h-3.5 w-3.5" />
            </span>
            <span className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/35 sm:text-[11px]">
              Open slot
            </span>
            <span className="mt-0.5 hidden text-[10px] text-white/20 sm:block">Awaiting member</span>
          </>
        ) : (
          <>
            <span className="relative mt-1.5">
              <Avatar
                initials={node.initials}
                gradient={node.gradient}
                size={isTop ? "lg" : "md"}
                ring={false}
                className={cn(
                  "border border-white/15",
                  isTop ? "h-10 w-10 sm:h-12 sm:w-12" : "h-7 w-7 sm:h-9 sm:w-9",
                )}
              />
              <span
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-black sm:h-3.5 sm:w-3.5",
                  isFilling ? "bg-cyan-400" : "bg-[#00d5a0]",
                )}
              >
                {isFilling ? null : (
                  <Check className="h-1.5 w-1.5 font-bold text-black sm:h-2 sm:w-2" />
                )}
              </span>
            </span>

            <span
              className={cn(
                "mt-1.5 max-w-full truncate text-[11px] font-semibold text-white sm:text-[13px]",
                !isTop && "hidden min-[380px]:block",
              )}
            >
              {node.name}
            </span>
            <span className="mt-0.5 max-w-full truncate font-mono text-[9px] tracking-tight text-white/35 sm:text-[10px]">
              {node.id}
            </span>

            {isTop ? (
              <span className="mt-1.5 flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#00d5a0] sm:text-[10px]">
                <span className="h-1 w-1 rounded-full bg-[#00d5a0]" />
                Active · Level 1
              </span>
            ) : (
              <span
                className={cn(
                  "mt-1 hidden items-center gap-1 text-[9px] font-bold uppercase tracking-[0.1em] sm:flex",
                  isFilling ? "text-cyan-400" : "text-[#00d5a0]",
                )}
              >
                <span className={cn("h-1 w-1 rounded-full", isFilling ? "bg-cyan-400" : "bg-[#00d5a0]")} />
                {isFilling ? "Joining" : `Level ${node.level}`}
              </span>
            )}

            {isFilling && (
              <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-black bg-cyan-400" />
              </span>
            )}
          </>
        )}

        {/* hover detail card */}
        {!isOpen && (
          <span
            className={cn(
              "pointer-events-none absolute left-1/2 z-30 hidden w-48 -translate-x-1/2 rounded-2xl border border-cyan-500/40 bg-black p-3 text-left opacity-0 shadow-[0_24px_60px_-20px_rgba(0,0,0,1)] transition-all duration-200 group-hover:opacity-100 md:block",
              isTop ? "top-full mt-2 translate-y-1 group-hover:translate-y-0" : "bottom-full mb-2",
            )}
          >
            <span className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-white">{node.name}</span>
              <span className="rounded-full border border-cyan-400/35 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-cyan-400">
                L{node.level}
              </span>
            </span>
            <span className="mt-1 block font-mono text-[10px] text-cyan-400/80">{node.id}</span>
            <span className="mt-2 flex items-center justify-between text-[11px] text-white/40">
              <span>Joined</span>
              <span className="text-white/70">{node.joined ? formatDate(node.joined) : "—"}</span>
            </span>
            <span className="mt-1 flex items-center justify-between text-[11px] text-white/40">
              <span>Income</span>
              <span className="font-semibold text-[#00d5a0]">{formatMoney(node.income)}</span>
            </span>
            <span className="mt-2 flex items-center gap-1 text-[9px] uppercase tracking-[0.14em] text-cyan-400/70">
              <Sparkles className="h-2.5 w-2.5" /> Click for details
            </span>
          </span>
        )}
      </button>
    </motion.div>
  );
}

export function SevenIdTree({
  nodes,
  onSelect,
  dimmed = false,
  recycling = false,
  className,
}: {
  nodes: TreeNodeData[];
  onSelect: (node: TreeNodeData) => void;
  dimmed?: boolean;
  recycling?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full min-h-[356px] sm:min-h-[420px]",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-[6%] h-48 w-72 -translate-x-1/2 rounded-full sm:h-56 sm:w-96"
        style={{ background: "radial-gradient(circle, rgba(0,213,245,0.09), transparent 68%)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[8%] left-1/2 h-32 w-[92%] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(ellipse, rgba(123,25,216,0.08), transparent 70%)" }}
        aria-hidden
      />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="tree-cyan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00d5f5" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7b19d8" stopOpacity="0.7" />
          </linearGradient>
          <filter id="tree-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {CONNECTORS.map((path) => (
          <g key={path}>
            <path
              d={path}
              fill="none"
              stroke="#00d5f5"
              strokeWidth="5"
              strokeOpacity="0.06"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={path}
              fill="none"
              stroke="url(#tree-cyan)"
              strokeWidth="1.1"
              strokeOpacity={dimmed ? 0.2 : 0.65}
              vectorEffect="non-scaling-stroke"
              filter="url(#tree-glow)"
            />
            <path
              d={path}
              fill="none"
              stroke="#8cefff"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeDasharray="0.5 5"
              strokeOpacity={dimmed ? 0.15 : 0.8}
              vectorEffect="non-scaling-stroke"
              className="animate-flow"
            />
          </g>
        ))}
      </svg>

      {nodes.map((node, index) => (
        <NodeCard
          key={`${node.slot}-${node.id}`}
          node={node}
          index={index}
          onSelect={onSelect}
          dimmed={dimmed}
        />
      ))}

      <div className="absolute inset-x-0 bottom-0 flex justify-center">
        <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/35 backdrop-blur">
          <span className="h-1 w-1 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(0,213,245,0.9)]" />
          Single tree · 7 IDs · auto recycle
        </span>
      </div>

      <AnimatePresence>
        {recycling && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-black/80 backdrop-blur-[3px]"
          >
            <motion.div
              initial={{ scale: 0.92, y: 8 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 4 }}
              className="mx-4 flex max-w-xs flex-col items-center rounded-3xl border border-cyan-500/50 bg-black px-6 py-5 text-center shadow-[0_30px_80px_-30px_rgba(0,213,245,0.4)]"
            >
              <span className="relative flex h-12 w-12 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-cyan-400/10" />
                <span className="absolute inset-0 rounded-full border border-cyan-400/30" />
                <RefreshCw className="h-5 w-5 animate-spin text-cyan-400" />
              </span>
              <p className="mt-3 text-lg font-bold text-white">Recycling the tree</p>
              <p className="mt-1 text-[12px] leading-relaxed text-white/45">
                Cycle 04 complete. Rebuilding a fresh 7-ID structure and crediting the cycle reward.
              </p>
              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-600"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.1, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
