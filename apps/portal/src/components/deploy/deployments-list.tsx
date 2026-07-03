"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/shared/async-states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CreateDeploymentDialog } from "@/components/deploy/create-deployment-dialog";
import { formatStatusLabel, statusBadgeVariant } from "@/lib/status";
import { deployments, type Deployment } from "@/lib/domains/deployments";

function DeploymentCard({ deployment }: { deployment: Deployment }) {
  return (
    <div className="panel-row space-y-2 p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[13px] font-medium text-foreground">{deployment.project}</p>
          <p className="text-[10px] text-dim">{deployment.id}</p>
        </div>
        <Badge variant={statusBadgeVariant(deployment.status)}>
          {formatStatusLabel(deployment.status)}
        </Badge>
      </div>
      <div className="grid grid-cols-2 gap-1 text-[11px] text-subtle">
        <span>{deployment.branch}</span>
        <span>{deployment.commit}</span>
        <span>{deployment.createdAt}</span>
        <span>{deployment.duration}</span>
      </div>
      <Button asChild size="sm" variant="outline" className="w-full">
        <Link href={`/deploy/${deployment.id}`}>Details</Link>
      </Button>
    </div>
  );
}

export function DeploymentsList() {
  const [projectFilter, setProjectFilter] = useState("");
  const [branchFilter, setBranchFilter] = useState("");
  const [actorFilter, setActorFilter] = useState("");

  const filtered = useMemo(() => {
    const project = projectFilter.trim().toLowerCase();
    const branch = branchFilter.trim().toLowerCase();
    const actor = actorFilter.trim().toLowerCase();

    return deployments.filter((d) => {
      const matchesProject = !project || d.project.toLowerCase().includes(project);
      const matchesBranch = !branch || d.branch.toLowerCase().includes(branch);
      const matchesActor = !actor || d.actor.toLowerCase().includes(actor);
      return matchesProject && matchesBranch && matchesActor;
    });
  }, [projectFilter, branchFilter, actorFilter]);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 md:grid-cols-3">
          <Input
            placeholder="Filter by project"
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
          />
          <Input
            placeholder="Filter by branch"
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
          />
          <Input
            placeholder="Filter by actor"
            value={actorFilter}
            onChange={(e) => setActorFilter(e.target.value)}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Deployment List</CardTitle>
          <span className="text-[10px] text-dim">
            {filtered.length} of {deployments.length}
          </span>
        </CardHeader>
        <CardContent className="pt-0">
          {filtered.length === 0 ? (
            <EmptyState
              title="No deployments match"
              description="Try clearing filters or create a new deployment."
              action={<CreateDeploymentDialog triggerLabel="Create Deployment" />}
            />
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Project</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Branch</TableHead>
                      <TableHead>Commit</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((deployment) => (
                      <TableRow key={deployment.id}>
                        <TableCell>
                          <div>
                            <p className="text-xs text-foreground">{deployment.project}</p>
                            <p className="text-[10px] text-dim">{deployment.id}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={statusBadgeVariant(deployment.status)}>
                            {formatStatusLabel(deployment.status)}
                          </Badge>
                        </TableCell>
                        <TableCell>{deployment.branch}</TableCell>
                        <TableCell>{deployment.commit}</TableCell>
                        <TableCell>{deployment.createdAt}</TableCell>
                        <TableCell>{deployment.duration}</TableCell>
                        <TableCell>
                          <Button asChild size="sm" variant="outline">
                            <Link href={`/deploy/${deployment.id}`}>Details</Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="space-y-2 md:hidden">
                {filtered.map((deployment) => (
                  <DeploymentCard key={deployment.id} deployment={deployment} />
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </>
  );
}
