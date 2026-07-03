# Aomi Build Product Plan

> Status: Mock-first portal shipped; M1 in progress; Build + Transactions surfaces strong
> Repo: https://github.com/aomi-labs/aomi-build
> Domain: build.aomi.dev
> Last Updated: 2026-07-03 (see `STATUS.md` for team sync)

---

## Product Vision

Aomi Build is the control plane for autonomous AI agents and onchain applications.

It should feel like the Vercel for AI agents, combined with Safe-grade transaction visibility and opinionated runtime observability.

Developers should be able to describe what they want in natural language, generate an agent through Smithers, review and connect code, deploy fast, monitor runtime health, inspect onchain actions, and iterate continuously from one interface.

Primary workflow:

`Idea → Generate → Review → Connect → Configure → Deploy → Observe → Monitor Transactions → Iterate`

Operational lifecycle:

`Chat → Build → Deploy → Transactions → Observability → Manage → Iterate`

---

## Product Principles

1. Preserve existing work and evolve in place.
2. Organize around workflows and outcomes, not disconnected pages.
3. Treat Transactions as a first-class product area, not logs.
4. Keep Build as the heart of the product experience.
5. Hide infrastructure complexity while exposing critical operator context.
6. Keep mock-first development velocity, with clean seams for backend integration.

---

## Team Roles

| Person | Role |
|---|---|
| Gordian | Product UX, frontend architecture, implementation |
| Han (HX) | Backend APIs, auth/session, Smithers integration |
| Cecilia | Product direction, platform strategy |

---

## Current Implementation Snapshot

### Shipped (as of 2026-07-03)

**Foundation**
- Next.js 16 + React 19 + Tailwind 4 + shadcn/Radix foundation
- Composer-first design system (Geist Sans, dark surfaces, agent shell UX)
- Text token ladder: `text-foreground`, `text-subtle`, `text-dim`, `text-muted-foreground`
- Unified status vocabulary via `lib/status.ts` (queued, running, healthy, failed, etc.)
- Global layout shell: `sidebar`, `header`, `dashboard-layout`, immersive `build-layout`
- Shared async primitives: `EmptyState`, `ErrorState`
- **Aomi brand mark** in sidebar, Build header, favicon (`components/brand/aomi-logo.tsx`)
- Build and lint passing

**Information architecture (sidebar)**
- OVERVIEW: Overview
- BUILD: Build, Projects, Deployments
- OPERATE: Transactions, Observability, Usage, Agents, Logs
- ACCOUNT: Integrations, Settings

**Routes — all exist in mock mode**

| Route | Status | Notes |
|---|---|---|
| `/` | ✅ Mock-complete | Build CTA, recent deploys + txs |
| `/build` | ✅ Mock-strong | Sessions, templates, stream, file tree, deploy handoff |
| `/projects` | ✅ Mock-partial | Detail page + Create Deploy wired |
| `/deploy` | ⚠️ Mock-partial | List + create dialog; filters inert |
| `/deploy/[id]` | ✅ Mock-strong | Timeline, related txs, linked agent, rollback confirm |
| `/transactions` | ✅ Mock-strong | Filters, search, summary cards, detail links |
| `/transactions/[id]` | ✅ Mock-strong | Safe-inspired detail, decoded/raw calldata |
| `/agents` | ✅ Mock-partial | List + Manage → detail |
| `/agents/[id]` | ✅ Mock-partial | Control plane, cross-links; ops inert |
| `/logs` | ✅ Mock-partial | Explorer + live stream mock |
| `/observability` | ✅ Mock-partial | Opinionated dashboard; Grafana advanced |
| `/usage` | ⚠️ Mock-partial | Stats + tops; trends chart empty |
| `/integrations` | ✅ Mock-partial | GitHub canonical + BYOK keys + catalog |
| `/settings` | ✅ Mock-partial | Hub-only card grid; sub-nav on children |
| `/settings/general` | ✅ Mock-partial | Profile, workspace, visibility |
| `/settings/secrets` | ✅ Mock-partial | List + scopes + add form |
| `/settings/billing` | ✅ Mock-partial | Plan, payment, invoices, usage breakdown |
| `/settings/bots` | ⚠️ Mock-partial | Telegram form |
| `/settings/wallets` | ⚠️ Scaffold | Preview placeholder |
| `/settings/notifications` | ⚠️ Scaffold | Preview placeholder |
| `/settings/appearance` | ⚠️ Scaffold | Preview placeholder |
| `/settings/observability` | ⚠️ Scaffold | Account observability settings |
| `/settings/danger` | ⚠️ Mock-partial | Transfer/delete workspace |

