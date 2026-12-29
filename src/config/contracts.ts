import { BaseError, ContractFunctionRevertedError, formatUnits, parseUnits } from "viem";

export const BOOSTER_CHAIN_ID = Number(process.env.NEXT_PUBLIC_BOOSTER_CHAIN_ID || 80002);

export const BOOSTER_ADDRESS = (process.env.NEXT_PUBLIC_BOOSTER_CONTRACT_ADDRESS ||
  "0xb00fe2F2ccba5B64251986A453fe383cbE4A13a0") as `0x${string}`;

export const DORSEN_FORCE_ADDRESS = (process.env.NEXT_PUBLIC_DORSEN_FORCE_ADDRESS ||
  "0x66517C85B21b669a0899f88ad60b6c296f3Db624") as `0x${string}`;

export const USDT_ADDRESS = (process.env.NEXT_PUBLIC_USDT_CONTRACT_ADDRESS ||
  "0x8d561e2f86959e08a5CA634Df9CF476Db8584F5B") as `0x${string}`;

export const FEE_TREASURY_ADDRESS = (process.env.NEXT_PUBLIC_FEE_TREASURY_ADDRESS ||
  "0x9fd904663aD553859A5f43b29cDd24e085293AEa") as `0x${string}`;

export const EXPLORER_URL =
  process.env.NEXT_PUBLIC_EXPLORER_URL || "https://amoy.polygonscan.com";

export const USDT_DECIMALS = 18;
export const REFERRAL_CLAIM_FEE_BPS = 2000n; // 20%
export const BPS_DENOMINATOR = 10_000n;

export const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000" as `0x${string}`;

export const POSITION_STATUS_LABELS: Record<number, string> = {
  0: "Pending",
  1: "Active",
  2: "Completed",
};

export const FUNDING_TYPE_LABELS: Record<number, string> = {
  0: "System Root",
  1: "External Join",
  2: "Auto Re-entry",
};

export function formatUsdt(raw: bigint | undefined, decimals = 2): string {
  if (raw === undefined) return "0.00";
  const value = Number(formatUnits(raw, USDT_DECIMALS));
  if (!Number.isFinite(value)) return "0.00";
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatUsdtCompact(raw: bigint | undefined): string {
  if (raw === undefined) return "0";
  const value = Number(formatUnits(raw, USDT_DECIMALS));
  if (!Number.isFinite(value)) return "0";
  return value.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function parseUsdt(value: string): bigint {
  const cleaned = value.trim();
  if (!cleaned || Number.isNaN(Number(cleaned))) return 0n;
  return parseUnits(cleaned, USDT_DECIMALS);
}

export function bpsToPercent(bps: number | bigint): string {
  const num = Number(bps) / 100;
  return Number.isInteger(num) ? `${num}%` : `${num.toFixed(2)}%`;
}

export function percentToBps(percent: number | string): number {
  const num = Number(percent);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.round(num * 100);
}

export function explorerAddressUrl(address: string): string {
  return `${EXPLORER_URL}/address/${address}`;
}

export function explorerTxUrl(hash: string): string {
  return `${EXPLORER_URL}/tx/${hash}`;
}

export function formatTimestamp(ts: bigint | number): string {
  const seconds = Number(ts);
  if (!seconds) return "—";
  return new Date(seconds * 1000).toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateShort(ts: bigint | number): string {
  const seconds = Number(ts);
  if (!seconds) return "—";
  return new Date(seconds * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function isValidAddress(value: string): value is `0x${string}` {
  return /^0x[a-fA-F0-9]{40}$/.test(value.trim());
}

const CUSTOM_ERROR_MESSAGES: Record<string, string> = {
  ZeroAddress: "Address cannot be zero address.",
  SlotNotActive: "This slot is currently paused.",
  OnlyDorsenForceUserAllow:
    "This slot requires a registered Dorsen Force account (register on DorsenForceDummy first on Amoy).",
  InvalidReferrer:
    "Invalid referrer. Use the slot root address or an already-joined wallet.",
  AlreadyJoined: "You have already joined this slot.",
  InvalidSlot: "Invalid or uninitialized slot ID.",
  InvalidFee: "Invalid fee configuration.",
  InvalidLevel: "Invalid referral level.",
  NothingToClaim: "Nothing available to claim yet.",
  InvalidRange: "Requested range is out of bounds.",
  CycleNotCompleted: "This cycle position is not completed yet.",
  OwnableUnauthorizedAccount: "Only the contract owner can perform this action.",
  ERC20InsufficientBalance: "Insufficient USDT balance in your wallet.",
  ERC20InsufficientAllowance: "Please approve USDT allowance before joining.",
};

export function decodeContractError(error: unknown): string {
  if (error instanceof BaseError) {
    const revertError = error.walk(
      (err) => err instanceof ContractFunctionRevertedError,
    );
    if (revertError instanceof ContractFunctionRevertedError) {
      const errorName = revertError.data?.errorName;
      if (errorName === "InsufficientFundsInContract") {
        const args = revertError.data?.args as [bigint, bigint] | undefined;
        if (args) {
          return `Insufficient USDT in contract (need ${formatUsdt(args[0])}, available ${formatUsdt(args[1])}).`;
        }
        return "Insufficient USDT liquidity in the contract.";
      }
      if (errorName && CUSTOM_ERROR_MESSAGES[errorName]) {
        return CUSTOM_ERROR_MESSAGES[errorName];
      }
      if (revertError.reason) return revertError.reason;
      if (errorName) return errorName;
    }
    if (error.shortMessage) {
      if (error.shortMessage.toLowerCase().includes("user rejected")) {
        return "Transaction cancelled in wallet.";
      }
      return error.shortMessage;
    }
  }
  if (error instanceof Error) {
    if (error.message.toLowerCase().includes("user rejected")) {
      return "Transaction cancelled in wallet.";
    }
    return error.message.slice(0, 180);
  }
  return "Transaction failed. Please try again.";
}
