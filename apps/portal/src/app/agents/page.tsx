import Link from "next/link";
import { AgentsList } from "@/components/agents/agents-list";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/layout/page-header";
import { Icon } from "@/components/icons/icon";
import { EmptyState, ErrorState } from "@/components/shared/async-states";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { agents } from "@/lib/domains/agents";

export default function AgentsPage() {
  const isError = false;

  if (isError) {
    return (
      <DashboardLayout>
        <div className="p-6">
          <ErrorState
            title="Unable to load agents"
            description="Agent control service is not reachable."
            action={<Button variant="outline">Retry</Button>}
          />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Agents"
          description="Manage deployed autonomous agents and operational state"
          badges={<Icon name="agents" className="size-4 text-dim" />}
        />

        <Card>
          <CardHeader>
            <CardTitle>Agent list</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {agents.length === 0 ? (
              <EmptyState
                title="No deployed agents"
                description="Ship a deployment from Build to create your first manageable agent."
                action={
                  <Button asChild size="sm">
                    <Link href="/build">Go to Build</Link>
                  </Button>
                }
              />
            ) : (
              <AgentsList agents={agents} />
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
