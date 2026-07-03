"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons/icon";
import { UserAvatar } from "@/components/shared/user-avatar";
import { useToast } from "@/components/providers/toast-provider";
import { useUserProfile } from "@/components/providers/user-profile-provider";
import { cn } from "@/lib/utils";
import { statusDotClass } from "@/lib/status";
import type { BuildSession } from "@/lib/domains/build-sessions";

const navItems: {
  label: string;
  icon: IconName;
  action: "new" | "search" | "automations" | "customize";
}[] = [
  { label: "New Agent", icon: "agents", action: "new" },
  { label: "Search", icon: "search", action: "search" },
  { label: "Automations", icon: "automations", action: "automations" },
  { label: "Customize", icon: "customize", action: "customize" },
];

type SessionRailProps = {
  sessions: BuildSession[];
  activeSessionId: string | null;
  mode: "compose" | "customize";
  onNewSession: () => void;
  onCustomize: () => void;
  onSelectSession: (id: string) => void;
  className?: string;
};

export function SessionRail({
  sessions,
  activeSessionId,
  mode,
  onNewSession,
  onCustomize,
  onSelectSession,
  className,
}: SessionRailProps) {
  const { shortName } = useUserProfile();
  const { toast } = useToast();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredSessions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sessions;
    return sessions.filter((s) => s.title.toLowerCase().includes(q));
  }, [sessions, query]);

  return (
    <aside
      className={cn(
        "flex w-[220px] shrink-0 flex-col border-r border-border bg-sidebar",
        className
      )}
    >
      <div className="space-y-0.5 p-2">
        {navItems.map((item) => {
          const isActive =
            item.action === "customize"
              ? mode === "customize"
              : item.action === "search"
                ? searchOpen
                : item.action === "new" && mode === "compose" && !activeSessionId;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                if (item.action === "customize") onCustomize();
                else if (item.action === "new") onNewSession();
                else if (item.action === "search") {
                  setSearchOpen((open) => {
                    if (open) setQuery("");
                    return !open;
                  });
                } else if (item.action === "automations") {
                  toast("Automations are coming soon — scheduled and event-driven builds.");
                }
              }}
              data-active={isActive ? "true" : "false"}
              className="interactive-item w-full"
            >
              <Icon name={item.icon} className="size-4 shrink-0" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex-1 overflow-y-auto px-1">
        <p className="px-2 py-1.5 text-[11px] font-medium text-dim">Recent</p>
        {searchOpen && (
          <div className="px-1 pb-1.5">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sessions…"
              className="h-7 w-full rounded-md border border-border bg-surface-1 px-2 text-[12px] text-foreground placeholder:text-dim focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>
        )}
        <div className="space-y-0.5 px-1">
          {filteredSessions.map((session) => (
            <button
              key={session.id}
              type="button"
              onClick={() => onSelectSession(session.id)}
              data-active={activeSessionId === session.id ? "true" : "false"}
              className="interactive-item w-full justify-between"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className={cn(
                    "h-1.5 w-1.5 shrink-0 rounded-full",
                    statusDotClass(session.status)
                  )}
                />
                <span className="truncate">{session.title}</span>
              </span>
              <span className="shrink-0 text-[11px] text-dim">
                {session.updatedAt}
              </span>
            </button>
          ))}
          {searchOpen && filteredSessions.length === 0 && (
            <p className="px-2 py-1.5 text-[11px] text-dim">No sessions match “{query}”.</p>
          )}
        </div>
      </div>

      <div className="mt-auto space-y-2 p-3">
        <Link
          href="/settings/billing"
          className="flex h-8 w-full items-center justify-center rounded-md border border-border bg-surface-1 text-[12px] text-subtle transition-all duration-150 hover:border-border-hover hover:bg-accent-hover hover:text-foreground"
        >
          Upgrade to Pro
        </Link>
        <div className="flex items-center gap-2 rounded-md border border-border bg-surface-1 px-2.5 py-2">
          <UserAvatar className="shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-[13px] text-foreground">{shortName}</p>
            <p className="text-[11px] text-dim">Free Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
