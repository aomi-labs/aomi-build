export type AgentStatus = "running" | "paused" | "failed";

export type Agent = {
  id: string;
  name: string;
  status: AgentStatus;
  environment: "production" | "staging";
  health: string;
  deploymentId: string;
  projectId: string;
  projectName: string;
  version: string;
  lastSeen: string;
  description: string;
  createdAt: string;
};

export type AgentVersion = {
  version: string;
  deploymentId: string;
  deployedAt: string;
  status: string;
};

export const agents: Agent[] = [
  {
    id: "agent_arb_01",
    name: "Hyperliquid Arb Bot",
    status: "running",
    environment: "production",
    health: "99.9%",
    deploymentId: "dep_8432_web_8f3a1c9",
    projectId: "proj_web",
    projectName: "aomi-web",
    version: "v1.4.2",
    lastSeen: "30s ago",
    description: "Cross-exchange arbitrage agent for Hyperliquid and Binance with risk limits.",
    createdAt: "2026-06-18",
  },
  {
    id: "agent_treasury_01",
    name: "Treasury Manager",
    status: "paused",
    environment: "staging",
    health: "96.2%",
    deploymentId: "dep_8432_console_4dce912",
    projectId: "proj_console",
    projectName: "aomi-console",
    version: "v0.9.1",
    lastSeen: "12m ago",
    description: "Treasury rebalance and batch simulation agent for staging operations.",
    createdAt: "2026-06-22",
  },
];

export const agentVersions: Record<string, AgentVersion[]> = {
  agent_arb_01: [
    { version: "v1.4.2", deploymentId: "dep_8432_web_8f3a1c9", deployedAt: "2026-07-02", status: "healthy" },
    { version: "v1.4.1", deploymentId: "dep_8432_web_8f3a1c9", deployedAt: "2026-06-28", status: "healthy" },
    { version: "v1.4.0", deploymentId: "dep_8432_web_8f3a1c9", deployedAt: "2026-06-20", status: "healthy" },
  ],
  agent_treasury_01: [
    { version: "v0.9.1", deploymentId: "dep_8432_console_4dce912", deployedAt: "2026-07-01", status: "failed" },
    { version: "v0.9.0", deploymentId: "dep_8432_console_4dce912", deployedAt: "2026-06-25", status: "healthy" },
  ],
};

export function getAgentById(id: string) {
  return agents.find((a) => a.id === id);
}

export function getAgentByDeploymentId(deploymentId: string) {
  return agents.find((a) => a.deploymentId === deploymentId);
}
