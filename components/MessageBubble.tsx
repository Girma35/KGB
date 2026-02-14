"use client";

import { useState, useCallback } from "react";

export interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  onPlayAudio?: (text: string) => void;
  ttsEnabled?: boolean;
}

/**
 * Single message bubble with copy and optional play-audio actions.
 * Accessible and animated.
 */
export function MessageBubble({
  role,
  content,
  onPlayAudio,
  ttsEnabled = false,
}: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [content]);

  const isUser = role === "user";

  return (
    <div
      className={`flex w-full justify-${isUser ? "end" : "start"} animate-message-in`}
      role="article"
      aria-label={isUser ? "Your message" : "AI response"}
    >
      <div
        className={`flex flex-col gap-2 max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 shadow-sm ${
          isUser
            ? "bg-primary text-white"
            : "bg-surface dark:bg-dark-surface border border-border dark:border-gray-600 text-text-main dark:text-gray-100"
        }`}
      >
        <p className="text-[15px] leading-relaxed whitespace-pre-wrap break-words">
          {content}
        </p>
        {/* Action buttons: only show for assistant messages */}
        {!isUser && (
          <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Message actions">
            {ttsEnabled && onPlayAudio && (
              <button
                type="button"
                onClick={() => onPlayAudio(content)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                aria-label="Play audio for this message"
              >
                <span aria-hidden>🔊</span>
                <span>Play</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-text-main dark:text-gray-200 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              aria-label={copied ? "Copied to clipboard" : "Copy to clipboard"}
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
