"use client";

import { useState, useEffect, useCallback } from "react";
import { MessageBubble } from "./MessageBubble";
import { InputBar } from "./InputBar";
import { LoadingSpinner } from "./LoadingSpinner";
import { SettingsPanel } from "./SettingsPanel";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm your AI agent. Ask me anything — I'm here to help. Type a message below to get started.",
};

/**
 * Pluggable TTS: use browser SpeechSynthesis when enabled.
 * Replace this with another service (e.g. API) if needed.
 */
function speakWithTTS(text: string): void {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.95;
  u.pitch = 1;
  window.speechSynthesis.speak(u);
}

/**
 * Chat container: holds message list, input, loading, error, and settings.
 * Chat history lives in component state; no external store.
 */
export function ChatContainer() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(false);

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Optional: respect system preference on first load
  useEffect(() => {
    const m = window.matchMedia("(prefers-color-scheme: dark)");
    setDarkMode(m.matches);
  }, []);

  // Welcome message on first load
  useEffect(() => {
    setMessages([WELCOME_MESSAGE]);
  }, []);

  const handleSend = useCallback(async (text: string) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setError(null);

    try {
      const history = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Request failed");
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.reply ?? "",
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [messages]);

  const handlePlayAudio = useCallback((text: string) => {
    speakWithTTS(text);
  }, []);

  return (
    <div className="flex flex-col h-screen max-w-3xl mx-auto bg-main dark:bg-dark-bg">
      {/* Header with title and settings */}
      <header className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-b border-border dark:border-gray-700 bg-surface dark:bg-dark-surface shadow-sm">
        <h1 className="text-lg font-semibold text-text-main dark:text-gray-100">
          KGB AI Agent
        </h1>
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary dark:text-gray-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          aria-label="Open settings"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </header>

      {/* Messages area */}
      <main
        className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4"
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
      >
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            role={msg.role}
            content={msg.content}
            onPlayAudio={handlePlayAudio}
            ttsEnabled={ttsEnabled}
          />
        ))}
        {loading && <LoadingSpinner />}
        {error && (
          <div
            className="rounded-2xl px-4 py-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 text-sm animate-message-in"
            role="alert"
          >
            {error}
          </div>
        )}
      </main>

      {/* Input */}
      <footer className="flex-shrink-0 p-4 border-t border-border dark:border-gray-700 bg-surface dark:bg-dark-surface">
        <InputBar onSend={handleSend} disabled={loading} />
      </footer>

      <SettingsPanel
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        darkMode={darkMode}
        onDarkModeChange={setDarkMode}
        ttsEnabled={ttsEnabled}
        onTtsChange={setTtsEnabled}
      />
    </div>
  );
}
