"use client";

import Link from "next/link";
import { Icon } from "@/components/icons/icon";
import { formatStatusLabel, statusBadgeVariant } from "@/lib/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Agent } from "@/lib/domains/agents";

type AgentsListProps = {
  agents: Agent[];
};

export function AgentsList({ agents }: AgentsListProps) {
  return (
    <div className="space-y-2">
      {agents.map((agent) => (
        <div
          key={agent.id}
          className="panel-row flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex min-w-0 items-start gap-2.5">
            <Icon name="agents" className="mt-0.5 size-4 shrink-0 text-dim" />
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-foreground">{agent.name}</p>
              <p className="text-[11px] text-dim">
                {agent.environment} · health {agent.health} ·{" "}
                <Link
                  href={`/deploy/${agent.deploymentId}`}
                  className="text-link hover:underline"
                >
                  {agent.deploymentId.slice(0, 16)}…
                </Link>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={statusBadgeVariant(agent.status)}>
              {formatStatusLabel(agent.status)}
            </Badge>
            <Button asChild size="sm" variant="outline">
              <Link href={`/agents/${agent.id}`}>Manage</Link>
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
