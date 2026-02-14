"use client";

import { ChatContainer } from "@/components/ChatContainer";

/**
 * Main page: renders the chat UI in a minimal centered layout.
 */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-main dark:bg-dark-bg p-4">
      <div className="w-full h-[90vh] max-h-[800px] rounded-2xl overflow-hidden shadow-xl border border-border dark:border-gray-700 bg-surface dark:bg-dark-surface">
        <ChatContainer />
      </div>
    </div>
  );
}
