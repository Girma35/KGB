"use client";

import { useState, useRef, KeyboardEvent } from "react";
import { VoiceButton } from "./VoiceButton";

export interface InputBarProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

/**
 * Text input + send button + optional microphone.
 * Fully keyboard navigable; Enter sends, Shift+Enter newline.
 */
export function InputBar({
  onSend,
  disabled = false,
  placeholder = "Type a message…",
}: InputBarProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const send = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div
      className="flex items-end gap-2 w-full bg-surface dark:bg-dark-surface border border-border dark:border-gray-600 rounded-2xl p-2 shadow-md"
      role="form"
      aria-label="Chat input"
    >
      <VoiceButton aria-label="Voice input (coming soon)" />
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        rows={1}
        className="flex-1 min-h-[44px] max-h-[200px] py-3 px-4 rounded-xl bg-main dark:bg-dark-bg text-text-main dark:text-gray-100 placeholder:text-text-secondary dark:placeholder:text-gray-500 border-0 resize-none focus:ring-2 focus:ring-primary focus:ring-inset outline-none text-[15px] disabled:opacity-50"
        aria-label="Message input"
        aria-describedby="input-hint"
      />
      <button
        type="button"
        onClick={send}
        disabled={disabled || !value.trim()}
        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-primary hover:bg-primary-hover text-white font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        aria-label="Send message"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      </button>
      <span id="input-hint" className="sr-only">
        Press Enter to send, Shift+Enter for new line.
      </span>
    </div>
  );
}
