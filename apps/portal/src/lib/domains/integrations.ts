export type Integration = {
  name: string;
  description: string;
  status: "Installed" | "Not Installed";
  cta: string;
};

export const integrations: Integration[] = [
  {
    name: "GitHub",
    description: "Connect repositories for deploys, code review, and release automation.",
    status: "Installed",
    cta: "Manage",
  },
  {
    name: "Slack",
    description: "Send deployment updates and build alerts directly to channels.",
    status: "Not Installed",
    cta: "Configure",
  },
  {
    name: "Linear",
    description: "Create and sync release tasks from build and deploy events.",
    status: "Not Installed",
    cta: "Configure",
  },
  {
    name: "Grafana",
    description: "Attach observability dashboards and anomaly alerts to projects.",
    status: "Installed",
    cta: "Manage",
  },
  {
    name: "Sentry",
    description: "Link deploy versions to production errors and regressions.",
    status: "Not Installed",
    cta: "Configure",
  },
];

export const byokKeys = [
  { provider: "OpenAI", keyPreview: "sk-...f9a2", connectedAt: "2026-06-29" },
  { provider: "Anthropic", keyPreview: "sk-ant-...31bc", connectedAt: "2026-06-30" },
];