**Build surface (product heart) — shipped in mock**
- Composer-first empty state with 8-template gallery
- Session rail with loadable Recent sessions (`lib/domains/build-sessions.ts`)
- `useBuildSession` hook: staged pipeline, file tree, deploy handoff CTA
- Customize mode shell (Plugins/MCPs/Skills tabs — marketplace empty state)
- Mobile session drawer; Compose/Customize always reachable
- Real dropdown controls: workspace, runtime, model, attach context

**Data domains started**
- `lib/domains/build-sessions.ts` — build threads, stream, file tree
- `lib/domains/agents.ts` — agents, versions, deploy links
- `lib/domains/deployments.ts` — lifecycle stages
- `lib/domains/logs.ts` — log explorer data
- `lib/domains/secrets.ts` — secrets list
- `lib/domains/observability.ts` — metrics, incidents
- `lib/domains/billing.ts` — plan, invoices, payment
- `lib/status.ts` — canonical status labels
- `lib/mock-data.ts` — deployments, projects, transactions, usage, integrations

**Team docs:** `STATUS.md` — current workstreams and gaps for Gordian / Han / Cecilia

### Remaining Gaps

- Observability defaults to Grafana embed instead of opinionated operator dashboard
- Agents and Logs are thin scaffolds; `/agents/[id]` missing
- Deployment lifecycle timeline not visualized
- Settings split into focused sections with shared sub-nav (hub-only orchestrator)
- API client, auth guard, typed domain modules (except build) not in place
- `loading.tsx` / route-level error boundaries not standardized
- GitHub connect/import/sync flows not implemented
- Smithers backend not wired (mock-only build pipeline)

See `PAGE_REVIEW.md` for per-route product audit and gap list.

---

## Updated Information Architecture

```
OVERVIEW
- Overview                → /

BUILD
- Build                   → /build
- Projects                → /projects
- Deployments             → /deploy

OPERATE
- Transactions            → /transactions
- Observability           → /observability
- Usage                   → /usage
- Agents                  → /agents
- Logs                    → /logs

ACCOUNT
- Integrations            → /integrations (GitHub + BYOK canonical)
- Settings                → /settings (hub → General, Secrets, Billing, Bots, …)
```

Notes:
- `Deployments` tracks infrastructure/version lifecycle.
- `Transactions` tracks onchain activity produced by deployed agents.
- One deployment can map to many transactions; these must remain separate product concepts.

---

## Product Surfaces and Scope

### 1) Build (heart of the product) — **mock-strong**

- ✅ Conversational prompt input with model/workspace/runtime controls
- ✅ Template picker (8 templates)
- ✅ Session history and build history (mock sessions)
- ✅ Streaming generation events (plan → generate → validate → ready)
- ✅ Generated project preview (file tree)
- ✅ Handoff CTA to Deploy
- ⬜ GitHub repo connect in build flow
- ⬜ Config preview/edit before deploy
- ⬜ Smithers SSE integration

### 2) GitHub (first-class integration) — **not started**

- ⬜ Connect and manage org/repo permissions
- ⬜ Browse/import/create/sync repositories
- ⬜ Branch selection and preview environment behavior
- ⬜ Commit-to-deployment traceability
- ⬜ Rollback and redeploy from history

### 3) Deployments (Vercel-inspired lifecycle) — **mock-partial**

Canonical status pipeline:

`Queued → Preparing → Building → Uploading → Deploying → Running → Healthy`

- ✅ Deployment list and detail (mock)
- ✅ Create deployment dialog
- ⬜ Deployment timeline and stage indicator
- ⬜ Live/streaming logs
- ⬜ Rollback/redeploy with confirmation
- ⬜ Link to related transactions

### 4) Projects (deployment units) — **mock-partial**

- ✅ Repository table with sync status
- ⬜ Project detail page
- ⬜ Active environment, health snapshot, logs pointer
- ⬜ Wire Create Deploy from project row

### 5) Agents (operation center) — **scaffold**

- ✅ Agent list (inline mock)
- ⬜ `/agents/[id]` control plane
- ⬜ Pause/resume/redeploy/clone/delete
- ⬜ Versions, deployment history, linked txs/logs

