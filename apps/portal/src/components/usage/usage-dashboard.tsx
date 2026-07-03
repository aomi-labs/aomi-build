"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { UsageTrendsChart } from "@/components/usage/usage-trends-chart";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  filterUsageByProject,
  getUsageTrendSeries,
  type UsageGranularity,
  type UsagePeriod,
} from "@/lib/domains/usage";

export function UsageDashboard() {
  const [period, setPeriod] = useState<UsagePeriod>("today");
  const [granularity, setGranularity] = useState<UsageGranularity>("hour");
  const [projectFilter, setProjectFilter] = useState("");

  const filtered = useMemo(
    () => filterUsageByProject(projectFilter),
    [projectFilter]
  );

  const trendData = useMemo(
    () => getUsageTrendSeries(period, granularity),
    [period, granularity]
  );

  return (
    <div className="grid gap-4 xl:grid-cols-[320px_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Filters & Controls</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <p className="text-[11px] font-medium text-dim">Period</p>
            <Select value={period} onValueChange={(v) => setPeriod(v as UsagePeriod)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-medium text-dim">Granularity</p>
            <Select
              value={granularity}
              onValueChange={(v) => setGranularity(v as UsageGranularity)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hour">Hour</SelectItem>
                <SelectItem value="day">Day</SelectItem>
                <SelectItem value="week">Week</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-medium text-dim">Project Filter</p>
            <Input
              placeholder="Filter by project name"
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
            />
          </div>

          <div className="panel-inset p-3">
            <p className="text-[13px] text-subtle">
              {projectFilter.trim()
                ? `Showing usage for projects matching “${projectFilter.trim()}”.`
                : "All projects included."}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Cost" value={filtered.stats.cost} />
          <StatCard label="Requests" value={filtered.stats.requests} />
          <StatCard label="Avg Cost / Req" value={filtered.stats.avgCostPerRequest} />
          <StatCard
            label="Tokens"
            value={filtered.stats.tokensIn}
            hint={`${filtered.stats.tokensIn} in / ${filtered.stats.tokensOut} out`}
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Top Features</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {filtered.features.map((item) => (
              <div key={item.name} className="panel-row flex items-center justify-between">
                <span className="text-[13px] text-foreground">{item.name}</span>
                <span className="text-[12px] text-dim">
                  {item.requests} req • {item.cost}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Top Models</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {filtered.models.map((item) => (
                <div key={item.model} className="panel-row flex items-center justify-between">
                  <span className="text-[13px] text-foreground">{item.model}</span>
                  <span className="text-[12px] text-dim">
                    {item.requests} • {item.cost}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Projects</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {filtered.projects.length === 0 ? (
                <p className="text-[12px] text-dim">No projects match this filter.</p>
              ) : (
                filtered.projects.map((item) => (
                  <div key={item.project} className="panel-row flex items-center justify-between">
                    <span className="text-[13px] text-foreground">{item.project}</span>
                    <span className="text-[12px] text-dim">
                      {item.requests} • {item.cost}
                    </span>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Trends</CardTitle>
            <Button asChild size="sm" variant="outline">
              <Link href="/settings/billing">Billing & credits</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <UsageTrendsChart data={trendData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
