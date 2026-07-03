"use client";

import { useState } from "react";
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

type RollbackConfirmDialogProps = {
  deploymentProject: string;
  deploymentId: string;
};

export function RollbackConfirmDialog({
  deploymentProject,
  deploymentId,
}: RollbackConfirmDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleConfirm = () => {
    setOpen(false);
    toast(`Rolled back ${deploymentProject} to previous deployment`, "success");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          Rollback
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rollback deployment?</DialogTitle>
          <DialogDescription>
            This will route traffic for <strong>{deploymentProject}</strong> back to the
            previous healthy deployment. Current deployment{" "}
            <code className="text-[11px]">{deploymentId}</code> will be marked inactive.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleConfirm}>
            Confirm rollback
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
