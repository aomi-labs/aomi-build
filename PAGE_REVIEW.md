# Aomi Build — Page-by-Page Product Review

> Last reviewed: 2026-07-03  
> Reviewer lens: product direction in `PLAN.md`, workflow-first IA, mock-first with clear backend seams

---

## Summary

| Route | Product fit | Maturity | Priority gaps |
|---|---|---|---|
| `/` | Good | Mock-complete | Agent health card; activity feed |
| `/build` | Excellent | Mock-strong | Session persistence, Customize depth, GitHub connect |
| `/projects` | Good | Mock-partial | GitHub connect; row actions beyond deploy |
| `/projects/[id]` | Good | Mock-partial | Health/runtime live data |
| `/deploy` | Good | Mock-partial | Filters inert; no lifecycle stages on list |
| `/deploy/[id]` | Good | Mock-strong | Streaming logs; redeploy flow |
| `/transactions` | Excellent | Mock-strong | Status/network filters; drawer view |
| `/transactions/[id]` | Good | Mock-strong | Copy actions; signer prominence |
| `/agents` | Good | Mock-partial | Ops actions (pause/resume) inert |
| `/agents/[id]` | Good | Mock-partial | Ops actions inert; live health |
| `/logs` | Good | Mock-partial | Time range; deployment scope |
| `/observability` | Good | Mock-partial | Live metrics wiring; chart sparklines |
| `/usage` | Good | Mock-partial | Empty trends; filters non-functional |
| `/integrations` | Good | Mock-partial | Catalog incomplete; install flows cosmetic |
| `/settings` | Good | Mock-partial | Hub-only; preview sections need backend |
| `/settings/general` | Good | Mock-partial | Profile save; workspace API |
| `/settings/secrets` | Good | Mock-partial | Edit/delete; rotation |
| `/settings/billing` | Good | Mock-partial | Stripe integration; real invoices |
| `/settings/bots` | Good | Mock-partial | Save/test inert |
| `/settings/wallets` | Good | Scaffold | Signer connect flow |
| `/settings/notifications` | Good | Scaffold | Alert channels |
| `/settings/appearance` | Good | Scaffold | Theme persistence |
| `/settings/observability` | Good | Scaffold | Grafana export settings |
| `/settings/danger` | Good | Mock-partial | Confirm flows inert |

**Overall:** Build, Transactions, and the deploy↔agent↔tx loop are strong. Next focus: wire inert actions, usage/observability live data, and backend integration (M8).

---

## `/` — Overview Dashboard

**Should do:** Operator landing — health of builds, deployments, agents, and onchain activity with fast paths into Build and Operate workflows.

**Does today:**
- Deployment stats (total, active, failed) and connected project count
- Recent deployments list with status badges and links to detail
- Quick actions: Create Deployment, Build, Projects, Usage
- Profile + credits snapshot

**Product direction check:** ✅ Correct role as separate top-level Overview. ⚠️ Under-delivers on the full lifecycle (`Build → Deploy → Transactions → Observe`).

**Gaps to fix:**
1. Add recent transactions strip and failed-tx alert (Transactions is first-class)
2. Add active agents / health summary card
3. Wire "Get Started" → `/build`
4. Replace static profile block with workspace context (org, plan, credits link → Billing)
5. Promote Build as primary CTA (white button), demote secondary nav

---

## `/build` — Build Workspace

**Should do:** Heart of the product — describe → generate → review → hand off to Deploy.

**Does today:**
- Cursor-inspired immersive shell (no dashboard sidebar)
- Composer with workspace/runtime/model dropdowns and attach menu
- Template gallery (8 templates) on empty state
- Session rail with clickable Recent sessions (loads mock threads)
- In-thread build stream (plan → generate → validate → ready)
- File tree preview in context panel
- Deploy handoff banner → `/deploy/[id]`
- Customize mode shell (Plugins marketplace empty state, tab filters)
- Mobile session rail drawer; Compose/Customize always reachable

**Product direction check:** ✅ Strongest page. Matches PLAN vision for mock-first Build.

**Gaps to fix:**
1. New builds don't append to Recent rail (only pre-seeded sessions)
2. Search / Automations rail items are inert
3. Customize has no installable plugins/MCPs/skills
4. No GitHub repo picker in build→deploy path
5. Config preview/edit before deploy
6. Backend: wire `useBuildSession` to Smithers SSE (`M8`)

---

## `/projects` — Projects

**Should do:** Deployment units tied to GitHub repos — sync status, branch, latest deploy, health pointer.

**Does today:**
- Repository table with sync status, branch, deployment count
- Empty and error state primitives
- "Sync All" and "Create Deploy" buttons (inert)

**Product direction check:** ✅ Correct BUILD section placement. ⚠️ Missing depth per PLAN §Projects.

**Gaps to fix:**
1. `/projects/[id]` detail with active env, latest deployment, health, logs link
2. Wire "Create Deploy" → `CreateDeploymentDialog` with project pre-selected
3. GitHub connect CTA when empty
4. Row click → project detail

