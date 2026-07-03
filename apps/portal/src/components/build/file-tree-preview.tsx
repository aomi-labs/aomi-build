"use client";

import { Icon } from "@/components/icons/icon";
import type { BuildFileNode } from "@/lib/domains/build-sessions";
import { cn } from "@/lib/utils";

function FileTreeNode({
  node,
  depth = 0,
}: {
  node: BuildFileNode;
  depth?: number;
}) {
  const isFolder = node.type === "folder";
  const name = node.path.split("/").pop() ?? node.path;

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-1.5 rounded px-1.5 py-1 text-[12px]",
          depth > 0 && "ml-3"
        )}
        style={{ paddingLeft: depth * 12 + 6 }}
      >
        {isFolder ? (
          <Icon name="folder" className="size-3.5 shrink-0 text-warning" />
        ) : (
          <Icon name="file" className="size-3.5 shrink-0 text-link" />
        )}
        <span className={cn(isFolder ? "text-foreground" : "text-subtle")}>
          {name}
        </span>
        {isFolder && <Icon name="chevronRight" className="ml-auto size-3 text-dim" />}
      </div>
      {node.children?.map((child) => (
        <FileTreeNode key={child.path} node={child} depth={depth + 1} />
      ))}
    </div>
  );
}

type FileTreePreviewProps = {
  tree: BuildFileNode[];
  className?: string;
};

export function FileTreePreview({ tree, className }: FileTreePreviewProps) {
  if (!tree.length) {
    return (
      <div className={cn("panel-inset p-4 text-center", className)}>
        <p className="text-[12px] text-dim">Files appear as the agent generates.</p>
      </div>
    );
  }

  return (
    <div className={cn("panel-inset overflow-hidden p-2", className)}>
      <p className="mb-2 px-1.5 text-[11px] font-medium uppercase tracking-wide text-dim">
        Generated files
      </p>
      {tree.map((node) => (
        <FileTreeNode key={node.path} node={node} />
      ))}
    </div>
  );
}
