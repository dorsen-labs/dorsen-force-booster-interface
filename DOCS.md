# Dorsen Force Booster — Testing & Contract Guide

> **Network:** Polygon Amoy Testnet (`chainId: 80002`)
> **Explorer:** https://amoy.polygonscan.com
> **Last live snapshot:** 29 Dec 2026 (values below `getSlotInfo()` se live read kiye gaye hain — owner `updateSlot()` se change kar sakta hai, isliye test se pehle UI ya contract se dobara verify karein)

---

## 0. Contract Addresses

| Contract | Address |
| --- | --- |
| **DorsenForceBooster** (main protocol) | `0xb00fe2F2ccba5B64251986A453fe383cbE4A13a0` |
| **USDT** (ERC-20 test token, 18 decimals) | `0x8d561e2f86959e08a5CA634Df9CF476Db8584F5B` |
| **DorsenForceDummy** (testnet DF ID helper) | `0x66517C85B21b669a0899f88ad60b6c296f3Db624` |
| **Fee Treasury** | `0x9fd904663aD553859A5f43b29cDd24e085293AEa` |
| **Contract Owner** | `0x711D003b0eBC9649c8FAd2246Be8350e72842fD8` |

Important constants:

- `REFERRAL_CLAIM_FEE_BPS` = **2000** → referral claim par **20% treasury fee**, net payout **80%**
- BPS denominator = **10,000** → `percentBps / 100` = percent
- USDT decimals = **18** → `1 USDT = 1_000_000_000_000_000_000` (1e18)
  - 10 USDT = `10000000000000000000`
  - 15 USDT = `15000000000000000000`
  - 30 USDT = `30000000000000000000`
  - 45 USDT = `45000000000000000000`

---

## 1. Booster Kaise Kaam Karta Hai (Short Recap)

- Har **slot** apna alag 2×1 matrix chalata hai. Slot ke andar:
  - Ek **root position** hoti hai jo pehla parent banti hai.
  - Har position ke **2 seats** hote hain: **Left** aur **Right**.
  - Naye join pehle **placement FIFO queue** me jaate hain, phir queue ke head parent ke next khaali seat par baithte hain — pehle Left, phir Right. Placement aapke referrer se decide **nahi** hoti.
  - Jab kisi position ke **dono seats fill** ho jaate hain → wo position **Completed** ho jaati hai → uska **Cycle Reward** claim ke liye credit hota hai → aur uske owner ke liye ek nayi **Auto Re-entry** position queue me lag jaati hai (`cycleNumber + 1`).
- Join ke time **entry fee USDT** contract me jaati hai. Live slots me entry fee ka breakdown exactly ye hai:
  `entryFee = cycleReward + treasuryFee + referralRewardProvideFee`
  (galat config par contract `InvalidFee` revert karta hai).
- **Referral rewards** us join ke `referralRewardProvideFee` pool se upar ke upline levels me distribute hote hain (level 1 = direct referrer, level 2 = referrer ka referrer, ...).
- **Auto re-entry** ke liye naya entry fee wallet se nahi lagta — completed cycle se nayi position automatically queue hoti hai.

Position status codes (`getPositionInfo`):

| Value | Status | Meaning |
| --- | --- | --- |
| `0` | Pending | Queue me hai, seat ka wait |
| `1` | Active | Parent ke neeche seat mil gayi, child fills aa rahe hain |
| `2` | Completed | Dono seats fill — cycle reward claimable + auto re-entry queued |

Funding type codes:

| Value | Funding Type | Meaning |
| --- | --- | --- |
| `0` | System Root | Slot ki root position (contract ne banayi) |
| `1` | External Join | User ne `joining()` se join kiya |
| `2` | Auto Re-entry | Complete hone ke baad automatic nayi position |

---

## 2. Live Slot Configuration (Snapshot — 29 Dec 2026)

| | **Slot #1 — Basic** | **Slot #2 — Pro Booster** | **Slot #3 — Royal Booster** |
| --- | --- | --- | --- |
| Access type | **DorsenForce-only** | **Open** | **DorsenForce-only** |
| Entry Fee | **15 USDT** | **30 USDT** | **45 USDT** |
| Cycle Reward | **10 USDT** | **10 USDT** | **14 USDT** |
| Treasury Fee | **5 USDT** | **0 USDT** | **2 USDT** |
| Referral Pool | **0 USDT** (disabled) | **20 USDT** | **29 USDT** |
| Entry breakdown | 10 + 5 + 0 = 15 | 10 + 0 + 20 = 30 | 14 + 2 + 29 = 45 |
| Root Address | `0xcdf7f95dEe5eE528DeaC6324604efEDF794c9Ac7` | `0x7E04Bf22C6d507fbD6A1818589eaF64d04b5f43b` | `0x3b326f308bCACE7e8e4ce1AfD795B35414Db516c` |
| Root Position ID | `#1` | `#2` | `#3` |
| Active | Yes | Yes | Yes |

