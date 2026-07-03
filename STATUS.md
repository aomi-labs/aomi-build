# Aomi Build — Team Status

> **Last updated:** 2026-07-03  
> **Domain:** build.aomi.dev  
> **Repo:** `aomi-build` (portal in `apps/portal`)  
> **Mode:** Mock-first UI — backend wiring planned (M8)

This doc is the **single source of truth for what the team is working on right now**. Pair with `PLAN.md` (vision), `TODO.md` (checklist), and `PAGE_REVIEW.md` (per-route audit).

---

## Team

| Person | Focus |
|---|---|
| **Gordian** | Product UX, frontend, portal implementation |
| **Han (HX)** | Backend APIs, auth, Smithers build/deploy integration |
| **Cecilia** | Product direction, platform strategy |

---

## What’s shipped (mock UI)

### Core workflow loop ✅
`Build → Deploy → Agent → Transactions → Observe`

- **Build** (`/build`) — Composer, 8 templates, session rail, build stream, file tree, deploy handoff
- **Deploy** (`/deploy`, `/deploy/[id]`) — List, create dialog, lifecycle timeline, related txs, rollback confirm
- **Agents** (`/agents`, `/agents/[id]`) — List + detail, pause/resume/redeploy UI, version history, cross-links
- **Transactions** (`/transactions`, `/transactions/[id]`) — Filters, search, Safe-style detail
- **Projects** (`/projects`, `/projects/[id]`) — Table, detail, Create Deploy pre-filled

### Operate ✅ (mock-partial)
- **Observability** — Opinionated metrics dashboard; Grafana behind “Advanced Metrics”
- **Logs** — Search, project/level filters, live stream mock
- **Usage** — Cost/requests/tokens + top lists; trends chart still placeholder

### Account ✅ (mock-partial)
- **Settings hub** — Hub-only `/settings` with card grid; shared sub-nav on all `/settings/*` pages
- **Settings sections** — General, Secrets, Billing, Bots (functional mock); Wallets, Notifications, Appearance, Observability, Danger zone (scaffolded)
- **Secrets** — List + add form with scopes (env vars consolidated here)
- **Billing** — Credits, plan, payment method, usage breakdown, invoice history
- **Bots** — Telegram setup form
- **Integrations** — Canonical GitHub surface + BYOK provider keys + integration catalog

### Design system ✅
- Cursor-inspired dark UI (Geist Sans)
- Text tokens: `text-foreground`, `text-subtle`, `text-dim` (fixed `text-secondary` collision bug)
- Unified status labels via `lib/status.ts`
- **Aomi logo mark** in sidebar, Build header, favicon (`components/brand/aomi-logo.tsx`)

---

## Domain modules (`lib/domains/`)

| Module | Purpose | Backend-ready |
|---|---|---|
| `build-sessions.ts` | Build threads, stream, file tree | Partial |
| `agents.ts` | Agent list, versions, deploy links | Yes (mock) |
| `deployments.ts` | Lifecycle stage derivation | Yes |
| `logs.ts` | Log entries + stream lines | Yes |
| `secrets.ts` | Secret list + scopes | Yes |
| `observability.ts` | Runtime metrics, incidents, Grafana URL | Yes |
| `billing.ts` | Plan, invoices, payment method, breakdown | Yes |
| `status.ts` | Canonical status vocabulary | Yes |

Still monolithic: `lib/mock-data.ts` (deployments, projects, transactions, usage, integrations)

---

## Route map (23 routes)

