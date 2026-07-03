"use client";

import { Icon } from "@/components/icons/icon";
import { cn } from "@/lib/utils";
import type { BuildStreamEvent } from "@/lib/domains/build-sessions";
import { formatStatusLabel } from "@/lib/status";

type BuildStreamTimelineProps = {
  events: BuildStreamEvent[];
  compact?: boolean;
};

const stageLabels: Record<BuildStreamEvent["stage"], string> = {
  plan: "Plan",
  generate: "Generate",
  validate: "Validate",
  ready: "Ready",
};

export function BuildStreamTimeline({ events, compact }: BuildStreamTimelineProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-surface-1",
        compact ? "p-3" : "p-4"
      )}
    >
      <p className="mb-3 text-[12px] font-medium text-subtle">Build progress</p>
      <ol className="space-y-3">
        {events.map((event) => (
          <li key={event.stage} className="flex gap-3">
            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
              {event.status === "done" ? (
                <Icon name="check" className="size-3.5 text-positive" />
              ) : event.status === "active" ? (
                <Icon name="loader" spin className="size-3.5 text-warning" />
              ) : (
                <Icon name="circle" className="size-3 text-dim" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-medium text-foreground">
                  {stageLabels[event.stage]}
                </span>
                {event.status === "active" && (
                  <span className="text-[10px] text-warning">
                    {formatStatusLabel("running")}
                  </span>
                )}
                {event.time && (
                  <span className="text-[10px] text-dim">{event.time}</span>
                )}
              </div>
              <p className="mt-0.5 text-[12px] text-subtle">{event.message}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
