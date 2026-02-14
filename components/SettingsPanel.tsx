"use client";

import { useEffect } from "react";

/**
 * Simple settings drawer: dark mode toggle and TTS toggle.
 * Accessible and minimal.
 */
export interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
  darkMode: boolean;
  onDarkModeChange: (value: boolean) => void;
  ttsEnabled: boolean;
  onTtsChange: (value: boolean) => void;
}

export function SettingsPanel({
  open,
  onClose,
  darkMode,
  onDarkModeChange,
  ttsEnabled,
  onTtsChange,
}: SettingsPanelProps) {
  useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={onClose}
        role="presentation"
        aria-hidden
      />
      <aside
        className="fixed top-0 right-0 h-full w-full max-w-sm bg-surface dark:bg-dark-surface border-l border-border dark:border-gray-600 shadow-xl z-50 p-6 flex flex-col gap-6"
        role="dialog"
        aria-modal="true"
        aria-label="Settings"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-main dark:text-gray-100">
            Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 text-text-secondary dark:text-gray-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            aria-label="Close settings"
          >
            <span className="text-xl" aria-hidden>×</span>
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <label className="flex items-center justify-between gap-4 cursor-pointer">
            <span className="text-text-main dark:text-gray-100 font-medium">
              Dark mode
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={darkMode}
              onClick={() => onDarkModeChange(!darkMode)}
              className={`relative min-w-[52px] min-h-[28px] rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                darkMode ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"
              }`}
              aria-label={darkMode ? "Disable dark mode" : "Enable dark mode"}
            >
              <span
                className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow transition-transform ${
                  darkMode ? "translate-x-6" : "translate-x-0"
                }`}
                aria-hidden
              />
            </button>
          </label>

          <label className="flex items-center justify-between gap-4 cursor-pointer">
            <span className="text-text-main dark:text-gray-100 font-medium">
              Text-to-Speech (play audio)
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={ttsEnabled}
              onClick={() => onTtsChange(!ttsEnabled)}
              className={`relative min-w-[52px] min-h-[28px] rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                ttsEnabled ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"
              }`}
              aria-label={ttsEnabled ? "Disable TTS" : "Enable TTS"}
            >
              <span
                className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow transition-transform ${
                  ttsEnabled ? "translate-x-6" : "translate-x-0"
                }`}
                aria-hidden
              />
            </button>
          </label>
        </div>
      </aside>
    </>
  );
}
