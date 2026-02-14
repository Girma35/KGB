import type { ChatMessage, ChatRole } from "./types";

const ALLOWED_ROLES: ChatRole[] = ["user", "assistant", "system"];

const MAX_MESSAGES = 50;
const MAX_CONTENT_LENGTH = 32_000;

/**
 * Validates and normalizes the chat request body.
 * Returns an array of ChatMessage for the AI client.
 * Throws a string error message if validation fails.
 */
export function validateChatRequest(body: unknown): ChatMessage[] {
  if (!body || typeof body !== "object") {
    throw "Invalid request: expected a JSON object.";
  }

  const { messages } = body as { messages?: unknown };
  if (!Array.isArray(messages)) {
    throw "Invalid request: expected { messages: [...] }.";
  }

  if (messages.length === 0) {
    throw "Invalid request: messages array cannot be empty.";
  }

  if (messages.length > MAX_MESSAGES) {
    throw `Invalid request: at most ${MAX_MESSAGES} messages allowed.`;
  }

  const out: ChatMessage[] = [];
  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    if (!m || typeof m !== "object") {
      throw `Invalid request: message at index ${i} must be an object.`;
    }
    const { role, content } = m as { role?: unknown; content?: unknown };
    if (typeof role !== "string" || !ALLOWED_ROLES.includes(role as ChatRole)) {
      throw `Invalid request: message at index ${i} must have role one of: ${ALLOWED_ROLES.join(", ")}.`;
    }
    if (typeof content !== "string") {
      throw `Invalid request: message at index ${i} must have string content.`;
    }
    const trimmed = content.trim();
    if (trimmed.length > MAX_CONTENT_LENGTH) {
      throw `Invalid request: message at index ${i} content exceeds ${MAX_CONTENT_LENGTH} characters.`;
    }
    out.push({ role: role as ChatRole, content: trimmed });
  }

  return out;
}
