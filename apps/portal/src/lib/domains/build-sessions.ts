export type BuildStreamStage = "plan" | "generate" | "validate" | "ready";

export type BuildMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  model?: string;
};

export type BuildFileNode = {
  path: string;
  type: "file" | "folder";
  children?: BuildFileNode[];
};

export type BuildStreamEvent = {
  time: string;
  stage: BuildStreamStage;
  message: string;
  status: "done" | "active" | "pending";
};

export type BuildSession = {
  id: string;
  title: string;
  status: "queued" | "running" | "healthy" | "failed";
  model: string;
  updatedAt: string;
  runtime: string;
  templateId?: string;
  deploymentId?: string;
  messages: BuildMessage[];
  streamEvents: BuildStreamEvent[];
  fileTree: BuildFileNode[];
};

export const buildSessions: BuildSession[] = [
  {
    id: "run_1203_arb_bot",
    title: "Hyperliquid and Binance arb bot",
    status: "healthy",
    model: "Composer 2.5 Fast",
    updatedAt: "2m ago",
    runtime: "5m 12s",
    templateId: "tpl_trading_agent",
    deploymentId: "dep_8432_web_8f3a1c9",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Build a cross-exchange arbitrage agent for Hyperliquid and Binance.",
        timestamp: "11:58",
      },
      {
        id: "m2",
        role: "assistant",
        content: `Done. Here's what I built:

- \`src/agent.ts\` — Main strategy loop with retry logic
- \`src/exchanges/hyperliquid.ts\` — Hyperliquid client
- \`src/exchanges/binance.ts\` — Binance client
- \`src/risk/limits.ts\` — Position and exposure limits
- \`tests/agent.test.ts\` — Unit tests

All checks passed. Ready to deploy.`,
        timestamp: "12:03",
        model: "Composer 2.5 Fast",
      },
    ],
    streamEvents: [
      { time: "12:02:04", stage: "plan", message: "Analyzing prompt and selecting trading template.", status: "done" },
      { time: "12:02:21", stage: "generate", message: "Generating strategy, wallet service, and execution loop.", status: "done" },
      { time: "12:02:44", stage: "validate", message: "Running compile and lint checks against generated files.", status: "done" },
      { time: "12:03:02", stage: "ready", message: "Build artifacts ready. Deploy configuration generated.", status: "done" },
    ],
    fileTree: [
      {
        path: "arb-bot",
        type: "folder",
        children: [
          { path: "arb-bot/src/agent.ts", type: "file" },
          { path: "arb-bot/src/config.ts", type: "file" },
          {
            path: "arb-bot/src/exchanges",
            type: "folder",
            children: [
              { path: "arb-bot/src/exchanges/hyperliquid.ts", type: "file" },
              { path: "arb-bot/src/exchanges/binance.ts", type: "file" },
            ],
          },
          { path: "arb-bot/src/risk/limits.ts", type: "file" },
          { path: "arb-bot/tests/agent.test.ts", type: "file" },
          { path: "arb-bot/aomi.toml", type: "file" },
        ],
      },
    ],
  },
  {
    id: "run_1152_wallet_agent",
    title: "Wallet operations agent",
    status: "running",
    model: "Composer 2.5 Fast",
    updatedAt: "11m ago",
    runtime: "2m 04s",
    templateId: "tpl_wallet_agent",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Create a wallet operations agent with batch simulation support.",
        timestamp: "11:50",
      },
      {
        id: "m2",
        role: "assistant",
        content: "Generating wallet handlers and simulation harness. Validation in progress…",
        timestamp: "11:52",
        model: "Composer 2.5 Fast",
      },
    ],
    streamEvents: [
      { time: "11:51:10", stage: "plan", message: "Mapping wallet ops and simulation requirements.", status: "done" },
      { time: "11:51:34", stage: "generate", message: "Writing handlers and batch simulation module.", status: "active" },
      { time: "11:52:00", stage: "validate", message: "Waiting for compile step.", status: "pending" },
      { time: "11:52:00", stage: "ready", message: "Deploy config pending.", status: "pending" },
    ],
    fileTree: [
      {
        path: "wallet-agent",
        type: "folder",
        children: [
          { path: "wallet-agent/src/handlers.ts", type: "file" },
          { path: "wallet-agent/src/simulate.ts", type: "file" },
        ],
      },
    ],
  },
  {
    id: "run_1041_discord_bot",
    title: "Discord moderation bot",
    status: "failed",
    model: "gpt-5",
    updatedAt: "1h ago",
    runtime: "1m 18s",
    templateId: "tpl_discord_bot",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Build a Discord moderation bot with deploy hooks.",
        timestamp: "10:40",
      },
      {
        id: "m2",
        role: "assistant",
        content: "Build failed during validation: missing `DISCORD_BOT_TOKEN` in generated env template.",
        timestamp: "10:41",
        model: "gpt-5",
      },
    ],
    streamEvents: [
      { time: "10:40:22", stage: "plan", message: "Selected social bot template.", status: "done" },
      { time: "10:40:45", stage: "generate", message: "Generated bot commands and webhook handlers.", status: "done" },
      { time: "10:41:02", stage: "validate", message: "Lint failed — missing required env vars.", status: "done" },
      { time: "10:41:02", stage: "ready", message: "Build aborted.", status: "pending" },
    ],
    fileTree: [
      {
        path: "discord-bot",
        type: "folder",
        children: [{ path: "discord-bot/src/bot.ts", type: "file" }],
      },
    ],
  },
];

export function getBuildSessionById(id: string) {
  return buildSessions.find((s) => s.id === id);
}

export const defaultStreamTemplate: BuildStreamEvent[] = [
  { time: "", stage: "plan", message: "Analyzing prompt and selecting template.", status: "pending" },
  { time: "", stage: "generate", message: "Generating project files and configuration.", status: "pending" },
  { time: "", stage: "validate", message: "Running compile and lint checks.", status: "pending" },
  { time: "", stage: "ready", message: "Build artifacts ready for deploy.", status: "pending" },
];

export const generatedFileTree: BuildFileNode[] = [
  {
    path: "aomi-agent",
    type: "folder",
    children: [
      { path: "aomi-agent/src/index.ts", type: "file" },
      { path: "aomi-agent/src/agent.ts", type: "file" },
      { path: "aomi-agent/src/config.ts", type: "file" },
      { path: "aomi-agent/src/handlers.ts", type: "file" },
      { path: "aomi-agent/tests/agent.test.ts", type: "file" },
      { path: "aomi-agent/aomi.toml", type: "file" },
      { path: "aomi-agent/package.json", type: "file" },
    ],
  },
];

export const mockBuildResponse = `Done. Here's what I built:

- \`src/agent.ts\` — Main agent loop with retry logic
- \`src/config.ts\` — Configuration management
- \`src/handlers.ts\` — Event handlers for on-chain actions
- \`tests/agent.test.ts\` — Unit tests

All checks passed. Ready to deploy.`;
