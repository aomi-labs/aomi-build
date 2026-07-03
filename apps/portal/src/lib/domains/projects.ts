export type Project = {
  id: string;
  name: string;
  repo: string;
  branch: string;
  lastSync: string;
  status: "synced" | "needs_attention";
  deployments: number;
};

export const projects: Project[] = [
  {
    id: "proj_web",
    name: "aomi-web",
    repo: "aomi-labs/aomi-web",
    branch: "main",
    lastSync: "2m ago",
    status: "synced",
    deployments: 38,
  },
  {
    id: "proj_docs",
    name: "aomi-docs",
    repo: "aomi-labs/aomi-docs",
    branch: "main",
    lastSync: "4m ago",
    status: "synced",
    deployments: 12,
  },
  {
    id: "proj_console",
    name: "aomi-console",
    repo: "aomi-labs/aomi-console",
    branch: "release/1.7",
    lastSync: "1h ago",
    status: "needs_attention",
    deployments: 24,
  },
];

export function getProjectById(id: string) {
  return projects.find((project) => project.id === id);
}
