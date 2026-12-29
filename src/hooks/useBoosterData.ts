"use client";

import { DORSEN_FORCE_BOOSTER_ABI } from "@/abis/dorsenForceBooster";
import { DORSEN_FORCE_DUMMY_ABI } from "@/abis/dorsenForceDummy";
import { ERC20_ABI } from "@/abis/erc20";
import {
  BOOSTER_ADDRESS,
  BOOSTER_CHAIN_ID,
  DORSEN_FORCE_ADDRESS,
  USDT_ADDRESS,
  ZERO_ADDRESS,
} from "@/config/contracts";
import type {
  ContractStatsData,
  DorsenForceUserData,
  PositionData,
  ReferralLevelData,
  SlotData,
  TxHistoryData,
  UserGlobalData,
  UserSlotData,
} from "@/lib/types";
import { useAppKitAccount } from "@reown/appkit/react";
import { useQuery } from "@tanstack/react-query";
import { usePublicClient } from "wagmi";

export const BOOSTER_QUERY_KEY = ["booster"] as const;

function mapPosition(id: bigint, raw: {
  owner: `0x${string}`;
  slotId: bigint;
  cycleNumber: bigint;
  parentPositionId: bigint;
  leftChildId: bigint;
  rightChildId: bigint;
  status: number;
  fundingType: number;
  createdAt: bigint;
  completedAt: bigint;
  cycleReward: bigint;
  treasuryFee: bigint;
}): PositionData {
  return {
    id,
    owner: raw.owner,
    slotId: raw.slotId,
    cycleNumber: raw.cycleNumber,
    parentPositionId: raw.parentPositionId,
    leftChildId: raw.leftChildId,
    rightChildId: raw.rightChildId,
    status: Number(raw.status),
    fundingType: Number(raw.fundingType),
    createdAt: raw.createdAt,
    completedAt: raw.completedAt,
    cycleReward: raw.cycleReward,
    treasuryFee: raw.treasuryFee,
  };
}

export function useBoosterOverview() {
  const client = usePublicClient({ chainId: BOOSTER_CHAIN_ID });

  return useQuery({
    queryKey: [...BOOSTER_QUERY_KEY, "overview"],
    enabled: Boolean(client),
    refetchInterval: 20_000,
    queryFn: async (): Promise<{ stats: ContractStatsData; slots: SlotData[] }> => {
      if (!client) throw new Error("RPC client unavailable");

      const [rawStats, owner, feeTreasury, usdtAddress, dorsenForceAddress, referralClaimFeeBps] =
        await Promise.all([
          client.readContract({
            address: BOOSTER_ADDRESS,
            abi: DORSEN_FORCE_BOOSTER_ABI,
            functionName: "getContractStats",
          }),
          client.readContract({
            address: BOOSTER_ADDRESS,
            abi: DORSEN_FORCE_BOOSTER_ABI,
            functionName: "owner",
          }),
          client.readContract({
            address: BOOSTER_ADDRESS,
            abi: DORSEN_FORCE_BOOSTER_ABI,
            functionName: "feeTreasury",
          }),
          client.readContract({
            address: BOOSTER_ADDRESS,
            abi: DORSEN_FORCE_BOOSTER_ABI,
            functionName: "usdt",
          }),
          client.readContract({
            address: BOOSTER_ADDRESS,
            abi: DORSEN_FORCE_BOOSTER_ABI,
            functionName: "dorsenForce",
          }),
          client.readContract({
            address: BOOSTER_ADDRESS,
            abi: DORSEN_FORCE_BOOSTER_ABI,
            functionName: "REFERRAL_CLAIM_FEE_BPS",
          }),
        ]);

      const stats: ContractStatsData = {
        totalSlots: rawStats[0],
        totalPositions: rawStats[1],
        totalTreasuryFees: rawStats[2],
        totalReferralDistributed: rawStats[3],
        totalCycleRewardDistributed: rawStats[4],
        contractUsdtBalance: rawStats[5],
        owner,
        feeTreasury,
        usdtAddress,
        dorsenForceAddress,
        referralClaimFeeBps,
      };

      const totalSlots = Number(stats.totalSlots);
      const slots: SlotData[] = await Promise.all(
        Array.from({ length: totalSlots }, (_, idx) => idx + 1).map(async (slotId) => {
          const [info, queue] = await Promise.all([
            client.readContract({
              address: BOOSTER_ADDRESS,
              abi: DORSEN_FORCE_BOOSTER_ABI,
              functionName: "getSlotInfo",
              args: [BigInt(slotId)],
            }),
            client.readContract({
              address: BOOSTER_ADDRESS,
              abi: DORSEN_FORCE_BOOSTER_ABI,
              functionName: "getQueueState",
              args: [BigInt(slotId)],
            }),
          ]);

          return {
            id: slotId,
            name: info.name,
            root: info.root,
            entryFee: info.entryFee,
            cycleReward: info.cycleReward,
            treasuryFee: info.treasuryFee,
            referralRewardProvideFee: info.referralRewardProvideFee,
            referralRewardPercentages: info.referralRewardPercentages.map((item) => ({
              percent: Number(item.percent),
              requiredDirect: Number(item.requiredDirect),
            })),
            active: info.active,
            initialized: info.initialized,
            isReferralRewardProvide: info.isReferralRewardProvide,
            isDorsenForceUserOnly: info.isDorsenForceUserOnly,
            totalEarned: info.totalEarned,
            totalClaimed: info.totalClaimed,
            totalParticipants: info.totalParticipants,
            totalPositions: info.totalPositions,
            totalCompletedMatrices: info.totalCompletedMatrices,
            rootPositionId: info.rootPositionId,
            placementHead: queue[0],
            placementTail: queue[1],
            placementPending: queue[2],
            parentHead: queue[3],
            parentTail: queue[4],
            parentPending: queue[5],
          };
        }),
      );

      return { stats, slots };
    },
  });
}

