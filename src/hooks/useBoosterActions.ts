"use client";

import { DORSEN_FORCE_BOOSTER_ABI } from "@/abis/dorsenForceBooster";
import { DORSEN_FORCE_DUMMY_ABI } from "@/abis/dorsenForceDummy";
import { ERC20_ABI } from "@/abis/erc20";
import { useToast } from "@/components/ui/Toast";
import {
  BOOSTER_ADDRESS,
  BOOSTER_CHAIN_ID,
  DORSEN_FORCE_ADDRESS,
  USDT_ADDRESS,
  decodeContractError,
  explorerTxUrl,
} from "@/config/contracts";
import { BOOSTER_QUERY_KEY } from "@/hooks/useBoosterData";
import { useAppKit, useAppKitAccount, useAppKitNetwork } from "@reown/appkit/react";
import { polygonAmoy } from "@reown/appkit/networks";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useChainId, usePublicClient, useWriteContract } from "wagmi";

export function useBoosterActions() {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const { switchNetwork } = useAppKitNetwork();
  const chainId = useChainId();
  const publicClient = usePublicClient({ chainId: BOOSTER_CHAIN_ID });
  const { writeContractAsync } = useWriteContract();
  const queryClient = useQueryClient();
  const { notify } = useToast();
  const [pendingAction, setPendingAction] = useState<string | null>(null);

  const ensureReady = async (): Promise<boolean> => {
    if (!isConnected || !address) {
      open();
      return false;
    }
    if (chainId !== BOOSTER_CHAIN_ID) {
      try {
        await switchNetwork(polygonAmoy);
        notify("Switching network to Polygon Amoy…", "info");
      } catch {
        notify("Please switch your wallet to Polygon Amoy (80002).", "error");
      }
      return false;
    }
    return true;
  };

  const execute = async (
    actionKey: string,
    label: string,
    txFn: () => Promise<`0x${string}`>,
  ): Promise<`0x${string}` | null> => {
    if (!(await ensureReady())) return null;
    if (!publicClient) {
      notify("RPC client not ready.", "error");
      return null;
    }

    setPendingAction(actionKey);
    try {
      const hash = await txFn();
      notify(`${label} submitted — waiting for confirmation…`, "info");
      await publicClient.waitForTransactionReceipt({ hash });
      await queryClient.invalidateQueries({ queryKey: BOOSTER_QUERY_KEY });
      notify(`${label} confirmed!`, "success");
      return hash;
    } catch (error) {
      const msg = decodeContractError(error);
      notify(msg, "error");
      console.error(`[${actionKey}]`, error);
      return null;
    } finally {
      setPendingAction(null);
    }
  };

  const approveUsdt = (amount: bigint) =>
    execute(`approve-${amount.toString()}`, "USDT approval", () =>
      writeContractAsync({
        address: USDT_ADDRESS,
        abi: ERC20_ABI,
        functionName: "approve",
        args: [BOOSTER_ADDRESS, amount],
        chainId: BOOSTER_CHAIN_ID,
      }),
    );

  const joinSlot = (slotId: number, referrer: `0x${string}`) =>
    execute(`join-${slotId}`, `Join Slot #${slotId}`, () =>
      writeContractAsync({
        address: BOOSTER_ADDRESS,
        abi: DORSEN_FORCE_BOOSTER_ABI,
        functionName: "joining",
        args: [BigInt(slotId), referrer],
        chainId: BOOSTER_CHAIN_ID,
      }),
    );

  const claimCycleReward = (slotId: number) =>
    execute(`claim-cycle-${slotId}`, `Claim Slot #${slotId} cycle reward`, () =>
      writeContractAsync({
        address: BOOSTER_ADDRESS,
        abi: DORSEN_FORCE_BOOSTER_ABI,
        functionName: "claimCycleCompletedEarning",
        args: [BigInt(slotId)],
        chainId: BOOSTER_CHAIN_ID,
      }),
    );

  const claimReferralReward = (level: number) =>
    execute(`claim-ref-${level}`, `Claim Level ${level} referral reward`, () =>
      writeContractAsync({
        address: BOOSTER_ADDRESS,
        abi: DORSEN_FORCE_BOOSTER_ABI,
        functionName: "claimReferralRewardEarning",
        args: [level],
        chainId: BOOSTER_CHAIN_ID,
      }),
    );

  const registerDummyUser = (
    user: `0x${string}`,
    referrer: `0x${string}`,
    referralCount = 0n,
  ) =>
    execute("dummy-register", "Dorsen Force registration (testnet)", () =>
      writeContractAsync({
        address: DORSEN_FORCE_ADDRESS,
        abi: DORSEN_FORCE_DUMMY_ABI,
        functionName: "setUserInfo",
        args: [user, referrer, referralCount],
        chainId: BOOSTER_CHAIN_ID,
      }),
    );

  const updateDummyReferrals = (user: `0x${string}`, addCount: bigint) =>
    execute("dummy-refcount", "Update testnet referral count", () =>
      writeContractAsync({
        address: DORSEN_FORCE_ADDRESS,
        abi: DORSEN_FORCE_DUMMY_ABI,
        functionName: "updtaeReferralCount",
        args: [user, addCount],
        chainId: BOOSTER_CHAIN_ID,
      }),
    );

  const createSlot = (params: {
    name: string;
    root: `0x${string}`;
    entryFee: bigint;
    cycleReward: bigint;
    treasuryFee: bigint;
    referralRewardProvideFee: bigint;
    referralRewardPercentages: { percent: number; requiredDirect: number }[];
    isReferralRewardProvide: boolean;
    isDorsenForceUserOnly: boolean;
  }) =>
    execute("admin-create-slot", `Create slot "${params.name}"`, () =>
      writeContractAsync({
        address: BOOSTER_ADDRESS,
        abi: DORSEN_FORCE_BOOSTER_ABI,
        functionName: "createSlot",
        args: [
          params.name,
          params.root,
          params.entryFee,
          params.cycleReward,
          params.treasuryFee,
          params.referralRewardProvideFee,
          params.referralRewardPercentages,
          params.isReferralRewardProvide,
          params.isDorsenForceUserOnly,
        ],
        chainId: BOOSTER_CHAIN_ID,
      }),
    );

  const updateSlot = (params: {
    slotId: number;
    name: string;
    cycleReward: bigint;
    treasuryFee: bigint;
    referralRewardProvideFee: bigint;
    referralRewardPercentages: { percent: number; requiredDirect: number }[];
    isReferralRewardProvide: boolean;
    active: boolean;
  }) =>
    execute(`admin-update-slot-${params.slotId}`, `Update Slot #${params.slotId}`, () =>
      writeContractAsync({
        address: BOOSTER_ADDRESS,
        abi: DORSEN_FORCE_BOOSTER_ABI,
        functionName: "updateSlot",
        args: [
          BigInt(params.slotId),
          params.name,
          params.cycleReward,
          params.treasuryFee,
          params.referralRewardProvideFee,
          params.referralRewardPercentages,
          params.isReferralRewardProvide,
          params.active,
        ],
        chainId: BOOSTER_CHAIN_ID,
      }),
    );

  const ownerTransfer = (to: `0x${string}`, amount: bigint) =>
    execute("admin-transfer", "Owner USDT transfer", () =>
      writeContractAsync({
        address: BOOSTER_ADDRESS,
        abi: DORSEN_FORCE_BOOSTER_ABI,
        functionName: "transfer",
        args: [to, amount],
        chainId: BOOSTER_CHAIN_ID,
      }),
    );

  return {
    pendingAction,
    isWrongNetwork: isConnected && chainId !== BOOSTER_CHAIN_ID,
    switchToAmoy: () => switchNetwork(polygonAmoy),
    approveUsdt,
    joinSlot,
    claimCycleReward,
    claimReferralReward,
    registerDummyUser,
    updateDummyReferrals,
    createSlot,
    updateSlot,
    ownerTransfer,
    explorerTxUrl,
  };
}
