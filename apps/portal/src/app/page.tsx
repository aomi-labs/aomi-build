import Link from "next/link";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/layout/page-header";
import { formatStatusLabel, statusBadgeVariant } from "@/lib/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreateDeploymentDialog } from "@/components/deploy/create-deployment-dialog";
import { StatCard } from "@/components/shared/stat-card";
import { deployments } from "@/lib/domains/deployments";
import { projects } from "@/lib/domains/projects";
import { transactions } from "@/lib/domains/transactions";

function compactHash(hash: string) {
  return `${hash.slice(0, 8)}...${hash.slice(-6)}`;
}

export default function Home() {
  const activeDeployments = deployments.filter(
    (deployment) => deployment.status === "live" || deployment.status === "building"
  ).length;
  const failedDeployments = deployments.filter(
    (deployment) => deployment.status === "failed"
  ).length;
  const recentDeployments = deployments.slice(0, 5);
  const recentTransactions = transactions.slice(0, 4);
  const pendingTxs = transactions.filter(
    (tx) => tx.status === "pending" || tx.status === "executing"
  ).length;

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <PageHeader
          title="Dashboard"
          description="Build, deploy, and monitor your autonomous agents"
          actions={
            <>
              <Button asChild size="sm">
                <Link href="/build">Build agent</Link>
              </Button>
              <CreateDeploymentDialog triggerVariant="outline" />
              <Button asChild size="sm" variant="outline">
                <Link href="/transactions">Transactions</Link>
              </Button>
            </>
          }
        />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
          <StatCard label="Deployments" value={deployments.length} />
          <StatCard label="Active" value={activeDeployments} />
          <StatCard label="Failed" value={failedDeployments} />
          <StatCard label="Pending txs" value={pendingTxs} />
          <StatCard label="Projects" value={projects.length} />
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle>Recent Deployments</CardTitle>
              <Button asChild size="sm" variant="outline">
                <Link href="/deploy">View all</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {recentDeployments.map((deployment) => (
                <Link
                  key={deployment.id}
                  href={`/deploy/${deployment.id}`}
                  className="panel-row flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <p className="text-[13px] font-medium text-foreground">{deployment.project}</p>
                    <p className="text-[11px] text-dim">{deployment.id}</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Badge variant={statusBadgeVariant(deployment.status)}>
                      {formatStatusLabel(deployment.status)}
                    </Badge>
                    <span className="text-[11px] text-dim">{deployment.createdAt}</span>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle>Recent Transactions</CardTitle>
              <Button asChild size="sm" variant="outline">
                <Link href="/transactions">View all</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {recentTransactions.map((tx) => (
                <Link
                  key={tx.id}
                  href={`/transactions/${tx.id}`}
                  className="panel-row flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13px] text-foreground">{tx.summary}</p>
                    <p className="text-[11px] text-dim">
                      {compactHash(tx.hash)} · {tx.agent}
                    </p>
                  </div>
                  <Badge variant={statusBadgeVariant(tx.status)}>
                    {formatStatusLabel(tx.status)}
                  </Badge>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1fr_200px]">
          <Card>
            <CardHeader>
              <CardTitle>Workspace</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="text-[13px] text-foreground">Gordian Etim</p>
              <p className="text-[12px] text-dim">aomi-labs · Free plan</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Credits</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-2xl font-semibold text-foreground">$0.00</p>
              <Button asChild size="sm" variant="link" className="mt-1 h-auto p-0 text-[12px]">
                <Link href="/settings/billing">Billing</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
