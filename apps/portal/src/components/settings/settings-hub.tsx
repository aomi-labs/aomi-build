"use client";

import Link from "next/link";
import { Icon, type IconName } from "@/components/icons/icon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const hubSections: {
  title: string;
  description: string;
  href: string;
  icon: IconName;
  badge?: string;
}[] = [
  {
    title: "General",
    description: "Profile, workspace, and visibility defaults",
    href: "/settings/general",
    icon: "general",
  },
  {
    title: "Secrets",
    description: "Secure values for deploy and runtime",
    href: "/settings/secrets",
    icon: "secrets",
  },
  {
    title: "Billing",
    description: "Credits, usage spend, and invoices",
    href: "/settings/billing",
    icon: "billing",
  },
  {
    title: "Bot setup",
    description: "Telegram and deployment notifications",
    href: "/settings/bots",
    icon: "bots",
  },
  {
    title: "Wallets",
    description: "Signer and wallet connection management",
    href: "/settings/wallets",
    icon: "wallets",
    badge: "Preview",
  },
  {
    title: "Notifications",
    description: "Alert channels and thresholds",
    href: "/settings/notifications",
    icon: "notifications",
    badge: "Preview",
  },
  {
    title: "Appearance",
    description: "Theme and display preferences",
    href: "/settings/appearance",
    icon: "appearance",
  },
  {
    title: "Observability",
    description: "Metrics export, alerts, and Grafana links",
    href: "/settings/observability",
    icon: "observability",
    badge: "Preview",
  },
  {
    title: "Danger zone",
    description: "Delete workspace and revoke access",
    href: "/settings/danger",
    icon: "danger",
  },
];

export function SettingsHub() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {hubSections.map((section) => (
        <Link key={section.href} href={section.href}>
          <Card className="h-full transition-colors hover:border-border-hover hover:bg-accent-hover/30">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon name={section.icon} className="size-4 text-dim" />
                  <CardTitle className="text-[13px]">{section.title}</CardTitle>
                </div>
                {section.badge && (
                  <Badge variant="secondary" className="text-[10px]">
                    {section.badge}
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-[12px] text-dim">{section.description}</p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
