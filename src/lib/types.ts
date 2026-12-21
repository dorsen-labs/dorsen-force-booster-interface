export type BoosterStatus = "active" | "filling" | "completed" | "recycled" | "pending";
export type IncomeStatus = "completed" | "pending" | "processing";
export type WithdrawalStatus = "completed" | "pending" | "failed";
export type IncomeType = "Cycle Reward" | "Direct Booster" | "Recycle Bonus" | "Team Override";
export type TreeStatus = "active" | "filling" | "pending";

export interface BoosterPosition {
  id: string;
  level: 1 | 2 | 3;
  members: number;
  filled: number;
  income: number;
  status: BoosterStatus;
  joined: string;
  cycle: number;
  slots: TreeNodeData[];
}

export interface TreeNodeData {
  slot: number;
  id: string;
  name: string;
  initials: string;
  status: TreeStatus;
  joined: string | null;
  income: number;
  level: 1 | 2 | 3;
  isYou?: boolean;
  isOpen?: boolean;
  gradient: string;
}

export interface IncomeTransaction {
  id: string;
  type: IncomeType;
  positionId: string;
  amount: number;
  date: string;
  status: IncomeStatus;
  txHash: string;
  network: string;
}

export interface WithdrawalRecord {
  id: string;
  amount: number;
  fee: number;
  token: "USDT" | "BUSD";
  address: string;
  date: string;
  status: WithdrawalStatus;
  txHash: string;
}

export interface RecycleEvent {
  cycle: number;
  date: string;
  ids: number;
  reward: number;
  status: "completed" | "current";
}

export type ViewKey = "dashboard" | "network" | "positions" | "history" | "withdrawals";
