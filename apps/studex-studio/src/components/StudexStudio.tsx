"use client";

import { useState } from "react";
import type { MainView } from "@/lib/types";
import { cn } from "@/lib/cn";
import { ContentRooms } from "./ContentRooms";
import { CodingStation } from "./CodingStation";
import { ShowtimePanel } from "./ShowtimePanel";
import { ServiceStatusBar } from "./ServiceStatusBar";

const TABS: { id: MainView; label: string; hint: string }[] = [
  { id: "content", label: "Content rooms", hint: "Local-first pipeline" },
  { id: "code", label: "Coding station", hint: "Agents & repos" },
  { id: "showtime", label: "Showtime", hint: "Calls & voice agents" },
];

export function StudexStudio() {
  const [view, setView] = useState<MainView>("content");

  return (
    <div className="min-h-dvh bg-droids text-ink">
      <header className="sticky top-0 z-20 border-b border-line/60 bg-shell/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-burned">
              Schpielberg · Studex Group
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">
              Studex Studio
            </h1>
            <p className="text-xs text-muted">
              Coding, content rooms, and agent calling — one dark droids floor.
            </p>
          </div>
          <nav className="flex flex-wrap gap-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className={cn(
                  "rounded-xl border px-4 py-2 text-left transition",
                  view === tab.id
                    ? "border-burned bg-burned/15 shadow-glow"
                    : "border-line/50 bg-card/50 hover:border-burned/40",
                )}
              >
                <span className="block text-sm font-semibold">{tab.label}</span>
                <span className="block text-[10px] uppercase text-muted">
                  {tab.hint}
                </span>
              </button>
            ))}
          </nav>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-3">
          <ServiceStatusBar />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 pb-16">
        {view === "content" && <ContentRooms />}
        {view === "code" && <CodingStation />}
        {view === "showtime" && <ShowtimePanel />}
      </main>
    </div>
  );
}