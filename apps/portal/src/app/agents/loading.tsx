import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { LoadingState } from "@/components/shared/async-states";

export default function AgentsLoading() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <LoadingState title="Loading Agents" description="Collecting deployment health and runtime control state..." />
      </div>
    </DashboardLayout>
  );
}
