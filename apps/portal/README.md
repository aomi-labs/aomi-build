# Aomi Build Portal

Developer control plane for autonomous AI agents and onchain apps — **build.aomi.dev**

> **Full platform docs:** see the repo root [`README.md`](../../README.md) for architecture diagrams, Aomi ecosystem context, and how Build fits with `aomi`, `product-mono`, and `aomi-sdk`.

Mock-first Next.js portal for the full operator lifecycle:

`Build → Deploy → Transactions → Observe → Manage`

## Team docs (start here)

| Doc | Purpose |
|---|---|
| **[`STATUS.md`](../../STATUS.md)** | **Team sync** — what's shipped, who's working on what, gaps |
| [`PLAN.md`](../../PLAN.md) | Product vision, IA, milestones |
| [`TODO.md`](../../TODO.md) | Execution checklist |
| [`PAGE_REVIEW.md`](../../PAGE_REVIEW.md) | Per-route product audit |

## Stack

- Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · shadcn/ui + Radix · Geist Sans

## Getting started

```bash
cd apps/portal
pnpm install
pnpm dev
```

Open http://localhost:3000

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start dev server |
| `pnpm build` | Production build |
| `pnpm lint` | ESLint |

## Routes (23)

| Section | Routes |
|---|---|
| Overview | `/` |
| Build | `/build`, `/projects`, `/projects/[id]`, `/deploy`, `/deploy/[id]` |
| Operate | `/transactions`, `/transactions/[id]`, `/observability`, `/usage`, `/agents`, `/agents/[id]`, `/logs` |
| Account | `/integrations`, `/settings`, `/settings/general`, `/settings/secrets`, `/settings/billing`, `/settings/bots`, `/settings/wallets`, `/settings/notifications`, `/settings/appearance`, `/settings/observability`, `/settings/danger` |

## Key directories

```
src/
  app/                    # Routes
  components/
    brand/aomi-logo.tsx   # Logo mark + wordmark lockup
    build/                # Composer, stream, templates, session rail
    deploy/               # Timeline, rollback, create dialog
    observability/        # Runtime dashboard
    logs/                 # Log explorer
    settings/             # Settings hub, sub-nav, layout
    layout/               # Dashboard + Build shells, sidebar
  lib/domains/            # Typed mock modules (agents, billing, logs, …)
  lib/status.ts           # Canonical status labels
```

## Branding

- Logo mark: `public/assets/images/aomi-mark.svg`
- Component: `<AomiLogo />` — used in sidebar (top-left), Build header, favicon
- Sourced from `aomi/apps/portal` monorepo asset

## Design tokens

- `text-foreground`, `text-subtle`, `text-dim` — do **not** use `text-secondary` for muted text
- Status: `formatStatusLabel()` / `statusBadgeVariant()` from `lib/status.ts`

## Maturity snapshot

| Surface | Status |
|---|---|
| Build + Transactions | Strong mock |
| Deploy ↔ Agent ↔ Tx loop | Wired |
| Billing | Expanded mock (plan, invoices, payment) |
| Usage | Partial (trends empty) |
| Backend | Not wired — see `STATUS.md` for Han's API targets |
