import { SettingsLayout } from "@/components/settings/settings-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type SettingsPlaceholderProps = {
  title: string;
  description: string;
  items?: string[];
};

export function SettingsPlaceholder({
  title,
  description,
  items = [],
}: SettingsPlaceholderProps) {
  return (
    <SettingsLayout title={title} description={description}>
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Coming soon</CardTitle>
          <Badge variant="secondary">Preview</Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-[13px] text-subtle">
            This section is scaffolded for product direction. Controls will be wired when
            backend APIs are ready.
          </p>
          {items.length > 0 && (
            <ul className="space-y-1.5">
              {items.map((item) => (
                <li key={item} className="text-[12px] text-dim">
                  · {item}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </SettingsLayout>
  );
}
