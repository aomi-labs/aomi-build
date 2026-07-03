"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getIncidents, getRuntimeMetrics, grafanaUrl } from "@/lib/domains/observability";
import { deployments } from "@/lib/domains/deployments";
import { StatCard } from "@/components/shared/stat-card";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icons/icon";

export function RuntimeDashboard() {
  const [scope, setScope] = useState("all");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const metrics = getRuntimeMetrics(scope);
  const incidents = getIncidents(scope);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Select value={scope} onValueChange={setScope}>
          <SelectTrigger className="w-[220px]">
            <SelectValue placeholder="Scope" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All deployments</SelectItem>
            {deployments.map((d) => (
              <SelectItem key={d.id} value={d.id}>
                {d.project} ({d.environment})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href="/logs">View logs</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/transactions">Transactions</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <StatCard
            key={m.label}
            label={m.label}
            value={m.value}
            hint={m.change}
            hintClassName={cn(
              m.change &&
                (m.status === "critical"
                  ? "text-negative"
                  : m.status === "warning"
                    ? "text-warning"
                    : "text-positive")
            )}
          />
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Incident timeline (24h)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {incidents.length === 0 && (
            <p className="py-2 text-[12px] text-dim">
              No incidents for this deployment in the last 24 hours.
            </p>
          )}
          {incidents.map((inc) => (
            <div key={inc.id} className="panel-row flex items-center justify-between gap-2">
              <div>
                <p className="text-[13px] text-foreground">{inc.title}</p>
                <p className="text-[11px] text-dim">{inc.time}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    inc.severity === "error"
                      ? "destructive"
                      : inc.severity === "warning"
                        ? "warning"
                        : "secondary"
                  }
                >
                  {inc.severity}
                </Badge>
                <Button asChild size="sm" variant="ghost">
                  <Link href={`/deploy/${inc.deployment}`}>Deploy</Link>
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Advanced Metrics</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAdvanced((v) => !v)}
          >
            {showAdvanced ? (
              <>
                Hide Grafana <Icon name="chevronUp" className="ml-1 size-3.5" />
              </>
            ) : (
              <>
                Show Grafana <Icon name="chevronDown" className="ml-1 size-3.5" />
              </>
            )}
          </Button>
        </CardHeader>
        {showAdvanced && (
          <CardContent>
            <div className="mb-3 flex justify-end">
              <Button asChild size="sm" variant="outline">
                <Link href={grafanaUrl} target="_blank" rel="noreferrer">
                  Open in Grafana <Icon name="externalLink" className="ml-1 size-3" />
                </Link>
              </Button>
            </div>
            <div className="panel overflow-hidden">
              <iframe
                title="Grafana advanced metrics"
                src={grafanaUrl}
                className="h-[480px] w-full"
              />
            </div>
          </CardContent>
        )}
        {!showAdvanced && (
          <CardContent>
            <p className="text-[12px] text-dim">
              Grafana dashboards for deep dives — CPU profiles, custom alerts, and cross-service
              correlation. Expand when you need more than the operator summary above.
            </p>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
