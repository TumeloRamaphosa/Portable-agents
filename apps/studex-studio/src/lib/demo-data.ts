import type { ChatMessage, PipelineDraft, RepoTask } from "./types";

export const DEMO_BANNER =
  "Demo data — connect live services via .env (see .env.example).";

export const demoPipelineDrafts: PipelineDraft[] = [
  {
    id: "d1",
    title: "Rwanda sovereign stack teaser — 45s cut",
    channel: "LinkedIn",
    scheduledAt: "2026-12-02T09:00:00+02:00",
    status: "scheduled",
    demo: true,
  },
  {
    id: "d2",
    title: "Mission Control walkthrough thread",
    channel: "X",
    scheduledAt: "2026-12-04T14:30:00+02:00",
    status: "draft",
    demo: true,
  },
  {
    id: "d3",
    title: "Black Cloud Node — offline inference reel",
    channel: "YouTube Shorts",
    scheduledAt: "2026-12-06T11:00:00+02:00",
    status: "draft",
    demo: true,
  },
];

export const demoRepoTasks: RepoTask[] = [
  {
    id: "t1",
    repo: "Portable-agents",
    title: "Wire Studex Studio showtime panel",
    status: "in_progress",
    demo: true,
  },
  {
    id: "t2",
    repo: "studex-global-markets",
    title: "Content room health checks",
    status: "open",
    demo: true,
  },
  {
    id: "t3",
    repo: "studex-auto-meat",
    title: "Blotato calendar sync",
    status: "open",
    demo: true,
  },
];

export const demoOllamaModels = [
  { name: "llama3.2:3b", size: "2.0 GB", demo: true },
  { name: "qwen2.5-coder:7b", size: "4.7 GB", demo: true },
];

export const demoScreeningQueue = [
  { id: "s1", title: "PwC deck screen recording", duration: "12:04", demo: true },
  { id: "s2", title: "Herdr room status Loom", duration: "4:18", demo: true },
];

export const demoHiggsfieldJobs = [
  { id: "h1", preset: "Marketing Studio — product hero", status: "completed", demo: true },
  { id: "h2", preset: "Genjutsu motion — hook variant B", status: "queued", demo: true },
];

export const demoMagnificSpaces = [
  { id: "m1", name: "Johannesburg war room", members: 3, demo: true },
  { id: "m2", name: "Nexus screening", members: 5, demo: true },
];

export const demoWelcomeChat: ChatMessage[] = [
  {
    id: "sys-1",
    role: "system",
    content:
      "Studex coding station — agent chat runs in demo mode until ANTHROPIC_API_KEY or AGENT_CHAT_URL is set.",
    demo: true,
  },
  {
    id: "a1",
    role: "assistant",
    content:
      "Ready on the floor. Open a repo task or ask for a wiring check on Twilio, ElevenLabs, or OpenClaw.",
    demo: true,
  },
];