/** @deprecated Import from domain modules directly. Re-export barrel for legacy imports. */
export type { Deployment, DeploymentStatus } from "@/lib/domains/deployments";
export { deployments, getDeploymentById, getDeploymentsByProjectName } from "@/lib/domains/deployments";

export type { Project } from "@/lib/domains/projects";
export { projects, getProjectById } from "@/lib/domains/projects";

export type {
  AgentTransaction,
  TransactionStatus,
  TransactionType,
  TransactionTimelineEvent,
} from "@/lib/domains/transactions";
export {
  transactions,
  getTransactionById,
  getTransactionsByDeploymentId,
} from "@/lib/domains/transactions";

export {
  usageStats,
  usageTopFeatures,
  usageTopModels,
  usageTopProjects,
} from "@/lib/domains/usage";

export { integrations, byokKeys } from "@/lib/domains/integrations";

export const envVars = [
  { key: "NEXT_PUBLIC_API_BASE", value: "https://api.aomi.dev", scope: "production" },
  { key: "NEXT_PUBLIC_APP_ORIGIN", value: "https://build.aomi.dev", scope: "production" },
  { key: "SMITHERS_MODEL", value: "claude-sonnet-4", scope: "all" },
];

export const buildConversation = [
  {
    role: "user",
    message:
      "Build a landing page for Aomi Build with hero, feature grid, and deployment CTA.",
    timestamp: "12:02",
  },
  {
    role: "assistant",
    message:
      "Drafted structure and generated initial components. Running compile and style checks.",
    timestamp: "12:02",
  },
  {
    role: "assistant",
    message:
      "Build finished. 7 files updated, 0 TypeScript errors, 0 ESLint errors.",
    timestamp: "12:03",
  },
];

export type BuildRunStatus = "queued" | "generating" | "ready" | "failed";

export type BuildRun = {
  id: string;
  title: string;
  status: BuildRunStatus;
  model: string;
  updatedAt: string;
  runtime: string;
};

export const buildRuns: BuildRun[] = [
  {
    id: "run_1203_arb_bot",
    title: "Hyperliquid and Binance arb bot",
    status: "ready",
    model: "Composer 2.5 Fast",
    updatedAt: "2m ago",
    runtime: "5m 12s",
  },
  {
    id: "run_1152_wallet_agent",
    title: "Wallet operations agent",
    status: "generating",
    model: "Composer 2.5 Fast",
    updatedAt: "11m ago",
    runtime: "2m 04s",
  },
  {
    id: "run_1041_discord_bot",
    title: "Discord moderation bot",
    status: "failed",
    model: "gpt-5",
    updatedAt: "1h ago",
    runtime: "1m 18s",
  },
];

export type BuildTemplate = {
  id: string;
  name: string;
  description: string;
  category: "trading" | "social" | "infra" | "research";
};

export const buildTemplates: BuildTemplate[] = [
  {
    id: "tpl_trading_agent",
    name: "Trading Agent",
    description: "Cross-exchange strategy runner with risk controls and wallet ops.",
    category: "trading",
  },
  {
    id: "tpl_telegram_bot",
    name: "Telegram Bot",
    description: "Auto-responding command bot with deployment and alert hooks.",
    category: "social",
  },
  {
    id: "tpl_discord_bot",
    name: "Discord Bot",
    description: "Moderation and command bot with webhook integrations.",
    category: "social",
  },
  {
    id: "tpl_mcp_server",
    name: "MCP Server",
    description: "Tool interface with secure command rules and middleware.",
    category: "infra",
  },
  {
    id: "tpl_rag_agent",
    name: "RAG Agent",
    description: "Retrieval pipeline for docs, embeddings, and grounded chat.",
    category: "research",
  },
  {
    id: "tpl_openapi_agent",
    name: "OpenAPI Agent",
    description: "Wrap REST APIs as agent-callable tools from OpenAPI specs.",
    category: "infra",
  },
  {
    id: "tpl_wallet_agent",
    name: "Wallet Agent",
    description: "Non-custodial wallet ops with simulation and batch signing.",
    category: "trading",
  },
  {
    id: "tpl_arbitrage_bot",
    name: "Arbitrage Bot",
    description: "Multi-venue arbitrage with execution and risk guardrails.",
    category: "trading",
  },
];

export type BuildStreamEvent = {
  time: string;
  stage: "plan" | "generate" | "validate" | "ready";
  message: string;
};

export const buildStreamEvents: BuildStreamEvent[] = [
  { time: "12:02:04", stage: "plan", message: "Analyzing prompt and selecting trading template." },
  { time: "12:02:21", stage: "generate", message: "Generating strategy, wallet service, and execution loop." },
  { time: "12:02:44", stage: "validate", message: "Running compile and lint checks against generated files." },
  { time: "12:03:02", stage: "ready", message: "Build artifacts ready. Deploy configuration generated." },
];
