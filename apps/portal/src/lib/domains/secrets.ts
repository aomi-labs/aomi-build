export type SecretScope = "production" | "staging" | "preview" | "all";

export type Secret = {
  id: string;
  key: string;
  maskedValue: string;
  scope: SecretScope;
  updatedAt: string;
};

export const secrets: Secret[] = [
  {
    id: "sec_1",
    key: "NEXT_PUBLIC_API_BASE",
    maskedValue: "https://api.aomi.dev",
    scope: "production",
    updatedAt: "2026-06-28",
  },
  {
    id: "sec_2",
    key: "NEXT_PUBLIC_APP_ORIGIN",
    maskedValue: "https://build.aomi.dev",
    scope: "production",
    updatedAt: "2026-06-28",
  },
  {
    id: "sec_3",
    key: "SMITHERS_MODEL",
    maskedValue: "claude-sonnet-4",
    scope: "all",
    updatedAt: "2026-06-30",
  },
  {
    id: "sec_4",
    key: "DISCORD_BOT_TOKEN",
    maskedValue: "••••••••••••f9a2",
    scope: "staging",
    updatedAt: "2026-07-01",
  },
];
