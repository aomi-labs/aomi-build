# Aomi Build — Master Todo

Outcome-driven execution checklist for evolving the mock-first portal into a production-ready onchain AI agent control plane.

Use this as the execution source of truth. Keep completed work checked, append new tasks in the relevant milestone, and avoid duplicate checklist items.

**Related docs:** `PLAN.md` (vision), `PAGE_REVIEW.md` (audit), **`STATUS.md`** (team sync — read this first)

---

## Milestone M0 — Foundation and Existing Surfaces (Completed)

### Design system and shell
- [x] Copy `globals.css` foundation into portal
- [x] Install Geist package (Sans + Mono)
- [x] Set root layout to dark mode + Geist variables
- [x] Cursor-inspired design system (sans UI, composer surfaces, panel utilities)
- [x] Text token ladder (`text-foreground`, `text-subtle`, `text-dim`) — fixed bg/text collision
- [x] Install core shadcn dependencies (`cva`, `clsx`, `tailwind-merge`, Radix)
- [x] Create `src/lib/utils.ts` with `cn()` helper
- [x] Add core components (`button`, `card`, `input`, `badge`, `dialog`)
- [x] Add interaction/layout components (`tabs`, `select`, `dropdown-menu`)
- [x] Add data/shared components (`table`, `avatar`, `separator`, `switch`, `label`, `tooltip`)
- [x] Create dashboard layout wrapper
- [x] Create immersive build layout wrapper
- [x] Create sidebar with BUILD/OPERATE/ACCOUNT grouping
- [x] Create header with account controls
- [x] Wire shell into home route

### Existing product pages (mock)
- [x] Create Overview dashboard header + stats cards
- [x] Create recent deployments list
- [x] Create quick actions section
- [x] Build deployments table UI
- [x] Add basic filter input controls on deployments
- [x] Add details action per deployment row
- [x] Build deployment detail summary cards
- [x] Build deployment metadata section
- [x] Build deployment logs panel
- [x] Build chat-like Build page
- [x] Add model selector/build output UI on Build page
- [x] Build projects table and sync status section
- [x] Build settings sections (accounts, env vars, BYOK, visibility)
- [x] Build bot setup form and CTAs
- [x] Build observability surface with Grafana link/embed
- [x] Build usage page scaffold
- [x] Build integrations page scaffold

### Quality checks
- [x] Lint passes (`pnpm lint`)
- [x] Build passes (`pnpm build`)

---

## Milestone M1 — Workflow IA and UX Consistency (In Progress)

### Navigation and product structure
- [x] Reorganize sidebar into `OVERVIEW`, `BUILD`, `OPERATE`, `ACCOUNT`
- [x] Keep `Overview` as a separate top sidebar section
- [x] Rename `Build Agent` nav item to `Build`
- [x] Add `Transactions` in OPERATE
- [x] Add nav entries for `Agents` and `Logs`
- [x] Add `Secrets` and `Billing` entry points under ACCOUNT
- [x] Ensure active route highlighting works for nested paths
- [ ] Ensure collapsed sidebar still exposes labels via tooltips

### UX consistency pass
- [ ] Standardize page header hierarchy and action placement across all routes
- [x] Add shared empty states on route surfaces (`EmptyState`)
- [x] Add shared error states with retry actions (`ErrorState`)
- [ ] Add shared loading states on route surfaces (`loading.tsx`)
- [ ] Add destructive action confirmations for rollback/delete flows
- [x] Unify status badge language across Build/Deploy/Transactions (`lib/status.ts`)
- [ ] Add consistent `primary` and `secondary` CTA placement pattern
- [ ] Add route subtitles that describe operator intent, not generic page names

### Responsive and accessibility baseline
- [x] Implement mobile sidebar behavior (header menu button opens/closes nav)
- [x] Implement mobile Build session rail drawer
- [x] Customize accessible on mobile when Build empty (header toggle)
- [ ] Add keyboard navigation parity for sidebar and primary actions
- [x] Validate focus visibility and contrast (text token fix 2026-07-03)
- [ ] Ensure table-heavy pages have mobile-friendly fallback layouts
- [ ] Add `Esc` close behavior to overlays/drawers
- [x] Add skip-to-content support in layout shell
- [ ] Ensure touch targets meet minimum tap size on mobile

### Build page visual and interaction upgrade
- [x] Create centered composer-first default state on `/build`
- [x] Add left rail workspace/session panel
- [x] Add prompt chips/quick actions (Plan, Multitask) with semantic actions
- [x] Add model chip and local/cloud execution context controls (real dropdowns)
- [x] Add bottom helper hint text and keyboard affordances (⇧Tab)
- [x] Add `Customize` panel mode with tabs (Plugins, MCPs, Skills, Subagents, Rules, Commands, Hooks)
- [x] Add Marketplace browse CTA and empty-state cards
- [x] Cursor-inspired visual identity (sans, composer, panels)

