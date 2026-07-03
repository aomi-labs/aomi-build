import { SettingsLayout } from "@/components/settings/settings-layout";
import { MockActionButton } from "@/components/shared/mock-action-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { secrets } from "@/lib/domains/secrets";

export default function SecretsPage() {
  return (
    <SettingsLayout
      title="Secrets"
      description="Project-level secure values for deploy and runtime environments."
    >
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Stored secrets</CardTitle>
          <Badge variant="secondary">{secrets.length} total</Badge>
        </CardHeader>
        <CardContent className="space-y-2">
          {secrets.map((secret) => (
            <div
              key={secret.id}
              className="panel-row grid gap-2 md:grid-cols-[1fr_1fr_100px_80px]"
            >
              <p className="text-[13px] font-medium text-foreground">{secret.key}</p>
              <p className="truncate text-[13px] text-subtle">{secret.maskedValue}</p>
              <Badge variant="secondary">{secret.scope}</Badge>
              <span className="text-[11px] text-dim">{secret.updatedAt}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Add secret</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="secret-key">Key</Label>
            <Input id="secret-key" placeholder="SECRET_KEY" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="secret-value">Value</Label>
            <Input id="secret-value" placeholder="Secret value" type="password" />
          </div>
          <div className="space-y-2">
            <Label>Scope</Label>
            <Select defaultValue="production">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="production">Production</SelectItem>
                <SelectItem value="staging">Staging</SelectItem>
                <SelectItem value="preview">Preview</SelectItem>
                <SelectItem value="all">All environments</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <MockActionButton
            size="sm"
            toastMessage="Secret saved (mock) — encrypted storage lands with the secrets API."
            toastVariant="success"
          >
            Save secret
          </MockActionButton>
        </CardContent>
      </Card>
    </SettingsLayout>
  );
}
