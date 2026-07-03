import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/layout/page-header";
import { RuntimeDashboard } from "@/components/observability/runtime-dashboard";

export default function ObservabilityPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Observability"
          description="Deployment health, runtime metrics, and incidents"
        />
        <RuntimeDashboard />
      </div>
    </DashboardLayout>
  );
}
