import Link from "next/link";
import { notFound } from "next/navigation";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { CreateDeploymentDialog } from "@/components/deploy/create-deployment-dialog";
import { PageHeader } from "@/components/layout/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { formatStatusLabel, statusBadgeVariant } from "@/lib/status";
import { getAgentByDeploymentId } from "@/lib/domains/agents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDeploymentsByProjectName } from "@/lib/domains/deployments";
import { getProjectById } from "@/lib/domains/projects";
import { getTransactionsByDeploymentId } from "@/lib/domains/transactions";
import { Icon } from "@/components/icons/icon";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  const projectDeployments = getDeploymentsByProjectName(project.name);
  const latestDeployment = projectDeployments[0];
  const linkedAgent = latestDeployment
    ? getAgentByDeploymentId(latestDeployment.id)
    : undefined;
  const recentTxs = latestDeployment
    ? getTransactionsByDeploymentId(latestDeployment.id).slice(0, 3)
    : [];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <PageHeader
          title={project.name}
          description={project.repo}
          breadcrumb={[{ label: "Projects", href: "/projects" }, { label: project.name }]}
          badges={
            <>
              <Badge variant={statusBadgeVariant(project.status)}>
                {formatStatusLabel(project.status)}
              </Badge>
              <span className="text-[11px] text-dim">
                {project.branch} · synced {project.lastSync}
              </span>
            </>
          }
          actions={
            <CreateDeploymentDialog
              defaultProject={project.name}
              defaultBranch={project.branch}
            />
          }
        />

        <div className="grid gap-3 md:grid-cols-3">
          <StatCard
            label="Deployments"
            value={project.deployments}
            hint="total deployments"
          />
          <Card>
            <CardHeader>
              <CardTitle>Latest deploy</CardTitle>
            </CardHeader>
            <CardContent>
              {latestDeployment ? (
                <>
                  <Link
                    href={`/deploy/${latestDeployment.id}`}
                    className="text-[13px] text-link hover:underline"
                  >
                    {latestDeployment.id}
                  </Link>
                  <div className="mt-1">
                    <Badge variant={statusBadgeVariant(latestDeployment.status)}>
                      {formatStatusLabel(latestDeployment.status)}
                    </Badge>
                  </div>
                </>
              ) : (
                <p className="text-[12px] text-dim">No deployments yet</p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Health</CardTitle>
            </CardHeader>
            <CardContent>
              {linkedAgent ? (
                <>
                  <p className="text-[13px] text-foreground">{linkedAgent.health}</p>
                  <Button asChild size="sm" variant="link" className="mt-1 h-auto p-0 text-[12px]">
                    <Link href={`/agents/${linkedAgent.id}`}>
                      <Icon name="agents" className="mr-1 inline size-3" />
                      {linkedAgent.name}
                    </Link>
                  </Button>
                </>
              ) : (
                <p className="text-[12px] text-dim">No agent linked</p>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Deployment history</CardTitle>
            <Button asChild size="sm" variant="outline">
              <Link href="/deploy">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {projectDeployments.length === 0 ? (
              <p className="text-[12px] text-dim">No deployments for this project.</p>
            ) : (
              projectDeployments.map((d) => (
                <Link
                  key={d.id}
                  href={`/deploy/${d.id}`}
                  className="panel-row flex items-center justify-between"
                >
                  <div>
                    <p className="text-[13px] text-foreground">{d.id}</p>
                    <p className="text-[11px] text-dim">
                      {d.branch} · {d.createdAt}
                    </p>
                  </div>
                  <Badge variant={statusBadgeVariant(d.status)}>
                    {formatStatusLabel(d.status)}
                  </Badge>
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        {recentTxs.length > 0 && (
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle>Recent onchain activity</CardTitle>
              <Button asChild size="sm" variant="outline">
                <Link href="/transactions">Transactions</Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-2">
              {recentTxs.map((tx) => (
                <Link
                  key={tx.id}
                  href={`/transactions/${tx.id}`}
                  className="panel-row flex items-center justify-between"
                >
                  <p className="text-[13px] text-foreground">{tx.summary}</p>
                  <Badge variant={statusBadgeVariant(tx.status)}>
                    {formatStatusLabel(tx.status)}
                  </Badge>
                </Link>
              ))}
            </CardContent>
          </Card>
        )}

        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href="/logs">
              <Icon name="scrollText" className="mr-1.5 size-3.5" />
              View logs
            </Link>
          </Button>
          {latestDeployment && (
            <Button asChild variant="outline" size="sm">
              <Link href={`/deploy/${latestDeployment.id}`}>
                <Icon name="rocket" className="mr-1.5 size-3.5" />
                Latest deployment
              </Link>
            </Button>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
