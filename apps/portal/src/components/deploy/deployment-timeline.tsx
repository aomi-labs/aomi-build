import { Icon } from "@/components/icons/icon";
import { cn } from "@/lib/utils";
import type { DeploymentStage } from "@/lib/domains/deployments";

type DeploymentTimelineProps = {
  stages: DeploymentStage[];
  variant?: "vertical" | "horizontal";
};

export function DeploymentTimeline({ stages, variant = "vertical" }: DeploymentTimelineProps) {
  if (variant === "horizontal") {
    return (
      <ol className="flex items-start">
        {stages.map((stage, idx) => (
          <li key={stage.stage} className={cn("flex flex-col", idx > 0 && "flex-1")}>
            <div className="flex items-center">
              {idx > 0 && (
                <div
                  className={cn(
                    "h-px flex-1",
                    stage.status === "done" ||
                      stage.status === "active" ||
                      stage.status === "failed"
                      ? "bg-positive/50"
                      : "bg-border"
                  )}
                />
              )}
              <StageNode status={stage.status} />
            </div>
            <div className={cn("mt-2 flex flex-col gap-0.5", idx > 0 ? "items-end text-right" : "items-start")}>
              <span
                className={cn(
                  "text-[11px] font-medium leading-none",
                  stage.status === "pending" ? "text-dim" : "text-foreground"
                )}
              >
                {stage.label}
              </span>
              <span className="text-[10px] tabular-nums leading-none text-dim">
                {stage.time ?? "—"}
              </span>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol>
      {stages.map((stage, idx) => (
        <li key={stage.stage} className="relative flex gap-3 pb-4 last:pb-0">
          {idx < stages.length - 1 && (
            <span
              aria-hidden
              className={cn(
                "absolute left-[9px] top-5 h-full w-px",
                stage.status === "done" ? "bg-positive/50" : "bg-border"
              )}
            />
          )}
          <StageNode status={stage.status} />
          <div className="flex min-w-0 flex-1 items-baseline justify-between gap-2 pt-0.5">
            <span
              className={cn(
                "text-[12px] font-medium leading-none",
                stage.status === "pending" ? "text-dim" : "text-foreground"
              )}
            >
              {stage.label}
            </span>
            <span className="text-[10px] tabular-nums leading-none text-dim">
              {stage.time ?? ""}
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}

function StageNode({ status }: { status: DeploymentStage["status"] }) {
  if (status === "done") {
    return (
      <span className="flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full bg-positive/15 ring-1 ring-inset ring-positive/40">
        <Icon name="check" className="size-2.5 text-positive" />
      </span>
    );
  }
  if (status === "active") {
    return (
      <span className="relative flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full bg-warning/15 ring-1 ring-inset ring-warning/40">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-warning/20" />
        <Icon name="loader" spin className="size-2.5 text-warning" />
      </span>
    );
  }
  if (status === "failed") {
    return (
      <span className="flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full bg-negative/15 ring-1 ring-inset ring-negative/40">
        <Icon name="close" className="size-2.5 text-negative" />
      </span>
    );
  }
  return (
    <span className="flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full ring-1 ring-inset ring-border">
      <span className="h-1.5 w-1.5 rounded-full bg-border" />
    </span>
  );
}
