import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { LoadingState } from "@/components/shared/async-states";

export default function DeploymentDetailLoading() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <LoadingState
          title="Loading deployment"
          description="Fetching lifecycle, logs, and related activity…"
        />
      </div>
    </DashboardLayout>
  );
}
