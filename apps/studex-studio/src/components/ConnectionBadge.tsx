import type { ConnectionState } from "@/lib/types";
import { cn } from "@/lib/cn";

const STATE_STYLES: Record<ConnectionState, string> = {
  live: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
  configured: "bg-cyan-500/15 text-cyan-300 border-cyan-500/40",
  demo: "bg-burned/15 text-burned border-burned/40",
  offline: "bg-slate-500/15 text-slate-400 border-slate-500/35",
  error: "bg-red-500/15 text-red-300 border-red-500/40",
};

const STATE_LABEL: Record<ConnectionState, string> = {
  live: "Live",
  configured: "Configured",
  demo: "Demo",
  offline: "Offline",
  error: "Error",
};

export function ConnectionBadge({
  state,
  className,
}: {
  state: ConnectionState;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
        STATE_STYLES[state],
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          state === "live" && "bg-emerald-400 shadow-[0_0_6px_#10b981]",
          state === "configured" && "bg-cyan-400",
          state === "demo" && "bg-burned",
          state === "offline" && "bg-slate-400",
          state === "error" && "bg-red-400",
        )}
        aria-hidden
      />
      {STATE_LABEL[state]}
    </span>
  );
}