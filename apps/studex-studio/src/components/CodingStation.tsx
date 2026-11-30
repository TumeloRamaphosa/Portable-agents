"use client";

import { useMemo, useState } from "react";
import { demoRepoTasks, demoWelcomeChat, DEMO_BANNER } from "@/lib/demo-data";
import type { ChatMessage } from "@/lib/types";
import { cn } from "@/lib/cn";

export function CodingStation() {
  const [messages, setMessages] = useState<ChatMessage[]>(demoWelcomeChat);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [activeRepo, setActiveRepo] = useState(demoRepoTasks[0]?.repo ?? "");

  const tasks = useMemo(
    () => demoRepoTasks.filter((t) => t.repo === activeRepo || !activeRepo),
    [activeRepo],
  );

  const repos = useMemo(
    () => [...new Set(demoRepoTasks.map((t) => t.repo))],
    [],
  );

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = (await res.json()) as { message: string; demo?: boolean };
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.message,
          demo: data.demo,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content: "Chat request failed — check server logs.",
          demo: true,
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-h-[420px] flex-col rounded-2xl border border-line/60 bg-card/90">
        <div className="border-b border-line/50 px-4 py-3">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-burned">
            Agent chat
          </h2>
          <p className="text-xs text-muted">
            Claude / gateway workspace — repo context on the right.
          </p>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                "max-w-[95%] rounded-xl px-3 py-2 text-sm",
                m.role === "user" && "ml-auto bg-burned/20 text-ink",
                m.role === "assistant" && "mr-auto border border-line/50 bg-shell/80",
                m.role === "system" &&
                  "border border-cyan-500/30 bg-cyan-500/10 text-xs text-cyan-200",
              )}
            >
              {m.demo && m.role === "assistant" && (
                <span className="mb-1 block text-[10px] uppercase text-burned">
                  Demo
                </span>
              )}
              {m.content}
            </div>
          ))}
        </div>
        <form
          className="flex gap-2 border-t border-line/50 p-3"
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <input
            className="min-w-0 flex-1 rounded-lg border border-line/60 bg-shell px-3 py-2 text-sm text-ink outline-none focus:border-burned/60"
            placeholder="Ask the coding agent…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={busy}
          />
          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-burned px-4 py-2 text-sm font-semibold text-shell disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>

      <aside className="space-y-4">
        <div className="rounded-2xl border border-line/60 bg-card/90 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">
            Repo lens
          </h3>
          <select
            className="mt-2 w-full rounded-lg border border-line/60 bg-shell px-3 py-2 text-sm"
            value={activeRepo}
            onChange={(e) => setActiveRepo(e.target.value)}
          >
            {repos.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <p className="mt-2 text-[11px] text-burned">{DEMO_BANNER}</p>
          <ul className="mt-3 space-y-2">
            {tasks.map((t) => (
              <li
                key={t.id}
                className="rounded-lg border border-line/40 px-3 py-2 text-xs"
              >
                <p className="font-medium text-ink">{t.title}</p>
                <p className="text-muted">{t.status.replace("_", " ")}</p>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}