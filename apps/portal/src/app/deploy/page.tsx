import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/layout/page-header";
import { CreateDeploymentDialog } from "@/components/deploy/create-deployment-dialog";
import { DeploymentsList } from "@/components/deploy/deployments-list";

export default function DeploymentsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Deployments"
          description="Monitor status, logs, and rollbacks"
          actions={<CreateDeploymentDialog />}
        />
        <DeploymentsList />
      </div>
    </DashboardLayout>
  );
}
