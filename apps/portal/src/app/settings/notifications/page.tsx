import { SettingsPlaceholder } from "@/components/settings/settings-placeholder";

export default function NotificationsSettingsPage() {
  return (
    <SettingsPlaceholder
      title="Notifications"
      description="Configure alert channels and thresholds for builds, deploys, and transactions."
      items={[
        "Email and Telegram channels",
        "Deploy failed / build complete alerts",
        "Transaction failure thresholds",
        "Weekly usage digest",
      ]}
    />
  );
}
