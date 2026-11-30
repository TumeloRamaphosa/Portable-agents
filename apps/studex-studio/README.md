# Studex Studio

Schpielberg **coding and calling** content platform for Studex Group: local-first content rooms, a coding station with agent chat, and a showtime panel for voice agents.

Palette: dark droids charcoal (`#0a0f1a` / `#111827`), cards `#1a2235`, burned orange `#f97316`, emerald `#10b981`, cyan `#06b6d4`.

## Run locally

```bash
cd apps/studex-studio
cp .env.example .env   # optional — demo mode works with no secrets
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Run production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest unit tests |

## Wiring live services

Copy `.env.example` to `.env` and set the variables you need. The UI shows **Demo** badges and sample data until endpoints respond or credentials are present.

| Area | Variables |
|------|-----------|
| Ollama | `OLLAMA_BASE_URL` |
| Open Higgsfield | `OPEN_HIGGSFIELD_BASE_URL`, `HIGGSFIELD_API_KEY` |
| Magnific Spaces | `MAGNIFIC_SPACES_URL` |
| Screening Room | `SCREENING_ROOM_URL` |
| Blotato | `BLOTATO_API_URL`, `BLOTATO_API_KEY` |
| Agent chat | `ANTHROPIC_API_KEY` or `AGENT_CHAT_URL` |
| Twilio | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`, optional `TWILIO_VOICE_WEBHOOK_URL` |
| ElevenLabs | `ELEVENLABS_API_KEY`, optional `ELEVENLABS_AGENT_ID` |
| OpenClaw | `OPENCLAW_GATEWAY_URL`, optional `OPENCLAW_GATEWAY_TOKEN` |
| CopilotKit OpenBot | `COPILOTKIT_OPENBOT_URL`, `NEXT_PUBLIC_COPILOTKIT_PUBLIC_API_KEY` |

Connection health is exposed at `GET /api/services/status`.

## Spec

Product notes live in [`../../agents/schpielberg/README.md`](../../agents/schpielberg/README.md).