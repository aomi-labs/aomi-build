import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { LoadingState } from "@/components/shared/async-states";

export default function ProjectsLoading() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <LoadingState title="Loading Projects" description="Fetching repository sync and project runtime data..." />
      </div>
    </DashboardLayout>
  );
}
