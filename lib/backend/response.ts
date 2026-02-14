import { NextResponse } from "next/server";
import type { ApiErrorBody, ChatResponseBody, HealthResponseBody } from "./types";

/**
 * Returns a JSON success response with status 200.
 */
export function jsonSuccess<T extends Record<string, unknown>>(
  data: T,
  status = 200
): NextResponse<T> {
  return NextResponse.json(data, { status });
}

/**
 * Returns a JSON error response with a consistent { error: string } shape.
 */
export function jsonError(
  message: string,
  status: number = 500
): NextResponse<ApiErrorBody> {
  return NextResponse.json({ error: message }, { status });
}

/**
 * Typed success response for POST /api/chat
 */
export function chatSuccess(reply: string): NextResponse<ChatResponseBody> {
  return jsonSuccess({ reply });
}

/**
 * Typed success response for GET /api/health
 */
export function healthSuccess(): NextResponse<HealthResponseBody> {
  return jsonSuccess({ ok: true });
}

/**
 * Typed health error (e.g. API key missing)
 */
export function healthError(message: string): NextResponse<HealthResponseBody> {
  return NextResponse.json({ ok: false, error: message }, { status: 503 });
}
