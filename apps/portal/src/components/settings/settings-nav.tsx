"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/icons/icon";
import { cn } from "@/lib/utils";

export const settingsNavItems: {
  label: string;
  href: string;
  icon: IconName;
  exact?: boolean;
}[] = [
  { label: "Overview", href: "/settings", icon: "settingsOverview", exact: true },
  { label: "General", href: "/settings/general", icon: "general" },
  { label: "Secrets", href: "/settings/secrets", icon: "secrets" },
  { label: "Billing", href: "/settings/billing", icon: "billing" },
  { label: "Bot setup", href: "/settings/bots", icon: "bots" },
  { label: "Wallets", href: "/settings/wallets", icon: "wallets" },
  { label: "Notifications", href: "/settings/notifications", icon: "notifications" },
  { label: "Appearance", href: "/settings/appearance", icon: "appearance" },
  { label: "Observability", href: "/settings/observability", icon: "observability" },
  { label: "Danger zone", href: "/settings/danger", icon: "danger" },
];

export function SettingsNav() {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav className="w-full shrink-0 lg:w-[200px]">
      <p className="mb-2 hidden px-2 text-[11px] font-medium uppercase tracking-wide text-dim lg:block">
        Account
      </p>
      <div className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {settingsNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "interactive-item shrink-0 whitespace-nowrap lg:w-full",
              isActive(item.href, item.exact) && "bg-accent-selected text-foreground"
            )}
          >
            <Icon name={item.icon} className="size-4 shrink-0" />
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
