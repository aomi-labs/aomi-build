"use client";

import { SettingsLayout } from "@/components/settings/settings-layout";
import { useTheme, type Theme } from "@/components/providers/theme-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

export function AppearanceSettings() {
  const { theme, setTheme } = useTheme();
  const [compact, setCompact] = useState(false);
  const [monoLogs, setMonoLogs] = useState(true);

  return (
    <SettingsLayout
      title="Appearance"
      description="Theme, density, and display preferences for the Build portal."
    >
      <Card>
        <CardHeader>
          <CardTitle>Theme</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Label htmlFor="theme-select">Color mode</Label>
          <Select value={theme} onValueChange={(v) => setTheme(v as Theme)}>
            <SelectTrigger id="theme-select" className="max-w-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dark">Dark</SelectItem>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="system">System</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-[11px] text-dim">
            Preference is saved locally and applied across the portal.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Display</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="panel-row flex items-center justify-between">
            <div>
              <p className="text-[13px] text-foreground">Compact density</p>
              <p className="text-[11px] text-dim">Tighter spacing in tables and panels</p>
            </div>
            <Switch checked={compact} onCheckedChange={setCompact} />
          </div>
          <div className="panel-row flex items-center justify-between">
            <div>
              <p className="text-[13px] text-foreground">Monospace log viewer</p>
              <p className="text-[11px] text-dim">Use Geist Mono in log explorer</p>
            </div>
            <Switch checked={monoLogs} onCheckedChange={setMonoLogs} />
          </div>
        </CardContent>
      </Card>
    </SettingsLayout>
  );
}
