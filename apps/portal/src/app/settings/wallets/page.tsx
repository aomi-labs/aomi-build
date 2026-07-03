import { SettingsPlaceholder } from "@/components/settings/settings-placeholder";

export default function WalletsSettingsPage() {
  return (
    <SettingsPlaceholder
      title="Wallets"
      description="Connect signers and manage non-custodial wallet operations for agents."
      items={[
        "Link primary signer wallet",
        "Batch simulation preferences",
        "Network allowlist per project",
        "Hardware wallet support",
      ]}
    />
  );
}
