"use client";

import type { BuildTemplate } from "@/lib/mock-data";
import { Icon } from "@/components/icons/icon";

type TemplateGalleryProps = {
  templates: BuildTemplate[];
  onSelect: (template: BuildTemplate) => void;
};

export function TemplateGallery({ templates, onSelect }: TemplateGalleryProps) {
  return (
    <div className="mt-8 w-full">
      <div className="mb-3 flex items-center gap-2 text-[12px] font-medium text-subtle">
        <Icon name="template" className="size-3.5 text-dim" />
        Start from a template
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {templates.map((template) => (
          <button
            key={template.id}
            type="button"
            onClick={() => onSelect(template)}
            className="panel-row text-left transition-colors hover:border-border-hover hover:bg-accent-hover/40"
          >
            <p className="text-[13px] font-medium text-foreground">{template.name}</p>
            <p className="mt-0.5 line-clamp-2 text-[11px] text-subtle">{template.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