### 6) Transactions (first-class differentiator) — **mock-strong**

- ✅ Transaction history, filters, search
- ✅ Status pipeline (Pending, Executing, Completed, Failed) via canonical labels
- ✅ Detail: gas, network, decoded + raw calldata, explorer links
- ✅ Related agent, project, deployment context
- ⬜ Drawer quick view, copy actions, signer prominence

### 7) Observability — **needs redesign**

- ⬜ Opinionated runtime dashboard (health, CPU, memory, latency, errors)
- ⬜ Live logs and traces entry
- ✅ Grafana embed exists — should move behind `Advanced Metrics`

### 8) Usage and Billing — **mock-partial**

- ✅ Token/request cost scaffold on `/usage`
- ✅ Billing summary cards on `/settings/billing`
- ⬜ GPU/runtime/storage/bandwidth metrics
- ⬜ Trends charts, invoice history

### 9) Settings and Integrations — **mock-partial**

- ✅ Integrations: GitHub canonical + BYOK + catalog
- ✅ Settings hub-only with shared sub-nav (`SettingsLayout`)
- ✅ Routes: General, Secrets, Billing, Bots, Wallets, Notifications, Appearance, Observability, Danger zone
- ✅ Sidebar deduped — Account shows Integrations + Settings only
- ⬜ Full integrations catalog per PLAN
- ⬜ Backend wiring for preview sections (Wallets, Notifications, etc.)

---

## UX and DX Audit Summary

### UX — current state

| Area | Status |
|---|---|
| Page states (empty/error) | Partial — shared components, not on all routes |
| Loading states | Missing `loading.tsx` on routes |
| Status vocabulary | ✅ Unified across Build/Deploy/Transactions |
| Mobile Build | ✅ Session drawer, Customize access |
| Mobile Operate tables | ⬜ Need card fallbacks |
| Observability direction | ❌ Grafana-first — invert per PLAN |
| Command palette / global search | ⬜ Not started |
| Destructive confirmations | ⬜ Rollback/delete unguarded |

### DX — current state

| Area | Status |
|---|---|
| Domain modules | Started (`build-sessions`, `status`) |
| API client | ⬜ Not started |
| Auth guard | ⬜ Not started |
| Telemetry hooks | ⬜ Not started |
| Route interaction tests | ⬜ Not started |

---

## Route Map (current)

| Route | Purpose | Status |
|---|---|---|
| `/` | Overview dashboard | Shipped (mock) |
| `/build` | Smithers build workspace | Shipped (mock-strong) |
| `/deploy` | Deployments list | Shipped (mock) |
| `/deploy/[id]` | Deployment detail and logs | Shipped (mock-partial) |
| `/projects` | Project/repo list | Shipped (mock-partial) |
| `/transactions` | Transaction timeline and filters | Shipped (mock-strong) |
| `/transactions/[id]` | Transaction details | Shipped (mock-strong) |
| `/agents` | Agent operations list | Shipped (mock-partial) |
| `/agents/[id]` | Agent control plane detail | Shipped (mock-partial) |
| `/logs` | Cross-project log explorer | Shipped (mock-partial) |
| `/projects/[id]` | Project detail | Shipped (mock-partial) |
| `/observability` | Runtime metrics entry | Shipped (needs redesign) |
| `/usage` | Usage analytics | Shipped (mock-partial) |
| `/integrations` | Integration catalog | Shipped (mock-partial) |
| `/settings` | Core account settings | Shipped (mock-partial) |
| `/settings/secrets` | Secrets management | Shipped (scaffold) |
| `/settings/billing` | Credits, spend, invoices | Shipped (scaffold) |
| `/settings/bots` | Bot setup | Shipped (mock-partial) |

---

## Data Domains and Contracts (Frontend-First)

| Domain | Module | Status |
|---|---|---|
| `buildSessions` | `lib/domains/build-sessions.ts` | ✅ Started |
| `status` | `lib/status.ts` | ✅ Done |
| `projects` | `lib/mock-data.ts` | ⬜ Split pending |
| `deployments` | `lib/mock-data.ts` | ⬜ Split pending |
| `agents` | inline in page | ⬜ Split pending |
| `transactions` | `lib/mock-data.ts` | ⬜ Split pending |
| `observability` | page-local | ⬜ Split pending |
| `usage` | `lib/mock-data.ts` | ⬜ Split pending |
| `integrations` | `lib/mock-data.ts` | ⬜ Split pending |
| `settings` | `components/settings/*` + routes | ✅ IA split shipped (mock) |

