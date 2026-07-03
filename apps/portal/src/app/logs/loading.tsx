import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { LoadingState } from "@/components/shared/async-states";

export default function LogsLoading() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <LoadingState title="Loading logs" description="Connecting to log stream…" />
      </div>
    </DashboardLayout>
  );
}
