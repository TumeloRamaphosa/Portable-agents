"use client";

import { useEffect, useState } from "react";
import type { ServiceStatus } from "@/lib/types";
import { ConnectionBadge } from "./ConnectionBadge";

export function ServiceStatusBar() {
  const [services, setServices] = useState<ServiceStatus[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/services/status");
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = (await res.json()) as { services: ServiceStatus[] };
        if (active) setServices(data.services);
      } catch (e) {
        if (active)
          setError(e instanceof Error ? e.message : "Failed to load status");
      }
    }
    void load();
    const id = setInterval(load, 30_000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  if (error) {
    return (
      <p className="text-xs text-red-300/90">Connection strip: {error}</p>
    );
  }

  if (!services) {
    return (
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <span
            key={i}
            className="h-6 w-20 animate-pulse rounded-full bg-card/80"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {services.map((s) => (
        <div
          key={s.id}
          className="flex items-center gap-2 rounded-lg border border-line/60 bg-card/60 px-2 py-1"
          title={s.message}
        >
          <span className="text-[10px] uppercase tracking-wide text-muted">
            {s.label}
          </span>
          <ConnectionBadge state={s.state} />
        </div>
      ))}
    </div>
  );
}