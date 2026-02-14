import { healthSuccess, healthError } from "@/lib/backend/response";

/**
 * GET /api/health
 * Returns { ok: true } if the backend is configured (OPENAI_API_KEY set).
 * Returns { ok: false, error: string } with 503 if not configured.
 * Use for readiness checks or status pages.
 */
export async function GET() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return healthError("OPENAI_API_KEY is not set.");
  }
  return healthSuccess();
}
