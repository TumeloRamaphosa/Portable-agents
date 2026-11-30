"use client";

import { useEffect, useState } from "react";
import type { ContentRoomId, ServiceStatus } from "@/lib/types";
import {
  DEMO_BANNER,
  demoHiggsfieldJobs,
  demoMagnificSpaces,
  demoPipelineDrafts,
  demoScreeningQueue,
} from "@/lib/demo-data";
import { ConnectionBadge } from "./ConnectionBadge";
import { cn } from "@/lib/cn";

const ROOMS: { id: ContentRoomId; title: string; blurb: string }[] = [
  {
    id: "ollama",
    title: "Ollama",
    blurb: "Local-first weights and offline inference lane.",
  },
  {
    id: "open-higgsfield",
    title: "Open Higgsfield",
    blurb: "Generative video, motion, and marketing studio jobs.",
  },
  {
    id: "magnific-spaces",
    title: "Magnific Spaces",
    blurb: "Collaborative review spaces for creative passes.",
  },
  {
    id: "screening-room",
    title: "Screening Room",
    blurb: "Watch cuts, leave timestamps, approve for publish.",
  },
  {
    id: "blotato",
    title: "Blotato",
    blurb: "Drafts calendar and multi-channel content pipeline.",
  },
];

function roomStatus(
  services: ServiceStatus[] | null,
  id: ContentRoomId,
): ServiceStatus | undefined {
  return services?.find((s) => s.id === id);
}

export function ContentRooms() {
  const [active, setActive] = useState<ContentRoomId>("ollama");
  const [services, setServices] = useState<ServiceStatus[] | null>(null);
  const [ollamaModels, setOllamaModels] = useState<
    { name: string; size: string; demo?: boolean }[]
  >([]);
  const [ollamaDemo, setOllamaDemo] = useState(true);

  useEffect(() => {
    void fetch("/api/services/status")
      .then((r) => r.json())
      .then((d: { services: ServiceStatus[] }) => setServices(d.services))
      .catch(() => setServices(null));
  }, []);

  useEffect(() => {
    if (active !== "ollama") return;
    void fetch("/api/ollama/models")
      .then((r) => r.json())
      .then(
        (d: {
          demo: boolean;
          models: { name: string; size: string; demo?: boolean }[];
        }) => {
          setOllamaModels(d.models);
          setOllamaDemo(d.demo);
        },
      )
      .catch(() => setOllamaModels([]));
  }, [active]);

  const status = roomStatus(services, active);

  return (
    <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
      <nav className="flex flex-row gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
        {ROOMS.map((room) => {
          const st = roomStatus(services, room.id);
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => setActive(room.id)}
              className={cn(
                "min-w-[140px] rounded-xl border px-3 py-3 text-left transition",
                active === room.id
                  ? "border-burned/60 bg-card shadow-glow"
                  : "border-line/50 bg-shell/80 hover:border-burned/35",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-ink">{room.title}</span>
                {st && <ConnectionBadge state={st.state} />}
              </div>
              <p className="mt-1 text-xs text-muted">{room.blurb}</p>
            </button>
          );
        })}
      </nav>

      <section className="rounded-2xl border border-line/60 bg-card/90 p-4 md:p-6">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-ink">
            {ROOMS.find((r) => r.id === active)?.title}
          </h2>
          {status && (
            <p className="text-xs text-muted" title={status.message}>
              {status.message}
            </p>
          )}
        </header>

        {active === "ollama" && (
          <div className="space-y-3">
            {ollamaDemo && (
              <p className="rounded-lg border border-burned/30 bg-burned/10 px-3 py-2 text-xs text-burned">
                {DEMO_BANNER}
              </p>
            )}
            <ul className="divide-y divide-line/40 rounded-xl border border-line/50">
              {ollamaModels.map((m) => (
                <li
                  key={m.name}
                  className="flex items-center justify-between px-4 py-3 text-sm"
                >
                  <span className="font-mono text-ink">{m.name}</span>
                  <span className="text-muted">{m.size}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {active === "open-higgsfield" && (
          <RoomDemoList
            demo={status?.demo ?? true}
            items={demoHiggsfieldJobs.map((j) => ({
              primary: j.preset,
              secondary: j.status,
            }))}
          />
        )}

        {active === "magnific-spaces" && (
          <RoomDemoList
            demo={status?.demo ?? true}
            items={demoMagnificSpaces.map((s) => ({
              primary: s.name,
              secondary: `${s.members} members`,
            }))}
          />
        )}

        {active === "screening-room" && (
          <RoomDemoList
            demo={status?.demo ?? true}
            items={demoScreeningQueue.map((s) => ({
              primary: s.title,
              secondary: s.duration,
            }))}
          />
        )}

        {active === "blotato" && (
          <div className="space-y-3">
            {(status?.demo ?? true) && (
              <p className="rounded-lg border border-burned/30 bg-burned/10 px-3 py-2 text-xs text-burned">
                {DEMO_BANNER}
              </p>
            )}
            <ul className="space-y-2">
              {demoPipelineDrafts.map((d) => (
                <li
                  key={d.id}
                  className="flex flex-col gap-1 rounded-xl border border-line/50 bg-shell/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-ink">{d.title}</p>
                    <p className="text-xs text-muted">
                      {d.channel} · {new Date(d.scheduledAt).toLocaleString()}
                    </p>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-cyan-300">
                    {d.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}

function RoomDemoList({
  demo,
  items,
}: {
  demo: boolean;
  items: { primary: string; secondary: string }[];
}) {
  return (
    <div className="space-y-3">
      {demo && (
        <p className="rounded-lg border border-burned/30 bg-burned/10 px-3 py-2 text-xs text-burned">
          {DEMO_BANNER}
        </p>
      )}
      <ul className="divide-y divide-line/40 rounded-xl border border-line/50">
        {items.map((item) => (
          <li
            key={item.primary}
            className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
          >
            <span className="text-ink">{item.primary}</span>
            <span className="text-xs uppercase tracking-wide text-muted">
              {item.secondary}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
