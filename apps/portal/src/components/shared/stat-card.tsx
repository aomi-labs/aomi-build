import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatCardProps = {
  label: string;
  value: string | number;
  hint?: string;
  hintClassName?: string;
  className?: string;
};

export function StatCard({ label, value, hint, hintClassName, className }: StatCardProps) {
  return (
    <Card className={cn("min-h-[88px]", className)}>
      <CardHeader className="pb-1">
        <CardTitle className="text-[11px] font-medium uppercase tracking-wide text-dim">
          {label}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-2xl font-semibold leading-none text-foreground">{value}</p>
        {hint ? (
          <p className={cn("mt-1.5 text-[11px] text-dim", hintClassName)}>{hint}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
