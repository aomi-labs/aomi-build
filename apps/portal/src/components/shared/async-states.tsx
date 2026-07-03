import type { ReactNode } from "react";
import { Icon } from "@/components/icons/icon";

type BaseStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function LoadingState({
  title = "Loading",
  description = "Fetching latest data...",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="panel p-8 text-center">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-1">
        <Icon name="loader" spin className="size-4 text-subtle" />
      </div>
      <p className="text-[13px] font-medium text-foreground">{title}</p>
      <p className="mt-1 text-[12px] text-muted-foreground">{description}</p>
    </div>
  );
}

export function EmptyState({ title, description, action }: BaseStateProps) {
  return (
    <div className="panel border-dashed p-8 text-center">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-1">
        <Icon name="inbox" className="size-4 text-muted-foreground" />
      </div>
      <p className="text-[13px] font-medium text-foreground">{title}</p>
      <p className="mt-1 text-[12px] text-muted-foreground">{description}</p>
      {action ? <div className="mt-4 flex items-center justify-center">{action}</div> : null}
    </div>
  );
}

export function ErrorState({ title, description, action }: BaseStateProps) {
  return (
    <div className="rounded-lg border border-negative/30 bg-negative/5 p-8 text-center">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-negative/30 bg-negative/10">
        <Icon name="alertTriangle" className="size-4 text-negative" />
      </div>
      <p className="text-[13px] font-medium text-foreground">{title}</p>
      <p className="mt-1 text-[12px] text-muted-foreground">{description}</p>
      {action ? <div className="mt-4 flex items-center justify-center">{action}</div> : null}
    </div>
  );
}
