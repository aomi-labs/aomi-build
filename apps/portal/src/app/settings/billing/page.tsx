import Link from "next/link";
import { SettingsLayout } from "@/components/settings/settings-layout";
import { MockActionButton } from "@/components/shared/mock-action-button";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  billingSummary,
  currentPlan,
  invoices,
  paymentMethod,
  usageBreakdown,
} from "@/lib/domains/billing";
import { Icon } from "@/components/icons/icon";

export default function BillingPage() {
  return (
    <SettingsLayout
      title="Billing"
      description="Credits, plan, payment method, and invoice history."
    >
      <div className="flex flex-wrap gap-2">
        <MockActionButton size="sm" toastMessage="Credit top-ups open with the Stripe integration.">
          Add credits
        </MockActionButton>
        <Button asChild size="sm" variant="outline">
          <Link href="/usage">View usage</Link>
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Credits remaining"
          value={billingSummary.creditsRemaining}
          hint="Add credits to deploy agents"
        />
        <StatCard
          label="Projected monthly"
          value={billingSummary.projectedMonthly}
          hint="Based on current usage rate"
        />
        <StatCard
          label="Build minutes"
          value={billingSummary.buildMinutes}
          hint="This billing period"
        />
        <StatCard
          label="Tokens used"
          value={billingSummary.tokensUsed}
          hint={`${billingSummary.gpuHours} GPU hrs`}
        />
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Current plan</CardTitle>
            <Badge variant="secondary">{currentPlan.name}</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-2xl font-semibold text-foreground">
                {currentPlan.price}
                <span className="text-sm font-normal text-dim">{currentPlan.period}</span>
              </p>
            </div>
            <ul className="space-y-1.5">
              {currentPlan.features.map((f) => (
                <li key={f} className="text-[12px] text-subtle">
                  · {f}
                </li>
              ))}
            </ul>
            <MockActionButton size="sm" toastMessage="Pro plan checkout opens with the Stripe integration.">
              Upgrade to Pro
            </MockActionButton>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Payment method</CardTitle>
            <MockActionButton
              size="sm"
              variant="outline"
              toastMessage="Payment method updates open with the Stripe integration."
            >
              Update
            </MockActionButton>
          </CardHeader>
          <CardContent>
            <div className="panel-row flex items-center gap-3">
              <Icon name="creditCard" className="size-5 text-dim" />
              <div>
                <p className="text-[13px] text-foreground">
                  {paymentMethod.brand} ···· {paymentMethod.last4}
                </p>
                <p className="text-[11px] text-dim">Expires {paymentMethod.expiry}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Usage breakdown (this month)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {usageBreakdown.map((row) => (
            <div key={row.label} className="panel-row flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-[13px] text-foreground">{row.label}</span>
                <div className="h-1.5 w-24 overflow-hidden rounded-full bg-surface-3">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
              <span className="text-[12px] text-subtle">{row.amount}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Invoice history</CardTitle>
          <Badge variant="secondary">{invoices.length} invoices</Badge>
        </CardHeader>
        <CardContent className="space-y-2">
          {invoices.map((inv) => (
            <div
              key={inv.id}
              className="panel-row flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-[13px] text-foreground">{inv.description}</p>
                <p className="text-[11px] text-dim">
                  {inv.id} · {inv.date}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-medium text-foreground">{inv.amount}</span>
                <Badge variant={inv.status === "paid" ? "success" : "warning"}>
                  {inv.status}
                </Badge>
                <MockActionButton
                  size="sm"
                  variant="ghost"
                  toastMessage={`Invoice ${inv.id} PDF export is coming with billing APIs.`}
                >
                  Download
                </MockActionButton>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </SettingsLayout>
  );
}
