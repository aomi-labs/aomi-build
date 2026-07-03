"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useUserProfile } from "@/components/providers/user-profile-provider";
import { useToast } from "@/components/providers/toast-provider";
import { SettingsLayout } from "@/components/settings/settings-layout";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { readAvatarFile } from "@/lib/user-profile";

export function GeneralSettings() {
  const { profile, updateProfile } = useUserProfile();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [displayName, setDisplayName] = useState(profile.displayName);

  const handleSaveProfile = () => {
    updateProfile({ displayName: displayName.trim() });
    toast("Profile saved", "success");
  };

  const handlePickPhoto = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    try {
      const dataUrl = await readAvatarFile(file);
      updateProfile({ avatarDataUrl: dataUrl });
      toast("Profile photo updated", "success");
    } catch (error) {
      toast(error instanceof Error ? error.message : "Could not upload photo", "error");
    }
  };

  const handleRemovePhoto = () => {
    updateProfile({ avatarDataUrl: null });
    toast("Profile photo removed", "success");
  };

  return (
    <SettingsLayout
      title="General"
      description="Profile, workspace defaults, and visibility."
    >
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <UserAvatar size="lg" />
            <div className="space-y-2">
              <p className="text-[13px] text-foreground">Profile photo</p>
              <p className="max-w-sm text-[12px] text-dim">
                Upload a square image (PNG, JPG, or WebP, max 1.5 MB). Shown in the header,
                sidebar, and build workspace.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button type="button" size="sm" variant="outline" onClick={handlePickPhoto}>
                  Upload photo
                </Button>
                {profile.avatarDataUrl ? (
                  <Button type="button" size="sm" variant="ghost" onClick={handleRemovePhoto}>
                    Remove
                  </Button>
                ) : null}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Display name</Label>
            <Input
              id="name"
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={profile.email} disabled />
          </div>
          <Button size="sm" onClick={handleSaveProfile}>
            Save profile
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Workspace</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="workspace">Workspace name</Label>
            <Input id="workspace" defaultValue="aomi-labs" />
          </div>
          <p className="text-[11px] text-dim">Free plan · 3 connected projects</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>GitHub</CardTitle>
          <Badge variant="success">Connected</Badge>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[13px] text-foreground">aomi-labs organization</p>
            <p className="text-[11px] text-dim">
              Manage repositories, sync, and deploy permissions on Integrations.
            </p>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link href="/integrations">Manage on Integrations</Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Visibility</CardTitle>
        </CardHeader>
        <CardContent className="panel-row flex items-center justify-between">
          <div>
            <p className="text-[13px] text-foreground">Public project status page</p>
            <p className="text-[11px] text-dim">
              Expose deployment health to external users
            </p>
          </div>
          <Switch defaultChecked />
        </CardContent>
      </Card>
    </SettingsLayout>
  );
}