export function useBoosterUser(slots: SlotData[]) {
  const client = usePublicClient({ chainId: BOOSTER_CHAIN_ID });
  const { address } = useAppKitAccount();
  const userAddress = address as `0x${string}` | undefined;

  return useQuery({
    queryKey: [...BOOSTER_QUERY_KEY, "user", userAddress ?? "none", slots.map((s) => s.id).join(",")],
    enabled: Boolean(client && userAddress),
    refetchInterval: 20_000,
    queryFn: async (): Promise<{
      user: UserGlobalData;
      userSlots: Record<number, UserSlotData>;
      usdtBalance: bigint;
      usdtAllowance: bigint;
      dorsenForceUser: DorsenForceUserData;
      referralLevels: ReferralLevelData[];
      positionsBySlot: Record<number, PositionData[]>;
      txHistory: TxHistoryData[];
    }> => {
      if (!client || !userAddress) throw new Error("Missing client or wallet");

      const [rawUser, usdtBalance, usdtAllowance, rawDfUser, currentUserId, txLen] =
        await Promise.all([
          client.readContract({
            address: BOOSTER_ADDRESS,
            abi: DORSEN_FORCE_BOOSTER_ABI,
            functionName: "getUserInfo",
            args: [userAddress],
          }),
          client.readContract({
            address: USDT_ADDRESS,
            abi: ERC20_ABI,
            functionName: "balanceOf",
            args: [userAddress],
          }),
          client.readContract({
            address: USDT_ADDRESS,
            abi: ERC20_ABI,
            functionName: "allowance",
            args: [userAddress, BOOSTER_ADDRESS],
          }),
          client.readContract({
            address: DORSEN_FORCE_ADDRESS,
            abi: DORSEN_FORCE_DUMMY_ABI,
            functionName: "getUserInfo",
            args: [userAddress],
          }),
          client.readContract({
            address: DORSEN_FORCE_ADDRESS,
            abi: DORSEN_FORCE_DUMMY_ABI,
            functionName: "currentUserId",
          }),
          client.readContract({
            address: BOOSTER_ADDRESS,
            abi: DORSEN_FORCE_BOOSTER_ABI,
            functionName: "totalTxHistoryLengthForUser",
            args: [userAddress],
          }),
        ]);

      const user: UserGlobalData = {
        referrer: rawUser[0],
        totalEarned: rawUser[1],
        totalCycleRewardEarned: rawUser[2],
        totalCycleRewardClaimed: rawUser[3],
        totalReferralRewardEarned: rawUser[4],
        totalReferralRewardClaimed: rawUser[5],
        joinedAt: rawUser[6],
        totalSlotsJoined: rawUser[7],
      };

      const dorsenForceUser: DorsenForceUserData = {
        id: rawDfUser[0],
        referrer: rawDfUser[1],
        referralCount: rawDfUser[9],
        currentUserId,
      };

      const userSlots: Record<number, UserSlotData> = {};
      const positionsBySlot: Record<number, PositionData[]> = {};

      await Promise.all(
        slots.map(async (slot) => {
          const [slotInfo, preview, histCount] = await Promise.all([
            client.readContract({
              address: BOOSTER_ADDRESS,
              abi: DORSEN_FORCE_BOOSTER_ABI,
              functionName: "getUserSlotInfo",
              args: [userAddress, BigInt(slot.id)],
            }),
            client.readContract({
              address: BOOSTER_ADDRESS,
              abi: DORSEN_FORCE_BOOSTER_ABI,
              functionName: "getCycleClaimPreview",
              args: [userAddress, BigInt(slot.id)],
            }),
            client.readContract({
              address: BOOSTER_ADDRESS,
              abi: DORSEN_FORCE_BOOSTER_ABI,
              functionName: "userPositionHistoryCount",
              args: [userAddress, BigInt(slot.id)],
            }),
          ]);

          userSlots[slot.id] = {
            slotId: slot.id,
            joinedAt: slotInfo.joinedAt,
            totalEarned: slotInfo.totalEarned,
            totalClaimed: slotInfo.totalClaimed,
            totalCyclesCreated: slotInfo.totalCyclesCreated,
            totalCyclesCompleted: slotInfo.totalCyclesCompleted,
            currentPositionId: slotInfo.currentPositionId,
            claimedCycleCount: slotInfo.claimedCycleCount,
            referralRewardEarned: slotInfo.referralRewardEarned,
            hasPendingCycle: preview[0],
            canClaim: preview[1],
            claimPositionId: preview[2],
            claimCycleNumber: preview[3],
            claimStatus: Number(preview[4]),
            claimReward: preview[5],
            claimTreasuryFee: preview[6],
            positionHistoryCount: histCount,
          };

          if (histCount > 0n) {
            const count = Number(histCount);
            const start = count > 25 ? BigInt(count - 25) : 0n;
            const ids = await client.readContract({
              address: BOOSTER_ADDRESS,
              abi: DORSEN_FORCE_BOOSTER_ABI,
              functionName: "getUserPositionHistory",
              args: [userAddress, BigInt(slot.id), start, BigInt(count)],
            });
            const posList = await Promise.all(
              ids.map(async (pid) => {
                const raw = await client.readContract({
                  address: BOOSTER_ADDRESS,
                  abi: DORSEN_FORCE_BOOSTER_ABI,
                  functionName: "getPositionInfo",
                  args: [pid],
                });
                return mapPosition(pid, raw);
              }),
            );
            positionsBySlot[slot.id] = posList.reverse();
          } else {
            positionsBySlot[slot.id] = [];
          }
        }),
      );

      // Determine referral slot config (use first slot that provides referral rewards, max 10 levels)
      const refSlot = slots.find(
        (s) => s.isReferralRewardProvide && s.referralRewardPercentages.length > 0,
      );
      const maxLevel = Math.max(
        5,
        ...slots.map((s) => s.referralRewardPercentages.length),
      );

      const referralLevels: ReferralLevelData[] = await Promise.all(
        Array.from({ length: maxLevel }, (_, idx) => idx + 1).map(async (level) => {
          const [rewardInfo, downlineCount, isOpen] = await Promise.all([
            client.readContract({
              address: BOOSTER_ADDRESS,
              abi: DORSEN_FORCE_BOOSTER_ABI,
              functionName: "getReferralRewardInfo",
              args: [userAddress, level],
            }),
            client.readContract({
              address: BOOSTER_ADDRESS,
              abi: DORSEN_FORCE_BOOSTER_ABI,
              functionName: "getDownlineReferralCountAtLevel",
              args: [userAddress, level],
            }),
            refSlot
              ? client.readContract({
                  address: BOOSTER_ADDRESS,
                  abi: DORSEN_FORCE_BOOSTER_ABI,
                  functionName: "isLevelOpen",
                  args: [userAddress, BigInt(refSlot.id), level],
                })
              : Promise.resolve(false),
          ]);

          const cfg = refSlot?.referralRewardPercentages[level - 1];
          return {
            level,
            total: rewardInfo.total,
            claimable: rewardInfo.claimable,
            claimed: rewardInfo.claimed,
            missed: rewardInfo.missed,
            lastClaimTime: rewardInfo.lastClaimTime,
            percent: cfg?.percent ?? 0,
            requiredDirect: cfg?.requiredDirect ?? 0,
            isOpen,
            downlineCount,
          };
        }),
      );

      let txHistory: TxHistoryData[] = [];
      if (txLen > 0n) {
        const count = Number(txLen);
        const start = count > 100 ? BigInt(count - 100) : 0n;
        const rawTx = await client.readContract({
          address: BOOSTER_ADDRESS,
          abi: DORSEN_FORCE_BOOSTER_ABI,
          functionName: "user2TxHistoryList",
          args: [userAddress, start, BigInt(count)],
        });
        txHistory = rawTx
          .map((item, idx) => ({
            index: Number(start) + idx,
            amount: item.amount,
            fee: item.fee,
            time: item.time,
            incomeType: item.incomeType,
            cycle: item.cycle,
            slotId: item.slotId,
            level: Number(item.level),
          }))
          .reverse();
      }

      return {
        user,
        userSlots,
        usdtBalance,
        usdtAllowance,
        dorsenForceUser,
        referralLevels,
        positionsBySlot,
        txHistory,
      };
    },
  });
}

