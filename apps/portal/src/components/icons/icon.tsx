"use client";

/**
 * Solar bold icons via Iconify — filled weight for dark control-plane UI.
 */
import { Icon as IconifyIcon } from "@iconify/react";
import { icons, type IconName } from "@/lib/icons";
import { cn } from "@/lib/utils";

type IconProps = {
  name: IconName;
  className?: string;
  spin?: boolean;
  "aria-hidden"?: boolean;
  "aria-label"?: string;
};

export function Icon({
  name,
  className,
  spin,
  "aria-hidden": ariaHidden = true,
  "aria-label": ariaLabel,
}: IconProps) {
  return (
    <IconifyIcon
      icon={icons[name]}
      className={cn("inline-block size-4 shrink-0", spin && "animate-spin", className)}
      aria-hidden={ariaHidden}
      aria-label={ariaLabel}
    />
  );
}

export type { IconName };
