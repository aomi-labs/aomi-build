import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectsList } from "@/components/projects/projects-list";

export default function ProjectsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 p-6">
        <PageHeader
          title="Projects"
          description="Connected repositories and sync status"
        />
        <ProjectsList />
      </div>
    </DashboardLayout>
  );
}