export function usePositionTree(positionId: bigint | null) {
  const client = usePublicClient({ chainId: BOOSTER_CHAIN_ID });

  return useQuery({
    queryKey: [...BOOSTER_QUERY_KEY, "position", positionId?.toString() ?? "none"],
    enabled: Boolean(client && positionId && positionId > 0n),
    refetchInterval: 20_000,
    queryFn: async (): Promise<{
      position: PositionData;
      parent: PositionData | null;
      leftChild: PositionData | null;
      rightChild: PositionData | null;
    }> => {
      if (!client || !positionId) throw new Error("Missing client or positionId");

      const raw = await client.readContract({
        address: BOOSTER_ADDRESS,
        abi: DORSEN_FORCE_BOOSTER_ABI,
        functionName: "getPositionInfo",
        args: [positionId],
      });
      const position = mapPosition(positionId, raw);

      const fetchOpt = async (id: bigint): Promise<PositionData | null> => {
        if (!id || id === 0n) return null;
        const r = await client.readContract({
          address: BOOSTER_ADDRESS,
          abi: DORSEN_FORCE_BOOSTER_ABI,
          functionName: "getPositionInfo",
          args: [id],
        });
        if (r.owner === ZERO_ADDRESS) return null;
        return mapPosition(id, r);
      };

      const [parent, leftChild, rightChild] = await Promise.all([
        fetchOpt(position.parentPositionId),
        fetchOpt(position.leftChildId),
        fetchOpt(position.rightChildId),
      ]);

      return { position, parent, leftChild, rightChild };
    },
  });
}

