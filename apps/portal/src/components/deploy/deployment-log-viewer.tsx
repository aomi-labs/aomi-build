"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icons/icon";
import Link from "next/link";

type DeploymentLogViewerProps = {
  logs: string[];
  deploymentId: string;
};

export function DeploymentLogViewer({ logs, deploymentId }: DeploymentLogViewerProps) {
  const { toast } = useToast();
  const [streaming, setStreaming] = useState(false);
  const [visibleCount, setVisibleCount] = useState(logs.length);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!streaming || visibleCount >= logs.length) return;
    const timer = window.setInterval(() => {
      setVisibleCount((c) => Math.min(c + 1, logs.length));
    }, 600);
    return () => window.clearInterval(timer);
  }, [streaming, visibleCount, logs.length]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [visibleCount]);

  const displayed = logs.slice(0, visibleCount);
  const logText = logs.join("\n");

  const handleCopyAll = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(logText);
      toast("Logs copied to clipboard", "success");
    } catch {
      toast("Could not copy logs", "error");
    }
  }, [logText, toast]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={streaming ? "default" : "outline"}
            onClick={() => {
              setStreaming((s) => !s);
              if (!streaming) setVisibleCount(1);
              else setVisibleCount(logs.length);
            }}
          >
            {streaming ? (
              <>
                <Icon name="pause" className="mr-1.5 size-3" />
                Pause stream
              </>
            ) : (
              <>
                <Icon name="play" className="mr-1.5 size-3" />
                Replay stream
              </>
            )}
          </Button>
          <Button size="sm" variant="outline" onClick={handleCopyAll}>
            Copy all
          </Button>
        </div>
        <Button asChild size="sm" variant="ghost">
          <Link href={`/logs?deployment=${deploymentId}`}>
            <Icon name="scrollText" className="mr-1.5 size-3" />
            Open in Logs
          </Link>
        </Button>
      </div>

      <div
        ref={scrollRef}
        className={cn(
          "max-h-64 overflow-y-auto rounded-md border border-border bg-background p-3 font-mono text-[11px] leading-relaxed text-subtle",
          streaming && "border-primary/30"
        )}
      >
        {displayed.length === 0 ? (
          <p className="text-dim">Waiting for log output…</p>
        ) : (
          displayed.map((line) => (
            <p key={line} className="whitespace-pre-wrap">
              {line}
            </p>
          ))
        )}
        {streaming && visibleCount < logs.length && (
          <p className="mt-1 animate-pulse text-dim">▌ streaming…</p>
        )}
      </div>
    </div>
  );
}
