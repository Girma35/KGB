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
2. Set `OPENAI_API_KEY` to your OpenAI (or compatible) API key.
3. Optional: set `OPENAI_API_BASE_URL` for a custom endpoint.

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
