"use client";

import { CopyButton } from "@/components/ui/CopyButton";
import { Modal } from "@/components/ui/Modal";
import { SectionHeader } from "@/components/ui/PageHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useToast } from "@/components/ui/Toast";
import { OVERVIEW, WITHDRAWALS } from "@/lib/mock-data";
import { cn, formatDate, formatMoney, shortAddress } from "@/lib/utils";
import { useAppKitAccount } from "@reown/appkit/react";
import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Info,
  Loader2,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";

const TOKENS = [
  { symbol: "USDT" as const, name: "Tether USD", color: "#26a17b" },
  { symbol: "BUSD" as const, name: "Binance USD", color: "#f0b90b" },
];

const FEES = 0.01;
const MIN_AMOUNT = 10;

export function WithdrawalView() {
  const { notify } = useToast();
  const { address: connectedAddress, isConnected } = useAppKitAccount();
  const [amount, setAmount] = useState("");
  const [token, setToken] = useState<"USDT" | "BUSD">("USDT");
  const [customAddress, setCustomAddress] = useState<string | null>(null);
  const address = customAddress ?? connectedAddress ?? "";
  const [attempted, setAttempted] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const numeric = Number(amount);
  const fee = numeric > 0 ? Math.max(numeric * FEES, 1) : 0;
  const net = Math.max(0, numeric - fee);

  const errors = useMemo(() => {
    const next: { amount?: string; address?: string } = {};
    if (!amount) next.amount = "Enter an amount to withdraw.";
    else if (Number.isNaN(numeric) || numeric <= 0) next.amount = "Enter a valid amount.";
    else if (numeric < MIN_AMOUNT) next.amount = `Minimum withdrawal is ${formatMoney(MIN_AMOUNT)}.`;
    else if (numeric > OVERVIEW.available) next.amount = "Amount exceeds your withdrawable balance.";
    if (!address) next.address = "Enter a destination wallet address.";
    else if (!/^0x[a-fA-F0-9]{40}$/.test(address.trim())) next.address = "Enter a valid EVM wallet address (0x…).";
    return next;
  }, [amount, numeric, address]);

  const valid = Object.keys(errors).length === 0;

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setAttempted(true);
    if (!valid) return;
    setConfirmOpen(true);
  };

  const confirm = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setConfirmOpen(false);
      notify("Withdrawal preview created. Connect the payout API to submit real requests.", "info");
      setAmount("");
      setAttempted(false);
    }, 900);
  };

  const setPercent = (percent: number) => {
    const nextAmount = (OVERVIEW.available * percent) / 100;
    setAmount(nextAmount.toFixed(2));
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total earnings", value: OVERVIEW.totalEarnings, icon: Wallet, color: "text-cyan-400", tint: "border-cyan-400/25 bg-cyan-400/[0.07]" },
          { label: "Withdrawable", value: OVERVIEW.available, icon: ArrowDownToLine, color: "text-[#00d5a0]", tint: "border-[#00d5a0]/25 bg-[#00d5a0]/[0.07]" },
          { label: "Pending", value: OVERVIEW.pendingWithdrawals, icon: Clock3, color: "text-[#c4a7ff]", tint: "border-purple-600/35 bg-purple-700/[0.1]" },
          { label: "Total withdrawn", value: OVERVIEW.totalWithdrawn, icon: CheckCircle2, color: "text-[#7fb6ff]", tint: "border-blue-500/25 bg-blue-500/[0.07]" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center justify-between gap-3 rounded-2xl border border-[#311745] bg-black p-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">{item.label}</p>
                <p className="mt-1.5 font-display text-[22px] font-bold leading-none text-white tabular">{formatMoney(item.value)}</p>
              </div>
              <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full border", item.tint, item.color)}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.92fr_1.18fr]">
        <section className="relative overflow-hidden rounded-3xl border border-cyan-500/60 bg-cyan-950/20 p-5 sm:p-6">
          <div
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(0,213,245,0.16), transparent 68%)" }}
            aria-hidden
          />
          <div className="relative">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">
                  Booster payout
                </p>
                <h2 className="mt-1.5 text-2xl font-bold text-white">Available balance</h2>
              </div>
              <span className="flex items-center gap-1.5 rounded-full border border-[#00d5a0]/35 bg-[#00d5a0]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#00d5a0]">
                <ShieldCheck className="h-3 w-3" />
                Verified
              </span>
            </div>

            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-[2.4rem] font-bold leading-none text-[#00d5a0] tabular sm:text-[2.8rem]">
                  {formatMoney(OVERVIEW.available)}
                </p>
                <p className="mt-2 text-[12px] text-white/40">Withdrawable across your booster cycles</p>
              </div>
              <div className="relative hidden h-[92px] w-[92px] shrink-0 sm:block">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
                  <defs>
                    <linearGradient id="payout-ring" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#00d5f5" />
                      <stop offset="100%" stopColor="#7b19d8" />
                    </linearGradient>
                  </defs>
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="url(#payout-ring)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${(OVERVIEW.available / OVERVIEW.totalEarnings) * 2 * Math.PI * 42} ${2 * Math.PI * 42}`}
                    opacity="0.95"
                  />
                </svg>
                <span className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[13px] font-bold text-white">
                    {Math.round((OVERVIEW.available / OVERVIEW.totalEarnings) * 100)}%
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.1em] text-white/35">of earnings</span>
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-cyan-400/20 pt-4">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-white/40">Total earned</span>
                <span className="font-medium text-white tabular">{formatMoney(OVERVIEW.totalEarnings)}</span>
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-white/40">Pending withdrawals</span>
                <span className="font-medium text-[#c4a7ff] tabular">{formatMoney(OVERVIEW.pendingWithdrawals)}</span>
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-white/40">Already withdrawn</span>
                <span className="font-medium text-white tabular">{formatMoney(OVERVIEW.totalWithdrawn)}</span>
              </div>
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-white/40">Payout network</span>
                <span className="flex items-center gap-1.5 font-medium text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00d5a0]" />
                  BNB Smart Chain
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-3.5 py-2.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-purple-700 text-[10px] font-bold text-white">
                  {connectedAddress ? connectedAddress.slice(2, 4).toUpperCase() : "DF"}
                </span>
                <div>
                  <p className="text-[10px] text-white/35">Payout wallet</p>
                  <p className="font-mono text-[11px] text-white">
                    {isConnected && connectedAddress
                      ? shortAddress(connectedAddress, 8, 6)
                      : "Not connected"}
                  </p>
                </div>
              </div>
              {connectedAddress && (
                <CopyButton value={connectedAddress} label="Payout wallet copied" />
              )}
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-purple-600/30 bg-purple-700/[0.08] px-3.5 py-3">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c4a7ff]" />
              <p className="text-[11px] leading-relaxed text-[#d9c9ff]/70">
                UI preview only. The real withdrawal API, fee schedule and wallet signature flow will
                be wired into this form later.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-[28px] border border-[#311745] bg-black p-5 sm:p-6">
          <SectionHeader
            title="Request a withdrawal"
            subtitle="USDT or BUSD on BNB Smart Chain"
            action={
              <span className="rounded-full border border-purple-600/40 bg-purple-700/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#c4a7ff]">
                Preview mode
              </span>
            }
          />

          <form onSubmit={onSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="withdraw-amount" className="text-[12px] font-medium text-white/55">
                  Withdrawal amount
                </label>
                <span className="text-[11px] text-white/30">
                  Available <span className="text-cyan-400">{formatMoney(OVERVIEW.available)}</span>
                </span>
              </div>
              <div
                className={cn(
                  "flex h-12 items-center rounded-2xl border bg-black px-3.5 transition focus-within:border-cyan-400/50",
                  attempted && errors.amount ? "border-red-400/40" : "border-white/10",
                )}
              >
                <span className="mr-2 text-sm text-white/30">$</span>
                <input
                  id="withdraw-amount"
                  inputMode="decimal"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value.replace(/[^0-9.]/g, ""))}
                  placeholder="0.00"
                  className="min-w-0 flex-1 bg-transparent text-lg font-semibold text-white outline-none placeholder:text-white/20 tabular"
                  aria-invalid={attempted && Boolean(errors.amount)}
                />
                <span className="mr-2 text-[11px] font-medium text-white/35">{token}</span>
                <button
                  type="button"
                  onClick={() => setPercent(100)}
                  className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-cyan-400 transition hover:bg-cyan-400/15"
                >
                  MAX
                </button>
              </div>
              {attempted && errors.amount && (
                <p className="mt-1.5 flex items-center gap-1 text-[11px] text-red-300">
                  <AlertTriangle className="h-3 w-3" />
                  {errors.amount}
                </p>
              )}
              <div className="mt-2 flex gap-1.5">
                {[25, 50, 75].map((percent) => (
                  <button
                    key={percent}
                    type="button"
                    onClick={() => setPercent(percent)}
                    className="rounded-full border border-white/10 bg-black px-2.5 py-1 text-[10px] text-white/35 transition hover:border-cyan-400/30 hover:text-cyan-400"
                  >
                    {percent}%
                  </button>
                ))}
                <span className="ml-auto self-center text-[10px] text-white/25">
                  Min {formatMoney(MIN_AMOUNT)}
                </span>
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-[12px] font-medium text-white/55">Select token</p>
              <div className="grid grid-cols-2 gap-2">
                {TOKENS.map((item) => {
                  const active = token === item.symbol;
                  return (
                    <button
                      key={item.symbol}
                      type="button"
                      onClick={() => setToken(item.symbol)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-2xl border p-3 text-left transition",
                        active
                          ? "border-cyan-400/50 bg-cyan-400/[0.06]"
                          : "border-white/10 bg-black hover:border-white/20",
                      )}
                    >
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-black text-white"
                        style={{ backgroundColor: item.color }}
                      >
                        {item.symbol === "USDT" ? "₮" : "B"}
                      </span>
                      <span>
                        <span className="block text-[13px] font-semibold text-white">{item.symbol}</span>
                        <span className="block text-[10px] text-white/30">{item.name}</span>
                      </span>
                      {active && <CheckCircle2 className="ml-auto h-3.5 w-3.5 text-cyan-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="withdraw-address" className="mb-1.5 block text-[12px] font-medium text-white/55">
                Destination wallet
              </label>
              <div
                className={cn(
                  "flex h-11 items-center rounded-2xl border bg-black px-3.5 transition focus-within:border-cyan-400/50",
                  attempted && errors.address ? "border-red-400/40" : "border-white/10",
                )}
              >
                <Wallet className="mr-2 h-4 w-4 shrink-0 text-white/25" />
                <input
                  id="withdraw-address"
                  value={address}
                  onChange={(event) => setCustomAddress(event.target.value)}
                  placeholder="0x…"
                  spellCheck={false}
                  className="min-w-0 flex-1 bg-transparent font-mono text-[11px] text-white outline-none placeholder:text-white/20"
                  aria-invalid={attempted && Boolean(errors.address)}
                />
                {address && <CopyButton value={address} label="Address copied" />}
              </div>
              {attempted && errors.address && (
                <p className="mt-1.5 flex items-center gap-1 text-[11px] text-red-300">
                  <AlertTriangle className="h-3 w-3" />
                  {errors.address}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-white/35">Network fee</span>
                <span className="text-white tabular">{formatMoney(fee)}</span>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[12px]">
                <span className="text-white/35">Fee rate</span>
                <span className="text-white/55">1% · min $1.00</span>
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2.5 text-[13px]">
                <span className="text-white/55">You receive</span>
                <span className="font-semibold text-[#00d5a0] tabular">
                  {formatMoney(net)} {token}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className={cn("btn btn-primary h-11 w-full", !valid && attempted && "opacity-60")}
            >
              <ArrowDownToLine className="h-4 w-4" />
              Confirm withdrawal
            </button>
            <p className="flex items-center justify-center gap-1.5 text-center text-[10px] text-white/25">
              <ShieldCheck className="h-3 w-3 text-[#00d5a0]/70" />
              No transaction is signed or submitted in this UI preview.
            </p>
          </form>
        </section>
      </div>

      <WithdrawalHistory />

      <Modal
        open={confirmOpen}
        onClose={() => !submitting && setConfirmOpen(false)}
        eyebrow="Final check"
        title="Confirm withdrawal"
        subtitle="Review the payout details before continuing."
        maxWidth="max-w-md"
        footer={
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setConfirmOpen(false)}
              disabled={submitting}
              className="btn btn-outline h-10 px-4 text-[13px]"
            >
              Go back
            </button>
            <button
              type="button"
              onClick={confirm}
              disabled={submitting}
              className="btn btn-primary h-10 px-4 text-[13px]"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}
              {submitting ? "Preparing preview…" : "Confirm preview"}
            </button>
          </div>
        }
      >
        <div className="rounded-2xl border border-cyan-500/40 bg-cyan-950/20 p-4 text-center">
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">You receive</p>
          <p className="font-display mt-1 text-3xl font-bold text-[#00d5a0] tabular">
            {formatMoney(net)}
          </p>
          <p className="mt-1 text-[12px] text-white/40">{token} · BNB Smart Chain</p>
        </div>

        <div className="mt-4 space-y-2.5">
          <SummaryRow label="Withdrawal amount" value={formatMoney(numeric)} />
          <SummaryRow label="Network fee (1%)" value={`− ${formatMoney(fee)}`} />
          <SummaryRow label="Destination" value={shortAddress(address, 10, 8)} mono />
          <SummaryRow
            label="Payout wallet"
            value={connectedAddress ? shortAddress(connectedAddress, 8, 6) : "Not connected"}
            mono={Boolean(connectedAddress)}
          />
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-purple-600/30 bg-purple-700/[0.08] px-3.5 py-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#c4a7ff]" />
          <p className="text-[11px] leading-relaxed text-[#d9c9ff]/70">
            This is a UI preview. Confirming does not move funds, sign a transaction or create a
            blockchain record. A real payout API is required for production.
          </p>
        </div>
      </Modal>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2 text-[12px] last:border-0 last:pb-0">
      <span className="text-white/35">{label}</span>
      <span className={cn("text-right font-medium text-white", mono && "font-mono text-[11px]")}>{value}</span>
    </div>
  );
}

function WithdrawalHistory() {
  return (
    <section className="overflow-hidden rounded-[28px] border border-[#311745] bg-black p-5 sm:p-6">
      <SectionHeader
        title="Withdrawal history"
        subtitle="Payout requests and their status"
        action={
          <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white/45">
            <Clock3 className="h-3 w-3" />
            {WITHDRAWALS.length} requests
          </span>
        }
      />

      <div className="mt-4 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[800px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.12em] text-white/35">
              <th className="px-3 py-3 font-bold">Request ID</th>
              <th className="px-3 py-3 font-bold">Amount</th>
              <th className="px-3 py-3 font-bold">Token</th>
              <th className="px-3 py-3 font-bold">Destination</th>
              <th className="px-3 py-3 font-bold">Date</th>
              <th className="px-3 py-3 font-bold">Status</th>
              <th className="px-3 py-3 text-right font-bold">Transaction</th>
            </tr>
          </thead>
          <tbody>
            {WITHDRAWALS.map((withdrawal) => (
              <tr key={withdrawal.id} className="border-b border-white/10 last:border-0 hover:bg-white/[0.025]">
                <td className="px-3 py-3.5 font-mono text-[12px] text-white">{withdrawal.id}</td>
                <td className="px-3 py-3.5 text-[13px] font-semibold text-[#00d5a0] tabular">
                  {formatMoney(withdrawal.amount)}
                </td>
                <td className="px-3 py-3.5">
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-bold text-white/55">
                    {withdrawal.token}
                  </span>
                </td>
                <td className="px-3 py-3.5">
                  <span className="flex items-center gap-1 font-mono text-[11px] text-white/40">
                    {shortAddress(withdrawal.address, 8, 6)}
                    <CopyButton value={withdrawal.address} label="Address copied" />
                  </span>
                </td>
                <td className="px-3 py-3.5 text-[12px] text-white/35">{formatDate(withdrawal.date)}</td>
                <td className="px-3 py-3.5">
                  <StatusBadge status={withdrawal.status} />
                </td>
                <td className="px-3 py-3.5 text-right">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-white/30">
                    {shortAddress(withdrawal.txHash, 6, 4)}
                    <CopyButton value={withdrawal.txHash} label="Transaction hash copied" />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 space-y-3 md:hidden">
        {WITHDRAWALS.map((withdrawal) => (
          <div key={withdrawal.id} className="rounded-3xl border border-[#311745] bg-black p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[12px] text-white">{withdrawal.id}</p>
                <p className="mt-0.5 text-[10px] text-white/30">{formatDate(withdrawal.date)}</p>
              </div>
              <StatusBadge status={withdrawal.status} />
            </div>
            <div className="mt-3 flex items-end justify-between border-t border-white/10 pt-2.5">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-white/30">Amount</p>
                <p className="text-[15px] font-semibold text-[#00d5a0] tabular">{formatMoney(withdrawal.amount)}</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-white/30">Destination</p>
                <p className="font-mono text-[10px] text-white/40">{shortAddress(withdrawal.address, 10, 6)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
