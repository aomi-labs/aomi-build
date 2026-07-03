import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { AgentDetailView } from "@/components/agents/agent-detail-view";
import { getAgentById, agentVersions } from "@/lib/domains/agents";
import { getDeploymentsByProjectName } from "@/lib/domains/deployments";
import { getTransactionsByDeploymentId } from "@/lib/domains/transactions";
import { notFound } from "next/navigation";

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const agent = getAgentById(id);

  if (!agent) {
    notFound();
  }

  const versions = agentVersions[id] ?? [];
  const relatedTxs = getTransactionsByDeploymentId(agent.deploymentId);
  const projectDeployments = getDeploymentsByProjectName(agent.projectName);

  return (
    <DashboardLayout>
      <div className="p-6">
        <AgentDetailView
          agent={agent}
          versions={versions}
          relatedTxs={relatedTxs}
          projectDeployments={projectDeployments}
        />
      </div>
    </DashboardLayout>
  );
}
