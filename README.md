# Dorsen Force - Booster 

A premium, responsive UI for the Booster Income experience for Dorsen Force.
It visualises the **Single-Tree 7 ID Recycle System** — one closed tree of 1 + 2 + 4 = 7 IDs that
completes and automatically renews.

> **This repository contains no backend.** Every number, member, transaction and wallet action is
> demo data rendered from an isolated mock-data layer. No blockchain transaction is signed, no
> funds move and no withdrawal request is submitted.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19 + TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide icons

## Getting started

```bash
bun i
bun dev
```

Open <http://localhost:3000> — the root redirects to `/booster-income`.

For contract functions, referral rules, reward math and the full testing walkthrough, see [`DOCS.md`](./DOCS.md).

Production build:

```bash
bun run build
bun run start
```

## Views

| View | What it shows |
| --- | --- |
| **Overview** | Income KPIs, live 7-ID tree, recycle progress, payout card, recent positions and income |
| **Single-Tree Network** | Interactive tree explorer, position switcher, recycle flow and cycle history |
| **My Booster Positions** | Searchable and filterable position ledger with an expandable 7-slot tree |
| **Income History** | Transaction KPIs, income mix, six-month trend, searchable/filterable/paginated ledger |
| **Withdrawals** | Balance summary, validated withdrawal form, confirmation preview and payout history |

Every tree node opens member details. Every position, transaction and cycle opens a detail dialog.
The **How it works** guide opens as a full page view (`#how-it-works`) from the sidebar and page actions.

## Project structure

```
src/
  app/
    booster-income/page.tsx   Route entry, wraps the app in a toast provider
    layout.tsx                Fonts, metadata, background atmosphere
    globals.css               Theme tokens, surfaces, badges, buttons, animations
  components/
    booster/                  Views, tree visualisation, tables and detail modals
    layout/                   Desktop sidebar, mobile drawer, bottom nav, top bar
    ui/                       Modal, toast, badges, count-up, sparkline, copy button
    wallet/                   Demo wallet menu and connection dialog
    brand/                    Dorsen Force logo mark
  lib/
    mock-data.ts              ALL demo data — the only file to replace with an API layer
    types.ts                  Shared domain types
    utils.ts                  Formatting and class helpers
public/brand/dorsen-force.png Official Dorsen Force crest
```

## Mock data / future API contract

The UI reads only from `src/lib/mock-data.ts`. To go live, replace those exports with server
fetches (or a typed client) and keep the shapes in `src/lib/types.ts`. The screens expect the
following capabilities:

- **Overview** — total booster income, active/recycled ID counts, withdrawable balance,
  pending income and cycle progress.
- **Positions** — list of positions with level, member/filled counts, income, status, cycle and
  joined date; each position includes its seven tree slots.
- **Income ledger** — transactions with type, position ID, amount, timestamp, status, network and
  transaction hash, plus server-side filtering and pagination.
- **Withdrawals** — available balance, pending amount, withdrawal history and a payout endpoint
  that accepts an amount, token and destination address and returns a transaction reference.
- **Wallet** — connection state, address, balance and network.

## Notes

- Withdrawal submission is intentionally a **preview only**. The confirmation dialog states that
  nothing is signed or sent; wire a real payout API and wallet signature flow before production.
- The Dorsen Force name and crest belong to their respective owners and are used only for this
  branded interface.
- Tested at desktop, tablet and mobile widths; the layout avoids horizontal page overflow.
