"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import {
  defaultStreamTemplate,
  generatedFileTree,
  mockBuildResponse,
  type BuildFileNode,
  type BuildMessage,
  type BuildSession,
  type BuildStreamEvent,
} from "@/lib/domains/build-sessions";
import {
  emptySessions,
  findSessionById,
  loadPersistedSessions,
  mergeSessions,
  savePersistedSession,
  subscribeBuildSessions,
} from "@/lib/build-session-storage";

function nowTime() {
  const d = new Date();
  return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
}

function nowStamp() {
  const d = new Date();
  return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}:${d.getSeconds().toString().padStart(2, "0")}`;
}

function relativeUpdatedAt() {
  return "just now";
}

const stageMessages: Record<BuildStreamEvent["stage"], string> = {
  plan: "Analyzing prompt and selecting template.",
  generate: "Generating project files and Smithers configuration.",
  validate: "Running compile, lint, and type checks.",
  ready: "Build artifacts ready. Deploy configuration generated.",
};

export function useBuildSession() {
  const persistedSessions = useSyncExternalStore(
    subscribeBuildSessions,
    loadPersistedSessions,
    () => emptySessions
  );
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<BuildMessage[]>([]);
  const [streamEvents, setStreamEvents] = useState<BuildStreamEvent[]>([]);
  const [fileTree, setFileTree] = useState<BuildFileNode[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const [deployReady, setDeployReady] = useState(false);
  const [deploymentId, setDeploymentId] = useState<string | null>(null);
  const [showStreamInThread, setShowStreamInThread] = useState(false);

  const recentSessions = mergeSessions(persistedSessions);

  const loadSession = useCallback(
    (sessionId: string) => {
      const session = findSessionById(sessionId, persistedSessions);
      if (!session) return;
      setActiveSessionId(sessionId);
      setMessages(session.messages);
      setStreamEvents(session.streamEvents);
      setFileTree(session.fileTree);
      setDeployReady(session.status === "healthy");
      setDeploymentId(session.deploymentId ?? null);
      setShowStreamInThread(false);
      setIsGenerating(false);
      setStreamingMessageId(null);
    },
    [persistedSessions]
  );

  const startNewSession = useCallback(() => {
    setActiveSessionId(null);
    setMessages([]);
    setStreamEvents([]);
    setFileTree([]);
    setDeployReady(false);
    setDeploymentId(null);
    setShowStreamInThread(false);
    setIsGenerating(false);
    setStreamingMessageId(null);
  }, []);

  const runBuildPipeline = useCallback(
    (userText: string, onAssistantReady: (msg: BuildMessage) => void) => {
      const sessionId = `run_${Date.now()}`;
      const userMsg: BuildMessage = {
        id: `u_${Date.now()}`,
        role: "user",
        content: userText,
        timestamp: nowTime(),
      };

      setActiveSessionId(sessionId);
      setMessages([userMsg]);
      setIsGenerating(true);
      setShowStreamInThread(true);
      setDeployReady(false);
      setDeploymentId(null);

      const initial = defaultStreamTemplate.map((e) => ({ ...e }));
      setStreamEvents(initial);
      setFileTree([]);

      const stages: BuildStreamEvent["stage"][] = [
        "plan",
        "generate",
        "validate",
        "ready",
      ];

      let finalMessages: BuildMessage[] = [userMsg];
      let finalStreamEvents = initial;
      let finalFileTree: BuildFileNode[] = [];

      stages.forEach((stage, index) => {
        setTimeout(() => {
          setStreamEvents((prev) => {
            const next = prev.map((e) => {
              if (e.stage === stage) {
                return {
                  ...e,
                  status: "active" as const,
                  time: nowStamp(),
                  message: stageMessages[stage],
                };
              }
              if (stages.indexOf(e.stage) < index && e.status !== "done") {
                return { ...e, status: "done" as const, time: e.time || nowStamp() };
              }
              return e;
            });
            finalStreamEvents = next;
            return next;
          });

          if (stage === "generate") {
            setFileTree(generatedFileTree);
            finalFileTree = generatedFileTree;
          }

          if (stage === "ready") {
            setStreamEvents((prev) => {
              finalStreamEvents = prev.map((e) => ({ ...e, status: "done" as const }));
              return finalStreamEvents;
            });
            setDeployReady(true);
            const newDeploymentId = `dep_${Date.now().toString(36)}`;
            setDeploymentId(newDeploymentId);

            const assistantMsg: BuildMessage = {
              id: `a_${Date.now()}`,
              role: "assistant",
              content: mockBuildResponse,
              timestamp: nowTime(),
              model: "Composer 2.5 Fast",
            };
            finalMessages = [...finalMessages, assistantMsg];
            setMessages(finalMessages);
            onAssistantReady(assistantMsg);

            const title =
              userText.length > 48 ? `${userText.slice(0, 48).trim()}…` : userText.trim();

            const session: BuildSession = {
              id: sessionId,
              title: title || "New build",
              status: "healthy",
              model: "Composer 2.5 Fast",
              updatedAt: relativeUpdatedAt(),
              runtime: "2m 48s",
              deploymentId: newDeploymentId,
              messages: finalMessages,
              streamEvents: finalStreamEvents,
              fileTree: finalFileTree.length ? finalFileTree : generatedFileTree,
            };

            savePersistedSession(session);
          }
        }, (index + 1) * 700);
      });
    },
    []
  );

  const handleStreamComplete = useCallback(() => {
    setIsGenerating(false);
    setStreamingMessageId(null);
    setShowStreamInThread(false);
  }, []);

  const applyTemplate = useCallback((prompt: string) => prompt, []);

  return {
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
    applyTemplate,
    recentSessions,
  };
}
