import Link from "next/link";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { EmptyState } from "@/components/shared/async-states";
import { TransactionDetailView } from "@/components/transactions/transaction-detail-view";
import { Button } from "@/components/ui/button";
import { getTransactionById } from "@/lib/domains/transactions";

export default async function TransactionDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tx = getTransactionById(id);

  if (!tx) {
    return (
      <DashboardLayout>
        <div className="p-6">
          <EmptyState
            title="Transaction not found"
            description={`No transaction with id ${id} exists in this workspace.`}
            action={
              <Button asChild size="sm" variant="outline">
                <Link href="/transactions">Back to Transactions</Link>
              </Button>
            }
          />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-6">
        <TransactionDetailView tx={tx} />
      </div>
    </DashboardLayout>
  );
}
