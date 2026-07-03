"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/icons/icon";
import { BuildLayout } from "@/components/layout/build-layout";
import { Badge } from "@/components/ui/badge";
import { ChatMessage, TypingIndicator } from "@/components/build/chat-message";
import { ChatInput } from "@/components/build/chat-input";
import { BuildStreamTimeline } from "@/components/build/build-stream-timeline";
import { CustomizePanel } from "@/components/build/customize-panel";
import { DeployHandoffBanner } from "@/components/build/deploy-handoff-banner";
import { FileTreePreview } from "@/components/build/file-tree-preview";
import { SessionRail } from "@/components/build/session-rail";
import { TemplateGallery } from "@/components/build/template-gallery";
import { useStreamingText } from "@/hooks/use-streaming-text";
import { useBuildSession } from "@/hooks/use-build-session";
import { buildTemplates } from "@/lib/mock-data";
import { formatStatusLabel, statusBadgeVariant } from "@/lib/status";
import { cn } from "@/lib/utils";

const actionPills = [
  { label: "Plan New Idea", hint: "⇧Tab", action: "plan" },
  { label: "Multitask", action: "multitask" },
];

function StreamingMessage({
  content,
  onDone,
  model,
}: {
  content: string;
  onDone: () => void;
  model?: string;
}) {
  const { displayed, isStreaming, skipToEnd } = useStreamingText(content, true);

  useEffect(() => {
    if (!isStreaming && displayed) onDone();
  }, [isStreaming, displayed, onDone]);

  return (
    <ChatMessage
      role="assistant"
      content={displayed}
      isStreaming={isStreaming}
      onStop={skipToEnd}
      model={model}
    />
  );
}

function ContextPanelSection({
  title,
  icon,
  children,
}: {
  title: string;
  icon: IconName;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-2">
      <div className="flex items-center gap-1.5 px-1 text-[12px] font-medium text-subtle">
        <Icon name={icon} className="size-3.5 text-dim" />
        {title}
      </div>
      {children}
    </section>
  );
}

function ModeToggle({
  mode,
  onModeChange,
}: {
  mode: "compose" | "customize";
  onModeChange: (mode: "compose" | "customize") => void;
}) {
  return (
    <div className="inline-flex rounded-md border border-border bg-surface-1 p-0.5">
      <button
        type="button"
        onClick={() => onModeChange("compose")}
        className={cn(
          "rounded px-2.5 py-1 text-[12px] transition-all duration-150",
          mode === "compose"
            ? "bg-accent-selected text-foreground"
            : "text-dim hover:bg-accent-hover hover:text-subtle"
        )}
      >
        Compose
      </button>
      <button
        type="button"
        onClick={() => onModeChange("customize")}
        className={cn(
          "rounded px-2.5 py-1 text-[12px] transition-all duration-150",
          mode === "customize"
            ? "bg-accent-selected text-foreground"
            : "text-dim hover:bg-accent-hover hover:text-subtle"
        )}
      >
        Customize
      </button>
    </div>
  );
}

