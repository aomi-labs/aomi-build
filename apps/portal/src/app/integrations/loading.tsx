import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { LoadingState } from "@/components/shared/async-states";

export default function IntegrationsLoading() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <LoadingState title="Loading integrations" description="Fetching connected providers…" />
      </div>
    </DashboardLayout>
  );
}
