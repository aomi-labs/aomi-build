"use client";

import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { CopyButton } from "@/components/shared/copy-button";
import { Icon } from "@/components/icons/icon";
import { MetaTile } from "@/components/shared/meta-tile";
import { formatStatusLabel, statusBadgeVariant } from "@/lib/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AgentTransaction } from "@/lib/domains/transactions";

function compactHash(hash: string) {
  return `${hash.slice(0, 10)}…${hash.slice(-8)}`;
}

export function TransactionDetailView({ tx }: { tx: AgentTransaction }) {
  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={[
          { label: "Transactions", href: "/transactions" },
          { label: compactHash(tx.hash) },
        ]}
        title={tx.summary}
        description={tx.id}
        badges={
          <>
            <Badge variant={statusBadgeVariant(tx.status)}>
              {formatStatusLabel(tx.status)}
            </Badge>
            <Badge variant="secondary">{tx.type.replace("_", " ")}</Badge>
          </>
        }
        actions={
          <div className="flex items-center gap-2">
            <CopyButton value={tx.hash} label="Copy hash" />
            <Button asChild size="sm" variant="outline">
              <Link href="/transactions">Back</Link>
            </Button>
          </div>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MetaTile icon="globe" label="Network" value={tx.network} />
        <MetaTile icon="bolt" label="Gas used" value={tx.gasUsed} />
        <MetaTile icon="fuel" label="Gas cost" value={tx.gasCostUsd} />
        <MetaTile icon="hash" label="Function" value={tx.functionName} mono />
      </div>

      <div className="grid gap-3 xl:grid-cols-[1.1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Execution timeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {tx.timeline.map((step) => (
              <div key={`${tx.id}-${step.label}`} className="panel-row flex items-center justify-between">
                <p className="text-[13px] text-foreground">{step.label}</p>
                <p className="text-[11px] text-dim">{step.at}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center gap-2 space-y-0">
            <Icon name="agents" className="size-4 text-dim" />
            <CardTitle>Agent context</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-[13px]">
            <p className="flex items-center gap-2">
              <Icon name="agents" className="size-3.5 shrink-0 text-dim" />
              <span>
                <span className="text-dim">Agent:</span>{" "}
                <span className="text-foreground">{tx.agent}</span>
              </span>
            </p>
            <p>
              <span className="text-dim">Project:</span>{" "}
              <span className="text-foreground">{tx.project}</span>
            </p>
            <p>
              <span className="text-dim">Deployment:</span>{" "}
              <Link href={`/deploy/${tx.deploymentId}`} className="text-link underline underline-offset-2">
                {tx.deploymentId}
              </Link>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-dim">Contract:</span>{" "}
              <span className="font-mono text-foreground">{tx.contract}</span>
              <CopyButton value={tx.contract} label="Copy contract" size="icon" />
            </p>
            <p>
              <span className="text-dim">Explorer:</span>{" "}
              <Link
                href={tx.explorerUrl}
                target="_blank"
                rel="noreferrer"
                className="text-link underline underline-offset-2"
              >
                View on explorer
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Call data</CardTitle>
          <div className="flex gap-2">
            <CopyButton value={tx.decodedCallData} label="Copy decoded" />
            <CopyButton value={tx.rawCallData} label="Copy raw" />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="mb-1 text-[10px] font-medium uppercase tracking-wide text-dim">Decoded</p>
            <div className="panel-inset p-3 font-mono text-[11px] text-subtle">{tx.decodedCallData}</div>
          </div>
          <div>
            <p className="mb-1 text-[10px] font-medium uppercase tracking-wide text-dim">Raw</p>
            <div className="panel-inset p-3 font-mono text-[11px] text-subtle">{tx.rawCallData}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