export default function BuildPage() {
  const [mode, setMode] = useState<"compose" | "customize">("compose");
  const [input, setInput] = useState("");
  const [railOpen, setRailOpen] = useState(false);
  const [modelLabel, setModelLabel] = useState("Auto");
  const [workspaceLabel, setWorkspaceLabel] = useState("aomi");
  const [runtime, setRuntime] = useState<"local" | "cloud">("local");
  const scrollRef = useRef<HTMLDivElement>(null);

  const {
    activeSessionId,
    messages,
    streamEvents,
    fileTree,
    isGenerating,
    streamingMessageId,
    setStreamingMessageId,
    deployReady,
    deploymentId,
    showStreamInThread,
    loadSession,
    startNewSession,
    runBuildPipeline,
    handleStreamComplete,
    recentSessions,
  } = useBuildSession();

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessageId, showStreamInThread, deployReady, scrollToBottom]);

  const handleSend = useCallback(() => {
    const text = input.trim();
    if (!text || isGenerating) return;
    setInput("");
    setMode("compose");

    runBuildPipeline(text, (assistantMsg) => {
      setStreamingMessageId(assistantMsg.id);
    });
  }, [input, isGenerating, runBuildPipeline, setStreamingMessageId]);

  const handleStreamDone = useCallback(() => {
    handleStreamComplete();
  }, [handleStreamComplete]);

  const handleActionPill = useCallback((action: string) => {
    if (action === "plan") {
      setInput("Help me plan a new agent idea: ");
    } else if (action === "multitask") {
      setInput("Run these build tasks in parallel: ");
    }
  }, []);

  const handleTemplateSelect = useCallback((template: (typeof buildTemplates)[0]) => {
    setInput(`Build a ${template.name.toLowerCase()}: ${template.description}`);
    setMode("compose");
  }, []);

  const handleSelectSession = useCallback(
    (id: string) => {
      loadSession(id);
      setMode("compose");
      setRailOpen(false);
    },
    [loadSession]
  );

  const handleNewSession = useCallback(() => {
    startNewSession();
    setMode("compose");
    setInput("");
    setRailOpen(false);
  }, [startNewSession]);

  const isEmpty = messages.length === 0;

  const sessionRail = (
    <SessionRail
      sessions={recentSessions}
      activeSessionId={activeSessionId}
      mode={mode}
      onNewSession={handleNewSession}
      onCustomize={() => {
        setMode("customize");
        setRailOpen(false);
      }}
      onSelectSession={handleSelectSession}
      className="h-full"
    />
  );

  const topBar = <ModeToggle mode={mode} onModeChange={setMode} />;

  return (
    <BuildLayout
      sidebar={sessionRail}
      railOpen={railOpen}
      onRailToggle={() => setRailOpen((o) => !o)}
      onRailClose={() => setRailOpen(false)}
      topBar={isEmpty || mode === "customize" ? topBar : undefined}
    >
      <div className="flex h-full min-h-0 w-full">
        <div className="hidden xl:flex">{sessionRail}</div>

        <section className="flex min-w-0 flex-1 flex-col bg-background">
          {!isEmpty && mode === "compose" && (
            <div className="hidden h-10 items-center justify-between border-b border-border px-4 sm:flex">
              <ModeToggle mode={mode} onModeChange={setMode} />
              <div className="flex items-center gap-2 text-[11px] text-dim">
                <Badge variant="secondary">Smithers</Badge>
                <span>{runtime === "local" ? "Local" : "Cloud"}</span>
              </div>
            </div>
          )}

          {mode === "compose" ? (
            <div className="flex min-h-0 flex-1">
              <div className="flex min-w-0 flex-1 flex-col">
                <div ref={scrollRef} className="flex-1 overflow-y-auto">
                  {isEmpty ? (
                    <div className="flex h-full items-center justify-center px-4 py-10">
                      <div className="w-full max-w-[640px]">
                        <ChatInput
                          value={input}
                          onChange={setInput}
                          onSubmit={handleSend}
                          disabled={isGenerating}
                          isLoading={isGenerating}
                          actionPills={actionPills}
                          onActionPillClick={handleActionPill}
                          modelLabel={modelLabel}
                          onModelChange={setModelLabel}
                          workspaceLabel={workspaceLabel}
                          onWorkspaceChange={setWorkspaceLabel}
                          runtime={runtime}
                          onRuntimeChange={setRuntime}
                        />
                        <TemplateGallery
                          templates={buildTemplates}
                          onSelect={handleTemplateSelect}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="px-4">
                      {messages.map((msg) => {
                        if (streamingMessageId === msg.id) {
                          return (
                            <StreamingMessage
                              key={msg.id}
                              content={msg.content}
                              model={msg.model}
                              onDone={handleStreamDone}
                            />
                          );
                        }
                        return (
                          <ChatMessage
                            key={msg.id}
                            role={msg.role}
                            content={msg.content}
                            timestamp={msg.timestamp}
                            model={msg.model}
                          />
                        );
                      })}

                      {showStreamInThread && (
                        <div className="mx-auto my-4 max-w-3xl">
                          <BuildStreamTimeline events={streamEvents} />
                        </div>
                      )}

                      {deployReady && deploymentId && (
                        <DeployHandoffBanner deploymentId={deploymentId} />
                      )}

                      {isGenerating && !streamingMessageId && <TypingIndicator />}
                    </div>
                  )}
                </div>

                {!isEmpty && (
                  <div className="border-t border-border p-4">
                    <div className="mx-auto max-w-3xl">
                      <ChatInput
                        value={input}
                        onChange={setInput}
                        onSubmit={handleSend}
                        disabled={isGenerating}
                        isLoading={isGenerating}
                        compact
                        showContextStrip={false}
                        footerHint=""
                        actionPills={actionPills}
                        onActionPillClick={handleActionPill}
                        modelLabel={modelLabel}
                        onModelChange={setModelLabel}
                      />
                    </div>
                  </div>
                )}
              </div>

              {!isEmpty && (
                <aside className="hidden w-[300px] shrink-0 flex-col gap-4 overflow-y-auto border-l border-border bg-surface-1/40 p-3 lg:flex">
                  <ContextPanelSection title="Build History" icon="history">
                    <div className="space-y-1">
                      {recentSessions.map((session) => (
                        <button
                          key={session.id}
                          type="button"
                          onClick={() => handleSelectSession(session.id)}
                          className="panel-row w-full text-left"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-[13px] text-foreground">
                              {session.title}
                            </p>
                            <Badge variant={statusBadgeVariant(session.status)}>
                              {formatStatusLabel(session.status)}
                            </Badge>
                          </div>
                          <p className="mt-0.5 text-[11px] text-dim">
                            {session.model} · {session.updatedAt}
                          </p>
                        </button>
                      ))}
                    </div>
                  </ContextPanelSection>

                  <ContextPanelSection title="Templates" icon="template">
                    <div className="space-y-1">
                      {buildTemplates.slice(0, 4).map((template) => (
                        <button
                          key={template.id}
                          type="button"
                          onClick={() => handleTemplateSelect(template)}
                          className="panel-row w-full text-left"
                        >
                          <p className="text-[13px] text-foreground">
                            {template.name}
                          </p>
                          <p className="mt-0.5 text-[12px] text-subtle">
                            {template.description}
                          </p>
                        </button>
                      ))}
                    </div>
                  </ContextPanelSection>

                  <ContextPanelSection title="Build Stream" icon="history">
                    <BuildStreamTimeline events={streamEvents} compact />
                  </ContextPanelSection>

                  <ContextPanelSection title="Files" icon="files">
                    <FileTreePreview tree={fileTree} />
                  </ContextPanelSection>
                </aside>
              )}
            </div>
          ) : (
            <CustomizePanel />
          )}
        </section>
      </div>
    </BuildLayout>
  );
}
