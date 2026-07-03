"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons/icon";
import { useToast } from "@/components/providers/toast-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type CreateDeploymentDialogProps = {
  triggerClassName?: string;
  triggerLabel?: string;
  triggerVariant?: "default" | "outline" | "secondary" | "ghost";
  triggerSize?: "default" | "sm";
  defaultProject?: string;
  defaultBranch?: string;
};

export function CreateDeploymentDialog({
  triggerClassName,
  triggerLabel = "New Deployment",
  triggerVariant = "default",
  triggerSize = "sm",
  defaultProject,
  defaultBranch = "main",
}: CreateDeploymentDialogProps) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"repository" | "environment">("repository");
  const { toast } = useToast();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={triggerVariant} size={triggerSize} className={triggerClassName}>
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Create deployment</DialogTitle>
          <DialogDescription>
            Deploy a repository branch to your workspace environment.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3 rounded-lg border border-warning/30 bg-warning/5 p-3">
            <div className="flex items-start gap-2">
              <Icon name="alertTriangle" className="mt-0.5 size-4 shrink-0 text-warning" />
              <p className="text-[12px] leading-snug text-subtle">
                Add credits before creating deployments in production.
              </p>
            </div>
            <Button asChild size="sm" variant="outline">
              <Link href="/settings/billing">Add credits</Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 rounded-md border border-border bg-surface-1 p-1">
            <button
              type="button"
              onClick={() => setMode("repository")}
              className={cn(
                "rounded px-3 py-1.5 text-[11px] font-medium uppercase tracking-wide",
                mode === "repository"
                  ? "bg-accent-selected text-foreground"
                  : "text-dim hover:text-subtle"
              )}
            >
              Repository
            </button>
            <button
              type="button"
              onClick={() => setMode("environment")}
              className={cn(
                "rounded px-3 py-1.5 text-[11px] font-medium uppercase tracking-wide",
                mode === "environment"
                  ? "bg-accent-selected text-foreground"
                  : "text-dim hover:text-subtle"
              )}
            >
              Environment
            </button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="integration">Integration</Label>
            <Select defaultValue="github">
              <SelectTrigger id="integration">
                <SelectValue placeholder="Select integration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="github">aomi-labs (GitHub)</SelectItem>
                <SelectItem value="gitlab">aomi-labs (GitLab)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="repo">Repository</Label>
              <button
                type="button"
                onClick={() =>
                  toast("Repositories refreshed (mock) — live sync lands with GitHub OAuth.")
                }
                className="inline-flex items-center gap-1 text-[11px] text-dim hover:text-subtle"
              >
                <Icon name="refresh" className="size-3" />
                Synced 1d ago
              </button>
            </div>
            <Select defaultValue={defaultProject ?? undefined}>
              <SelectTrigger id="repo">
                <SelectValue placeholder="Select a repository" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="aomi-web">aomi-web</SelectItem>
                <SelectItem value="aomi-console">aomi-console</SelectItem>
                <SelectItem value="aomi-docs">aomi-docs</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="branch">Branch</Label>
            <Input id="branch" defaultValue={defaultBranch} />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setOpen(false);
              toast(
                "Deployment queued (mock) — the pipeline runs once the deployments API lands.",
                "success"
              );
            }}
          >
            Create deployment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
