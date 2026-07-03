"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/icons/icon";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const customizeTabs = [
  "Plugins",
  "MCPs",
  "Skills",
  "Subagents",
  "Rules",
  "Commands",
  "Hooks",
] as const;

type CustomizeTab = (typeof customizeTabs)[number];

type CatalogItem = {
  name: string;
  description: string;
  tab: CustomizeTab;
  installed?: boolean;
};

const catalog: CatalogItem[] = [
  {
    name: "Onchain Trading Suite",
    description: "Skills + MCPs for exchange and wallet operations",
    tab: "Plugins",
  },
  {
    name: "RAG + Docs Toolkit",
    description: "Retrieval and doc generation templates",
    tab: "Plugins",
  },
  {
    name: "Deploy Notifications",
    description: "Telegram and Slack alerts for build and deploy events",
    tab: "Plugins",
    installed: true,
  },
  {
    name: "Etherscan MCP",
    description: "Contract reads, ABI lookups, and tx traces",
    tab: "MCPs",
    installed: true,
  },
  {
    name: "Hyperliquid MCP",
    description: "Perp market data and order management",
    tab: "MCPs",
  },
  {
    name: "Safe Transaction MCP",
    description: "Multisig proposal and signing workflows",
    tab: "MCPs",
  },
  {
    name: "Token Swap",
    description: "Route and execute swaps across DEX aggregators",
    tab: "Skills",
    installed: true,
  },
  {
    name: "Portfolio Rebalance",
    description: "Threshold-based treasury rebalancing",
    tab: "Skills",
  },
  {
    name: "Gas Optimizer",
    description: "Batch and schedule transactions on low gas",
    tab: "Skills",
  },
  {
    name: "Auditor",
    description: "Reviews generated contracts before deploy",
    tab: "Subagents",
  },
  {
    name: "Backtester",
    description: "Simulates strategies against historical data",
    tab: "Subagents",
  },
  {
    name: "Risk Limits",
    description: "Max position size and drawdown guards",
    tab: "Rules",
    installed: true,
  },
  {
    name: "Allowlist Contracts",
    description: "Restrict calls to approved contract addresses",
    tab: "Rules",
  },
  {
    name: "/deploy",
    description: "Hand off the current build to a deployment",
    tab: "Commands",
    installed: true,
  },
  {
    name: "/simulate",
    description: "Dry-run the agent against a forked network",
    tab: "Commands",
  },
  {
    name: "Pre-deploy check",
    description: "Runs validation before every deployment",
    tab: "Hooks",
  },
  {
    name: "Tx failure alert",
    description: "Notifies channels when a transaction reverts",
    tab: "Hooks",
  },
];

const presetModes = ["Trading Agent", "Wallet Agent"];

export function CustomizePanel() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<CustomizeTab>("Plugins");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter(
      (item) =>
        item.tab === activeTab &&
        (!q ||
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q))
    );
  }, [activeTab, query]);

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="mx-auto max-w-[900px] space-y-4">
        <div className="space-y-1">
          <h2 className="text-base font-medium text-foreground">Customize</h2>
          <p className="text-[13px] text-dim">
            Manage plugins, MCP servers, skills, rules, commands, and hooks.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="flex h-9 flex-1 items-center gap-2 rounded-lg border border-border bg-input px-3">
            <Icon name="search" className="size-4 text-dim" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-full w-full bg-transparent text-[13px] text-foreground outline-none placeholder:text-dim"
              placeholder={`Search ${activeTab.toLowerCase()}...`}
            />
          </div>
          <Button
            className="h-9"
            onClick={() =>
              toast("The full marketplace opens with the integrations API.")
            }
          >
            Browse Marketplace
          </Button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {customizeTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "rounded-full border px-3 py-1 text-[11px] transition-colors",
                tab === activeTab
                  ? "border-border-active bg-accent text-foreground"
                  : "border-border bg-surface-1 text-subtle hover:text-foreground"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="panel flex min-h-[200px] flex-col items-center justify-center p-8 text-center">
            <div className="mb-3 inline-flex rounded-full border border-border bg-surface-1 p-2.5">
              <Icon name="search" className="size-4 text-dim" />
            </div>
            <p className="text-[13px] font-medium text-foreground">
              No {activeTab.toLowerCase()} match “{query}”
            </p>
            <p className="mt-1 text-[12px] text-dim">
              Try a different search or browse the marketplace.
            </p>
          </div>
        ) : (
          <div className="grid gap-2 md:grid-cols-2">
            {items.map((item) => (
              <div
                key={item.name}
                className="panel flex items-start justify-between gap-3 p-3.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[13px] font-medium text-foreground">
                      {item.name}
                    </p>
                    {item.installed && <Badge variant="success">Installed</Badge>}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-dim">
                    {item.description}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant={item.installed ? "ghost" : "outline"}
                  className="shrink-0"
                  onClick={() =>
                    toast(
                      item.installed
                        ? `${item.name} settings open with the plugins API.`
                        : `${item.name} added to workspace (mock) — installs run once the plugins API lands.`,
                      item.installed ? "default" : "success"
                    )
                  }
                >
                  {item.installed ? "Configure" : "Add"}
                </Button>
              </div>
            ))}
          </div>
        )}

        <div className="panel p-4">
          <p className="mb-2 text-[12px] font-medium text-subtle">Preset Modes</p>
          <div className="grid gap-1 sm:grid-cols-2">
            {presetModes.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() =>
                  toast(`${preset} preset applied (mock) — bundles matching skills and rules.`)
                }
                className="panel-row w-full text-left text-[13px] text-subtle transition-colors hover:text-foreground"
              >
                <Icon name="agents" className="mr-2 inline size-4" />
                {preset}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
