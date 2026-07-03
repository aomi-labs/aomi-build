import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageHeaderProps = {
  title: string;
  description?: string;
  breadcrumb?: BreadcrumbItem[];
  badges?: ReactNode;
  actions?: ReactNode;
  className?: string;
};

export function PageHeader({
  title,
  description,
  breadcrumb,
  badges,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="min-w-0 space-y-1">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-dim"
          >
            {breadcrumb.map((item, index) => (
              <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
                {index > 0 && <span aria-hidden>/</span>}
                {item.href ? (
                  <Link href={item.href} className="hover:text-subtle">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-subtle">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-base font-medium text-foreground">{title}</h1>
        {badges ? <div className="flex flex-wrap items-center gap-2 pt-1">{badges}</div> : null}
        {description && (
          <p className={cn("text-[12px] text-dim", badges && "pt-0.5")}>{description}</p>
        )}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}
