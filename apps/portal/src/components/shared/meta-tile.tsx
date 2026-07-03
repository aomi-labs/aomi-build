import { Icon, type IconName } from "@/components/icons/icon";
import { cn } from "@/lib/utils";

type MetaTileProps = {
  icon: IconName;
  label: string;
  value: string;
  mono?: boolean;
  className?: string;
};

/** Read-only metadata tile — not a list row. */
export function MetaTile({ icon, label, value, mono, className }: MetaTileProps) {
  return (
    <div className={cn("rounded-lg border border-border bg-surface-1 p-3", className)}>
      <div className="flex items-start gap-2.5">
        <Icon name={icon} className="mt-0.5 size-4 text-dim" />
        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-wide text-dim">{label}</p>
          <p
            className={cn(
              "mt-0.5 truncate text-[13px] text-foreground",
              mono && "font-mono"
            )}
          >
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}
