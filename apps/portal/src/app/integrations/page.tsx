import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/layout/page-header";
import { MockActionButton } from "@/components/shared/mock-action-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { byokKeys, integrations } from "@/lib/domains/integrations";
import { Icon } from "@/components/icons/icon";

export default function IntegrationsPage() {
  const otherIntegrations = integrations.filter((i) => i.name !== "GitHub");

  return (
    <DashboardLayout>
      <div className="space-y-8 p-6">
        <PageHeader
          title="Integrations"
          description="Connect development tools, provider API keys, and workflows for deploys and automation."
        />

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div className="flex items-center gap-2">
              <Icon name="github" className="size-4 text-dim" />
              <CardTitle>GitHub</CardTitle>
            </div>
            <Badge variant="success">Connected</Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="panel-row flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[13px] font-medium text-foreground">aomi-labs</p>
                <p className="text-[11px] text-dim">
                  3 repositories · deploy sync enabled · read/write for CI
                </p>
              </div>
              <div className="flex gap-2">
                <MockActionButton
                  size="sm"
                  variant="outline"
                  toastMessage="Repo management opens with the GitHub OAuth integration."
                >
                  Manage repos
                </MockActionButton>
                <MockActionButton
                  size="sm"
                  variant="ghost"
                  toastMessage="Disconnecting GitHub will be available with the OAuth integration."
                >
                  Disconnect
                </MockActionButton>
              </div>
            </div>
            <p className="text-[11px] text-dim">
              Canonical surface for GitHub — connect repos, sync branches, and manage deploy
              permissions here.
            </p>
          </CardContent>
        </Card>

        <div>
          <h2 className="mb-3 text-[13px] font-medium text-foreground">More integrations</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {otherIntegrations.map((integration) => {
              const installed = integration.status === "Installed";

              return (
                <Card key={integration.name} className="min-h-[180px]">
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-[13px]">{integration.name}</CardTitle>
                      <Badge variant={installed ? "default" : "secondary"}>
                        {integration.status}
                      </Badge>
                    </div>
                    <p className="text-[12px] leading-relaxed text-subtle">
                      {integration.description}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <MockActionButton
                      size="sm"
                      variant={installed ? "default" : "outline"}
                      className="w-full"
                      toastMessage={`${integration.name} install flow is coming with the integrations API.`}
                    >
                      {integration.cta}
                    </MockActionButton>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center gap-2">
            <Icon name="key" className="size-4 text-dim" />
            <h2 className="text-[13px] font-medium text-foreground">
              Provider API keys (BYOK)
            </h2>
          </div>
          <p className="mb-4 text-[12px] text-subtle">
            Bring your own keys for OpenAI, Anthropic, and other model providers. Keys are
            encrypted at rest and scoped to your workspace builds.
          </p>

          <Card className="mb-4">
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle>Connected keys</CardTitle>
              <Badge variant="secondary">{byokKeys.length} providers</Badge>
            </CardHeader>
            <CardContent className="space-y-2">
              {byokKeys.map((key) => (
                <div
                  key={key.provider}
                  className="panel-row flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-[13px] font-medium text-foreground">{key.provider}</p>
                    <p className="font-mono text-[11px] text-dim">{key.keyPreview}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-dim">Added {key.connectedAt}</span>
                    <MockActionButton
                      size="sm"
                      variant="ghost"
                      toastMessage={`${key.provider} key rotation is coming with the secrets API.`}
                    >
                      Rotate
                    </MockActionButton>
                    <MockActionButton
                      size="sm"
                      variant="ghost"
                      toastMessage={`Removing the ${key.provider} key will be available with the secrets API.`}
                    >
                      Remove
                    </MockActionButton>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Add provider key</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="byok-provider">Provider</Label>
                <Input id="byok-provider" placeholder="OpenAI, Anthropic, …" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="byok-key">API key</Label>
                <Input id="byok-key" placeholder="sk-..." type="password" />
              </div>
              <MockActionButton
                size="sm"
                toastMessage="Key saved to workspace (mock) — encrypted storage lands with the secrets API."
                toastVariant="success"
              >
                Save key
              </MockActionButton>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
