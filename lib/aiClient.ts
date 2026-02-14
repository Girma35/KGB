/**
 * AI client for OpenAI-compatible chat API.
 * Used by the /api/chat route to call the LLM.
 */

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface ChatCompletionOptions {
  messages: ChatMessage[];
  apiKey: string;
  baseUrl?: string;
}

/**
 * Calls an OpenAI-compatible chat completion API.
 * Returns the assistant reply text or throws on error.
 */
export async function getChatCompletion({
  messages,
  apiKey,
  baseUrl = "https://api.openai.com/v1",
}: ChatCompletionOptions): Promise<string> {
  const url = `${baseUrl.replace(/\/$/, "")}/chat/completions`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages,
      max_tokens: 1024,
    }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(
      `AI API error ${res.status}: ${errBody || res.statusText}`
    );
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content =
    data.choices?.[0]?.message?.content?.trim() ?? "";
  return content || "I didn't get a response.";
}
