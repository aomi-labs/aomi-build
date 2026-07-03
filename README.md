# Aomi Build

**Developer control plane for autonomous AI agents and onchain applications.**

| | |
|---|---|
| **Domain** | [build.aomi.dev](https://build.aomi.dev) |
| **Repo** | [aomi-labs/aomi-build](https://github.com/aomi-labs/aomi-build) |
| **Portal app** | `apps/portal` (Next.js 16) |
| **Status** | Mock-first UI shipped — backend wiring in progress (M8) |
| **Last updated** | 2026-07-03 |

---

## What is Aomi Build?

Aomi Build is where developers **describe, generate, deploy, and operate** AI agents that act on-chain. It is the operator surface for the broader **Aomi** platform — the blockchain harness for agentic AI.

Think:

- **Vercel** — for agent lifecycle (build → deploy → rollback)
- **Safe** — for transaction visibility (decode, simulate, audit)
- **Composer-first agent UI** — for the build experience (sessions, stream, handoff)

### Primary workflow

```
Idea → Generate → Review → Connect → Configure → Deploy → Observe → Monitor Transactions → Iterate
```

### Operational loop

```
Chat → Build → Deploy → Transactions → Observability → Manage → Iterate
```

---

## Where Aomi Build sits in the platform

Aomi is a multi-repo platform. Build is the **control plane UI**; other repos provide runtime, CLI, and backend.

```mermaid
flowchart TB
  subgraph users [Developers & Operators]
    Dev[Developer]
    Op[Operator]
  end

  subgraph build_plane [Aomi Build — this repo]
    Portal["apps/portal<br/>build.aomi.dev"]
  end

  subgraph aomi_client [aomi — client surface]
    Widget["AomiFrame widget"]
    CLI["aomi CLI"]
    DeploySDK["@aomi-labs/deploy"]
    ChatPortal["chat.aomi.dev"]
  end

  subgraph backend [product-mono — backend]
    API["api.aomi.dev"]
    Smithers["Smithers<br/>agent generation"]
    Sessions["Sessions / threads"]
    DeployAPI["Deploy API"]
    GHApp["GitHub App"]
  end

  subgraph chain [On-chain]
    Wallets["Wallets / AA"]
    Txs["Transactions"]
  end

  Dev --> Portal
  Op --> Portal
  Portal -.->|"M8: wire APIs"| API
  Portal -->|"handoff"| ChatPortal
  Widget --> API
  CLI --> API
  DeploySDK --> DeployAPI
  API --> Smithers
  API --> Sessions
  API --> GHApp
  DeployAPI --> GHApp
  API --> Wallets
  Wallets --> Txs
  Portal -.->|"surfaces"| Txs
```

| Repo | Role |
|------|------|
| **aomi-build** (here) | Control plane portal — build, deploy, operate dashboards |
| **[aomi](https://github.com/aomi-labs/aomi)** | Widget, React runtime, CLI, deploy SDK, chat portal |
| **[product-mono](https://github.com/aomi-labs/product-mono)** | Rust backend — agent loop, tools, sessions, deploy API, auth |
| **[aomi-sdk](https://github.com/aomi-labs/aomi-sdk)** | `aomi-build` CLI — compile, deploy, activate hosted apps |

---

## How the portal works (today)

The portal is **mock-first**: all routes render with typed domain modules and local state. Backend integration (Smithers SSE, auth, live metrics) is planned without restructuring the UI.

```mermaid
flowchart LR
  subgraph build [BUILD]
    B["/build<br/>Composer + sessions"]
    P["/projects"]
    D["/deploy"]
  end

  subgraph operate [OPERATE]
    TX["/transactions"]
    OBS["/observability"]
    AG["/agents"]
    LOG["/logs"]
    USG["/usage"]
  end

  subgraph account [ACCOUNT]
    INT["/integrations"]
    SET["/settings/*"]
  end

  B -->|"deploy handoff"| D
  D -->|"lifecycle"| AG
  D -->|"related txs"| TX
  AG --> TX
  D --> LOG
  AG --> OBS
```

### Build session flow (mock pipeline)

When a developer submits a prompt on `/build`, the UI runs a staged pipeline locally:

```mermaid
sequenceDiagram
  participant User
  participant Composer
  participant useBuildSession
  participant Stream as Build stream timeline
  participant Files as File tree preview
  participant Handoff as Deploy handoff banner

  User->>Composer: Submit prompt or pick template
  Composer->>useBuildSession: runBuildPipeline()
  useBuildSession->>Stream: plan (700ms)
  useBuildSession->>Stream: generate (700ms)
  useBuildSession->>Files: populate mock tree
  useBuildSession->>Stream: validate (700ms)
  useBuildSession->>Stream: ready
  useBuildSession->>Handoff: Show Review & Deploy CTA
  Handoff->>User: Link to /deploy/[id]
```

Sessions persist in `localStorage` via `lib/build-session-storage.ts`. Recent sessions appear in the session rail.

### Deployment lifecycle (mock)

Deployments follow a Vercel-inspired stage model:

```
Queued → Preparing → Building → Uploading → Deploying → Running → Healthy
                                              ↘ Failed
```

The detail page (`/deploy/[id]`) shows a timeline, related transactions, linked agent, and rollback confirmation (mock).

---

## Information architecture

```
OVERVIEW
  Overview                    /

BUILD
  Build                       /build
  Projects                    /projects, /projects/[id]
  Deployments                 /deploy, /deploy/[id]

OPERATE
  Transactions                /transactions, /transactions/[id]
  Observability               /observability
  Usage                       /usage
  Agents                      /agents, /agents/[id]
  Logs                        /logs

ACCOUNT
  Integrations                /integrations
  Settings                    /settings → General, Secrets, Billing, Bots, …
```

**Product rule:** Deployments (infrastructure lifecycle) and Transactions (on-chain activity) are separate concepts. One deployment can produce many transactions.

---

## Repository structure

```
aomi-build/
├── README.md                 ← you are here
├── PLAN.md                   Product vision, milestones, surface scope
├── STATUS.md                 Team sync — shipped vs gaps (start here for status)
├── TODO.md                   Execution checklist
├── PAGE_REVIEW.md            Per-route product audit
└── apps/
    └── portal/               Next.js 16 portal application
        ├── README.md         App-specific quick start
        ├── package.json
        └── src/
            ├── app/          App Router pages (23 routes)
            ├── components/
            │   ├── brand/    Aomi logo mark
            │   ├── build/    Composer, stream, templates, session rail
            │   ├── deploy/   Timeline, logs, create dialog
            │   ├── layout/   Sidebar, dashboard + build shells
            │   └── …
            ├── hooks/        useBuildSession, useStreamingText
            └── lib/
                ├── domains/  Typed mock modules (agents, billing, logs, …)
                ├── mock-data.ts
                ├── status.ts
                └── build-session-storage.ts
```

### Domain modules (`lib/domains/`)

| Module | Purpose |
|--------|---------|
| `build-sessions.ts` | Build threads, stream events, file tree |
| `agents.ts` | Agent list, versions, deploy links |
| `deployments.ts` | Lifecycle stages, mock logs |
| `logs.ts` | Log explorer + live stream lines |
| `secrets.ts` | Secret list + scopes |
| `observability.ts` | Metrics, incidents, Grafana URL |
| `billing.ts` | Plan, invoices, payment method |

Shared fixtures still live in `lib/mock-data.ts` (deployments, projects, transactions, usage, integrations).

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router), React 19 |
| Styling | Tailwind CSS 4, design tokens in `globals.css` |
| Components | shadcn/ui + Radix primitives |
| Typography | Geist Sans (UI), Geist Mono (code) |
| Icons | Iconify (Solar Bold set via `lib/icons.ts`) |
| Package manager | pnpm |

### Design system highlights

- Dark surfaces, composer-first layout, immersive build shell
- Text ladder: `text-foreground`, `text-subtle`, `text-dim`, `text-muted-foreground`
- Canonical status vocabulary in `lib/status.ts` (`queued`, `running`, `healthy`, `failed`, …)
- Immersive `build-layout` (no sidebar) vs `dashboard-layout` (operator pages)

---

## Getting started

### Prerequisites

- Node.js 20+
- pnpm 9+

### Run locally

```bash
cd apps/portal
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

### Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Development server |
| `pnpm build` | Production build (23 routes) |
| `pnpm lint` | ESLint |

Run from `apps/portal`.

---

## Maturity snapshot

| Surface | Status | Notes |
|---------|--------|-------|
| **Build** | Strong mock | Composer, templates, sessions, stream, file tree, deploy handoff |
| **Deploy** | Strong mock | Timeline, detail, create dialog; some filters inert |
| **Transactions** | Strong mock | Safe-style detail, filters, search |
| **Agents** | Partial mock | List + detail; ops wired to mock toasts |
| **Observability** | Partial mock | Scoped metrics; Grafana behind Advanced |
| **Logs** | Partial mock | `?deployment=` deep link; live stream mock |
| **Usage** | Partial mock | Stats + tops; trends chart placeholder |
| **Settings** | Partial mock | Hub + 9 sub-sections |
| **Integrations** | Partial mock | GitHub + BYOK catalog |
| **Backend** | Not wired | Smithers, auth, live data — see `STATUS.md` |

---

## Team

| Person | Role |
|--------|------|
| **Gordian** | Product UX, frontend architecture, portal implementation |
| **Han (HX)** | Backend APIs, auth/session, Smithers integration |
| **Cecilia** | Product direction, platform strategy |

---

## Roadmap (high level)

| Milestone | Focus |
|-----------|-------|
| **M0–M1** | Design system, shell, brand, mock routes ✅ |
| **M4** | Build surface (composer, sessions, stream) ✅ mock |
| **M5–M7** | Deploy, transactions, operate surfaces ✅ mock-partial |
| **M8** | API client, auth guard, Smithers SSE, GitHub flows |
| **M9** | Production deploy to build.aomi.dev |

See `PLAN.md` and `TODO.md` for full milestone breakdown.

---

## Related documentation

| Doc | Use when you need… |
|-----|-------------------|
| [`STATUS.md`](./STATUS.md) | Current team sync, gaps, active workstreams |
| [`PLAN.md`](./PLAN.md) | Product vision, IA, per-surface scope |
| [`TODO.md`](./TODO.md) | Checklist for next sprints |
| [`PAGE_REVIEW.md`](./PAGE_REVIEW.md) | Route-by-route audit and CTA inventory |
| [`apps/portal/README.md`](./apps/portal/README.md) | Portal app quick reference |

---

## License

MIT — Aomi Labs