> Slot 1 ka on-chain naam `"Basic "` hai (trailing space) — UI `.trim()` karke dikhata hai.

### 2.1 Referral Levels & Payout (gross → net after 20% claim fee)

**Slot #1 (Basic):** referral disabled — koi level nahi, referral claim possible nahi.

**Slot #2 (Pro Booster) — Referral Pool = 20 USDT per join**

| Level | Share (bps → %) | Required Direct | Gross (USDT) | Net after 20% fee (USDT) |
| --- | --- | --- | --- | --- |
| L1 (direct referrer) | 5000 → **50%** | 0 | **10.00** | **8.00** |
| L2 | 2000 → **20%** | 2 | **4.00** | **3.20** |
| L3 | 1000 → **10%** | 4 | **2.00** | **1.60** |
| L4 | 1000 → **10%** | 6 | **2.00** | **1.60** |
| L5 | 1000 → **10%** | 10 | **2.00** | **1.60** |
| **Total** | 10000 → **100%** | | **20.00** | **16.00** |

**Slot #3 (Royal Booster) — Referral Pool = 29 USDT per join**

| Level | Share (bps → %) | Required Direct | Gross (USDT) | Net after 20% fee (USDT) |
| --- | --- | --- | --- | --- |
| L1 (direct referrer) | 4500 → **45%** | 0 | **13.05** | **10.44** |
| L2 | 1500 → **15%** | 2 | **4.35** | **3.48** |
| L3 | 1000 → **10%** | 4 | **2.90** | **2.32** |
| L4 | 1000 → **10%** | 6 | **2.90** | **2.32** |
| L5 | 500 → **5%** | 10 | **1.45** | **1.16** |
| L6 | 400 → **4%** | 12 | **1.16** | **0.93** |
| L7 | 400 → **4%** | 14 | **1.16** | **0.93** |
| L8 | 300 → **3%** | 16 | **0.87** | **0.70** |
| L9 | 200 → **2%** | 18 | **0.58** | **0.46** |
| L10 | 200 → **2%** | 20 | **0.58** | **0.46** |
| **Total** | 10000 → **100%** | | **29.00** | **23.20** |

> On-chain integer math me chhote rounding decimals ho sakte hain. Hamesha `getReferralRewardInfo(user, level)` se actual `claimable` dekhein.

### 2.2 Kitna Milta Hai — Formula

```
Cycle Reward (gross claim)     = slot.cycleReward
Referral Gross (per level)     = slot.referralRewardProvideFee × level.percent / 10000
Referral Claim Fee (20%)       = gross × 2000 / 10000
Referral Net Payout            = gross × 8000 / 10000 = gross × 0.8
```

- **Cycle reward** claim par 20% fee **nahi** lagti — `getCycleClaimPreview()` ka `reward` amount claim hota hai.
- **Referral reward** claim par hi 20% treasury fee lagti hai (gross claimable record hota hai, wallet me 80% net aata hai).
- Rewards automatically wallet me nahi aate — **manually claim** karna padta hai:
  - Cycle: `claimCycleCompletedEarning(slotId)` (slot-wise FIFO)
  - Referral: `claimReferralRewardEarning(level)` (level-wise)

---

## 3. "ID Kaise Add Karna Hai" — 2 Steps

Testing me do tarah ki "ID" hoti hain. Dono ka flow alag hai:

### Step A — DorsenForce ID (sirf DF-only slots ke liye zaroori)

Slot #1 aur Slot #3 **DorsenForce-only** hain. Inme join karne se pehle wallet ka **DorsenForceDummy** par registered hona chahiye (`getUserInfo(user).id > 0`).

