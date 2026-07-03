import type { BadgeProps } from "@/components/ui/badge";

/** Canonical operator-facing status labels */
export type CanonicalStatus =
  | "queued"
  | "running"
  | "healthy"
  | "completed"
  | "pending"
  | "failed";

export function formatStatusLabel(status: string): string {
  const map: Record<string, CanonicalStatus> = {
    live: "healthy",
    building: "running",
    generating: "running",
    ready: "healthy",
    executing: "running",
    completed: "completed",
    pending: "pending",
    queued: "queued",
    failed: "failed",
    healthy: "healthy",
    running: "running",
    synced: "healthy",
    needs_attention: "failed",
    paused: "queued",
  };
  const canonical = map[status] ?? status;
  return canonical.charAt(0).toUpperCase() + canonical.slice(1);
}

export function statusBadgeVariant(status: string): BadgeProps["variant"] {
  const canonical = formatStatusLabel(status).toLowerCase();
  if (canonical === "healthy" || canonical === "completed") return "success";
  if (canonical === "failed") return "destructive";
  if (canonical === "queued" || canonical === "pending" || canonical === "running")
    return "warning";
  return "secondary";
}

export function statusDotClass(status: string): string {
  const canonical = formatStatusLabel(status).toLowerCase();
  if (canonical === "healthy" || canonical === "completed") return "bg-positive";
  if (canonical === "failed") return "bg-negative";
  return "bg-warning";
}
