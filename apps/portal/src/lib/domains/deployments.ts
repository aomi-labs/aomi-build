export type DeploymentStatus = "live" | "building" | "failed" | "queued";

export type Deployment = {
  id: string;
  project: string;
  branch: string;
  commit: string;
  status: DeploymentStatus;
  environment: "production" | "staging";
  createdAt: string;
  duration: string;
  actor: string;
  url: string;
  logs: string[];
};

export const deployments: Deployment[] = [
  {
    id: "dep_8432_web_8f3a1c9",
    project: "aomi-web",
    branch: "main",
    commit: "8f3a1c9",
    status: "live",
    environment: "production",
    createdAt: "2026-07-02 11:43 UTC",
    duration: "2m 14s",
    actor: "gordian",
    url: "https://web.aomi.dev",
    logs: [
      "[11:41:02] queued: assigned to build worker us-east-1",
      "[11:41:17] preflight: validating project settings",
      "[11:41:41] build: npm run build completed",
      "[11:42:02] deploy: uploading build artifact",
      "[11:42:41] release: published edge bundle",
      "[11:43:02] verify: health check passed",
      "[11:43:12] live: switched traffic to new deployment",
    ],
  },
  {
    id: "dep_8432_docs_93bcf70",
    project: "aomi-docs",
    branch: "main",
    commit: "93bcf70",
    status: "building",
    environment: "production",
    createdAt: "2026-07-02 11:57 UTC",
    duration: "1m 09s",
    actor: "cecilia",
    url: "https://docs.aomi.dev",
    logs: [
      "[11:56:48] queued: assigned to build worker us-east-1",
      "[11:57:02] preflight: validating project settings",
      "[11:57:19] deploy: cloning source repository",
      "[11:57:35] build: running static generation",
      "[11:58:11] build: optimizing routes and assets",
    ],
  },
  {
    id: "dep_8432_console_4dce912",
    project: "aomi-console",
    branch: "release/1.7",
    commit: "4dce912",
    status: "failed",
    environment: "staging",
    createdAt: "2026-07-02 10:24 UTC",
    duration: "48s",
    actor: "han",
    url: "https://console-staging.aomi.dev",
    logs: [
      "[10:23:51] queued: assigned to build worker eu-west-1",
      "[10:24:03] preflight: validating environment variables",
      "[10:24:18] deploy: preparing build worker",
      "[10:24:37] build: failed - missing NEXT_PUBLIC_API_BASE",
      "[10:24:49] error: deployment aborted",
    ],
  },
  {
    id: "dep_8432_blog_1a20e3f",
    project: "aomi-blog",
    branch: "main",
    commit: "1a20e3f",
    status: "queued",
    environment: "production",
    createdAt: "2026-07-02 12:04 UTC",
    duration: "-",
    actor: "gordian",
    url: "https://blog.aomi.dev",
    logs: ["[12:04:44] queued: waiting for available build worker"],
  },
];

export function getDeploymentById(id: string) {
  return deployments.find((deployment) => deployment.id === id);
}

export function getDeploymentsByProjectName(name: string) {
  return deployments.filter((d) => d.project === name);
}

export type DeploymentStageName =
  | "queued"
  | "preparing"
  | "building"
  | "uploading"
  | "deploying"
  | "running"
  | "healthy";

export type DeploymentStage = {
  stage: DeploymentStageName;
  label: string;
  status: "done" | "active" | "pending" | "failed";
  time?: string;
};

const stageLabels: Record<DeploymentStageName, string> = {
  queued: "Queued",
  preparing: "Preparing",
  building: "Building",
  uploading: "Uploading",
  deploying: "Deploying",
  running: "Running",
  healthy: "Healthy",
};

const stageOrder: DeploymentStageName[] = [
  "queued",
  "preparing",
  "building",
  "uploading",
  "deploying",
  "running",
  "healthy",
];

function activeStageForStatus(status: DeploymentStatus): DeploymentStageName {
  if (status === "queued") return "queued";
  if (status === "building") return "building";
  if (status === "failed") return "building";
  if (status === "live") return "healthy";
  return "queued";
}

function extractLogTime(line: string): string | undefined {
  const match = line.match(/^\[(\d{2}:\d{2}:\d{2})\]/);
  return match?.[1];
}

function deriveStageTimes(deployment: Deployment): Partial<Record<DeploymentStageName, string>> {
  const times: Partial<Record<DeploymentStageName, string>> = {};

  for (const line of deployment.logs) {
    const time = extractLogTime(line);
    if (!time) continue;
    const lower = line.toLowerCase();

    if (lower.includes("queued")) times.queued = time;
    if (lower.includes("preflight") || lower.includes("validating")) times.preparing = time;
    if (lower.includes("cloning") || lower.includes("uploading")) times.uploading = time;
    if (lower.includes("build:") || lower.includes("npm run") || lower.includes("static generation"))
      times.building = time;
    if (lower.includes("release") || lower.includes("published")) times.deploying = time;
    if (lower.includes("verify") || lower.includes("health check")) times.running = time;
    if (lower.includes("live:") || lower.includes("switched traffic")) times.healthy = time;
    if (lower.includes("failed") || lower.includes("error:")) times.building = time;
  }

  return times;
}

export function getDeploymentStages(deployment: Deployment): DeploymentStage[] {
  const active = activeStageForStatus(deployment.status);
  const activeIdx = stageOrder.indexOf(active);
  const stageTimes = deriveStageTimes(deployment);
  const fallbackTime = deployment.createdAt.split(" ").slice(1).join(" ");

  return stageOrder.map((stage, idx) => {
    let status: DeploymentStage["status"] = "pending";
    if (deployment.status === "failed" && stage === active) {
      status = "failed";
    } else if (idx < activeIdx) {
      status = "done";
    } else if (idx === activeIdx) {
      status = deployment.status === "live" ? "done" : "active";
    }

    const time =
      status === "pending"
        ? undefined
        : stageTimes[stage] ?? (idx <= activeIdx ? fallbackTime : undefined);

    return {
      stage,
      label: stageLabels[stage],
      status,
      time,
    };
  });
}
