export type BillingPlan = {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
};

export type Invoice = {
  id: string;
  date: string;
  amount: string;
  status: "paid" | "pending" | "failed";
  description: string;
};

export type PaymentMethod = {
  type: "card";
  brand: string;
  last4: string;
  expiry: string;
};

export const billingSummary = {
  creditsRemaining: "$0.00",
  projectedMonthly: "$142.38",
  buildMinutes: "1,207",
  tokensUsed: "7.0M",
  gpuHours: "12.4",
  plan: "Free",
};

export const currentPlan: BillingPlan = {
  id: "free",
  name: "Free",
  price: "$0",
  period: "/ month",
  features: [
    "Mock build & deploy workflows",
    "1,200 build minutes / month",
    "Community support",
    "Basic transaction visibility",
  ],
};

export const paymentMethod: PaymentMethod = {
  type: "card",
  brand: "Visa",
  last4: "4242",
  expiry: "08/28",
};

export const invoices: Invoice[] = [
  {
    id: "inv_2026_06",
    date: "2026-06-01",
    amount: "$142.38",
    status: "paid",
    description: "June 2026 — usage overage",
  },
  {
    id: "inv_2026_05",
    date: "2026-05-01",
    amount: "$98.12",
    status: "paid",
    description: "May 2026 — usage overage",
  },
  {
    id: "inv_2026_04",
    date: "2026-04-01",
    amount: "$76.50",
    status: "paid",
    description: "April 2026 — usage overage",
  },
];

export const usageBreakdown = [
  { label: "Build & Smithers", amount: "$63.12", pct: 44 },
  { label: "Deployments", amount: "$42.26", pct: 30 },
  { label: "GPU runtime", amount: "$24.10", pct: 17 },
  { label: "Logs & observability", amount: "$12.90", pct: 9 },
];