High-level API targets (unchanged — for Han/backend):

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/user/profile` | GET | User/account context |
| `/api/build` | POST | Start Smithers build |
| `/api/build/status` | GET/SSE | Build stream |
| `/api/projects` | GET | Project/repo list |
| `/api/deployments` | GET/POST | List/create deployment |
| `/api/deployments/:id` | GET | Deployment detail |
| `/api/deployments/:id/rollback` | POST | Rollback |
| `/api/agents` | GET | Agent list |
| `/api/agents/:id` | GET/PATCH/DELETE | Agent operations |
| `/api/transactions` | GET | Transaction list/filter |
| `/api/transactions/:id` | GET | Transaction detail |
| `/api/settings/*` | CRUD | Settings resources |

---

## Milestone Roadmap

| Milestone | Scope | Status |
|---|---|---|
| M0 | Design system, shadcn foundation, shell, core mock routes | **Done** |
| M1 | IA/nav restructure, lifecycle consistency, responsive/mobile, Build depth | **In progress** (~70%) |
| M2 | Transactions list + detail + filters + deployment context | **Mostly done** (mock) |
| M3 | Agent management pages and actions | **Started** (list scaffold) |
| M4 | Build workflow depth (history/templates/streaming/preview/handoff) | **Mostly done** (mock) |
| M5 | GitHub depth (repo import/sync, branch, preview deploy) | Planned |
| M6 | Observability and usage expansion | **Observability misaligned** |
| M7 | Settings split and billing/secrets hardening | **Mock IA shipped** — backend wiring pending |
| M8 | Mock → real data wiring, auth guards, telemetry | Planned |
| M9 | QA, accessibility, keyboard nav, smoke tests | Planned |

---

## Suggested File Structure (current + target)

```
apps/portal/src/
  app/
    page.tsx                    # Overview
    build/page.tsx              # Build workspace
    deploy/page.tsx, [id]/page.tsx
    transactions/page.tsx, [id]/page.tsx
    agents/page.tsx             # [id]/page.tsx — TODO
    logs/page.tsx
    observability/page.tsx
    usage/page.tsx
    projects/page.tsx
    integrations/page.tsx
    settings/page.tsx, secrets/, billing/, bots/
  components/
    build/                      # template-gallery, stream, file-tree, session-rail, etc.
    deploy/
    layout/
    shared/
    ui/
  hooks/
    use-build-session.ts
  lib/
    domains/
      build-sessions.ts         # ✅
      deployments.ts            # TODO
      transactions.ts           # TODO
      agents.ts                 # TODO
    status.ts                   # ✅
    mock-data.ts                # monolithic — split in M8
    api/                        # TODO
      client.ts
      adapters.ts
```

---

## Decision Log

1. Do not remove `Overview`; keep it in its own top-level sidebar section.
2. Transactions are first-class and sit in OPERATE before Observability.
3. Build remains central workflow surface (immersive layout, no dashboard sidebar).
4. Keep mock-first iteration but architect for typed API integration.
5. Reuse existing implementation where possible; evolve don't rewrite.
6. **2026-07-03:** Pivoted design from terminal/Geist Mono to composer-first sans UI.
7. **2026-07-03:** Fixed text token collision (`text-secondary` was rendering as bg color `#252526`).
8. **2026-07-03:** Unified status vocabulary via `lib/status.ts` across surfaces.

---

## References

- Kilo profile/dashboard reference patterns
- Vercel deployment workflow patterns
- Safe transaction detail and timeline patterns
- Smithers product and docs
- Existing Aomi repos and backend/Grafana context
- `PAGE_REVIEW.md` — per-route product audit

---

## Changelog

| Date | Change |
|---|---|
| 2026-07-02 | Initial plan created |
| 2026-07-02 | Mock UI scaffold implemented for existing routes |
| 2026-07-02 | Plan upgraded to workflow-first, transactions-first architecture |
| 2026-07-03 | Composer-first design system; Build P0 (sessions, templates, stream, handoff) |
| 2026-07-03 | Transactions + Agents routes shipped; IA sidebar complete |
| 2026-07-03 | Status vocabulary unified; text token fix; PAGE_REVIEW.md added |
| 2026-07-03 | Billing expansion, Aomi logo branding, STATUS.md for team sync |
