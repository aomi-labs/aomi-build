import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { DeploymentDetailView } from "@/components/deploy/deployment-detail-view";
import { Button } from "@/components/ui/button";
import { getAgentByDeploymentId } from "@/lib/domains/agents";
import { getDeploymentById, getDeploymentStages } from "@/lib/domains/deployments";
import { projects } from "@/lib/domains/projects";
import { getTransactionsByDeploymentId } from "@/lib/domains/transactions";
import Link from "next/link";

export default async function DeploymentDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deployment = getDeploymentById(id);

  if (!deployment) {
    return (
      <DashboardLayout>
        <div className="space-y-4 p-6">
          <h1 className="text-sm text-foreground">Deployment not found</h1>
          <p className="text-xs text-dim">{`No deployment with id ${id}`}</p>
          <Button asChild variant="outline" size="sm">
            <Link href="/deploy">Back to Deployments</Link>
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  const stages = getDeploymentStages(deployment);
  const relatedTxs = getTransactionsByDeploymentId(id);
  const linkedAgent = getAgentByDeploymentId(id);
  const project = projects.find((p) => p.name === deployment.project);

  return (
    <DashboardLayout>
      <div className="p-6">
        <DeploymentDetailView
          deployment={deployment}
          stages={stages}
          relatedTxs={relatedTxs}
          linkedAgent={linkedAgent}
          projectId={project?.id}
        />
      </div>
    </DashboardLayout>
  );
}
