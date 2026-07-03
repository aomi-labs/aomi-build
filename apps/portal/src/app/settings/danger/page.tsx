import { SettingsLayout } from "@/components/settings/settings-layout";
import { MockActionButton } from "@/components/shared/mock-action-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function DangerZoneSettingsPage() {
  return (
    <SettingsLayout
      title="Danger zone"
      description="Irreversible actions for your workspace and account."
    >
      <Card className="border-negative/30">
        <CardHeader>
          <CardTitle>Transfer workspace</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-[12px] text-subtle">
            Transfer ownership of this workspace to another GitHub organization member.
          </p>
          <div className="flex gap-2">
            <Input placeholder="new-owner@email.com" className="max-w-xs" />
            <MockActionButton
              size="sm"
              variant="outline"
              toastMessage="Workspace transfer requires the auth and members API."
            >
              Transfer
            </MockActionButton>
          </div>
        </CardContent>
      </Card>

      <Card className="border-negative/30">
        <CardHeader>
          <CardTitle>Delete workspace</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-[12px] text-subtle">
            Permanently delete all projects, deployments, agents, and billing data. This
            cannot be undone.
          </p>
          <div className="space-y-2">
            <Label htmlFor="confirm-delete">Type aomi-labs to confirm</Label>
            <Input id="confirm-delete" placeholder="aomi-labs" className="max-w-xs" />
          </div>
          <MockActionButton
            size="sm"
            variant="destructive"
            toastMessage="Workspace deletion is disabled in mock mode."
          >
            Delete workspace
          </MockActionButton>
        </CardContent>
      </Card>
    </SettingsLayout>
  );
}
