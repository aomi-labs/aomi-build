export type UsagePeriod = "today" | "7d" | "30d";
export type UsageGranularity = "hour" | "day" | "week";

export type UsageTrendPoint = {
  label: string;
  cost: number;
  requests: number;
};

export const usageStats = {
  cost: "$142.38",
  requests: "18,420",
  avgCostPerRequest: "$0.0077",
  tokensIn: "5.1M",
  tokensOut: "1.9M",
};

export const usageTopFeatures = [
  { name: "Build Agent", requests: "8,124", cost: "$63.12" },
  { name: "Deploy API", requests: "5,488", cost: "$42.26" },
  { name: "Logs Search", requests: "2,111", cost: "$19.84" },
  { name: "Bot Alerts", requests: "1,087", cost: "$8.11" },
];

export const usageTopModels = [
  { model: "claude-sonnet-4", requests: "6,932", cost: "$58.90" },
  { model: "gpt-5", requests: "4,440", cost: "$47.73" },
  { model: "gpt-5-mini", requests: "7,048", cost: "$35.75" },
];

export const usageTopProjects = [
  { project: "aomi-web", requests: "6,500", cost: "$54.22" },
  { project: "aomi-console", requests: "5,988", cost: "$44.09" },
  { project: "aomi-docs", requests: "3,102", cost: "$24.44" },
];

const hourlyToday: UsageTrendPoint[] = [
  { label: "00", cost: 2.1, requests: 180 },
  { label: "04", cost: 1.4, requests: 120 },
  { label: "08", cost: 8.6, requests: 920 },
  { label: "10", cost: 14.2, requests: 1540 },
  { label: "12", cost: 18.9, requests: 2100 },
  { label: "14", cost: 22.4, requests: 2480 },
  { label: "16", cost: 19.8, requests: 2210 },
  { label: "18", cost: 15.3, requests: 1780 },
  { label: "20", cost: 11.7, requests: 1320 },
  { label: "22", cost: 6.2, requests: 680 },
];

const dailyWeek: UsageTrendPoint[] = [
  { label: "Mon", cost: 18.4, requests: 2100 },
  { label: "Tue", cost: 22.1, requests: 2540 },
  { label: "Wed", cost: 19.6, requests: 2280 },
  { label: "Thu", cost: 24.8, requests: 2890 },
  { label: "Fri", cost: 28.2, requests: 3120 },
  { label: "Sat", cost: 14.5, requests: 1680 },
  { label: "Sun", cost: 14.8, requests: 1810 },
];

const weeklyMonth: UsageTrendPoint[] = [
  { label: "W1", cost: 88.2, requests: 10200 },
  { label: "W2", cost: 96.4, requests: 11150 },
  { label: "W3", cost: 104.1, requests: 12080 },
  { label: "W4", cost: 112.8, requests: 13120 },
];

export function getUsageTrendSeries(
  period: UsagePeriod,
  granularity: UsageGranularity
): UsageTrendPoint[] {
  if (period === "today") return hourlyToday;
  if (period === "7d") {
    return granularity === "hour" ? hourlyToday : dailyWeek;
  }
  return granularity === "week" ? weeklyMonth : dailyWeek;
}

export function filterUsageByProject(projectFilter: string) {
  const normalized = projectFilter.trim().toLowerCase();
  if (!normalized) {
    return {
      stats: usageStats,
      features: usageTopFeatures,
      models: usageTopModels,
      projects: usageTopProjects,
    };
  }

  const projects = usageTopProjects.filter((p) =>
    p.project.toLowerCase().includes(normalized)
  );

  const scale = projects.length / Math.max(usageTopProjects.length, 1);

  return {
    stats: {
      ...usageStats,
      cost: `$${(142.38 * scale).toFixed(2)}`,
      requests: String(Math.round(18420 * scale)),
    },
    features: usageTopFeatures.map((f) => ({
      ...f,
      requests: String(Math.round(Number(f.requests.replace(/,/g, "")) * scale)),
    })),
    models: usageTopModels,
    projects,
  };
}
