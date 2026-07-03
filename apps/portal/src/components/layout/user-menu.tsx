"use client";

import Link from "next/link";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Icon } from "@/components/icons/icon";
import { useToast } from "@/components/providers/toast-provider";
import { useUserProfile } from "@/components/providers/user-profile-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const mockNotifications = [
  {
    id: "n1",
    title: "Deploy failed",
    detail: "arb-bot-01 · build step error",
    href: "/deploy/dep_8432_web_8f3a1c9",
  },
  {
    id: "n2",
    title: "Usage threshold",
    detail: "80% of monthly credits used",
    href: "/usage",
  },
];

type UserMenuProps = {
  className?: string;
};

export function UserMenu({ className }: UserMenuProps) {
  const { profile, shortName } = useUserProfile();
  const { toast } = useToast();
  const unreadCount = mockNotifications.length;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="relative flex h-8 w-8 items-center justify-center rounded-full text-dim transition-colors hover:bg-accent-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            aria-label={`Notifications, ${unreadCount} unread`}
          >
            <Icon name="notifications" className="size-4" />
            {unreadCount > 0 ? (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-negative opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-negative" />
              </span>
            ) : null}
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-72">
          <DropdownMenuLabel className="normal-case tracking-normal text-[12px] text-foreground">
            Notifications
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {mockNotifications.map((item) => (
            <DropdownMenuItem key={item.id} asChild>
              <Link href={item.href} className="flex flex-col items-start gap-0.5 py-2">
                <span className="text-[13px] text-foreground">{item.title}</span>
                <span className="text-[11px] text-dim">{item.detail}</span>
              </Link>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/settings/notifications">Notification settings</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="rounded-full p-0.5 transition hover:ring-2 hover:ring-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Account menu"
          >
            <UserAvatar shape="circle" className="h-7 w-7" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <div className="flex items-center gap-2.5 px-2 py-2">
            <UserAvatar shape="circle" className="h-9 w-9" />
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-foreground">
                {profile.displayName}
              </p>
              <p className="truncate text-[11px] text-dim">{profile.email}</p>
            </div>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/settings/general">
              <Icon name="user" className="size-3.5" />
              Profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/settings">
              <Icon name="settings" className="size-3.5" />
              Settings
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={() => toast(`Signed out (mock) — see you soon, ${shortName}`, "default")}
          >
            <Icon name="logout" className="size-3.5" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
