"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { EmptyState } from "@/components/shared/async-states";
import { FilterChip, FilterChipGroup } from "@/components/shared/filter-chip";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatStatusLabel, statusBadgeVariant } from "@/lib/status";
import { transactions } from "@/lib/domains/transactions";

const filterLabels = ["all", "swap", "transfer", "contract_call", "bridge"] as const;
const statusFilters = ["all", "pending", "executing", "completed", "failed"] as const;

function compactHash(hash: string) {
  return `${hash.slice(0, 8)}...${hash.slice(-6)}`;
}

function formatTypeLabel(type: (typeof filterLabels)[number]) {
  if (type === "contract_call") return "contract calls";
  return type;
}

export function TransactionsList() {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<(typeof filterLabels)[number]>("all");
  const [selectedStatus, setSelectedStatus] =
    useState<(typeof statusFilters)[number]>("all");

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesType = selectedType === "all" ? true : tx.type === selectedType;
      const matchesStatus = selectedStatus === "all" ? true : tx.status === selectedStatus;
      const normalized = query.trim().toLowerCase();
      const matchesSearch =
        !normalized ||
        tx.hash.toLowerCase().includes(normalized) ||
        tx.agent.toLowerCase().includes(normalized) ||
        tx.contract.toLowerCase().includes(normalized) ||
        tx.project.toLowerCase().includes(normalized);
      return matchesType && matchesStatus && matchesSearch;
    });
  }, [query, selectedType, selectedStatus]);

  const total = transactions.length;
  const completed = transactions.filter((tx) => tx.status === "completed").length;
  const pending = transactions.filter(
    (tx) => tx.status === "pending" || tx.status === "executing"
  ).length;

  const gasSpent = transactions
    .map((tx) => Number(tx.gasCostUsd.replace(/[^\d.]/g, "")))
    .filter((value) => Number.isFinite(value))
    .reduce((sum, value) => sum + value, 0);

  return (
    <>
      <div className="grid gap-3 md:grid-cols-4">
        <StatCard label="Total" value={total} />
        <StatCard label="Pending" value={pending} />
        <StatCard
          label="Success rate"
          value={`${Math.round((completed / Math.max(total, 1)) * 100)}%`}
        />
        <StatCard label="Gas spent" value={`$${gasSpent.toFixed(2)}`} />
      </div>

      <Card>
        <CardHeader className="space-y-3">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <CardTitle>Transaction history</CardTitle>
            <Input
              placeholder="Search hash, wallet, contract, agent"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="md:max-w-[340px]"
            />
          </div>

          <FilterChipGroup>
            {filterLabels.map((type) => (
              <FilterChip
                key={type}
                label={formatTypeLabel(type)}
                active={selectedType === type}
                onClick={() => setSelectedType(type)}
              />
            ))}
          </FilterChipGroup>

          <FilterChipGroup>
            {statusFilters.map((status) => (
              <FilterChip
                key={status}
                label={status}
                active={selectedStatus === status}
                onClick={() => setSelectedStatus(status)}
              />
            ))}
          </FilterChipGroup>
        </CardHeader>
        <CardContent className="space-y-2">
          {filtered.length === 0 ? (
            <EmptyState
              title="No transactions found"
              description="Try a different filter or search term to find onchain activity."
            />
          ) : (
            filtered.map((tx) => (
              <div
                key={tx.id}
                className="panel-row flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
              >
                <Link href={`/transactions/${tx.id}`} className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-[13px] text-foreground">{compactHash(tx.hash)}</p>
                    <Badge variant={statusBadgeVariant(tx.status)}>
                      {formatStatusLabel(tx.status)}
                    </Badge>
                    <Badge variant="secondary">{tx.type.replace("_", " ")}</Badge>
                  </div>
                  <p className="mt-1 text-[11px] text-dim">
                    {tx.agent} · {tx.network} · {tx.functionName}
                  </p>
                </Link>

                <div className="flex items-center gap-2 sm:justify-end">
                  <div className="text-right text-[11px] text-dim">
                    <p>{tx.gasCostUsd} gas</p>
                    <p>{tx.timestamp}</p>
                  </div>
                  <CopyButton value={tx.hash} label="Copy hash" size="icon" />
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </>
  );
}
