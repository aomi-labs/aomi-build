"use client";

import React, { useEffect, useState, useCallback, createContext, useContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AomiLogo } from "@/components/brand/aomi-logo";
import { Icon, type IconName } from "@/components/icons/icon";
import { useUserProfile } from "@/components/providers/user-profile-provider";
import { UserAvatar } from "@/components/shared/user-avatar";

type SidebarContextType = {
  isExpanded: boolean;
  setIsExpanded: (expanded: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  toggleMobile: () => void;
  closeMobile: () => void;
};

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within SidebarProvider");
  }
  return context;
}

interface NavItem {
  label: string;
  href: string;
  icon: IconName;
}

const overviewGroup: NavItem[] = [{ label: "Overview", href: "/", icon: "dashboard" }];

const buildGroup: NavItem[] = [
  { label: "Build", href: "/build", icon: "build" },
  { label: "Projects", href: "/projects", icon: "projects" },
  { label: "Deployments", href: "/deploy", icon: "deploy" },
];

const operateGroup: NavItem[] = [
  { label: "Transactions", href: "/transactions", icon: "transactions" },
  { label: "Observability", href: "/observability", icon: "observability" },
  { label: "Usage", href: "/usage", icon: "usage" },
  { label: "Agents", href: "/agents", icon: "agents" },
  { label: "Logs", href: "/logs", icon: "logs" },
];

const accountGroup: NavItem[] = [
  { label: "Integrations", href: "/integrations", icon: "integrations" },
  { label: "Settings", href: "/settings", icon: "settings" },
];

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const toggleMobile = useCallback(() => setIsMobileOpen((prev) => !prev), []);
  const closeMobile = useCallback(() => setIsMobileOpen(false), []);

  return (
    <SidebarContext.Provider
      value={{
        isExpanded,
        setIsExpanded,
        isMobileOpen,
        setIsMobileOpen,
        toggleMobile,
        closeMobile,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

function NavItemLink({
  item,
  isActive,
  isExpanded,
  onNavigate,
}: {
  item: NavItem;
  isActive: boolean;
  isExpanded: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      data-active={isActive ? "true" : "false"}
      className="nav-link"
      title={!isExpanded ? item.label : undefined}
    >
      <Icon name={item.icon} className="nav-icon size-4 shrink-0" />
      {isExpanded && <span className="truncate">{item.label}</span>}
    </Link>
  );
}

function NavGroup({
  title,
  items,
  isExpanded,
  isActive,
  onNavigate,
}: {
  title: string;
  items: NavItem[];
  isExpanded: boolean;
  isActive: (href: string) => boolean;
  onNavigate?: () => void;
}) {
  return (
    <div className="mb-1">
      {isExpanded && (
        <div className="px-2.5 py-1.5 text-[11px] font-medium text-dim">
          {title}
        </div>
      )}
      <div className="space-y-0.5 px-1">
        {items.map((item) => (
          <NavItemLink
            key={item.href}
            item={item}
            isActive={isActive(item.href)}
            isExpanded={isExpanded}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}

function SidebarUserCard() {
  const { profile, shortName } = useUserProfile();

  return (
    <div className="flex items-center gap-2.5 rounded-lg border border-border bg-surface-1 px-3 py-2 transition-colors duration-150 hover:border-border-hover">
      <UserAvatar className="shrink-0" />
      <div className="min-w-0">
        <p className="truncate text-[13px] text-foreground">{shortName}</p>
        <p className="truncate text-[11px] text-dim">{profile.email}</p>
      </div>
    </div>
  );
}

function SidebarNav({
  isExpanded,
  isActive,
  onNavigate,
}: {
  isExpanded: boolean;
  isActive: (href: string) => boolean;
  onNavigate?: () => void;
}) {
  return (
    <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto pb-3">
      <NavGroup
        title="Overview"
        items={overviewGroup}
        isExpanded={isExpanded}
        isActive={isActive}
        onNavigate={onNavigate}
      />
      <NavGroup
        title="Build"
        items={buildGroup}
        isExpanded={isExpanded}
        isActive={isActive}
        onNavigate={onNavigate}
      />
      <NavGroup
        title="Operate"
        items={operateGroup}
        isExpanded={isExpanded}
        isActive={isActive}
        onNavigate={onNavigate}
      />
      <NavGroup
        title="Account"
        items={accountGroup}
        isExpanded={isExpanded}
        isActive={isActive}
        onNavigate={onNavigate}
      />

      {isExpanded && (
        <div className="mt-auto space-y-2 px-2 pt-4">
          <div className="rounded-lg border border-border bg-surface-1 p-3 transition-colors duration-150 hover:border-border-hover">
            <div className="mb-2 flex items-start justify-between">
              <div>
                <p className="text-[13px] font-medium text-foreground">
                  Aomi Build Pass
                </p>
                <p className="mt-1 text-[11px] text-dim">
                  Up to 50% free AI credits
                </p>
              </div>
              <Icon name="pass" className="size-4 text-dim" />
            </div>
            <Link
              href="/settings/billing"
              className="mt-2 flex h-8 w-full items-center justify-center rounded-md bg-primary text-[12px] font-medium text-primary-foreground transition hover:bg-brand-hover"
            >
              Get Pass
            </Link>
          </div>

          <SidebarUserCard />
        </div>
      )}
    </nav>
  );
}

export function Sidebar() {
  const { isExpanded, setIsExpanded, isMobileOpen, closeMobile } = useSidebar();
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");

  useEffect(() => {
    closeMobile();
  }, [pathname, closeMobile]);

  return (
    <>
      <aside
        className={cn(
          "hidden flex-col border-r border-border bg-sidebar transition-all duration-200 lg:flex",
          isExpanded ? "w-56" : "w-14"
        )}
      >
        <div className="relative border-b border-border">
          <div
            className={cn(
              "flex h-11 items-center gap-2 px-3",
              isExpanded ? "justify-between" : "justify-center px-2"
            )}
          >
            <AomiLogo
              href="/"
              markOnly={!isExpanded}
              showBuildLabel={isExpanded}
              className={cn(isExpanded && "min-w-0 flex-1")}
            />
            {isExpanded && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsExpanded(false)}
                className="h-8 w-8 shrink-0 text-dim hover:bg-accent-hover hover:text-foreground"
                aria-label="Collapse sidebar"
              >
                <Icon name="sidebarClose" className="size-4" />
              </Button>
            )}
          </div>
          {!isExpanded && (
            <div className="flex justify-center pb-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsExpanded(true)}
                className="h-7 w-7 text-dim hover:bg-accent-hover hover:text-foreground"
                aria-label="Expand sidebar"
              >
                <Icon name="sidebarOpen" className="size-3.5" />
              </Button>
            </div>
          )}
        </div>

        <SidebarNav isExpanded={isExpanded} isActive={isActive} />
      </aside>

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            onClick={closeMobile}
            className="h-full flex-1 bg-black/50"
            aria-label="Close sidebar"
          />

          <aside className="flex h-full w-72 flex-col border-l border-border bg-sidebar">
            <div className="flex h-11 items-center justify-between gap-3 border-b border-border px-3">
              <AomiLogo href="/" className="min-w-0 flex-1" onClick={closeMobile} />
              <Button
                variant="ghost"
                size="icon"
                onClick={closeMobile}
                className="h-8 w-8 text-dim"
                aria-label="Close menu"
              >
                <Icon name="close" className="size-4" />
              </Button>
            </div>

            <SidebarNav isExpanded isActive={isActive} onNavigate={closeMobile} />
          </aside>
        </div>
      )}
    </>
  );
}
