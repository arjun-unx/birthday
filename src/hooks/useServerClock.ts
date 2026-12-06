"use client";

import { useEffect, useState } from "react";

let sharedOffset: number | null = null;
let syncing: Promise<number> | null = null;

/** Measures server-minus-device clock offset once per page load (falls back to 0). */
function syncOffset(): Promise<number> {
  if (sharedOffset !== null) return Promise.resolve(sharedOffset);
  if (!syncing) {
    syncing = (async () => {
      try {
        const t0 = Date.now();
        const res = await fetch("/api/time", { cache: "no-store" });
        const t1 = Date.now();
        if (!res.ok) throw new Error("time sync failed");
        const { now } = (await res.json()) as { now: number };
        sharedOffset = now - (t0 + t1) / 2;
      } catch {
        sharedOffset = 0; // static hosting / offline: trust the device clock
      }
      return sharedOffset;
    })();
  }
  return syncing;
}

/**
 * Current time in UTC ms, corrected to the server clock, ticking every `intervalMs`.
 * Returns null until mounted (avoids hydration mismatches).
 */
export function useServerClock(intervalMs = 1000): number | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    let offset = sharedOffset ?? 0;
    let alive = true;
    setNow(Date.now() + offset);
    syncOffset().then((o) => {
      offset = o;
      if (alive) setNow(Date.now() + offset);
    });
    const t = setInterval(() => setNow(Date.now() + offset), intervalMs);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [intervalMs]);
  return now;
}