---

## `/deploy` — Deployments List

**Should do:** Vercel-style deployment monitor — filter, scan status, jump to detail, create deploy.

**Does today:**
- Filter inputs (cosmetic), deployment table, status badges (canonical labels)
- Create deployment dialog
- Empty state

**Product direction check:** ✅ Correct. ⚠️ Lifecycle UX shallow.

**Gaps to fix:**
1. Functional filters (project, branch, actor, status)
2. Stage indicator column (Queued → Healthy pipeline)
3. Redeploy action on row
4. Mobile card fallback for table

---

## `/deploy/[id]` — Deployment Detail

**Should do:** Inspect deployment, stream logs, rollback/redeploy, link to agent and transactions.

**Does today:**
- Metadata cards (env, branch, commit, actor, url, duration)
- Static build logs panel
- Rollback button (no confirm, no action)
- Not-found state

**Product direction check:** ⚠️ Partial — missing timeline and cross-links that differentiate the control plane.

**Gaps to fix:**
1. Deployment stage timeline visualization
2. Related transactions section (filtered by `deploymentId`)
3. Rollback/redeploy with confirmation dialogs
4. Live/streaming log affordance (even mock animation)
5. Agent link if deployment maps to an agent

---

## `/transactions` — Transactions List

**Should do:** Safe-inspired onchain timeline — search, filter, audit at a glance.

**Does today:**
- Summary cards: total, pending, completed, gas spent
- Type filter pills + search (hash, agent, contract, project)
- Clickable rows → detail
- "Timeline Today" secondary list
- Canonical status labels

**Product direction check:** ✅ First-class product area delivered. Best Operate page after Build.

**Gaps to fix:**
1. Status and network filter chips
2. Success rate / failure rate card
3. Drawer quick-view on row (optional before detail)
4. Remove or differentiate redundant Timeline Today section
5. Link to parent deployment from list row

---

## `/transactions/[id]` — Transaction Detail

**Should do:** Full audit — decoded + raw calldata, explorer, execution steps, agent/deployment context.

**Does today:**
- Status, type, network, gas, function name cards
- Execution timeline steps
- Agent, project, deployment (linked), contract, explorer links
- Decoded and raw call data blocks

**Product direction check:** ✅ Aligns with Safe-inspired direction in PLAN.

**Gaps to fix:**
1. Copy-to-clipboard on hash/address
2. Signer wallet prominent field
3. Internal calls / events expandable section
4. Approve/retry actions for failed txs (future)

---

## `/agents` — Agents List

**Should do:** Operation center for deployed agents — pause, resume, redeploy, link to metrics/logs/txs.

**Does today:**
- Two inline mock agents
- Status badges, "Manage" button (dead link)
- Empty state with Build CTA

**Product direction check:** ⚠️ Scaffold only — PLAN expects `/agents/[id]` control plane.

**Gaps to fix:**
1. Extract `lib/domains/agents.ts` mock module
2. Create `/agents/[id]` with versions, actions, linked txs/logs
3. Wire Manage → detail
4. Pause/resume/redeploy with confirmations
5. Link from deployment detail when agent exists

---

## `/logs` — Log Explorer

**Should do:** Cross-project runtime and deployment log search/stream.

**Does today:**
- Title + 3 static log lines

**Product direction check:** ❌ Placeholder — does not meet operator intent.

**Gaps to fix:**
1. Project/deployment/agent scope selector
2. Search + level filter + time range
3. Live stream mock (auto-append lines)
4. Link from Observability and Deploy detail
5. P2 in roadmap — acceptable as thin mock if labeled "preview"

---

## `/observability` — Observability

**Should do:** Opinionated runtime dashboard (health, CPU, memory, latency, errors) with Grafana behind "Advanced Metrics".

**Does today:**
- Full-page Grafana iframe embed

**Product direction check:** ❌ Inverted priority — PLAN explicitly says default to opinionated dashboard, Grafana as advanced.

**Gaps to fix:**
1. Replace default view with deployment health cards + metric tiles (mock charts)
2. Collapse Grafana behind "Advanced Metrics" expander or sub-tab
3. Deployment/project scope selector
4. Incident timeline for restarts/error spikes
5. Links to Logs and Transactions

---

## `/usage` — Usage & Cost

**Should do:** Token/GPU/runtime/storage/bandwidth spend with trends and project breakdown.

**Does today:**
- Period/granularity/project filter UI (non-functional)
- Cost, requests, avg cost, tokens stat cards
- Top features, models, projects lists
- Empty trends chart placeholder

**Product direction check:** ✅ Good scaffold, correct OPERATE placement.

**Gaps to fix:**
1. Wire filters to mock data
2. Populate trends chart (even sparkline mock)
3. Add GPU, runtime, build minutes, bandwidth cards per PLAN
4. Link to Billing for credits
5. Estimated monthly cost prominent

