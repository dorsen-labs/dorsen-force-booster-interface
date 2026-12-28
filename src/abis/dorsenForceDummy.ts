export const DORSEN_FORCE_DUMMY_ABI = [
  {
    "inputs": [],
    "name": "currentUserId",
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
    "name": "getUserInfo",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      },
      {
        "internalType": "address",
        "name": "referrer",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "autoPoolEarned",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "diamondAutoPoolEarned",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "eliteAutoPoolEarned",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "eliteLevelPoolEarned",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "leadershipBonusEarned",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "diamondRoyalty",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "leadershipPendingBonus",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "referralcount",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "joinAt",
        "type": "uint256"
      },
      {
        "internalType": "uint8",
        "name": "currentSlot",
        "type": "uint8"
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
        "name": "referralcount_",
        "type": "uint256"
      }
    ],
    "name": "setUserInfo",
    "outputs": [],
    "stateMutability": "nonpayable",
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
        "name": "referralcount_",
        "type": "uint256"
      }
    ],
    "name": "updtaeReferralCount",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
] as const;
