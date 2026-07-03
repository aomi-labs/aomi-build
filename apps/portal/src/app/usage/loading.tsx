import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { LoadingState } from "@/components/shared/async-states";

export default function UsageLoading() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <LoadingState title="Loading usage" description="Aggregating spend and request metrics…" />
      </div>
    </DashboardLayout>
  );
}
