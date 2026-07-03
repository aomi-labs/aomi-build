"use client";

import Link from "next/link";
import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { useToast } from "@/components/providers/toast-provider";
import { formatStatusLabel, statusBadgeVariant } from "@/lib/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Agent, AgentStatus, AgentVersion } from "@/lib/domains/agents";
import type { Deployment } from "@/lib/domains/deployments";
import type { AgentTransaction } from "@/lib/domains/transactions";
import { Icon } from "@/components/icons/icon";

type AgentDetailViewProps = {
  agent: Agent;
  versions: AgentVersion[];
  relatedTxs: AgentTransaction[];
  projectDeployments: Deployment[];
};

export function AgentDetailView({
  agent: initialAgent,
  versions,
  relatedTxs,
  projectDeployments,
}: AgentDetailViewProps) {
  const { toast } = useToast();
  const [agent, setAgent] = useState(initialAgent);
  const [isRedeploying, setIsRedeploying] = useState(false);

  const handlePauseResume = () => {
    const nextStatus: AgentStatus = agent.status === "paused" ? "running" : "paused";
    setAgent((prev) => ({ ...prev, status: nextStatus }));
    toast(
      nextStatus === "paused"
        ? `${agent.name} paused`
        : `${agent.name} resumed`,
      "success"
    );
  };

  const handleRedeploy = () => {
    setIsRedeploying(true);
    window.setTimeout(() => {
      setIsRedeploying(false);
      setAgent((prev) => ({
        ...prev,
        status: "running",
        lastSeen: "just now",
        version: prev.version.replace(/\d+$/, (n) => String(Number(n) + 1)),
      }));
      toast(`${agent.name} redeployed`, "success");
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={[
          { label: "Agents", href: "/agents" },
          { label: agent.name },
        ]}
        title={agent.name}
        description={`${agent.environment} · ${agent.version} · last seen ${agent.lastSeen}`}
        badges={
          <>
            <Icon name="agents" className="size-4 text-dim" />
            <Badge variant={statusBadgeVariant(agent.status)}>
              {formatStatusLabel(agent.status)}
            </Badge>
          </>
        }
        actions={
          <>
            <Button size="sm" variant="outline" onClick={handlePauseResume}>
              {agent.status === "paused" ? <Icon name="play" /> : <Icon name="pause" />}
              {agent.status === "paused" ? "Resume" : "Pause"}
            </Button>
            <Button size="sm" variant="outline" onClick={handleRedeploy} disabled={isRedeploying}>
              <Icon name="refresh" spin={isRedeploying} />
              {isRedeploying ? "Redeploying…" : "Redeploy"}
            </Button>
            <Button asChild size="sm">
              <Link href={`/deploy/${agent.deploymentId}`}>
                <Icon name="rocket" />
                Deployment
              </Link>
            </Button>
          </>
        }
      />

      <p className="text-[13px] text-subtle">{agent.description}</p>

      <div className="grid gap-3 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Deployment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-[13px]">
            <p>
              <span className="text-dim">Active:</span>{" "}
              <Link
                href={`/deploy/${agent.deploymentId}`}
                className="text-link underline underline-offset-2"
              >
                {agent.deploymentId}
              </Link>
            </p>
            <p>
              <span className="text-dim">Project:</span>{" "}
              <Link
                href={`/projects/${agent.projectId}`}
                className="text-link underline underline-offset-2"
              >
                {agent.projectName}
              </Link>
            </p>
            <p>
              <span className="text-dim">Health:</span>{" "}
              <span className="text-foreground">{agent.health}</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Operate</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            <Button asChild variant="ghost" size="sm" className="w-full justify-start">
              <Link href="/transactions">
                <Icon name="wallet" />
                Transactions ({relatedTxs.length})
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm" className="w-full justify-start">
              <Link href="/logs">
                <Icon name="scrollText" />
                Logs
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm" className="w-full justify-start">
              <Link href="/observability">
                <Icon name="observability" />
                Observability
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Version history</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {versions.map((v) => (
              <div key={v.version} className="panel-row flex items-center justify-between">
                <span className="text-[13px] text-foreground">{v.version}</span>
                <div className="flex items-center gap-2">
                  <Badge variant={statusBadgeVariant(v.status)}>
                    {formatStatusLabel(v.status)}
                  </Badge>
                  <span className="text-[11px] text-dim">{v.deployedAt}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Related transactions</CardTitle>
          <Button asChild size="sm" variant="outline">
            <Link href="/transactions">View all</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-2">
          {relatedTxs.length === 0 ? (
            <p className="text-[12px] text-dim">No onchain activity for this agent yet.</p>
          ) : (
            relatedTxs.map((tx) => (
              <Link
                key={tx.id}
                href={`/transactions/${tx.id}`}
                className="panel-row flex items-center justify-between"
              >
                <div>
                  <p className="text-[13px] text-foreground">{tx.summary}</p>
                  <p className="text-[11px] text-dim">{tx.timestamp}</p>
                </div>
                <Badge variant={statusBadgeVariant(tx.status)}>
                  {formatStatusLabel(tx.status)}
                </Badge>
              </Link>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Project deployments</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {projectDeployments.map((d) => (
            <Link
              key={d.id}
              href={`/deploy/${d.id}`}
              className="panel-row flex items-center justify-between"
            >
              <span className="text-[13px] text-foreground">{d.id}</span>
              <Badge variant={statusBadgeVariant(d.status)}>
                {formatStatusLabel(d.status)}
              </Badge>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