export function useReferralTree(level: number) {
  const client = usePublicClient({ chainId: BOOSTER_CHAIN_ID });
  const { address } = useAppKitAccount();
  const userAddress = address as `0x${string}` | undefined;

  return useQuery({
    queryKey: [...BOOSTER_QUERY_KEY, "ref-tree", userAddress ?? "none", level],
    enabled: Boolean(client && userAddress && level >= 1),
    queryFn: async () => {
      if (!client || !userAddress) throw new Error("Missing client or wallet");
      const [upline, downline] = await Promise.all([
        client.readContract({
          address: BOOSTER_ADDRESS,
          abi: DORSEN_FORCE_BOOSTER_ABI,
          functionName: "getReferralUplineTree",
          args: [userAddress, 10],
        }),
        client.readContract({
          address: BOOSTER_ADDRESS,
          abi: DORSEN_FORCE_BOOSTER_ABI,
          functionName: "getDownlineReferralAtLevel",
          args: [userAddress, level],
        }),
      ]);
      return { upline, downline };
    },
  });
}

export function useValidReferrerCheck(slotId: number | null, referrer: string) {
  const client = usePublicClient({ chainId: BOOSTER_CHAIN_ID });
  const { address } = useAppKitAccount();
  const isAddr = /^0x[a-fA-F0-9]{40}$/.test(referrer.trim());

  return useQuery({
    queryKey: [...BOOSTER_QUERY_KEY, "valid-ref", slotId, address ?? "none", referrer.trim().toLowerCase()],
    enabled: Boolean(client && slotId && address && isAddr),
    queryFn: async () => {
      if (!client || !slotId || !address) return false;
      return client.readContract({
        address: BOOSTER_ADDRESS,
        abi: DORSEN_FORCE_BOOSTER_ABI,
        functionName: "isValidReferrer",
        args: [address as `0x${string}`, referrer.trim() as `0x${string}`, BigInt(slotId)],
      });
    },
  });
}
