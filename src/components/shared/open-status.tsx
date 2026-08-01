"use client";

import * as React from "react";
import { getOpenState, type OpenState } from "@/lib/opening-hours";
import { cn } from "@/lib/utils";

/**
 * Live trading status. Rendered only after mount — the server has no idea what
 * time it is where the visitor is, and guessing would cause a hydration
 * mismatch. Re-checks every minute so it flips on its own.
 */
export function useOpenState(): OpenState | null {
  const [state, setState] = React.useState<OpenState | null>(null);

  React.useEffect(() => {
    const tick = () => setState(getOpenState());
    tick();
    const timer = window.setInterval(tick, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return state;
}

export function OpenStatus({
  className,
  tone = "light",
  showDetail = true,
}: {
  className?: string;
  tone?: "light" | "dark";
  showDetail?: boolean;
}) {
  const state = useOpenState();
  if (!state) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium",
        tone === "dark"
          ? "border border-white/15 bg-white/10 text-white/85"
          : state.isOpen
            ? "bg-success/10 text-success"
            : "bg-muted text-muted-foreground",
        className,
      )}
    >
      <span className="relative flex size-2">
        {state.isOpen ? (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 [animation-duration:2.5s]" />
        ) : null}
        <span
          className={cn(
            "relative inline-flex size-2 rounded-full",
            state.isOpen ? "bg-success" : "bg-muted-foreground/60",
          )}
        />
      </span>
      {state.label}
      {showDetail && state.detail ? (
        <span className="opacity-70">· {state.detail}</span>
      ) : null}
    </span>
  );
}
