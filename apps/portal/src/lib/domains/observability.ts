export type RuntimeMetric = {
  label: string;
  value: string;
  change?: string;
  status?: "healthy" | "warning" | "critical";
};

export type IncidentEvent = {
  id: string;
  time: string;
  title: string;
  deployment: string;
  severity: "info" | "warning" | "error";
};

export const runtimeMetrics: RuntimeMetric[] = [
  { label: "Deployment health", value: "98.2%", change: "+0.4%", status: "healthy" },
  { label: "CPU (avg)", value: "34%", change: "-2%", status: "healthy" },
  { label: "Memory", value: "1.2 GB", change: "+80 MB", status: "healthy" },
  { label: "P95 latency", value: "124ms", change: "-12ms", status: "healthy" },
  { label: "Requests/min", value: "842", change: "+18%", status: "healthy" },
  { label: "Error rate", value: "0.08%", change: "+0.02%", status: "warning" },
  { label: "Restarts (24h)", value: "1", status: "warning" },
  { label: "Token usage/hr", value: "42k", change: "+6%", status: "healthy" },
];

export const incidentTimeline: IncidentEvent[] = [
  {
    id: "inc_1",
    time: "11:24 UTC",
    title: "aomi-console staging deploy failed",
    deployment: "dep_8432_console_4dce912",
    severity: "error",
  },
  {
    id: "inc_2",
    time: "10:15 UTC",
    title: "arb-bot memory spike — auto-scaled",
    deployment: "dep_8432_web_8f3a1c9",
    severity: "warning",
  },
  {
    id: "inc_3",
    time: "09:02 UTC",
    title: "aomi-docs deploy healthy",
    deployment: "dep_8432_docs_93bcf70",
    severity: "info",
  },
];

// Mock per-deployment metric variants until the metrics API lands.
const scopedMetricOverrides: Record<string, Partial<Record<string, RuntimeMetric>>> = {
  dep_8432_web_8f3a1c9: {
    "Deployment health": { label: "Deployment health", value: "99.4%", change: "+0.2%", status: "healthy" },
    "CPU (avg)": { label: "CPU (avg)", value: "41%", change: "+3%", status: "healthy" },
    "Requests/min": { label: "Requests/min", value: "612", change: "+22%", status: "healthy" },
    "Error rate": { label: "Error rate", value: "0.03%", change: "-0.01%", status: "healthy" },
  },
  dep_8432_docs_93bcf70: {
    "Deployment health": { label: "Deployment health", value: "97.1%", change: "-0.6%", status: "warning" },
    "CPU (avg)": { label: "CPU (avg)", value: "58%", change: "+11%", status: "warning" },
    "Requests/min": { label: "Requests/min", value: "184", change: "+4%", status: "healthy" },
  },
  dep_8432_console_4dce912: {
    "Deployment health": { label: "Deployment health", value: "82.5%", change: "-9.3%", status: "critical" },
    "Error rate": { label: "Error rate", value: "2.4%", change: "+2.1%", status: "critical" },
    "Restarts (24h)": { label: "Restarts (24h)", value: "4", status: "critical" },
  },
  dep_8432_blog_1a20e3f: {
    "Deployment health": { label: "Deployment health", value: "—", status: "warning" },
    "Requests/min": { label: "Requests/min", value: "0", status: "warning" },
  },
};

export function getRuntimeMetrics(scope: string): RuntimeMetric[] {
  if (scope === "all") return runtimeMetrics;
  const overrides = scopedMetricOverrides[scope];
  if (!overrides) return runtimeMetrics;
  return runtimeMetrics.map((metric) => overrides[metric.label] ?? metric);
}

export function getIncidents(scope: string): IncidentEvent[] {
  if (scope === "all") return incidentTimeline;
  return incidentTimeline.filter((incident) => incident.deployment === scope);
}

export const grafanaUrl =
  "https://generousquince1571.grafana.net/d/aomi-backend-production-metrics/aomi-backend-production-metrics?orgId=1";
