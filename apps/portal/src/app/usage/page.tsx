import Link from "next/link";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/layout/page-header";
import { UsageDashboard } from "@/components/usage/usage-dashboard";
import { Button } from "@/components/ui/button";

export default function UsagePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Usage"
          description="Track model spend, request volume, and top projects"
          actions={
            <Button asChild size="sm" variant="outline">
              <Link href="/settings/billing">Billing & credits</Link>
            </Button>
          }
        />
        <UsageDashboard />
      </div>
    </DashboardLayout>
  );
}
