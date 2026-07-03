"use client";

import Link from "next/link";
import { AomiLogo } from "@/components/brand/aomi-logo";
import { UserMenu } from "@/components/layout/user-menu";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/icons/icon";

type BuildLayoutProps = {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  railOpen?: boolean;
  onRailToggle?: () => void;
  onRailClose?: () => void;
  topBar?: React.ReactNode;
};

export function BuildLayout({
  children,
  sidebar,
  railOpen,
  onRailToggle,
  onRailClose,
  topBar,
}: BuildLayoutProps) {
  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      <header className="flex h-11 shrink-0 items-center justify-between border-b border-border px-3">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-dim xl:hidden"
            onClick={onRailToggle}
            aria-label="Toggle session panel"
          >
            <Icon name="menu" className="size-4" />
          </Button>
          <AomiLogo href="/" showBuildLabel />
          <span className="hidden text-dim/70 sm:inline" aria-hidden>
            /
          </span>
          <span className="hidden items-center gap-1.5 text-[13px] text-subtle sm:inline-flex">
            <Icon name="agents" className="size-3.5" />
            Agent
          </span>
        </div>

        <div className="flex items-center gap-2">
          {topBar}
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden h-8 text-dim hover:text-foreground sm:inline-flex"
          >
            <Link href="/">
              <Icon name="dashboard" className="mr-1.5 size-3.5" />
              Dashboard
            </Link>
          </Button>
          <UserMenu />
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1">
        {railOpen && sidebar && (
          <>
            <button
              type="button"
              className="absolute inset-0 z-40 bg-black/50 xl:hidden"
              onClick={onRailClose}
              aria-label="Close session panel"
            />
            <div className="absolute inset-y-0 left-0 z-50 flex xl:hidden">
              {sidebar}
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 h-8 w-8 text-dim"
                onClick={onRailClose}
                aria-label="Close"
              >
                <Icon name="close" className="size-4" />
              </Button>
            </div>
          </>
        )}
        <div className="flex min-h-0 min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