---

## Milestone M2 — Transactions (First-Class Product Area) — Mostly Done (Mock)

### New pages
- [x] Create `/transactions` page (timeline/table hybrid)
- [x] Create `/transactions/[id]` page (full transaction details)
- [ ] Create transaction drawer quick view from list rows

### Transaction experience
- [x] Add transaction status pipeline (`Pending`, `Executing`, `Completed`, `Failed`) via canonical labels
- [x] Add transaction type filters (swap, transfer, contract_call, bridge)
- [x] Add search by hash/wallet/contract/agent
- [x] Add analytics summary cards (count, gas spend, pending, completed)
- [x] Add decoded call data and raw call data sections
- [x] Add explorer links and execution timeline
- [x] Add related agent and deployment context
- [ ] Add status filter chips (in addition to type)
- [ ] Add network filter and per-network summary
- [ ] Add copy actions for hash/address/function signatures
- [ ] Add signer information prominently on detail
- [ ] Add internal calls/events section for expanded transaction detail
- [ ] Link deployment from list rows (not just detail page)

### Data model
- [ ] Introduce transaction domain types and mock module (`lib/domains/transactions.ts`)
- [ ] Link deployments to related transactions in mock data relationships
- [ ] Link agents to related transactions and aggregate stats

---

## Milestone M3 — Agent Management Surfaces (Started)

### New pages
- [x] Create `/agents` page (scaffold)
- [ ] Create `/agents/[id]` page
- [x] Add agent onboarding empty state with Create Agent CTA

### Agent operations
- [ ] Wire Manage button → `/agents/[id]`
- [ ] Add agent actions (`pause`, `resume`, `redeploy`, `clone`, `duplicate`, `delete`)
- [ ] Add agent versions and deployment history panels
- [ ] Add linked logs/metrics/transactions views per agent
- [ ] Add guardrails and confirmation flows for destructive agent actions
- [ ] Add last-seen health and heartbeat indicators
- [ ] Extract agents mock data to `lib/domains/agents.ts`

---

## Milestone M4 — Build Workflow Depth — Mostly Done (Mock)

### Build UX
- [x] Add template gallery (8 templates)
- [x] Add previous chats/build session history (mock sessions, clickable rail)
- [x] Add streamed generation state timeline UI (plan → generate → validate → ready)
- [x] Add generated project file tree preview
- [ ] Add generated config preview and edit affordances
- [x] Add Build-to-Deploy handoff CTA flow (`Review & Deploy`)
- [x] Add build run history list with status in context panel
- [ ] Persist new builds into Recent session rail
- [ ] Add build artifacts panel and downloadable snapshots
- [ ] Wire Search / Automations rail items

### Smithers wiring seam
- [ ] Define build request/response contract with backend team
- [ ] Connect to Smithers streaming status endpoint when available
- [ ] Add optimistic composer interactions while stream initializes
- [ ] Add retry and resume behavior for interrupted streams

---

## Milestone M5 — GitHub and Deployment Lifecycle Expansion

### GitHub as first-class flow
- [ ] Add GitHub connect/disconnect flow
- [ ] Add repository browser/import/create/sync actions
- [ ] Add branch selection UX in deploy flow
- [ ] Add commit-to-deployment traceability UI
- [ ] Add PR preview deployment model (placeholder until backend ready)
- [ ] Add auto-deploy toggle by project/branch

### Deployment lifecycle depth
- [ ] Implement lifecycle stage model (`Queued → Preparing → Building → Uploading → Deploying → Running → Healthy`)
- [ ] Add deployment timeline visualization on `/deploy/[id]`
- [ ] Add real-time log streaming view (mock animation acceptable)
- [ ] Add redeploy and rollback confirmation flows
- [ ] Add failed stage reason cards with suggested remediation
- [ ] Add deployment compare view (current vs previous)
- [ ] Wire functional filters on `/deploy` list
- [ ] Add related transactions section on deployment detail

---

## Milestone M6 — Observability and Usage Expansion

### Observability — **priority: redesign default view**
- [ ] Build opinionated runtime dashboard (health, CPU, memory, latency, requests, errors, restarts)
- [ ] Move Grafana behind `Advanced Metrics` (currently full-page iframe — wrong default)
- [ ] Add deployment-selector context controls for metrics scope
- [ ] Add simple incident timeline surface for restarts/errors spikes
- [ ] Add links to Logs and Transactions from observability
- [ ] Confirm iframe policy with final Grafana setup

### Usage and billing surfaces
- [x] Usage page scaffold with cost, requests, tokens, top lists
- [x] Billing summary cards (credits, projected monthly, build minutes)
- [ ] Wire usage filters to mock data
- [ ] Populate trends chart (sparkline mock)
- [ ] Expand usage metrics (GPU, runtime, storage, bandwidth, build minutes)
- [ ] Add estimated monthly cost and credits remaining on Usage page
- [ ] Add historical trends and per-project breakdown
- [ ] Add month-over-month change indicators
- [ ] Add provider-level cost splits (OpenAI, Anthropic, etc.)
- [ ] Add invoice history on Billing page

