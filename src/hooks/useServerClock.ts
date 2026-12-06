"use client";

import { useEffect, useState } from "react";

/**
 * Authoritative clock.
 *
 * The server's time is the reference. Between syncs we interpolate with
 * `performance.now()` (a monotonic clock), so a wrong device clock, a manual
 * clock change or the visitor's timezone can never affect the result.
 * We re-sync every minute, when the tab becomes visible again, and when the
 * network comes back.
 */

interface Anchor {
  server: number; // server epoch ms at sync
  perf: number; // performance.now() at sync
  synced: boolean;
}

let anchor: Anchor | null = null;
let inflight: Promise<void> | null = null;
const listeners = new Set<() => void>();

export function seedServerTime(serverNow: number) {
  if (anchor?.synced) return;
  anchor = { server: serverNow, perf: typeof performance !== "undefined" ? performance.now() : 0, synced: false };
}

export function serverNow(): number {
  if (!anchor) return Date.now();
  return anchor.server + (performance.now() - anchor.perf);
}

export function resyncServerTime(): Promise<void> {
  if (inflight) return inflight;
  inflight = (async () => {
    try {
      const t0 = performance.now();
      const res = await fetch("/api/time", { cache: "no-store" });
      const t1 = performance.now();
      if (!res.ok) throw new Error("time sync failed");
      const { now } = (await res.json()) as { now: number };
      // assume the server stamped the time halfway through the round trip
      anchor = { server: now + (t1 - t0) / 2, perf: t1, synced: true };
      listeners.forEach((l) => l());
    } catch {
      // keep the previous anchor; if we never had one, fall back to the device clock
      if (!anchor) anchor = { server: Date.now(), perf: performance.now(), synced: false };
    } finally {
      inflight = null;
    }
  })();
  return inflight;
}

let lifecycleInstalled = false;
function installLifecycle() {
  if (lifecycleInstalled || typeof window === "undefined") return;
  lifecycleInstalled = true;
  setInterval(() => resyncServerTime(), 60_000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") resyncServerTime();
  });
  window.addEventListener("online", () => resyncServerTime());
}

/** Current authoritative time (ms), ticking every `intervalMs`. Null until mounted. */
export function useServerClock(intervalMs = 1000, seed?: number): number | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (seed !== undefined) seedServerTime(seed);
    installLifecycle();
    const tick = () => setNow(serverNow());
    tick();
    if (!anchor?.synced) resyncServerTime();
    listeners.add(tick);
    // align ticks to whole seconds so digits change crisply
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      tick();
      const drift = intervalMs >= 1000 ? 1000 - (serverNow() % 1000) : intervalMs;
      t = setTimeout(loop, Math.max(16, intervalMs >= 1000 ? drift + 5 : drift));
    };
    t = setTimeout(loop, intervalMs);
    const onVis = () => document.visibilityState === "visible" && tick();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearTimeout(t);
      listeners.delete(tick);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [intervalMs, seed]);
  return now;
}
