"use client";

import { cn } from "@/lib/utils";

type FilterChipProps = {
  label: string;
  active?: boolean;
  onClick?: () => void;
};

export function FilterChip({ label, active, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "action-pill capitalize",
        active && "border-border-active bg-accent-selected text-foreground"
      )}
    >
      {label}
    </button>
  );
}

type FilterChipGroupProps = {
  children: React.ReactNode;
  className?: string;
};

export function FilterChipGroup({ children, className }: FilterChipGroupProps) {
  return <div className={cn("flex flex-wrap gap-1.5", className)}>{children}</div>;
}
