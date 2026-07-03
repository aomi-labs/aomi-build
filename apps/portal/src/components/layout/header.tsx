"use client";

import { Button } from "@/components/ui/button";
import { UserMenu } from "@/components/layout/user-menu";
import { useSidebar } from "@/components/layout/sidebar";
import { Icon } from "@/components/icons/icon";

export function Header() {
  const { toggleMobile } = useSidebar();

  return (
    <header className="flex h-11 items-center justify-between border-b border-border px-4">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-muted-foreground lg:hidden"
        onClick={toggleMobile}
        aria-label="Open menu"
      >
        <Icon name="menu" className="size-4" />
      </Button>

      <div className="hidden lg:block" />

      <UserMenu />
    </header>
  );
}
