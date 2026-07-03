"use client";

import Link from "next/link";
import { CreateDeploymentDialog } from "@/components/deploy/create-deployment-dialog";
import { EmptyState } from "@/components/shared/async-states";
import { MockActionButton } from "@/components/shared/mock-action-button";
import { formatStatusLabel, statusBadgeVariant } from "@/lib/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { projects, type Project } from "@/lib/domains/projects";

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="panel-row space-y-2 p-3">
      <div className="flex items-start justify-between gap-2">
        <Link href={`/projects/${project.id}`} className="text-[13px] font-medium text-foreground hover:underline">
          {project.name}
        </Link>
        <Badge variant={statusBadgeVariant(project.status)}>
          {formatStatusLabel(project.status)}
        </Badge>
      </div>
      <p className="text-[11px] text-subtle">{project.repo}</p>
      <div className="flex justify-between text-[11px] text-dim">
        <span>{project.branch}</span>
        <span>{project.lastSync}</span>
      </div>
      <CreateDeploymentDialog
        triggerLabel="Create Deploy"
        triggerVariant="outline"
        defaultProject={project.name}
        defaultBranch={project.branch}
      />
    </div>
  );
}

export function ProjectsList() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Repositories</CardTitle>
        <MockActionButton
          size="sm"
          toastMessage="Repositories synced (mock) — live sync lands with GitHub OAuth."
          toastVariant="success"
        >
          Sync All
        </MockActionButton>
      </CardHeader>
      <CardContent className="pt-0">
        {projects.length === 0 ? (
          <EmptyState
            title="No projects connected"
            description="Connect GitHub repositories to create deployment-ready projects."
            action={
              <Button asChild size="sm">
                <Link href="/integrations">Connect GitHub</Link>
              </Button>
            }
          />
        ) : (
          <>
            <div className="hidden md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Repo</TableHead>
                    <TableHead>Branch</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Sync</TableHead>
                    <TableHead>Deployments</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projects.map((project) => (
                    <TableRow key={project.id}>
                      <TableCell>
                        <Link
                          href={`/projects/${project.id}`}
                          className="text-foreground hover:underline"
                        >
                          {project.name}
                        </Link>
                      </TableCell>
                      <TableCell>{project.repo}</TableCell>
                      <TableCell>{project.branch}</TableCell>
                      <TableCell>
                        <Badge variant={statusBadgeVariant(project.status)}>
                          {formatStatusLabel(project.status)}
                        </Badge>
                      </TableCell>
                      <TableCell>{project.lastSync}</TableCell>
                      <TableCell>{project.deployments}</TableCell>
                      <TableCell>
                        <CreateDeploymentDialog
                          triggerLabel="Create Deploy"
                          triggerVariant="outline"
                          defaultProject={project.name}
                          defaultBranch={project.branch}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="space-y-2 md:hidden">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
