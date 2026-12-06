"use client";

import { motion } from "framer-motion";
import { Check, Lock, MailOpen } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { letterMeta, lettersIntro } from "@/data/letterMeta";
import { letterReleaseMs, site } from "@/data/site";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useServerClock } from "@/hooks/useServerClock";
import { formatDateTime, formatTime, pad2, remainingUntil } from "@/utils/time";

interface LoadedLetter {
  id: number;
  title: string;
  body: string[];
}

type LoadState = { status: "idle" } | { status: "loading"; id: number } | { status: "ready"; letter: LoadedLetter } | { status: "error"; id: number; message: string };

function previewQuery() {
  if (typeof window === "undefined") return "";
  const p = new URLSearchParams(window.location.search).get("preview");
  return p ? `?preview=${encodeURIComponent(p)}` : "";
}

/**
 * Eight timed letters. Release times are fixed Melbourne wall-clock moments,
 * so refreshing never resets anything. The server only hands out a letter's
 * text after its release time (checked against the server's own clock).
 */
export function Letters() {
  const now = useServerClock(1000);
  const [opened, setOpened] = useLocalStorage<number[]>("bhavishya-letters-opened", []);
  const [serverUnlocked, setServerUnlocked] = useState<Set<number> | null>(null);
  const [preview, setPreview] = useState(false);
  const [state, setState] = useState<LoadState>({ status: "idle" });
  const [apiDown, setApiDown] = useState(false);

  const releases = useMemo(() => letterMeta.map((_, i) => letterReleaseMs(i)), []);

  // Ask the server which letters are open (also detects preview mode).
  const refresh = useCallback(async () => {
    try {
      const res = await fetch(`/api/letters${previewQuery()}`, { cache: "no-store" });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { preview: boolean; letters: { id: number; unlocked: boolean }[] };
      setPreview(data.preview);
      setServerUnlocked(new Set(data.letters.filter((l) => l.unlocked).map((l) => l.id)));
      setApiDown(false);
    } catch {
      setApiDown(true);
    }
  }, []);

  useEffect(() => {
    refresh();
    const t = setInterval(refresh, 60_000);
    return () => clearInterval(t);
  }, [refresh]);

  const isUnlocked = (i: number) => {
    const id = letterMeta[i].id;
    if (serverUnlocked?.has(id)) return true;
    return now !== null && now >= releases[i];
  };

  // When the clock crosses a release time, confirm with the server.
  const unlockedCount = now === null ? 0 : releases.filter((r) => now >= r).length;
  useEffect(() => {
    if (unlockedCount > 0) refresh();
  }, [unlockedCount, refresh]);

  const nextIndex = now === null ? -1 : releases.findIndex((r, i) => now < r && !serverUnlocked?.has(letterMeta[i].id));
  const nextLeft = nextIndex >= 0 && now !== null ? remainingUntil(releases[nextIndex], now) : null;

  const openLetter = async (i: number) => {
    const meta = letterMeta[i];
    setState({ status: "loading", id: meta.id });
    try {
      const res = await fetch(`/api/letters/${meta.id}${previewQuery()}`, { cache: "no-store" });
      if (res.status === 423) {
        setState({ status: "error", id: meta.id, message: "This letter is still sealed. It opens at its time in Melbourne — come back then." });
        return;
      }
      if (!res.ok) throw new Error();
      const data = (await res.json()) as LoadedLetter;
      setState({ status: "ready", letter: data });
      setOpened((prev) => (prev.includes(meta.id) ? prev : [...prev, meta.id]));
    } catch {
      setState({
        status: "error",
        id: meta.id,
        message: "I couldn't reach the letter box just now. Check your connection and try again in a moment.",
      });
    }
  };

  return (
    <div className="section-shell py-20 sm:py-28">
      <SectionHeading kicker="Every three hours" title={lettersIntro.heading} sub={lettersIntro.sub} />

      {preview && (
        <p className="mx-auto mt-6 max-w-md rounded-full bg-champagne/15 px-4 py-2 text-center text-sm text-champagne">Preview mode — all letters unlocked for proofreading.</p>
      )}

      <div className="mx-auto mt-8 max-w-xl text-center text-sm text-cream/70" aria-live="polite">
        {nextLeft && nextIndex >= 0 ? (
          <p>
            Letter {nextIndex + 1} opens at <span className="font-semibold text-champagne">{formatDateTime(releases[nextIndex], site.herTimeZone)}</span> Melbourne time · in{" "}
            <span className="tabular-nums text-cream">
              {nextLeft.days > 0 ? `${nextLeft.days}d ` : ""}
              {pad2(nextLeft.hours)}:{pad2(nextLeft.minutes)}:{pad2(nextLeft.seconds)}
            </span>
          </p>
        ) : now !== null ? (
          <p>All eight letters are open. You can come back and read them whenever you like.</p>
        ) : null}
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {letterMeta.map((m, i) => {
          const unlocked = isUnlocked(i);
          const read = opened.includes(m.id);
          return (
            <li key={m.id}>
              <motion.button
                type="button"
                disabled={!unlocked}
                onClick={() => openLetter(i)}
                whileHover={unlocked ? { y: -4 } : undefined}
                className={`group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                  unlocked ? "border-champagne/30 bg-cream text-midnight-900 shadow-soft" : "cursor-not-allowed border-cream/10 bg-midnight-800/70 text-cream/60"
                }`}
                aria-label={unlocked ? `Open letter ${m.id}: ${m.title}` : `Letter ${m.id} is locked until ${formatDateTime(releases[i], site.herTimeZone)} Melbourne time`}
              >
                <svg viewBox="0 0 200 120" className="w-full" aria-hidden>
                  <rect width={200} height={120} fill={unlocked ? "#f3e4c8" : "#1f2a5c"} />
                  <path d="M0,0 L100,70 L200,0" fill={unlocked ? "#fbf3e4" : "#26326a"} stroke={unlocked ? "#e0c89c" : "#33407a"} strokeWidth={2} />
                  <path d="M0,120 L80,58 M200,120 L120,58" stroke={unlocked ? "#e0c89c" : "#33407a"} strokeWidth={2} />
                  <circle cx={100} cy={68} r={16} fill={unlocked ? (read ? "#8f7bd6" : "#a33a4a") : "#3a4685"} />
                  <text x={100} y={74} textAnchor="middle" fontSize={16} fill="#fbf3e4" style={{ fontFamily: "var(--font-serif), serif" }}>
                    {m.id}
                  </text>
                </svg>
                <div className="flex flex-1 flex-col p-4">
                  <p className={`flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] ${unlocked ? "text-rose-muted" : "text-cream/40"}`}>
                    {unlocked ? read ? <Check className="h-3 w-3" /> : <MailOpen className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                    {unlocked ? (read ? "Read · open again" : "Ready to open") : `Opens ${formatTime(releases[i], site.herTimeZone)}`}
                  </p>
                  <p className={`mt-2 font-serif text-lg leading-tight ${unlocked ? "" : "text-cream/70"}`}>{m.title}</p>
                  <p className={`mt-1 text-xs ${unlocked ? "text-midnight-700/70" : "text-cream/40"}`}>{m.hint}</p>
                </div>
              </motion.button>
            </li>
          );
        })}
      </ul>

      {apiDown && (
        <p className="mx-auto mt-6 max-w-lg text-center text-xs text-cream/50">
          The letter box needs the site&apos;s server to deliver letters. If you&apos;re seeing this, the server isn&apos;t reachable right now.
        </p>
      )}

      <Modal
        open={state.status !== "idle"}
        onClose={() => setState({ status: "idle" })}
        label={state.status === "ready" ? state.letter.title : "Letter"}
        className="letter-paper text-[#3b2f4a]"
      >
        <div className="px-6 pb-10 pt-12 sm:px-12">
          {state.status === "loading" && <p className="py-16 text-center font-hand text-2xl">Breaking the seal…</p>}
          {state.status === "error" && <p className="py-12 text-center font-serif text-xl">{state.message}</p>}
          {state.status === "ready" && (
            <article>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-muted">Letter {state.letter.id} of 8</p>
              <h3 className="mt-2 font-serif text-3xl text-[#7a2335]">{state.letter.title}</h3>
              <div className="mt-6 space-y-4 font-serif text-lg leading-[2rem]">
                {state.letter.body.map((p, k) =>
                  k === 0 ? (
                    <p key={k} className="font-hand text-3xl text-[#7a2335]">
                      {p}
                    </p>
                  ) : p.startsWith("—") ? (
                    <p key={k} className="pt-2 text-right font-hand text-3xl text-[#7a2335]">
                      {p}
                    </p>
                  ) : (
                    <p key={k}>{p}</p>
                  ),
                )}
              </div>
            </article>
          )}
        </div>
      </Modal>
    </div>
  );
}
