import Link from "next/link";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { SettingsNav } from "@/components/settings/settings-nav";
import { cn } from "@/lib/utils";

type SettingsLayoutProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  /** When false, breadcrumb shows only "Settings" (hub overview). */
  showSectionCrumb?: boolean;
};

export function SettingsLayout({
  title,
  description,
  children,
  className,
  showSectionCrumb = true,
}: SettingsLayoutProps) {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 p-6 lg:flex-row lg:gap-8">
        <SettingsNav />
        <div className={cn("min-w-0 flex-1 space-y-6", className)}>
          <div className="space-y-1">
            <div className="mb-1 flex items-center gap-1.5 text-[11px] text-dim">
              <Link href="/settings" className="hover:text-subtle">
                Settings
              </Link>
              {showSectionCrumb && (
                <>
                  <span>/</span>
                  <span className="text-subtle">{title}</span>
                </>
              )}
            </div>
            <h1 className="text-base font-medium text-foreground">{title}</h1>
            {description && (
              <p className="text-[12px] text-dim">{description}</p>
            )}
          </div>
          {children}
        </div>
      </div>
    </DashboardLayout>
  );
}
