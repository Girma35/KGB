import { NextRequest } from "next/server";
import { getChatCompletion } from "@/lib/aiClient";
import { validateChatRequest } from "@/lib/backend/validate";
import {
  chatSuccess,
  jsonError,
} from "@/lib/backend/response";

/**
 * POST /api/chat
 * Body: { messages: { role: "user"|"assistant"|"system", content: string }[] }
 * Returns: { reply: string } or { error: string }
 */
export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return jsonError(
      "OpenAI API key not configured. Set OPENAI_API_KEY in .env.",
      503
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body.", 400);
  }

  let messages;
  try {
    messages = validateChatRequest(body);
  } catch (err) {
    const message = typeof err === "string" ? err : "Invalid request.";
    return jsonError(message, 400);
  }

  try {
    const reply = await getChatCompletion({
      messages,
      apiKey,
      baseUrl: process.env.OPENAI_API_BASE_URL,
      model: process.env.OPENAI_MODEL,
      maxTokens: process.env.OPENAI_MAX_TOKENS
        ? parseInt(process.env.OPENAI_MAX_TOKENS, 10)
        : undefined,
    });
    return chatSuccess(reply);
  } catch (err) {
    const message = err instanceof Error ? err.message : "AI request failed.";
    return jsonError(message, 500);
  }
}
