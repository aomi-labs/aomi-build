import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { LoadingState } from "@/components/shared/async-states";

export default function ObservabilityLoading() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <LoadingState title="Loading observability" description="Fetching runtime metrics…" />
      </div>
    </DashboardLayout>
  );
}
