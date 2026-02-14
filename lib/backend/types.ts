/**
 * Backend API types for chat and shared responses.
 */

export type ChatRole = "user" | "assistant" | "system";

export interface ChatMessageInput {
  role: string;
  content: string;
}

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

/** POST /api/chat request body */
export interface ChatRequestBody {
  messages: ChatMessageInput[];
}

/** Successful POST /api/chat response */
export interface ChatResponseBody {
  reply: string;
}

/** Error response shape for all API routes */
export interface ApiErrorBody {
  error: string;
}

/** GET /api/health response */
export interface HealthResponseBody {
  ok: boolean;
  error?: string;
}
