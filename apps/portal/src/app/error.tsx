"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/shared/async-states";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-background p-6 text-foreground">
      <ErrorState
        title="Something went wrong"
        description={error.message || "An unexpected error occurred while rendering this page."}
        action={<Button onClick={reset}>Try Again</Button>}
      />
    </div>
  );
}
