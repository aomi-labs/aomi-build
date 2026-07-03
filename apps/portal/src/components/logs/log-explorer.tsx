"use client";

import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { logEntries, streamLines, type LogEntry, type LogLevel } from "@/lib/domains/logs";
import { deployments } from "@/lib/domains/deployments";
import { projects } from "@/lib/domains/projects";
import { cn } from "@/lib/utils";

const levelColors: Record<LogLevel, string> = {
  info: "text-link",
  warn: "text-warning",
  error: "text-negative",
  debug: "text-dim",
};

type LogExplorerProps = {
  /** Deployment id from a deep link (e.g. /logs?deployment=dep_…) */
  initialDeployment?: string;
};

export function LogExplorer({ initialDeployment }: LogExplorerProps) {
  const [query, setQuery] = useState("");
  const [project, setProject] = useState("all");
  const [level, setLevel] = useState<LogLevel | "all">("all");
  const [deployment, setDeployment] = useState(initialDeployment ?? "all");
  const [liveLines, setLiveLines] = useState<string[]>([]);
  const [streaming, setStreaming] = useState(true);

  useEffect(() => {
    if (!streaming) return;
    let idx = 0;
    const interval = setInterval(() => {
      setLiveLines((prev) => {
        const next = [...prev, streamLines[idx % streamLines.length]];
        return next.slice(-8);
      });
      idx += 1;
    }, 3000);
    return () => clearInterval(interval);
  }, [streaming]);

  const filtered = useMemo(() => {
    return logEntries.filter((entry) => {
      const matchesProject = project === "all" || entry.project === project;
      const matchesLevel = level === "all" || entry.level === level;
      const matchesDeployment = deployment === "all" || entry.deployment === deployment;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        entry.message.toLowerCase().includes(q) ||
        entry.project.toLowerCase().includes(q) ||
        (entry.agent?.toLowerCase().includes(q) ?? false);
      return matchesProject && matchesLevel && matchesDeployment && matchesQuery;
    });
  }, [query, project, level, deployment]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
        <Input
          placeholder="Search logs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="lg:max-w-xs"
        />
        <Select value={project} onValueChange={setProject}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All projects</SelectItem>
            {projects.map((p) => (
              <SelectItem key={p.id} value={p.name}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={level} onValueChange={(v) => setLevel(v as LogLevel | "all")}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All levels</SelectItem>
            <SelectItem value="info">Info</SelectItem>
            <SelectItem value="warn">Warn</SelectItem>
            <SelectItem value="error">Error</SelectItem>
            <SelectItem value="debug">Debug</SelectItem>
          </SelectContent>
        </Select>
        <Select value={deployment} onValueChange={setDeployment}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Deployment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All deployments</SelectItem>
            {deployments.map((d) => (
              <SelectItem key={d.id} value={d.id}>
                {d.project} · {d.commit}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <button
          type="button"
          onClick={() => setStreaming((s) => !s)}
          className={cn(
            "rounded-md border px-3 py-1.5 text-[12px]",
            streaming
              ? "border-positive/40 bg-positive/10 text-positive"
              : "border-border text-dim"
          )}
        >
          {streaming ? "Live ●" : "Paused"}
        </button>
      </div>

      {streaming && liveLines.length > 0 && (
        <div className="panel p-3 font-mono text-[11px] text-subtle">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-dim">
            Live stream
          </p>
          {liveLines.map((line, i) => (
            <p key={`live-${i}`} className="text-link">
              {line}
            </p>
          ))}
        </div>
      )}

      <div className="panel max-h-[480px] overflow-y-auto p-3 font-mono text-[11px]">
        {filtered.length === 0 ? (
          <p className="text-dim">No logs match your filters.</p>
        ) : (
          filtered.map((entry) => (
            <LogLine key={entry.id} entry={entry} />
          ))
        )}
      </div>
    </div>
  );
}

function LogLine({ entry }: { entry: LogEntry }) {
  return (
    <p className="mb-1 leading-relaxed">
      <span className="text-dim">[{entry.timestamp}]</span>{" "}
      <span className={levelColors[entry.level]}>{entry.level.toUpperCase()}</span>{" "}
      <span className="text-subtle">{entry.project}</span>
      {entry.agent ? <span className="text-dim"> / {entry.agent}</span> : null}
      <span className="text-foreground"> — {entry.message}</span>
    </p>
  );
}
