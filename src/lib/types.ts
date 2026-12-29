export type ViewKey =
  | "dashboard"
  | "network"
  | "positions"
  | "history"
  | "withdrawals"
  | "how-it-works"
  | "admin";

export interface ReferralRewardPercentage {
  percent: number;
  requiredDirect: number;
}

export interface SlotData {
  id: number;
  name: string;
  root: `0x${string}`;
  entryFee: bigint;
  cycleReward: bigint;
  treasuryFee: bigint;
  referralRewardProvideFee: bigint;
  referralRewardPercentages: ReferralRewardPercentage[];
  active: boolean;
  initialized: boolean;
  isReferralRewardProvide: boolean;
  isDorsenForceUserOnly: boolean;
  totalEarned: bigint;
  totalClaimed: bigint;
  totalParticipants: bigint;
  totalPositions: bigint;
  totalCompletedMatrices: bigint;
  rootPositionId: bigint;
  placementHead: bigint;
  placementTail: bigint;
  placementPending: bigint;
  parentHead: bigint;
  parentTail: bigint;
  parentPending: bigint;
}

export interface PositionData {
  id: bigint;
  owner: `0x${string}`;
  slotId: bigint;
  cycleNumber: bigint;
  parentPositionId: bigint;
  leftChildId: bigint;
  rightChildId: bigint;
  status: number; // 0 Pending, 1 Active, 2 Completed
  fundingType: number; // 0 System, 1 External, 2 Reentry
  createdAt: bigint;
  completedAt: bigint;
  cycleReward: bigint;
  treasuryFee: bigint;
}

export interface UserGlobalData {
  referrer: `0x${string}`;
  totalEarned: bigint;
  totalCycleRewardEarned: bigint;
  totalCycleRewardClaimed: bigint;
  totalReferralRewardEarned: bigint;
  totalReferralRewardClaimed: bigint;
  joinedAt: bigint;
  totalSlotsJoined: bigint;
}

export interface UserSlotData {
  slotId: number;
  joinedAt: bigint;
  totalEarned: bigint;
  totalClaimed: bigint;
  totalCyclesCreated: bigint;
  totalCyclesCompleted: bigint;
  currentPositionId: bigint;
  claimedCycleCount: bigint;
  referralRewardEarned: bigint;
  hasPendingCycle: boolean;
  canClaim: boolean;
  claimPositionId: bigint;
  claimCycleNumber: bigint;
  claimStatus: number;
  claimReward: bigint;
  claimTreasuryFee: bigint;
  positionHistoryCount: bigint;
}

export interface ReferralLevelData {
  level: number;
  total: bigint;
  claimable: bigint;
  claimed: bigint;
  missed: bigint;
  lastClaimTime: bigint;
  percent: number;
  requiredDirect: number;
  isOpen: boolean;
  downlineCount: bigint;
}

export interface TxHistoryData {
  index: number;
  amount: bigint;
  fee: bigint;
  time: bigint;
  incomeType: string;
  cycle: bigint;
  slotId: bigint;
  level: number;
}

export interface ContractStatsData {
  totalSlots: bigint;
  totalPositions: bigint;
  totalTreasuryFees: bigint;
  totalReferralDistributed: bigint;
  totalCycleRewardDistributed: bigint;
  contractUsdtBalance: bigint;
  owner: `0x${string}`;
  feeTreasury: `0x${string}`;
  usdtAddress: `0x${string}`;
  dorsenForceAddress: `0x${string}`;
  referralClaimFeeBps: bigint;
}

export interface DorsenForceUserData {
  id: bigint;
  referrer: `0x${string}`;
  referralCount: bigint;
  currentUserId: bigint;
}
