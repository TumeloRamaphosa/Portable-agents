# Schpielberg — Studex Studio

Studex Studio is the unified **coding + content + calling** surface for Schpielberg productions.

## Pillars

1. **Content rooms** — local-first creative pipeline: Ollama weights, Open Higgsfield generation, Magnific Spaces, Screening Room reviews, Blotato drafts calendar.
2. **Coding station** — agent chat (Anthropic or custom gateway), repo/task lens, task queue (demo until wired to Linear/GitHub).
3. **Showtime** — agent calling panel: Twilio outbound, ElevenLabs voice, OpenClaw gateway status, CopilotKit OpenBot endpoint health.

## Implementation

| Path | Role |
|------|------|
| `apps/studex-studio/` | Next.js App Router UI + API routes |
| `apps/studex-studio/.env.example` | All integration env vars |

## Design

- Dark droids: `#0a0f1a`, `#111827`, cards `#1a2235`
- Accent: burned orange `#f97316`, status emerald `#10b981`, link cyan `#06b6d4`
- Responsive: single shell; tabs stack on narrow viewports

## Demo vs live

Any integration without credentials or a reachable health URL stays in **demo** mode with labeled sample data. No secrets ship in the repo.