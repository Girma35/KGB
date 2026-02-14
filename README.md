# KGB AI Agent

Hackathon demo: full-stack AI chat app with Next.js (App Router), TypeScript, and Tailwind.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Setup

1. Copy `.env.example` to `.env`.
2. Set your API key and endpoint (see below).

### Using Groq (free)

1. Sign up at [Groq](https://console.groq.com) and create an API key.
2. In `.env`:
   ```
   OPENAI_API_KEY=gsk_your_groq_key_here
   OPENAI_API_BASE_URL=https://api.groq.com/openai/v1
   OPENAI_MODEL=llama-3.1-8b-instant
   ```
3. Run `npm run dev`. No code changes needed—the app is OpenAI-compatible.

Other Groq models: `llama-3.1-70b-versatile`, `mixtral-8x7b-32768`.

### Using OpenAI

Set `OPENAI_API_KEY` to your OpenAI key. Leave `OPENAI_API_BASE_URL` unset (or `https://api.openai.com/v1`) and optionally set `OPENAI_MODEL=gpt-4o-mini`.

## Features

- Chat with an OpenAI-compatible model
- Welcome message on load
- Message bubbles, loading spinner, error UI
- Copy and optional Text-to-Speech (browser TTS) for AI replies
- Microphone button placeholder for future voice input
- Dark mode and settings drawer
- Accessible: keyboard, ARIA, high contrast, screen-reader friendly

## Project structure

- `app/page.tsx` — main chat page
- `app/layout.tsx` — root layout
- `app/api/chat/route.ts` — POST endpoint for chat
- `components/` — ChatContainer, MessageBubble, InputBar, VoiceButton, LoadingSpinner, SettingsPanel
- `lib/aiClient.ts` — OpenAI-compatible API client
- `styles/globals.css` — global and Tailwind styles
# KGB
