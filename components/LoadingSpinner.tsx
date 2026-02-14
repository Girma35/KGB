"use client";

/**
 * Accessible loading spinner shown while waiting for AI response.
 */
export function LoadingSpinner() {
  return (
    <div
      className="flex items-center gap-2 py-3 px-4 rounded-2xl bg-surface dark:bg-dark-surface border border-border dark:border-gray-600 shadow-sm max-w-[85%] animate-message-in"
      role="status"
      aria-live="polite"
      aria-label="Waiting for AI response"
    >
      <span
        className="h-5 w-5 border-2 border-primary border-t-transparent rounded-full animate-spin"
        aria-hidden
      />
      <span className="text-sm text-text-secondary dark:text-gray-400">
        Thinking…
      </span>
    </div>
  );
}
