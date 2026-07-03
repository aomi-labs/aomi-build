import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { LoadingState } from "@/components/shared/async-states";

export default function SettingsLoading() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <LoadingState title="Loading settings" description="Fetching account preferences…" />
      </div>
    </DashboardLayout>
  );
}
