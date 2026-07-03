import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { LoadingState } from "@/components/shared/async-states";

export default function TransactionsLoading() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <LoadingState
          title="Loading Transactions"
          description="Indexing onchain activity and execution timelines..."
        />
      </div>
    </DashboardLayout>
  );
}
