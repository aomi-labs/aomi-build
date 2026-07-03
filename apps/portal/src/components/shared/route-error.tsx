"use client";

import { Button } from "@/components/ui/button";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { ErrorState } from "@/components/shared/async-states";

type RouteErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
  title?: string;
};

export function RouteError({
  error,
  reset,
  title = "Something went wrong",
}: RouteErrorProps) {
  return (
    <DashboardLayout>
      <div className="p-6">
        <ErrorState
          title={title}
          description={error.message || "An unexpected error occurred while loading this page."}
          action={<Button onClick={reset}>Try again</Button>}
        />
      </div>
    </DashboardLayout>
  );
}
