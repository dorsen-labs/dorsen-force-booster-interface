export const DORSEN_FORCE_BOOSTER_ABI = [
  {
    "inputs": [
      {
        "internalType": "contract IDorsenForce",
        "name": "dorsenForce_",
        "type": "address"
      },
      {
        "internalType": "contract IERC20",
        "name": "usdt_",
        "type": "address"
      },
      {
        "internalType": "address",
        "name": "feeTreasury_",
        "type": "address"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [],
    "name": "AlreadyJoined",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "CycleNotCompleted",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "requested",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "available",
        "type": "uint256"
      }
    ],
    "name": "InsufficientFundsInContract",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "InvalidFee",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "InvalidLevel",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "startIndex",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "endIndex",
        "type": "uint256"
      }
    ],
    "name": "InvalidRange",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "InvalidReferrer",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "InvalidSlot",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "NothingToClaim",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "OnlyDorsenForceUserAllow",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "owner",
        "type": "address"
      }
    ],
    "name": "OwnableInvalidOwner",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "account",
        "type": "address"
      }
    ],
    "name": "OwnableUnauthorizedAccount",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "token",
        "type": "address"
      }
    ],
    "name": "SafeERC20FailedOperation",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "SlotNotActive",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "ZeroAddress",
    "type": "error"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "user",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "cycleNumber",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "reward",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "fee",
        "type": "uint256"
      }
    ],
    "name": "CycleRewardClaimed",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "user",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      },
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "positionId",
        "type": "uint256"
      }
    ],
    "name": "Joined",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "previousOwner",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "newOwner",
        "type": "address"
      }
    ],
    "name": "OwnershipTransferred",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "user",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "referrer",
        "type": "address"
      }
    ],
    "name": "ReferralAdded",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "user",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "referrer",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "level",
        "type": "uint256"
      }
    ],
    "name": "ReferralRewardAdded",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "user",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "uint256",
        "name": "level",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "fee",
        "type": "uint256"
      }
    ],
    "name": "ReferralRewardClaimed",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "from",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "to",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "reason",
        "type": "string"
      }
    ],
    "name": "TreasuryFeeAdded",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "REFERRAL_CLAIM_FEE_BPS",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "slotId_",
        "type": "uint256"
      }
    ],
    "name": "claimCycleCompletedEarning",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint8",
        "name": "level_",
        "type": "uint8"
      }
    ],
    "name": "claimReferralRewardEarning",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "name_",
        "type": "string"
      },
      {
        "internalType": "address",
        "name": "root_",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "entryFee_",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "cycleReward_",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "treasuryFee_",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "referralRewardProvideFee_",
        "type": "uint256"
      },
      {
        "components": [
          {
            "internalType": "uint16",
            "name": "percent",
            "type": "uint16"
          },
          {
            "internalType": "uint16",
            "name": "requiredDirect",
            "type": "uint16"
          }
        ],
        "internalType": "struct IDorsenForceBooster.ReferralRewardPercentage[]",
        "name": "referralRewardPercentages_",
        "type": "tuple[]"
      },
      {
        "internalType": "bool",
        "name": "isReferralRewardProvide_",
        "type": "bool"
      },
      {
        "internalType": "bool",
        "name": "isDorsenForceUserOnly_",
        "type": "bool"
      }
    ],
    "name": "createSlot",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "dorsenForce",
    "outputs": [
      {
        "internalType": "contract IDorsenForce",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "feeTreasury",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getContractStats",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "totalSlots",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalPosition",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalTreasuryFees",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalReferralDistributed",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalCycleRewardDistributed",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "contractUsdtBalance",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "slotId_",
        "type": "uint256"
      }
    ],
    "name": "getCycleClaimPreview",
    "outputs": [
      {
        "internalType": "bool",
        "name": "hasPendingCycle",
        "type": "bool"
      },
      {
        "internalType": "bool",
        "name": "canClaim",
        "type": "bool"
      },
      {
        "internalType": "uint256",
        "name": "positionId",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "cycleNumber",
        "type": "uint256"
      },
      {
        "internalType": "enum IDorsenForceBooster.PositionStatus",
        "name": "status",
        "type": "uint8"
      },
      {
        "internalType": "uint256",
        "name": "reward",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "treasuryFee",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "_user",
        "type": "address"
      },
      {
        "internalType": "uint8",
        "name": "_level",
        "type": "uint8"
      }
    ],
    "name": "getDownlineReferralAtLevel",
    "outputs": [
      {
        "internalType": "address[]",
        "name": "",
        "type": "address[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      },
      {
        "internalType": "uint8",
        "name": "level_",
        "type": "uint8"
      }
    ],
    "name": "getDownlineReferralCountAtLevel",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "positionId_",
        "type": "uint256"
      }
    ],
    "name": "getPositionInfo",
    "outputs": [
      {
        "components": [
          {
            "internalType": "address",
            "name": "owner",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "slotId",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "cycleNumber",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "parentPositionId",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "leftChildId",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "rightChildId",
            "type": "uint256"
          },
          {
            "internalType": "enum IDorsenForceBooster.PositionStatus",
            "name": "status",
            "type": "uint8"
          },
          {
            "internalType": "enum IDorsenForceBooster.FundingType",
            "name": "fundingType",
            "type": "uint8"
          },
          {
            "internalType": "uint256",
            "name": "createdAt",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "completedAt",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "cycleReward",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "treasuryFee",
            "type": "uint256"
          }
        ],
        "internalType": "struct IDorsenForceBooster.PositionInfo",
        "name": "",
        "type": "tuple"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "slotId_",
        "type": "uint256"
      }
    ],
    "name": "getQueueState",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "placementHead",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "placementTail",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "placementPending",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "parentHead",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "parentTail",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "parentPending",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "slotId_",
        "type": "uint256"
      },
      {
        "internalType": "uint8",
        "name": "level_",
        "type": "uint8"
      }
    ],
    "name": "getReferralLevelConfig",
    "outputs": [
      {
        "internalType": "uint16",
        "name": "percent",
        "type": "uint16"
      },
      {
        "internalType": "uint16",
        "name": "requiredDirect",
        "type": "uint16"
      },
      {
        "internalType": "bool",
        "name": "configured",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      },
      {
        "internalType": "uint8",
        "name": "level_",
        "type": "uint8"
      }
    ],
    "name": "getReferralRewardInfo",
    "outputs": [
      {
        "components": [
          {
            "internalType": "uint256",
            "name": "total",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "claimable",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "claimed",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "missed",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "lastClaimTime",
            "type": "uint256"
          }
        ],
        "internalType": "struct IDorsenForceBooster.ReferralReward",
        "name": "",
        "type": "tuple"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      },
      {
        "internalType": "uint8",
        "name": "level_",
        "type": "uint8"
      }
    ],
    "name": "getReferralUplineTree",
    "outputs": [
      {
        "internalType": "address[]",
        "name": "users",
        "type": "address[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "slotId_",
        "type": "uint256"
      }
    ],
    "name": "getSlotInfo",
    "outputs": [
      {
        "components": [
          {
            "internalType": "string",
            "name": "name",
            "type": "string"
          },
          {
            "internalType": "address",
            "name": "root",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "entryFee",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "cycleReward",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "treasuryFee",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "referralRewardProvideFee",
            "type": "uint256"
          },
          {
            "components": [
              {
                "internalType": "uint16",
                "name": "percent",
                "type": "uint16"
              },
              {
                "internalType": "uint16",
                "name": "requiredDirect",
                "type": "uint16"
              }
            ],
            "internalType": "struct IDorsenForceBooster.ReferralRewardPercentage[]",
            "name": "referralRewardPercentages",
            "type": "tuple[]"
          },
          {
            "internalType": "bool",
            "name": "active",
            "type": "bool"
          },
          {
            "internalType": "bool",
            "name": "initialized",
            "type": "bool"
          },
          {
            "internalType": "bool",
            "name": "isReferralRewardProvide",
            "type": "bool"
          },
          {
            "internalType": "bool",
            "name": "isDorsenForceUserOnly",
            "type": "bool"
          },
          {
            "internalType": "uint256",
            "name": "totalEarned",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "totalClaimed",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "totalParticipants",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "totalPositions",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "totalCompletedMatrices",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "rootPositionId",
            "type": "uint256"
          },
          {
            "components": [
              {
                "internalType": "uint256",
                "name": "head",
                "type": "uint256"
              },
              {
                "internalType": "uint256",
                "name": "tail",
                "type": "uint256"
              }
            ],
            "internalType": "struct IDorsenForceBooster.Queue",
            "name": "placementQueue",
            "type": "tuple"
          },
          {
            "components": [
              {
                "internalType": "uint256",
                "name": "head",
                "type": "uint256"
              },
              {
                "internalType": "uint256",
                "name": "tail",
                "type": "uint256"
              }
            ],
            "internalType": "struct IDorsenForceBooster.Queue",
            "name": "parentQueue",
            "type": "tuple"
          }
        ],
        "internalType": "struct IDorsenForceBooster.SlotInfo",
        "name": "",
        "type": "tuple"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      },
      {
        "internalType": "uint8",
        "name": "maxLevel_",
        "type": "uint8"
      }
    ],
    "name": "getTotalReferralClaimable",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "total",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      }
    ],
    "name": "getUserInfo",
    "outputs": [
      {
        "internalType": "address",
        "name": "referrer",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "totalEarned",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalCycleRewardEarned",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalCycleRewardClaimed",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalReferralRewardEarned",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalReferralRewardClaimed",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "joinedAt",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalSlotsJoined",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "slotId_",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "startIndex_",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "endIndex_",
        "type": "uint256"
      }
    ],
    "name": "getUserPositionHistory",
    "outputs": [
      {
        "internalType": "uint256[]",
        "name": "result",
        "type": "uint256[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "slotId_",
        "type": "uint256"
      }
    ],
    "name": "getUserSlotInfo",
    "outputs": [
      {
        "components": [
          {
            "internalType": "uint256",
            "name": "joinedAt",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "totalEarned",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "totalClaimed",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "totalCyclesCreated",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "totalCyclesCompleted",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "currentPositionId",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "claimedCycleCount",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "referralRewardEarned",
            "type": "uint256"
          }
        ],
        "internalType": "struct IDorsenForceBooster.UserSlotInfo",
        "name": "",
        "type": "tuple"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "slotId_",
        "type": "uint256"
      },
      {
        "internalType": "uint16",
        "name": "level_",
        "type": "uint16"
      }
    ],
    "name": "isLevelOpen",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      },
      {
        "internalType": "address",
        "name": "referrer_",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "slotId_",
        "type": "uint256"
      }
    ],
    "name": "isValidReferrer",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "slotId_",
        "type": "uint256"
      },
      {
        "internalType": "address",
        "name": "referrer_",
        "type": "address"
      }
    ],
    "name": "joining",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "nextPositionId",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "nextSlotId",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "queueIndex",
        "type": "uint256"
      }
    ],
    "name": "parentQueueItems",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "parentPositionId",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "queueIndex",
        "type": "uint256"
      }
    ],
    "name": "placementQueueItems",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "positionId",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "referrer",
        "type": "address"
      },
      {
        "internalType": "uint8",
        "name": "level",
        "type": "uint8"
      },
      {
        "internalType": "address",
        "name": "downlineUser",
        "type": "address"
      }
    ],
    "name": "referralTreePopulated",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "renounceOwnership",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "totalCycleRewardDistribute",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "totalFeeTreasury",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "totalReferralRewardDistribute",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      }
    ],
    "name": "totalTxHistoryLengthForUser",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "to_",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "amount_",
        "type": "uint256"
      }
    ],
    "name": "transfer",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "newOwner",
        "type": "address"
      }
    ],
    "name": "transferOwnership",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "slotId_",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "name_",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "cycleReward_",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "treasuryFee_",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "referralRewardProvideFee_",
        "type": "uint256"
      },
      {
        "components": [
          {
            "internalType": "uint16",
            "name": "percent",
            "type": "uint16"
          },
          {
            "internalType": "uint16",
            "name": "requiredDirect",
            "type": "uint16"
          }
        ],
        "internalType": "struct IDorsenForceBooster.ReferralRewardPercentage[]",
        "name": "referralRewardPercentages_",
        "type": "tuple[]"
      },
      {
        "internalType": "bool",
        "name": "isReferralRewardProvide_",
        "type": "bool"
      },
      {
        "internalType": "bool",
        "name": "active_",
        "type": "bool"
      }
    ],
    "name": "updateSlot",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "usdt",
    "outputs": [
      {
        "internalType": "contract IERC20",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user_",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "startIndex_",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "endIndex_",
        "type": "uint256"
      }
    ],
    "name": "user2TxHistoryList",
    "outputs": [
      {
        "components": [
          {
            "internalType": "uint256",
            "name": "amount",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "fee",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "time",
            "type": "uint256"
          },
          {
            "internalType": "string",
            "name": "incomeType",
            "type": "string"
          },
          {
            "internalType": "uint256",
            "name": "cycle",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "slotId",
            "type": "uint256"
          },
          {
            "internalType": "uint8",
            "name": "level",
            "type": "uint8"
          }
        ],
        "internalType": "struct IDorsenForceBooster.TxHistory[]",
        "name": "result",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "historyIndex",
        "type": "uint256"
      }
    ],
    "name": "userPositionHistory",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "positionId",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "slotId",
        "type": "uint256"
      }
    ],
    "name": "userPositionHistoryCount",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "totalPositions",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
] as const;
