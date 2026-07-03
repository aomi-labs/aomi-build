import Link from "next/link";
import { Icon } from "@/components/icons/icon";
import { Button } from "@/components/ui/button";

type DeployHandoffBannerProps = {
  deploymentId: string;
};

export function DeployHandoffBanner({ deploymentId }: DeployHandoffBannerProps) {
  return (
    <div className="mx-auto my-4 flex max-w-3xl flex-col gap-3 rounded-lg border border-positive/30 bg-positive/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-[13px] font-medium text-foreground">Build validated — ready to deploy</p>
        <p className="text-[12px] text-subtle">
          Smithers finished generation. Review files, then open the deployment handoff.
        </p>
      </div>
      <Button asChild size="sm">
        <Link href={`/deploy/${deploymentId}`}>
          <Icon name="rocket" className="mr-1.5 size-3.5" />
          Open deployment
        </Link>
      </Button>
    </div>
  );
}