---

## `/integrations` — Integrations Catalog

**Should do:** Connect GitHub, alerts, AI providers, MCP — install/configure/manage.

**Does today:**
- Card grid from mock catalog with Installed/Available badges
- CTA buttons per integration (cosmetic)

**Product direction check:** ✅ Correct ACCOUNT placement and card pattern.

**Gaps to fix:**
1. Expand catalog (Slack, Discord, Telegram, Sentry, Linear, Notion, Webhook, OpenAI, Anthropic, Custom MCP)
2. Install flow states (connecting, error, success)
3. Health + last sync metadata on installed cards
4. GitHub should be primary/integration-required for Projects flow

---

## `/integrations` — Integrations

**Should do:** Canonical surface for GitHub, provider API keys (BYOK), and third-party tools.

**Does today:**
- Featured GitHub connect/manage card (canonical)
- Integration catalog (Slack, Linear, Grafana, Sentry, …)
- BYOK section: connected keys list + add key form

**Product direction check:** ✅ GitHub and BYOK consolidated here; Settings links out.

**Gaps to fix:**
1. Expand catalog (Discord, Telegram, Notion, Webhook, Custom MCP)
2. Install flow states (connecting, error, success)
3. Health + last sync metadata on installed cards
4. GitHub repo picker for Projects flow

---

## `/settings` — Settings hub

**Should do:** Hub-only orchestrator — card grid to focused sections; no inline forms.

**Does today:**
- Card grid to all settings sections (no dead links)
- Integrations & API keys callout → `/integrations`
- Shared sub-nav via `SettingsLayout` on child routes

**Product direction check:** ✅ Matches Option A (hub-only `/settings`).

**Gaps to fix:**
1. Wire preview sections when backend APIs land (Wallets, Notifications, Appearance, Observability)
2. Mobile polish for horizontal sub-nav scroll

---

## `/settings/general` — General

**Should do:** Profile, workspace, visibility; GitHub managed on Integrations.

**Does today:**
- Profile + workspace forms
- GitHub card links to Integrations (not duplicate connect UI)
- Public status page toggle

**Gaps to fix:**
1. Save profile/workspace to API
2. Workspace member management

---

## `/settings/secrets` — Secrets

**Should do:** Secure values for deploy/runtime with scopes and rotation.

**Does today:**
- List secrets with masked values and scopes
- Add secret form (key + value + scope + save)
- Shared settings sub-nav

**Product direction check:** ✅ Env vars consolidated here; no overlap on `/settings` hub.

**Gaps to fix:**
1. Edit/delete with confirmation
2. Secret rotation workflow

---

## `/settings/billing` — Billing

**Should do:** Credits, spend, invoices, payment method.

**Does today:**
- Summary cards: credits, projected monthly, build minutes, tokens/GPU
- Current plan (Free) with feature list + Upgrade CTA
- Payment method (Visa mock)
- Usage breakdown bars (Build, Deploy, GPU, Logs)
- Invoice history with status badges + download buttons
- Links to `/usage`; Add credits CTA

**Product direction check:** ✅ Mock-strong — matches PLAN billing surface intent.

**Gaps to fix:**
1. Stripe / real payment (backend)
2. Invoice PDF download (cosmetic today)
3. Pro plan pricing page

---

## `/settings/bots` — Bot Setup

**Should do:** Telegram (and future) notifications for deploy/build events.

**Does today:**
- Telegram token, chat ID, webhook form + save/test buttons

**Product direction check:** ✅ Reasonable focused page for alert channel setup.

**Gaps to fix:**
1. Wire save/test to mock success states
2. Event type toggles (deploy failed, build complete, tx failed)
3. Link from Integrations for Discord/Slack parity later

---

## Cross-Cutting Issues (All Pages)

1. **Async states:** `EmptyState` / `ErrorState` exist but `loading.tsx` not on routes
2. **Data layer:** Most pages read `mock-data.ts`; only `build-sessions.ts` domain split started
3. **API client:** No `lib/api/` yet — blocks M8
4. **Auth:** No session guard — all routes public
5. **Mobile:** Build fixed; Operate tables need card fallbacks
6. **Design system:** Cursor-inspired sans UI shipped; text tokens fixed (`text-subtle`, `text-dim`)
7. **Status vocabulary:** Unified via `lib/status.ts` on Build/Deploy/Transactions/Projects/Agents/Dashboard

---

## Recommended Next Sprint (Product Order)

1. **Observability redesign** — opinionated dashboard default (biggest direction mismatch)
2. **`/agents/[id]`** — unlock Manage button and deployment↔agent loop
3. **Overview workflow signals** — recent txs + Build CTA
4. **`/deploy/[id]` timeline + tx links** — connect Deploy ↔ Transactions
5. ~~**Settings hub split**~~ — done (hub-only + sub-nav + Integrations canonical)
6. **Logs explorer** — minimal filter + stream mock
7. **Projects detail + deploy wiring**