| Route | Maturity | Owner notes |
|---|---|---|
| `/` | Complete mock | Build CTA, recent deploys + txs |
| `/build` | Strong mock | Needs Smithers SSE (Han) |
| `/projects`, `/projects/[id]` | Partial mock | Needs GitHub connect |
| `/deploy`, `/deploy/[id]` | Strong mock | Filters inert; streaming logs |
| `/transactions`, `/transactions/[id]` | Strong mock | Copy hash; status filter |
| `/agents`, `/agents/[id]` | Partial mock | Ops buttons inert |
| `/observability` | Partial mock | Live metrics TBD |
| `/logs` | Partial mock | Time range filter |
| `/usage` | Partial mock | Trends chart empty |
| `/integrations` | Partial mock | GitHub canonical + BYOK; install flows cosmetic |
| `/settings` | Hub mock | Card grid only; links to all sub-sections |
| `/settings/general` | Partial mock | Profile, workspace, visibility; GitHub → Integrations |
| `/settings/secrets` | Partial mock | Edit/delete secrets |
| `/settings/billing` | **Expanded mock** | Invoices, plan, payment, breakdown |
| `/settings/bots` | Partial mock | Save/test inert |
| `/settings/wallets` | Scaffold | Preview placeholder |
| `/settings/notifications` | Scaffold | Preview placeholder |
| `/settings/appearance` | Partial mock | Theme toggle wired (local); density toggles UI-only |
| `/settings/observability` | Scaffold | Account observability settings (not `/observability`) |
| `/settings/danger` | Partial mock | Transfer/delete workspace forms |

---

## Active workstreams

### Gordian (frontend) — now / next
- [x] Sprint: observability, agents/[id], overview, deploy timeline, settings hub, logs, projects/[id]
- [x] Billing page expansion + logo in sidebar/Build
- [x] Settings IA refactor — hub-only, sub-nav, BYOK → Integrations, sidebar dedupe
- [x] Sprint A mock wiring — persistence, filters, toasts, trends, copy, loading/error, mobile cards, domain split, theme
- [ ] Wire inert buttons (agent pause, deploy filters, usage trends)
- [ ] `loading.tsx` on critical routes
- [ ] Mobile table card fallbacks (deploy, projects, transactions)
- [ ] Split `mock-data.ts` into domain modules

### Han (backend) — blocked on portal seams
- [ ] `POST /api/build` + SSE `/api/build/status` (Smithers)
- [ ] GitHub OAuth + repo sync
- [ ] Deployments API + rollback
- [ ] Transactions indexer API
- [ ] Agents control API

### Cecilia (product)
- [ ] Review Build → Deploy handoff copy and operator IA
- [ ] Prioritize GitHub-first vs wallet-first for next milestone
- [ ] Sign off on Transactions as differentiator narrative

---

## Known gaps (by priority)

### P0 — Product feel
- Customize / Plugins mode is shell only

### P1 — Account & billing
- Billing: upgrade flow, real payment (Stripe) — UI mock only
- Settings preview sections need backend wiring (Wallets, Notifications, Appearance, Observability)
- Invoice download is cosmetic

### P1 — Operate depth
- Observability metrics are static mock
- Logs: no deployment/agent scope dropdown yet

### P2 — Platform
- No auth guard (all routes public)
- No API client (`lib/api/`)
- No E2E tests

---

## How to run locally

```bash
cd apps/portal
pnpm install
pnpm dev
```

Open http://localhost:3000

```bash
pnpm lint && pnpm build   # CI checks
```

---

## Doc index

| File | Use for |
|---|---|
| `STATUS.md` | **This file** — team sync, what’s done, who owns what |
| `PLAN.md` | Product vision, IA, milestones |
| `TODO.md` | Checkbox execution list |
| `PAGE_REVIEW.md` | Per-page product audit + gaps |
| `apps/portal/README.md` | Dev setup + folder structure |

---

## Changelog

| Date | Update |
|---|---|
| 2026-07-02 | Initial mock portal scaffold |
| 2026-07-03 | Cursor design system, Build P0, Transactions |
| 2026-07-03 | Text token fix, status vocabulary |
| 2026-07-03 | Sprint: observability, agents, deploy loop, settings hub, logs, projects |
| 2026-07-03 | Billing expansion, Aomi logo branding, STATUS.md for team |
| 2026-07-03 | Sprint A: mock wiring — persistence, filters, toasts, trends, domain split, theme |
