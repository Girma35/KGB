import { NextRequest, NextResponse } from "next/server";
import { getChatCompletion } from "@/lib/aiClient";

/**
 * POST /api/chat
 * Body: { messages: { role: string, content: string }[] }
 * Returns: { reply: string } or { error: string }
 */
export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API key not configured. Set OPENAI_API_KEY in .env." },
        { status: 503 }
      );
    }

    const body = await request.json();
    if (!body || !Array.isArray(body.messages)) {
      return NextResponse.json(
        { error: "Invalid request: expected { messages: [...] }" },
        { status: 400 }
      );
    }

    const messages = body.messages as { role: string; content: string }[];
    const valid = messages.every(
      (m) =>
        typeof m === "object" &&
        m !== null &&
        typeof m.role === "string" &&
        typeof m.content === "string"
    );
    if (!valid) {
      return NextResponse.json(
        { error: "Each message must have role and content strings." },
        { status: 400 }
      );
    }

    const reply = await getChatCompletion({
      messages: messages.map((m) => ({
        role: m.role as "user" | "assistant" | "system",
        content: m.content,
      })),
      apiKey,
      baseUrl: process.env.OPENAI_API_BASE_URL,
    });

    return NextResponse.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