**UI se:**
1. Wallet connect karein (Polygon Amoy par).
2. **Claim Rewards** page kholein → neeche **DorsenForceDummy (Testnet Helper)** section.
3. Optional referrer input me inviter ka address daalein (DF-only slot me referral chain test karne ke liye — ye `referrer_` field set karta hai). Blank chhodne par Slot 1 ka root use hota hai.
4. **Call setUserInfo()** button dabayein → wallet confirm → `setUserInfo(user_, referrer_, 0)` call hota hai.
   - Shortcut: **Slots & Positions** page par DF-only slot card me warning ke saath **Register Testnet DF ID** button bhi hai (ye referrer = slot root set karta hai).
5. Verify: Claim Rewards page par **Your DF User ID** `#n` dikhna chahiye (0 nahi).

**Contract call (direct):**

```solidity
// DorsenForceDummy
setUserInfo(
  address user_,          // aapka wallet address
  address referrer_,      // inviter address (ya slot ka root)
  uint256 referralcount_  // usually 0
)
```

**Referral count badhana (levels unlock karne ke liye, testing):**

```solidity
// DorsenForceDummy — EXACT spelling "updtaeReferralCount" (typo contract me hai, "update" nahi)
updtaeReferralCount(address user_, uint256 referralcount_) // UI se addCount pass hota hai
```

UI: Claim Rewards → DorsenForceDummy section → number input (default `2`) → **Add Referrals**.

Verify (read):

```solidity
// DorsenForceDummy
getUserInfo(address user_) -> (
  id, referrer, autoPoolEarned, diamondAutoPoolEarned, eliteAutoPoolEarned,
  eliteLevelPoolEarned, leadershipBonusEarned, diamondRoyalty,
  leadershipPendingBonus, referralcount, joinAt, currentSlot
)
currentUserId()
```

> Agar wallet pehle se registered hai (ID > 0), dobara register karne ki zaroorat nahi. Naya referrer test karne ke liye fresh wallet use karein.

### Step B — Booster me Join (position add karna)

Har wallet **ek slot me sirf ek baar** `joining()` call kar sakta hai. Dobara same slot me join karne par `AlreadyJoined` revert aata hai. (Aage ke cycles auto re-entry se aate hain.)

**UI se (Slots & Positions page):**
1. Wallet connect karein + Polygon Amoy network (wrong network par UI switch prompt karega).
2. Wallet me entry fee ke barabar **USDT** hona chahiye.
3. **Slots & Positions** page → slot card dekhein:
   - DF-only slot ke liye pehle **Step A** (DF ID register) karein — warna join button disabled rahega.
   - Open slot ke liye **Referrer address** field me valid referrer daalein (default: slot root, ya **Use slot root** button). Green shield = valid, red warning = invalid.
4. **1. Approve X USDT** button dabayein → `USDT.approve(BOOSTER_ADDRESS, entryFee)`.
5. Ab button **Join Slot #N · X USDT** ho jayega → click → `joining(slotId, referrer)`.
6. Confirm hone par card **Joined · Pos #ID** dikhayega.

**Direct contract calls (sequence):**

```solidity
// 1) USDT ERC-20 approve — Booster ko entry fee spend karne ki permission
USDT.approve(
  spender = 0xb00fe2F2ccba5B64251986A453fe383cbE4A13a0,
  amount  = entryFee   // e.g. 30 USDT = 30000000000000000000
)

// 2) Booster join
DorsenForceBooster.joining(
  uint256 slotId_,     // 1, 2, ya 3
  address referrer_    // Open slot: valid referrer address
                       // DF-only slot: 0x0000000000000000000000000000000000000000
                       // (DF-only me referrer DorsenForce ID se aata hai)
)
```

**Join ke baad verify (read):**

```solidity
getUserSlotInfo(user, slotId)   // joinedAt, currentPositionId, totalCyclesCreated, ...
getUserPositionHistory(user, slotId, 0, count)
getPositionInfo(positionId)     // owner, parentPositionId, leftChildId, rightChildId, status, fundingType, ...
getSlotInfo(slotId)             // totalParticipants, totalPositions, queues, ...
getQueueState(slotId)           // placement/parent queue heads, tails, pending counts
```

---

## 4. Referral Kaun Hoga? (Referrer Rules)

### Open Slot (jaise Slot #2 — Pro Booster)

- Referrer **wahi address** hoga jo aap `joining(slotId, referrer)` me pass karte ho.
- Valid referrer sirf do me se ek ho sakta hai:
  1. **Slot ka root address**, ya
  2. **Us slot me pehle se joined koi wallet**
