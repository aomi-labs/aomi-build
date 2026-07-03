"use client";

import { Icon } from "@/components/icons/icon";
import { MarkdownContent } from "@/components/build/markdown-content";

export type ChatMessageProps = {
  role: "user" | "assistant" | "system";
  content: string;
  isStreaming?: boolean;
  onStop?: () => void;
  timestamp?: string;
  model?: string;
};

export function ChatMessage({
  role,
  content,
  isStreaming,
  onStop,
  timestamp,
  model,
}: ChatMessageProps) {
  const isUser = role === "user";

  if (isUser) {
    return (
      <div className="group w-full py-4">
        <div className="mx-auto max-w-3xl">
          <div className="mb-1.5 flex items-center gap-2 text-[11px] text-dim">
            <span>You</span>
            {timestamp && <span>{timestamp}</span>}
          </div>
          <div className="text-[13px] leading-relaxed text-foreground">
            {content}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group w-full border-b border-border/60 py-5">
      <div className="mx-auto max-w-3xl">
        <div className="mb-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Icon name="agents" className="size-3" />
          <span className="font-medium text-subtle">Agent</span>
          {model && <span>{model}</span>}
          {timestamp && <span>{timestamp}</span>}
        </div>

        <MarkdownContent content={content} />
        {isStreaming && (
          <span className="mt-1 inline-block h-4 w-[2px] animate-pulse bg-foreground/60" />
        )}

        {!isUser && isStreaming && onStop && (
          <button
            onClick={onStop}
            className="mt-3 flex items-center gap-1.5 rounded-md border border-border bg-surface-1 px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <Icon name="stop" className="size-2.5" />
            Stop
          </button>
        )}
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="w-full border-b border-border/60 py-5">
      <div className="mx-auto max-w-3xl">
        <div className="mb-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Icon name="agents" className="size-3" />
          <span>Agent</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:0ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}
