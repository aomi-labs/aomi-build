"use client";

import { useCallback, useEffect, useRef } from "react";
import { Icon } from "@/components/icons/icon";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ActionPill = {
  label: string;
  hint?: string;
  action?: string;
};

type ChatInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  placeholder?: string;
  actionPills?: ActionPill[];
  onActionPillClick?: (action: string) => void;
  modelLabel?: string;
  onModelChange?: (model: string) => void;
  workspaceLabel?: string;
  onWorkspaceChange?: (workspace: string) => void;
  runtime?: "local" | "cloud";
  onRuntimeChange?: (runtime: "local" | "cloud") => void;
  compact?: boolean;
  showContextStrip?: boolean;
  footerHint?: string;
};

const MODELS = ["Auto", "Composer 2.5 Fast", "claude-sonnet-4", "gpt-5"];
const WORKSPACES = ["aomi", "personal", "team"];

export function ChatInput({
  value,
  onChange,
  onSubmit,
  disabled,
  isLoading,
  placeholder = "Plan, @ for context, / for skills…",
  actionPills,
  onActionPillClick,
  modelLabel = "Auto",
  onModelChange,
  workspaceLabel = "aomi",
  onWorkspaceChange,
  runtime = "local",
  onRuntimeChange,
  compact = false,
  showContextStrip = true,
  footerHint = "Ask Aomi to resume a prior build session or summarize across builds.",
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, compact ? 140 : 180)}px`;
  }, [compact]);

  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab" && e.shiftKey) {
        e.preventDefault();
        onActionPillClick?.("plan");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onActionPillClick]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (!disabled && value.trim()) onSubmit();
      }
    },
    [disabled, value, onSubmit]
  );

  const canSend = Boolean(value.trim()) && !disabled;

  return (
    <div className="w-full">
      {showContextStrip && (
        <div className="mb-2.5 flex items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className="context-chip">
                {workspaceLabel}
                <Icon name="chevronDown" className="size-3 opacity-60" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Workspace</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                value={workspaceLabel}
                onValueChange={onWorkspaceChange}
              >
                {WORKSPACES.map((ws) => (
                  <DropdownMenuRadioItem key={ws} value={ws}>
                    {ws}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className="context-chip">
                <Icon name="laptop" className="size-3.5 opacity-70" />
                {runtime === "local" ? "Local" : "Cloud"}
                <Icon name="chevronDown" className="size-3 opacity-60" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Runtime</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                value={runtime}
                onValueChange={(v) => onRuntimeChange?.(v as "local" | "cloud")}
              >
                <DropdownMenuRadioItem value="local">Local</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="cloud">Cloud</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}

      <div
        className={cn(
          "composer-surface",
          compact ? "px-3.5 py-3" : "px-4 py-3.5"
        )}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          rows={compact ? 2 : 3}
          className={cn(
            "w-full resize-none bg-transparent text-[14px] leading-relaxed text-foreground outline-none placeholder:text-dim disabled:opacity-50",
            compact ? "min-h-[48px]" : "min-h-[80px]"
          )}
        />

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-subtle transition-all duration-150 hover:border-border-hover hover:bg-accent-hover hover:text-foreground"
                  aria-label="Add context"
                >
                  <Icon name="plus" className="size-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Add context</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => onChange(`${value}@project `)}>
                  Reference project
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onChange(`${value}@deployment `)}>
                  Reference deployment
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onChange(`${value}/template `)}>
                  Insert template
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="context-chip rounded-full border border-transparent px-2.5 py-1"
                >
                  {modelLabel}
                  <Icon name="chevronDown" className="size-3 opacity-60" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Model</DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={modelLabel}
                  onValueChange={onModelChange}
                >
                  {MODELS.map((model) => (
                    <DropdownMenuRadioItem key={model} value={model}>
                      {model}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <button
            type="button"
            onClick={onSubmit}
            disabled={!canSend}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full transition-all duration-150",
              canSend
                ? "bg-primary text-primary-foreground shadow-sm hover:bg-brand-hover hover:scale-[1.03]"
                : "bg-surface-3 text-dim"
            )}
            aria-label="Send message"
          >
            {isLoading ? (
              <Icon name="loader" spin className="size-4" />
            ) : (
              <Icon name="arrowUp" className="size-4" />
            )}
          </button>
        </div>
      </div>

      {actionPills && actionPills.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {actionPills.map((pill) => (
            <button
              key={pill.label}
              type="button"
              onClick={() => onActionPillClick?.(pill.action ?? pill.label)}
              className="action-pill"
            >
              {pill.label}
              {pill.hint ? (
                <span className="text-[11px] text-dim">{pill.hint}</span>
              ) : null}
            </button>
          ))}
        </div>
      )}

      {footerHint && (
        <p className="mt-4 text-center text-[12px] leading-relaxed text-dim">
          {footerHint}
        </p>
      )}
    </div>
  );
}