- Validity check: `isValidReferrer(user, referrer, slotId) -> bool`.
- Invalid referrer par contract `InvalidReferrer` revert karta hai; UI red warning dikha kar join disabled kar deta hai.
- UI default: `slot.root` (Slot #2 ka root: `0x7E04Bf22C6d507fbD6A1818589eaF64d04b5f43b`).
- Referrer sirf **referral rewards** decide karta hai — aapki **placement FIFO queue** se hoti hai, referrer se nahi.

**Referral chain kaise banti hai (example Slot #2):**

```
Root address (L2 upline of NewUser)
   └── W1 (joined with referrer = root)       ← L1 upline of NewUser
         └── W2 (joined with referrer = W1)   ← L1 upline of W3
               └── W3 (joined with referrer = W2)
```

Jab **W3** join karta hai (referrer = W2):
- W2 ko **L1** reward (50% of 20 = 10 USDT gross) — agar W2 ka L1 open hai (requiredDirect 0)
- W1 ko **L2** reward (20% of 20 = 4 USDT gross) — agar W1 ka L2 open hai (2 direct chahiye)
- Root ko **L3** reward (10% of 20 = 2 USDT gross) — agar root ka L3 open hai (4 direct chahiye)
- Jo level us user ke liye **locked** hai, uska amount `missed` me record ho jata hai (baad me claim nahi ho sakta).

### DorsenForce-only Slot (Slot #1 aur Slot #3)

- UI `joining(slotId, 0x0000000000000000000000000000000000000000)` bhejta hai.
- Referrer **DorsenForce ID ke `getUserInfo(user).referrer`** field se aata hai — matlab jab aap `DorsenForceDummy.setUserInfo(user, referrer, 0)` call karte ho, wahi referrer set hota hai.
- Isliye DF-only slot me referral test karne ke liye:
  1. Pehle inviter wallet ka DF ID register karein.
  2. Naye wallet ka `setUserInfo(nayaWallet, inviterWallet, 0)` call karein (Claim Rewards → DF helper me referrer input me inviter address daalein).
  3. Phir naye wallet se slot join karein.
- Jo wallet DF me registered nahi hai, uske liye join revert karega: `OnlyDorsenForceUserAllow`.

### Level Open / Locked

- Har level ka apna `requiredDirect` hota hai (table section 2.1 me).
- Level open hai ya nahi ye read se check karein:

```solidity
isLevelOpen(address user_, uint256 slotId_, uint16 level_) -> bool
getReferralLevelConfig(uint256 slotId_, uint8 level_) -> (uint16 percentBps, uint16 requiredDirect, bool configured)
getDownlineReferralCountAtLevel(address user_, uint8 level_) -> uint256
getReferralUplineTree(address user_, uint8 maxLevel_) -> address[]
getReferralRewardInfo(address user_, uint8 level_) -> (total, claimable, claimed, missed, lastClaimTime)
```

- UI **Claim Rewards** page par har level ke saamne **Open** (green) ya **Locked** (violet) badge dikhta hai.
- DF-only slots me level thresholds test karne ke liye `DorsenForceDummy.updtaeReferralCount(user, count)` se referral count badha sakte hain.
- Open slot me required directs pura karne ke liye us wallet ke direct referrals se naye wallets join karayein; phir `isLevelOpen` / UI badge se verify karein.

---

## 5. Read Functions (View — gas free)

### 5.1 Booster — Protocol Info

| Function | Returns (order) | Kaam |
| --- | --- | --- |
| `getContractStats()` | `totalSlots, totalPositions, totalTreasuryFees, totalReferralDistributed, totalCycleRewardDistributed, contractUsdtBalance` | Global stats |
| `owner()` | `address` | Contract owner |
| `feeTreasury()` | `address` | Fee receiver |
| `usdt()` | `address` | USDT token address |
| `dorsenForce()` | `address` | DorsenForceDummy address |
| `REFERRAL_CLAIM_FEE_BPS()` | `uint256` | 2000 (20%) |
| `nextSlotId()` / `nextPositionId()` | `uint256` | Next IDs |
| `totalFeeTreasury()` / `totalReferralRewardDistribute()` / `totalCycleRewardDistribute()` | `uint256` | Totals |

### 5.2 Booster — Slots & Queues

| Function | Returns / Notes |
| --- | --- |
| `getSlotInfo(uint256 slotId)` | `name, root, entryFee, cycleReward, treasuryFee, referralRewardProvideFee, referralRewardPercentages[], active, initialized, isReferralRewardProvide, isDorsenForceUserOnly, totalEarned, totalClaimed, totalParticipants, totalPositions, totalCompletedMatrices, rootPositionId, placementQueue{head,tail}, parentQueue{head,tail}` |
| `getQueueState(uint256 slotId)` | `placementHead, placementTail, placementPending, parentHead, parentTail, parentPending` |
| `placementQueueItems(uint256 slotId, uint256 queueIndex)` | `positionId` |
| `parentQueueItems(uint256 slotId, uint256 queueIndex)` | `parentPositionId` |

### 5.3 Booster — Positions

| Function | Returns / Notes |
| --- | --- |
| `getPositionInfo(uint256 positionId)` | `owner, slotId, cycleNumber, parentPositionId, leftChildId, rightChildId, status(0/1/2), fundingType(0/1/2), createdAt, completedAt, cycleReward, treasuryFee` |
| `getUserPositionHistory(address user, uint256 slotId, uint256 startIndex, uint256 endIndex)` | `uint256[]` position IDs |
| `userPositionHistory(address user, uint256 slotId, uint256 historyIndex)` | `uint256 positionId` |
| `userPositionHistoryCount(address user, uint256 slotId)` | `uint256` count |

### 5.4 Booster — User, Claims & History

| Function | Returns / Notes |
| --- | --- |
| `getUserInfo(address user)` | `referrer, totalEarned, totalCycleRewardEarned, totalCycleRewardClaimed, totalReferralRewardEarned, totalReferralRewardClaimed, joinedAt, totalSlotsJoined` |
| `getUserSlotInfo(address user, uint256 slotId)` | `joinedAt, totalEarned, totalClaimed, totalCyclesCreated, totalCyclesCompleted, currentPositionId, claimedCycleCount, referralRewardEarned` |
| `getCycleClaimPreview(address user, uint256 slotId)` | `hasPendingCycle, canClaim, positionId, cycleNumber, status, reward, treasuryFee` |
| `user2TxHistoryList(address user, uint256 startIndex, uint256 endIndex)` | Array of `{ amount, fee, time, incomeType, cycle, slotId, level }` |
| `totalTxHistoryLengthForUser(address user)` | `uint256` |

### 5.5 Booster — Referral

| Function | Returns / Notes |
| --- | --- |
| `isValidReferrer(address user, address referrer, uint256 slotId)` | `bool` |
| `isLevelOpen(address user, uint256 slotId, uint16 level)` | `bool` |
| `getReferralLevelConfig(uint256 slotId, uint8 level)` | `percent (bps), requiredDirect, configured` |
| `getReferralRewardInfo(address user, uint8 level)` | `total, claimable, claimed, missed, lastClaimTime` |
| `getDownlineReferralAtLevel(address user, uint8 level)` | `address[]` |
| `getDownlineReferralCountAtLevel(address user, uint8 level)` | `uint256` |
| `getReferralUplineTree(address user, uint8 maxLevel)` | `address[]` |
| `getTotalReferralClaimable(address user, uint8 maxLevel)` | `uint256` |
| `referralTreePopulated(address referrer, uint8 level, address downlineUser)` | `bool` |

### 5.6 USDT (ERC-20) & DorsenForceDummy

| Function | Returns / Notes |
| --- | --- |
| `USDT.balanceOf(address account)` | `uint256` (18 decimals) |
| `USDT.allowance(address owner, address spender)` | `uint256` — `spender = BOOSTER_ADDRESS` |
| `USDT.decimals()` / `symbol()` / `name()` | `18` / `USDT` / `USDT` |
| `DorsenForceDummy.getUserInfo(address user)` | 12 values — `id` index `0`, `referrer` index `1`, `referralcount` index `9` |
| `DorsenForceDummy.currentUserId()` | `uint256` current ID counter |

---

## 6. Write Functions (Transactions — wallet confirm + gas)

| Contract | Function | Args | Kab call karein |
| --- | --- | --- | --- |
| USDT | `approve(address spender, uint256 amount)` | `spender = BOOSTER_ADDRESS`, `amount = entryFee` | Join se pehle. UI me allowance < entryFee ho to "Approve" button aata hai |
| Booster | `joining(uint256 slotId_, address referrer_)` | Open: valid referrer; DF-only: `0x000...0` | Slot join karte waqt (entry fee transferFrom hoti hai) |
| Booster | `claimCycleCompletedEarning(uint256 slotId_)` | `slotId` | Jab `getCycleClaimPreview(user, slotId).canClaim == true` |
| Booster | `claimReferralRewardEarning(uint8 level_)` | `level` (1 se start) | Jab `getReferralRewardInfo(user, level).claimable > 0` |
| DorsenForceDummy | `setUserInfo(address user_, address referrer_, uint256 referralcount_)` | `user = wallet`, `referrer = inviter/root`, `referralcount = 0` | DF-only slot join se pehle DF ID register karne ke liye |
| DorsenForceDummy | `updtaeReferralCount(address user_, uint256 referralcount_)` | `user = wallet`, `referralcount = addCount` | DF-only slot me level threshold test/unlock karne ke liye |

**Owner-only functions** (`owner()` = `0x711D003b0eBC9649c8FAd2246Be8350e72842fD8`):

| Function | Notes |
| --- | --- |
| `createSlot(name, root, entryFee, cycleReward, treasuryFee, referralRewardProvideFee, referralRewardPercentages[], isReferralRewardProvide, isDorsenForceUserOnly)` | UI: **Owner Admin** page (sirf owner wallet ko dikhta hai) |
| `updateSlot(slotId, name, cycleReward, treasuryFee, referralRewardProvideFee, referralRewardPercentages[], isReferralRewardProvide, active)` | Slot pause/activate ya reward config update (entryFee change nahi hota) |
| `transfer(address to_, uint256 amount_)` | Contract se USDT transfer (owner only) |
| `transferOwnership(address newOwner)` / `renounceOwnership()` | Ownership manage |

> `referralRewardPercentages` array ka format: `{ percent: uint16 (bps), requiredDirect: uint16 }[]`. Example UI input `50%` → `5000` bps. Total percentages ka sum ideally 10000 (100%) ho.

---

## 7. Full Testing Walkthrough (Step-by-Step)

### 7.1 Test Setup (Pehle Ye Ready Karein)

- **4 test wallets** (W1, W2, W3, W4) — MetaMask ya Reown wallet. Har wallet ka address alag hona chahiye.
- Har wallet me **Amoy POL** (gas ke liye).
- Har wallet me test **USDT** at `0x8d561e2f86959e08a5CA634Df9CF476Db8584F5B`:
  - Slot #2 cycle test ke liye har wallet ko **30 USDT** (4 wallets = 120 USDT total)
  - Slot #3 ke liye har wallet ko **45 USDT**
  - Slot #1 ke liye har wallet ko **15 USDT**
- Sab wallets **Polygon Amoy (80002)** par hone chahiye.
- Har tx ke baad Polygonscan par status check karein; UI har 20 sec me auto-refetch karta hai aur tx confirm hone par turant refresh hota hai.

### 7.2 Test A — Open Slot Join (Slot #2 Pro Booster)

1. **W1** connect karein → **Slots & Positions** → Slot #2 card.
2. Referrer field default `0x7E04Bf22C6d507fbD6A1818589eaF64d04b5f43b` (slot root) rehne dein → green shield verify.
3. **1. Approve 30 USDT** click → wallet confirm.
4. **Join Slot #2 · 30 USDT** click → wallet confirm.
5. **Expected:**
   - Card par `Joined · Pos #<id>` dikhe.
   - `getUserSlotInfo(W1, 2).currentPositionId` > 0, `totalCyclesCreated` = 1.
   - `getPositionInfo(posId)`: `owner = W1`, `fundingType = 1` (External Join), `parentPositionId = 2` (root), Left/Right me se ek seat fill, `status` 1 (Active) ya queue ke hisaab se.
   - `getSlotInfo(2).totalParticipants` badh jaye.

**Negative tests:**
- Referrer me random/invalid address → UI red warning + button disabled; contract `InvalidReferrer` revert karega.
- W1 se dobara Slot #2 join → `AlreadyJoined` revert.
- Slot paused ho to → `SlotNotActive`.

### 7.3 Test B — Matrix Complete & Cycle Reward Claim (Slot #2, 10 USDT per cycle)

Testers ke liye complete flow (4 wallets):

| Step | Action | Kya hota hai |
| --- | --- | --- |
| 1 | **W1** joins Slot #2 (referrer = root) | Root position #2 ke Left seat par place (example) |
| 2 | **W2** joins Slot #2 (referrer = root ya W1) | Root #2 ke Right seat fill → root #2 Completed (root wallet ka reward, aapka nahi) |
| 3 | **W3** joins Slot #2 | Placement queue ke next open parent (W1) ke Left seat par |
| 4 | **W4** joins Slot #2 | W1 ke Right seat fill → **W1 ki position Completed!** |

5. **Verify (W1 ke liye reads):**
   - `getPositionInfo(w1PosId)` → `status = 2`, `leftChildId > 0`, `rightChildId > 0`, `completedAt > 0`, `cycleReward = 10 USDT`.
   - `getCycleClaimPreview(W1, 2)` → `hasPendingCycle = true`, `canClaim = true`, `reward = 10.00 USDT`, `positionId = w1PosId`, `cycleNumber = 1`.
   - `getUserSlotInfo(W1, 2)` → `totalCyclesCompleted = 1`.
   - Auto re-entry: W1 ke liye nayi position queue hoti hai — `getUserPositionHistory` / `getPositionInfo` me `fundingType = 2` (Auto Re-entry), `cycleNumber = 2`.
6. **Claim:** W1 → **Claim Rewards** page → *Cycle Reward Claims (FIFO per Slot)* → Slot #2 card par button **Claim 10.00 USDT** → confirm.
   - **Expected:** W1 ka USDT balance ~10 USDT badhe (gas alag), `claimedCycleCount` badhe, `getUserClaimPreview.canClaim = false` (jab tak next completed cycle na ho).
   - Cycle claim par **20% fee nahi** lagti.

> Seat order queue par depend karta hai — exact seat `getPositionInfo` se verify karein. Agar koi aur pehle join kar chuka hai to sequence badal sakta hai.

### 7.4 Test C — Referral Reward & 20% Claim Fee (Slot #2)

1. W1 pehle se Slot #2 me joined ho (referrer = root) — Test A.
2. **W2** join kare Slot #2 with **referrer = W1 address** (valid kyunki W1 joined hai).
3. **Referral distribution on W2's join:** referral pool 20 USDT:
   - W1 (L1 upline, requiredDirect 0 → open) → **10.00 USDT gross** claimable.
   - W1 ka upline (slot root, L2) → 4 USDT agar root ka L2 open ho, warna missed (root ka referral count 0 hai to likely locked/missed).
4. **Verify:** `getReferralRewardInfo(W1, 1)`:
   - `claimable` = `10e18` (10.00 USDT) ya existing + 10
   - `getDownlineReferralCountAtLevel(W1, 1)` badha hona chahiye
   - UI Claim Rewards table row Level 1: Claimable 10.00 USDT, Net (80%) 8.00 USDT
5. **Claim:** Claim Rewards → Referral Reward Claims table → Level 1 row → **Claim** → confirm.
   - Wallet me **8.00 USDT net** aayenge (20% = 2.00 USDT treasury fee).
   - `getReferralRewardInfo(W1, 1).claimed` update hoga; `getUserInfo(W1).totalReferralRewardClaimed` badhega.
6. **Higher level / locked level test:** W3 join with referrer = W2:
   - W2 L1 → 10.00 USDT gross claimable.
   - W1 L2 → 4.00 USDT gross, lekin L2 ke liye 2 direct referrals chahiye. W1 ke paas sirf 1 direct (W2) hai → L2 locked → `getReferralRewardInfo(W1, 2).missed` me amount record hoga (claimable nahi).
   - 2 direct complete hone par `isLevelOpen(W1, 2, 2)` / UI badge Open hoga; tab aage ke joins se L2 reward claimable banega.

### 7.5 Test D — DorsenForce-only Slot (Slot #3 Royal / Slot #1 Basic)

1. Fresh wallet W connect karein → Slot #3 card par warning: *"Your wallet is not registered on DorsenForceDummy yet (ID = 0)"* — join disabled.
2. **Register:** Claim Rewards → DorsenForceDummy section → referrer field me inviter address (ya blank) → **Call setUserInfo()** → confirm.
   - Verify `DorsenForceDummy.getUserInfo(W)` → `id > 0`.
3. Slot #3 card par ab **1. Approve 45 USDT** → confirm → **Join Slot #3 · 45 USDT** → confirm.
   - Behind the scenes `joining(3, 0x0000000000000000000000000000000000000000)` call hota hai.
4. **Level thresholds test:** Claim Rewards → DorsenForceDummy → **Add Referrals** (e.g. 2, 4, 10...) → `updtaeReferralCount(W, count)`.
   - `isLevelOpen(W, 3, level)` true hone par UI me **Open** badge aayega.
   - Royal referral table (section 2.1): L1 gross 13.05 (net 10.44), L2 gross 4.35, etc.
5. **Slot #1 Basic:** DF ID register karke 15 USDT approve → join → koi referral level nahi. Matrix complete (4 wallets) → **10 USDT cycle reward** claim.

### 7.6 Test E — Owner Functions (Optional — sirf owner wallet)

Owner wallet (`0x711D003b0eBC9649c8FAd2246Be8350e72842fD8`) connect karne par sidebar me **Owner Admin** dikhta hai.

- **Create Slot** (`createSlot`): example valid config —
  - `entryFee = 20`, `cycleReward = 10`, `treasuryFee = 2`, `referralRewardProvideFee = 8` → 10+2+8 = 20 ✓
  - `levels = [{50%, 0 direct}, {25%, 2 direct}, {25%, 4 direct}]` (percent bps me: 5000/2500/2500)
  - `isReferralRewardProvide = true`, `isDorsenForceUserOnly = false`
- **Pause/Activate** (`updateSlot`): active toggle.
- **Transfer** (`transfer(to, amount)`): contract se USDT bhejna (owner only).
- Invalid fee config par `InvalidFee` revert; non-owner call par `OwnableUnauthorizedAccount`.

---

## 8. Common Errors (Testing me aa sakte hain)

| Error | Reason / Fix |
| --- | --- |
| `AlreadyJoined` | Wallet pehle se us slot me joined hai. Naya wallet use karein. |
| `InvalidReferrer` | Open slot me referrer na slot root hai na joined wallet. |
| `OnlyDorsenForceUserAllow` | DF-only slot me join bina Dorsen Force ID ke. `setUserInfo` se register karein. |
| `SlotNotActive` | Slot paused hai. Doosra slot use karein ya owner se activate karwayein. |
| `InvalidSlot` | Galat slotId (live slots 1, 2, 3 hain). |
| `InvalidFee` | `createSlot` / `updateSlot` me entry fee breakdown galat (entry = cycle + treasury + refPool). |
| `ERC20InsufficientBalance` | Wallet me entry fee ke barabar USDT nahi hai. |
| `ERC20InsufficientAllowance` | Pehle USDT `approve(booster, entryFee)` karein. |
| `NothingToClaim` | Claimable amount 0 hai (cycle complete nahi ya level locked/0). |
| `CycleNotCompleted` | Cycle position abhi complete nahi hui, claim possible nahi. |
| `InvalidLevel` | Referral level galat (1 se max levels tak). |
| `InsufficientFundsInContract` | Contract me USDT liquidity kam hai — owner ko contract fund karna hoga. |
| `OwnableUnauthorizedAccount` | Owner-only function non-owner wallet se call. |
| User rejected | Wallet me tx cancel ho gaya. |

---

## 9. Quick Verification Checklist (Testing ke baad)

- [ ] Open slot join hua: `getUserSlotInfo` me `joinedAt` aur `currentPositionId` > 0
- [ ] Position tree sahi: `getPositionInfo` me `parentPositionId`, `leftChildId`, `rightChildId`, status
- [ ] Matrix complete hone par `status = 2`, dono child IDs > 0, auto re-entry position (`fundingType = 2`)
- [ ] `getCycleClaimPreview` me `canClaim = true` aur `reward = slot.cycleReward`
- [ ] Cycle claim ke baad USDT balance badha, 20% fee nahi lagi
- [ ] Referral join ke baad `getReferralRewardInfo(user, level).claimable` increase hua
- [ ] Referral claim par wallet me 80% net aaya, 20% fee treasury ko
- [ ] DF-only slot me bina DF ID join block hua; `setUserInfo` ke baad join pass hua
- [ ] Invalid referrer / AlreadyJoined / Wrong network cases handle hue

---

## 10. UI Pages (Testing ke liye kahan click karein)

| Page | Kya karein |
| --- | --- |
| **Overview** | Live stats, selected slot ka tree, KPI cards, "How it works" page link |
| **2×1 Matrix** | Slot ka full tree/explorer, position inspect |
| **Slots & Positions** | USDT approve, referrer input, **Join**, DF register shortcut, cycle reward claim, position history |
| **Claim Rewards** | Cycle claims (slot-wise FIFO), Referral claims (level-wise with 20% fee), **DorsenForceDummy helper** (setUserInfo + add referral count) |
| **TX History** | Aapke reward/claim transactions |
| **How it works** | Pura protocol guide + live slot parameters |
| **Owner Admin** | Sirf owner wallet: createSlot, updateSlot toggle, transfer |
