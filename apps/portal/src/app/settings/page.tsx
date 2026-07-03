import Link from "next/link";
import { SettingsLayout } from "@/components/settings/settings-layout";
import { SettingsHub } from "@/components/settings/settings-hub";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <SettingsLayout
      title="Settings"
      showSectionCrumb={false}
      description="Manage account, billing, secrets, and workspace preferences."
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-[13px]">Integrations & API keys</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-subtle">
            GitHub, provider API keys (BYOK), Slack, and Grafana are managed on the
            Integrations page — not here.
          </p>
          <Button asChild size="sm" variant="outline" className="shrink-0">
            <Link href="/integrations">Open integrations</Link>
          </Button>
        </CardContent>
      </Card>

      <SettingsHub />
    </SettingsLayout>
  );
}
