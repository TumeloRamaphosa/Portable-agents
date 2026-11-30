"use client";

import { useEffect, useState } from "react";
import type { ServiceStatus } from "@/lib/types";
import { ConnectionBadge } from "./ConnectionBadge";
import { DEMO_BANNER } from "@/lib/demo-data";

export function ShowtimePanel() {
  const [services, setServices] = useState<ServiceStatus[]>([]);
  const [phone, setPhone] = useState("");
  const [dialResult, setDialResult] = useState<string | null>(null);
  const [dialBusy, setDialBusy] = useState(false);

  useEffect(() => {
    void fetch("/api/services/status")
      .then((r) => r.json())
      .then((d: { services: ServiceStatus[] }) => setServices(d.services));
  }, []);

  const calling = ["twilio", "elevenlabs", "openclaw", "copilotkit-openbot"] as const;

  async function dial() {
    setDialBusy(true);
    setDialResult(null);
    try {
      const res = await fetch("/api/showtime/dial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: phone }),
      });
      const data = (await res.json()) as {
        message?: string;
        error?: string;
        demo?: boolean;
        status?: string;
      };
      if (data.error) setDialResult(data.error);
      else
        setDialResult(
          data.message ??
            `Status: ${data.status ?? "ok"}${data.demo ? " (demo)" : ""}`,
        );
    } catch {
      setDialResult("Dial request failed.");
    } finally {
      setDialBusy(false);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="rounded-2xl border border-line/60 bg-card/90 p-5">
        <h2 className="text-lg font-semibold text-ink">Agent calling</h2>
        <p className="mt-1 text-sm text-muted">
          Twilio outbound with fallback TwiML on this app. ElevenLabs and OpenClaw
          cards reflect live configuration status.
        </p>
        <p className="mt-3 rounded-lg border border-burned/30 bg-burned/10 px-3 py-2 text-xs text-burned">
          {DEMO_BANNER}
        </p>

        <div className="mt-4 space-y-3">
          {calling.map((id) => {
            const s = services.find((x) => x.id === id);
            if (!s) return null;
            return (
              <div
                key={id}
                className="flex items-start justify-between gap-3 rounded-xl border border-line/50 bg-shell/50 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-ink">{s.label}</p>
                  <p className="text-xs text-muted">{s.message}</p>
                  {s.endpoint && (
                    <p className="mt-1 truncate font-mono text-[10px] text-cyan-300/80">
                      {s.endpoint}
                    </p>
                  )}
                </div>
                <ConnectionBadge state={s.state} />
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-line/60 bg-card/90 p-5">
        <h2 className="text-lg font-semibold text-ink">Place test call</h2>
        <p className="mt-1 text-xs text-muted">
          E.164 format recommended (e.g. +27123456789). Without Twilio credentials
          this stays a simulated dial.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            className="min-w-0 flex-1 rounded-lg border border-line/60 bg-shell px-3 py-2 text-sm"
            placeholder="+1…"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button
            type="button"
            disabled={dialBusy || !phone.trim()}
            onClick={() => void dial()}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {dialBusy ? "Dialing…" : "Dial"}
          </button>
        </div>
        {dialResult && (
          <p className="mt-3 text-sm text-ink" role="status">
            {dialResult}
          </p>
        )}

        <div className="mt-8 rounded-xl border border-cyan-500/25 bg-cyan-500/5 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
            CopilotKit OpenBot
          </h3>
          <p className="mt-2 text-xs text-muted">
            Set COPILOTKIT_OPENBOT_URL and NEXT_PUBLIC_COPILOTKIT_PUBLIC_API_KEY,
            then embed your OpenBot runtime in a dedicated route or iframe when ready.
            This panel surfaces connection health only.
          </p>
        </div>
      </section>
    </div>
  );
}