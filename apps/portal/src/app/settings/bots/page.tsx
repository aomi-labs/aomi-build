import { SettingsLayout } from "@/components/settings/settings-layout";
import { MockActionButton } from "@/components/shared/mock-action-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function BotSetupPage() {
  return (
    <SettingsLayout
      title="Bot setup"
      description="Telegram notifications for deployments and build events."
    >
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Telegram Bot</CardTitle>
          <Badge variant="warning">Not configured</Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bot-token">Bot token</Label>
            <Input id="bot-token" placeholder="123456789:AA..." />
          </div>

          <div className="space-y-2">
            <Label htmlFor="chat-id">Chat ID</Label>
            <Input id="chat-id" placeholder="-1001234567890" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="webhook">Webhook URL</Label>
            <Input id="webhook" placeholder="https://build.aomi.dev/api/bot/webhook" />
          </div>

          <div className="flex flex-wrap gap-2">
            <MockActionButton
              size="sm"
              toastMessage="Configuration saved (mock) — bot delivery lands with the notifications API."
              toastVariant="success"
            >
              Save configuration
            </MockActionButton>
            <MockActionButton
              size="sm"
              variant="outline"
              toastMessage="Test message queued (mock) — delivery lands with the notifications API."
            >
              Test connection
            </MockActionButton>
          </div>
        </CardContent>
      </Card>
    </SettingsLayout>
  );
}
