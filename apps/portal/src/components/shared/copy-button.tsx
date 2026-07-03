"use client";

import { useCallback, useState } from "react";
import { Icon } from "@/components/icons/icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CopyButtonProps = {
  value: string;
  label?: string;
  className?: string;
  size?: "sm" | "icon";
};

export function CopyButton({ value, label = "Copy", className, size = "sm" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [value]);

  if (size === "icon") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "inline-flex h-7 w-7 items-center justify-center rounded-md text-dim transition hover:bg-accent-hover hover:text-foreground",
          className
        )}
        aria-label={copied ? "Copied" : label}
      >
        {copied ? (
          <Icon name="check" className="size-3.5 text-positive" />
        ) : (
          <Icon name="copy" className="size-3.5" />
        )}
      </button>
    );
  }

  return (
    <Button size="sm" variant="outline" onClick={handleCopy} className={className}>
      {copied ? (
        <>
          <Icon name="check" className="mr-1.5 size-3 text-positive" />
          Copied
        </>
      ) : (
        <>
          <Icon name="copy" className="mr-1.5 size-3" />
          {label}
        </>
      )}
    </Button>
  );
}