---

## Milestone M7 — Settings and Integrations Hardening

### Settings split
- [x] Convert `/settings` to hub-only with links to sub-sections (no inline BYOK/GitHub)
- [x] Add `/settings/secrets` page (scaffold)
- [x] Add `/settings/billing` page (scaffold)
- [x] Add settings sub-nav shell (`SettingsLayout` + `SettingsNav`) on all `/settings/*` routes
- [x] Add routes: General, Appearance, Wallets, Notifications, Observability (settings), Danger Zone
- [x] Resolve overlap: env vars consolidated under Secrets; GitHub + BYOK on Integrations
- [x] Remove Secrets / Billing / Bot Setup from sidebar (reach via Settings hub or sub-nav)
- [ ] Wire wallet connection and signer management (backend)
- [ ] Wire notification channels and alert threshold controls (backend)

### Integrations
- [x] GitHub canonical connect/manage surface on `/integrations`
- [x] BYOK provider keys section on `/integrations` (moved from Settings)
- [ ] Expand integrations catalog (Slack, Discord, Telegram, Sentry, Linear, Notion, Webhook, OpenAI, Anthropic, Custom MCP)
- [ ] Add install/configure/manage states for each integration card
- [ ] Add integration health status and last sync metadata
- [ ] Add integration permission scopes preview

---

## Milestone M8 — Mock → Real Data, Auth, Reliability

### Auth and session
- [ ] Copy GitHub OAuth login route from existing portal
- [ ] Copy GitHub OAuth callback route
- [ ] Set up session cookie management
- [ ] Create auth gate for protected pages

### Data architecture
- [x] Start domain split (`lib/domains/build-sessions.ts`, `lib/status.ts`)
- [ ] Replace remaining `mock-data.ts` reads with domain modules
- [ ] Add typed API client (`src/lib/api/client.ts` + domain adapters)
- [ ] Add route-level auth checks and redirect behavior
- [ ] Add reusable query hooks per domain (`useDeployments`, `useTransactions`, etc.)
- [ ] Add route-level `loading.tsx` and `error.tsx` for critical pages

### Reliability and instrumentation
- [ ] Add retry handling for unstable requests
- [ ] Add optimistic updates where needed
- [ ] Add telemetry hooks for key actions (build, deploy, rollback, tx inspect)
- [ ] Add centralized event naming spec for analytics consistency
- [ ] Add client-side performance marks for core workflows

---

## Milestone M9 — QA and Release Readiness

- [ ] Add smoke tests for all critical routes
- [ ] Add core interaction tests for Build, Deploy, Transactions flows
- [ ] Validate mobile/tablet layout pass across major pages
- [ ] Validate sidebar interactions and keyboard navigation
- [ ] Validate accessibility basics (focus, labels, contrast)
- [ ] Prepare release checklist for backend integration cutover
- [ ] Add visual regression checks for layout shell and build composer
- [ ] Add pre-release sanity script for route availability and key UI actions

---

## Recommended Next Sprint (from PAGE_REVIEW.md — completed 2026-07-03)

1. [x] Observability redesign — opinionated dashboard default
2. [x] `/agents/[id]` — unlock Manage and deployment↔agent loop
3. [x] Overview — recent txs + prominent Build CTA + wire Get Started
4. [x] `/deploy/[id]` — timeline + related transactions + rollback confirm
5. [x] Settings hub split — de-dupe Secrets vs env vars
6. [x] Logs explorer — scope selector + filter + stream mock
7. [x] Projects detail page + wire Create Deploy

## Recent (2026-07-03)

### Branding
- [x] Add Aomi logo mark (`public/assets/images/aomi-mark.svg`)
- [x] `AomiLogo` component — sidebar (expanded + collapsed), Build header, favicon
- [ ] Full wordmark variant for marketing surfaces (optional)

### Billing & account
- [x] Expand `/settings/billing` — plan, payment method, usage breakdown, invoices
- [x] `lib/domains/billing.ts` mock module
- [x] Usage page link → Billing
- [ ] Stripe / real payment integration (Han + Gordian)
- [x] Settings sub-routes: General, Wallets, Notifications, Appearance, Observability, Danger zone (scaffolded)

## Next Sprint (post-review)

1. [ ] Wire agent pause/resume/redeploy actions
2. [ ] Deployment list functional filters + stage column
3. [ ] Transaction status/network filters + copy hash actions
4. [ ] Usage trends chart + filter wiring
5. [x] Settings sub-routes (General, Wallets, Notifications, Appearance, Observability, Danger zone)
6. [ ] `loading.tsx` on critical routes
7. [ ] Split remaining `mock-data.ts` into domain modules
