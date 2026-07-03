import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/layout/page-header";
import { TransactionsList } from "@/components/transactions/transactions-list";

export default function TransactionsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Transactions"
          description="Onchain execution timeline for deployed agents"
        />
        <TransactionsList />
      </div>
    </DashboardLayout>
  );
}
