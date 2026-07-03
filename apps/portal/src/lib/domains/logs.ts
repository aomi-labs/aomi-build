export type LogLevel = "info" | "warn" | "error" | "debug";

export type LogEntry = {
  id: string;
  timestamp: string;
  level: LogLevel;
  project: string;
  deployment?: string;
  agent?: string;
  message: string;
};

export const logEntries: LogEntry[] = [
  {
    id: "log_1",
    timestamp: "12:05:22",
    level: "info",
    project: "aomi-web",
    deployment: "dep_8432_web_8f3a1c9",
    agent: "Hyperliquid Arb Bot",
    message: "healthcheck passed — latency 42ms",
  },
  {
    id: "log_2",
    timestamp: "12:04:48",
    level: "info",
    project: "aomi-web",
    agent: "Hyperliquid Arb Bot",
    message: "tx submitted 0x8f4a...ab23c",
  },
  {
    id: "log_3",
    timestamp: "12:03:09",
    level: "info",
    project: "aomi-docs",
    deployment: "dep_8432_docs_93bcf70",
    message: "deploy stage: uploading artifacts",
  },
  {
    id: "log_4",
    timestamp: "12:02:41",
    level: "warn",
    project: "aomi-console",
    deployment: "dep_8432_console_4dce912",
    agent: "Treasury Manager",
    message: "agent paused — manual intervention required",
  },
  {
    id: "log_5",
    timestamp: "12:01:18",
    level: "error",
    project: "aomi-console",
    deployment: "dep_8432_console_4dce912",
    message: "build failed — missing NEXT_PUBLIC_API_BASE",
  },
  {
    id: "log_6",
    timestamp: "12:00:55",
    level: "debug",
    project: "aomi-web",
    agent: "Hyperliquid Arb Bot",
    message: "strategy tick — spread 0.12% below threshold",
  },
  {
    id: "log_7",
    timestamp: "11:59:30",
    level: "info",
    project: "aomi-blog",
    deployment: "dep_8432_blog_1a20e3f",
    message: "queued: waiting for available build worker",
  },
];

export const streamLines = [
  "[12:05:31] aomi-web/prod — agent heartbeat ok",
  "[12:05:34] arb-bot — monitoring spread on HL/BN",
  "[12:05:37] aomi-docs — static generation 78% complete",
];
