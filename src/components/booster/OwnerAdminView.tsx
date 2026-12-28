"use client";

import { PageHeading, SectionHeader } from "@/components/ui/PageHeading";
import {
  formatUsdt,
  isValidAddress,
  parseUsdt,
  percentToBps,
} from "@/config/contracts";
import { useBoosterActions } from "@/hooks/useBoosterActions";
import type { ContractStatsData, SlotData } from "@/lib/types";
import { cn, shortAddress } from "@/lib/utils";
import { Loader2, Plus, Send, Shield, Trash2 } from "lucide-react";
import { useState } from "react";

type LevelInput = { percent: string; requiredDirect: string };

export function OwnerAdminView({
  stats,
  slots,
}: {
  stats?: ContractStatsData;
  slots: SlotData[];
}) {
  const actions = useBoosterActions();
  const isBusy = actions.pendingAction !== null;

  // Create Slot form
  const [name, setName] = useState("");
  const [root, setRoot] = useState("");
  const [entryFee, setEntryFee] = useState("20");
  const [cycleReward, setCycleReward] = useState("10");
  const [treasuryFee, setTreasuryFee] = useState("2");
  const [refFee, setRefFee] = useState("8");
  const [isRefProvide, setIsRefProvide] = useState(true);
  const [isDfOnly, setIsDfOnly] = useState(false);
  const [levels, setLevels] = useState<LevelInput[]>([
    { percent: "50", requiredDirect: "0" },
    { percent: "25", requiredDirect: "2" },
    { percent: "25", requiredDirect: "4" },
  ]);

  // Update Slot state
  const [editId, setEditId] = useState<number>(slots[0]?.id ?? 1);
  const editSlot = slots.find((s) => s.id === editId);
  const [editActive, setEditActive] = useState<boolean>(editSlot?.active ?? true);

  // Transfer USDT state
  const [toAddr, setToAddr] = useState("");
  const [transferAmt, setTransferAmt] = useState("");

  const handleCreate = async () => {
    if (!name.trim() || !isValidAddress(root)) return;
    await actions.createSlot({
      name: name.trim(),
      root: root.trim() as `0x${string}`,
      entryFee: parseUsdt(entryFee),
      cycleReward: parseUsdt(cycleReward),
      treasuryFee: parseUsdt(treasuryFee),
      referralRewardProvideFee: isRefProvide ? parseUsdt(refFee) : 0n,
      referralRewardPercentages: isRefProvide
        ? levels.map((l) => ({
            percent: percentToBps(l.percent),
            requiredDirect: Number(l.requiredDirect) || 0,
          }))
        : [],
      isReferralRewardProvide: isRefProvide,
      isDorsenForceUserOnly: isDfOnly,
    });
  };

  const handleToggleSlotActive = async () => {
    if (!editSlot) return;
    await actions.updateSlot({
      slotId: editSlot.id,
      name: editSlot.name,
      cycleReward: editSlot.cycleReward,
      treasuryFee: editSlot.treasuryFee,
      referralRewardProvideFee: editSlot.referralRewardProvideFee,
      referralRewardPercentages: editSlot.referralRewardPercentages,
      isReferralRewardProvide: editSlot.isReferralRewardProvide,
      active: editActive,
    });
  };

  const handleTransfer = async () => {
    if (!isValidAddress(toAddr) || !transferAmt) return;
    await actions.ownerTransfer(toAddr.trim() as `0x${string}`, parseUsdt(transferAmt));
  };

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="Owner controls"
        title={
          <>
            Protocol <span className="text-cyan-gradient">Admin</span>
          </>
        }
        description="On-chain owner functions: createSlot(), updateSlot(), and emergency USDT transfer()."
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Create Slot */}
        <section className="rounded-[28px] border border-cyan-500/45 bg-black p-5 sm:p-6 xl:col-span-7">
          <SectionHeader
            title="Create New Slot"
            subtitle="Deploy a fresh 2×1 slot with custom fees and referral levels"
          />

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Slot Name">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Elite Booster"
                className="admin-input"
              />
            </Field>
            <Field label="Root Address">
              <input
                value={root}
                onChange={(e) => setRoot(e.target.value)}
                placeholder="0x…"
                className="admin-input font-mono text-xs"
              />
            </Field>
            <Field label="Entry Fee (USDT)">
              <input value={entryFee} onChange={(e) => setEntryFee(e.target.value)} className="admin-input" />
            </Field>
            <Field label="Cycle Reward (USDT)">
              <input value={cycleReward} onChange={(e) => setCycleReward(e.target.value)} className="admin-input" />
            </Field>
            <Field label="Treasury Fee (USDT)">
              <input value={treasuryFee} onChange={(e) => setTreasuryFee(e.target.value)} className="admin-input" />
            </Field>
            <Field label="Referral Pool Fee (USDT)">
              <input
                value={refFee}
                onChange={(e) => setRefFee(e.target.value)}
                disabled={!isRefProvide}
                className="admin-input disabled:opacity-40"
              />
            </Field>
          </div>

          <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/75">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={isRefProvide}
                onChange={(e) => setIsRefProvide(e.target.checked)}
                className="accent-cyan-400"
              />
              Enable referral rewards
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={isDfOnly}
                onChange={(e) => setIsDfOnly(e.target.checked)}
                className="accent-purple-400"
              />
              DorsenForce users only
            </label>
          </div>

          {isRefProvide && (
            <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-white/[0.02] p-3.5">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#c4a7ff]">
                  Referral Level Splits (%)
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setLevels((prev) => [...prev, { percent: "10", requiredDirect: "0" }])
                  }
                  className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Level
                </button>
              </div>
              {levels.map((lvl, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-8 text-xs font-bold text-white/50">L{idx + 1}</span>
                  <input
                    value={lvl.percent}
                    onChange={(e) =>
                      setLevels((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, percent: e.target.value } : x)),
                      )
                    }
                    placeholder="%"
                    className="admin-input h-9"
                  />
                  <input
                    value={lvl.requiredDirect}
                    onChange={(e) =>
                      setLevels((prev) =>
                        prev.map((x, i) =>
                          i === idx ? { ...x, requiredDirect: e.target.value } : x,
                        ),
                      )
                    }
                    placeholder="Directs"
                    className="admin-input h-9"
                  />
                  <button
                    type="button"
                    onClick={() => setLevels((prev) => prev.filter((_, i) => i !== idx))}
                    className="text-red-300/70 hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            disabled={isBusy || !name.trim() || !isValidAddress(root)}
            onClick={handleCreate}
            className="btn btn-primary mt-5 h-11 w-full"
          >
            {actions.pendingAction === "admin-create-slot" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Shield className="h-4 w-4" />
            )}
            Create Slot on-chain
          </button>
        </section>

        {/* Slot Toggle + Treasury Transfer */}
        <div className="space-y-5 xl:col-span-5">
          <section className="rounded-[28px] border border-[#311745] bg-black p-5">
            <SectionHeader title="Toggle Slot Status" subtitle="Pause or activate an existing slot" />
            <div className="mt-4 space-y-3">
              <select
                value={editId}
                onChange={(e) => {
                  const id = Number(e.target.value);
                  setEditId(id);
                  const found = slots.find((s) => s.id === id);
                  if (found) setEditActive(found.active);
                }}
                className="admin-input"
              >
                {slots.map((s) => (
                  <option key={s.id} value={s.id}>
                    Slot #{s.id} — {s.name.trim()} ({s.active ? "Active" : "Paused"})
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 text-xs text-white/75">
                <input
                  type="checkbox"
                  checked={editActive}
                  onChange={(e) => setEditActive(e.target.checked)}
                  className="accent-cyan-400"
                />
                Slot Active
              </label>
              <button
                type="button"
                disabled={isBusy || !editSlot}
                onClick={handleToggleSlotActive}
                className="btn btn-outline h-10 w-full text-xs"
              >
                {actions.pendingAction?.startsWith("admin-update-slot") ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : null}
                Save Slot #{editId} Status
              </button>
            </div>
          </section>

          <section className="rounded-[28px] border border-[#311745] bg-black p-5">
            <SectionHeader
              title="Contract USDT Transfer"
              subtitle={`Balance: ${formatUsdt(stats?.contractUsdtBalance)} USDT`}
            />
            <div className="mt-4 space-y-3">
              <Field label="Recipient Address">
                <input
                  value={toAddr}
                  onChange={(e) => setToAddr(e.target.value)}
                  placeholder={stats ? shortAddress(stats.owner, 10, 8) : "0x…"}
                  className="admin-input font-mono text-xs"
                />
              </Field>
              <Field label="Amount (USDT)">
                <input
                  value={transferAmt}
                  onChange={(e) => setTransferAmt(e.target.value)}
                  placeholder="0.00"
                  className="admin-input"
                />
              </Field>
              <button
                type="button"
                disabled={isBusy || !isValidAddress(toAddr) || !transferAmt}
                onClick={handleTransfer}
                className="btn btn-outline h-10 w-full border-red-400/35 text-xs text-red-200 hover:border-red-300"
              >
                {actions.pendingAction === "admin-transfer" ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
                Transfer USDT
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-[11px] font-medium text-white/50">{label}</label>
      {children}
    </div>
  );
}
