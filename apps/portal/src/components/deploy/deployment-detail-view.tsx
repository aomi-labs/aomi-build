"use client";

import Link from "next/link";
import { useState } from "react";
import { DeploymentLogViewer } from "@/components/deploy/deployment-log-viewer";
import { DeploymentTimeline } from "@/components/deploy/deployment-timeline";
import { RollbackConfirmDialog } from "@/components/deploy/rollback-confirm-dialog";
import { PageHeader } from "@/components/layout/page-header";
import { useToast } from "@/components/providers/toast-provider";
import { CopyButton } from "@/components/shared/copy-button";
import { MetaTile } from "@/components/shared/meta-tile";
import { formatStatusLabel, statusBadgeVariant } from "@/lib/status";
import type { Agent } from "@/lib/domains/agents";
import type { Deployment, DeploymentStage } from "@/lib/domains/deployments";
import type { AgentTransaction } from "@/lib/domains/transactions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/icons/icon";

type DeploymentDetailViewProps = {
  deployment: Deployment;
  stages: DeploymentStage[];
  relatedTxs: AgentTransaction[];
  linkedAgent: Agent | undefined;
  projectId: string | undefined;
};

function compactHash(hash: string) {
  return `${hash.slice(0, 8)}...${hash.slice(-6)}`;
}

export function DeploymentDetailView({
  deployment,
  stages,
  relatedTxs,
  linkedAgent,
  projectId,
}: DeploymentDetailViewProps) {
  const { toast } = useToast();
  const [isRedeploying, setIsRedeploying] = useState(false);

  const handleRedeploy = () => {
    setIsRedeploying(true);
    window.setTimeout(() => {
      setIsRedeploying(false);
      toast(`Redeploy started for ${deployment.project}`, "success");
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={[
          { label: "Deployments", href: "/deploy" },
          { label: deployment.project },
        ]}
        title={deployment.project}
        description={deployment.id}
        badges={
          <>
            <Badge variant={statusBadgeVariant(deployment.status)}>
              {formatStatusLabel(deployment.status)}
            </Badge>
            <Badge variant="secondary">{deployment.environment}</Badge>
          </>
        }
        actions={
          <>
            <Button size="sm" variant="outline" onClick={handleRedeploy} disabled={isRedeploying}>
              <Icon name="refresh" spin={isRedeploying} />
              {isRedeploying ? "Redeploying…" : "Redeploy"}
            </Button>
            {(deployment.status === "live" || deployment.status === "failed") && (
              <RollbackConfirmDialog
                deploymentProject={deployment.project}
                deploymentId={deployment.id}
              />
            )}
          </>
        }
      />

      {deployment.status === "failed" && (
        <Card className="border-negative/30 bg-negative/5">
          <CardContent className="py-4">
            <p className="text-[13px] font-medium text-foreground">Deployment failed during build</p>
            <p className="mt-1 text-[12px] text-subtle">
              Check build logs below. Add missing variables under{" "}
              <Link href="/settings/secrets" className="text-link underline underline-offset-2">
                Settings → Secrets
              </Link>
              .
            </p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Lifecycle</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="hidden lg:block">
            <DeploymentTimeline stages={stages} variant="horizontal" />
          </div>
          <div className="lg:hidden">
            <DeploymentTimeline stages={stages} variant="vertical" />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MetaTile icon="gitBranch" label="Branch" value={deployment.branch} />
        <MetaTile icon="gitCommit" label="Commit" value={deployment.commit} mono />
        <MetaTile icon="user" label="Actor" value={deployment.actor} />
        <MetaTile icon="clock" label="Duration" value={deployment.duration} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Deployment details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          <DetailRow label="Live URL" value={deployment.url} href={deployment.url} external />
          <DetailRow label="Created" value={deployment.createdAt} />
          <DetailRow label="Environment" value={deployment.environment} />
          <DetailRow
            label="Project"
            value={deployment.project}
            href={projectId ? `/projects/${projectId}` : undefined}
          />
        </CardContent>
      </Card>

      {linkedAgent && (
        <Card>
          <CardHeader className="flex-row items-center gap-2 space-y-0">
            <Icon name="agents" className="size-4 text-dim" />
            <CardTitle className="flex-1">Linked agent</CardTitle>
            <Button asChild size="sm" variant="outline">
              <Link href={`/agents/${linkedAgent.id}`}>
                <Icon name="agents" />
                Manage agent
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <p className="text-[13px] font-medium text-foreground">{linkedAgent.name}</p>
            <p className="mt-1 text-[11px] text-dim">
              {linkedAgent.version} · health {linkedAgent.health}
            </p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Related transactions</CardTitle>
          <Button asChild size="sm" variant="outline">
            <Link href="/transactions">View all</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-2">
          {relatedTxs.length === 0 ? (
            <p className="text-[12px] text-dim">No onchain activity for this deployment yet.</p>
          ) : (
            relatedTxs.map((tx) => (
              <div
                key={tx.id}
                className="panel-row flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
              >
                <Link href={`/transactions/${tx.id}`} className="min-w-0 flex-1">
                  <p className="text-[13px] text-foreground">{tx.summary}</p>
                  <p className="font-mono text-[11px] text-dim">
                    {compactHash(tx.hash)} · {tx.gasCostUsd} gas
                  </p>
                </Link>
                <div className="flex items-center gap-2">
                  <Badge variant={statusBadgeVariant(tx.status)}>
                    {formatStatusLabel(tx.status)}
                  </Badge>
                  <CopyButton value={tx.hash} label="Copy hash" size="icon" />
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Build logs</CardTitle>
        </CardHeader>
        <CardContent>
          <DeploymentLogViewer logs={deployment.logs} deploymentId={deployment.id} />
        </CardContent>
      </Card>
    </div>
  );
}

function DetailRow({
  label,
  value,
  href,
  external,
}: {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-medium uppercase tracking-wide text-dim">{label}</p>
      {href ? (
        <Link
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className="inline-flex items-center gap-1 text-[13px] text-link underline underline-offset-2"
        >
          {value}
          {external && <Icon name="externalLink" className="size-3.5" />}
        </Link>
      ) : (
        <p className="text-[13px] text-foreground">{value}</p>
      )}
    </div>
  );
}
