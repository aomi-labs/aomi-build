import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/layout/page-header";
import { LogExplorer } from "@/components/logs/log-explorer";
import { Card, CardContent } from "@/components/ui/card";

export default async function LogsPage({
  searchParams,
}: {
  searchParams: Promise<{ deployment?: string }>;
}) {
  const { deployment } = await searchParams;

  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Logs"
          description="Search and stream logs across projects and deployments"
        />
        <Card>
          <CardContent className="pt-6">
            <LogExplorer initialDeployment={deployment} />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
