import { BuildLayout } from "@/components/layout/build-layout";
import { LoadingState } from "@/components/shared/async-states";

export default function BuildLoading() {
  return (
    <BuildLayout>
      <div className="flex h-full items-center justify-center p-6">
        <LoadingState
          title="Loading Build Workspace"
          description="Preparing your Smithers session and templates..."
        />
      </div>
    </BuildLayout>
  );
}
