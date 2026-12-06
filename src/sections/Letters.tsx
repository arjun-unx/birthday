"use client";

import { animate } from "animejs";
import { Check, GraduationCap, Heart, Home, Lock, Moon, Mountain, Sparkles, Stars, Sun, type LucideIcon } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { letterMeta, lettersIntro, type LetterMeta, type LetterMotif } from "@/data/letterMeta";
import { letterReleaseMs, site } from "@/data/site";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useServerClock } from "@/hooks/useServerClock";
import { getSupabase } from "@/lib/supabase/client";
import { useMember } from "@/lib/supabase/useMember";
import { formatDateTime, formatTime, pad2, remainingUntil } from "@/utils/time";

const MOTIF: Record<LetterMotif, LucideIcon> = { sun: Sun, sparkles: Sparkles, school: GraduationCap, heart: Heart, moon: Moon, mountain: Mountain, home: Home, stars: Stars };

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
 * Eight timed letters. Release times are fixed Melbourne wall-clock moments (deterministic),
 * the server only hands out a letter after its time, and "opened" marks sync across devices
 * when you're signed in (otherwise they're kept on this device).
 */
export function Letters() {
  const now = useServerClock(1000);
  const auth = useMember();
  const [openedLocal, setOpenedLocal] = useLocalStorage<number[]>("bhavishya-letters-opened", []);
  const [openedRemote, setOpenedRemote] = useState<number[]>([]);
  const [serverUnlocked, setServerUnlocked] = useState<Set<number> | null>(null);
  const [preview, setPreview] = useState(false);
  const [state, setState] = useState<LoadState>({ status: "idle" });
  const [apiDown, setApiDown] = useState(false);
  const paper = useRef<HTMLDivElement>(null);
  const releases = useMemo(() => letterMeta.map((_, i) => letterReleaseMs(i)), []);
  const opened = useMemo(() => new Set([...openedLocal, ...openedRemote]), [openedLocal, openedRemote]);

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
  }, [refresh]);

  // cross-device "opened" marks
  useEffect(() => {
    const sb = getSupabase();
    if (!sb || !auth.member) return;
    sb.from("letter_opens")
      .select("letter_id")
      .eq("member", "Bhavishya")
      .then(({ data }) => data && setOpenedRemote(data.map((r) => r.letter_id as number)));
  }, [auth.member]);

  const unlockedCount = now === null ? 0 : releases.filter((r) => now >= r).length;
  useEffect(() => {
    if (unlockedCount > 0) refresh();
  }, [unlockedCount, refresh]);

  const isUnlocked = (i: number) => serverUnlocked?.has(letterMeta[i].id) || (now !== null && now >= releases[i]);
  const nextIndex = now === null ? -1 : releases.findIndex((r, i) => now < r && !serverUnlocked?.has(letterMeta[i].id));
  const nextLeft = nextIndex >= 0 && now !== null ? remainingUntil(releases[nextIndex], now) : null;
  const meta = state.status === "ready" ? letterMeta.find((m) => m.id === state.letter.id)! : null;

  useEffect(() => {
    if (state.status !== "ready" || !paper.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const styles: Record<string, object> = {
      folded: { scaleY: [0.1, 1], opacity: [0, 1] },
      postcard: { rotateY: [-90, 0], opacity: [0, 1] },
      diary: { rotateX: [-70, 0], opacity: [0, 1] },
      note: { rotate: [-12, -1.5], scale: [0.6, 1], opacity: [0, 1] },
      airmail: { translateX: [120, 0], rotate: [8, 0], opacity: [0, 1] },
      parchment: { scaleX: [0.2, 1], opacity: [0, 1] },
      dream: { scale: [0.85, 1], opacity: [0, 1], filter: ["blur(8px)", "blur(0px)"] },
      night: { translateY: [60, 0], opacity: [0, 1] },
    };
    const a = animate(paper.current, { ...styles[meta!.style], duration: 900, ease: "outBack(1.2)" });
    return () => {
      a.revert();
    };
  }, [state, meta]);

  const openLetter = async (i: number) => {
    const m = letterMeta[i];
    setState({ status: "loading", id: m.id });
    try {
      const res = await fetch(`/api/letters/${m.id}${previewQuery()}`, { cache: "no-store" });
      if (res.status === 423) return setState({ status: "error", id: m.id, message: "This letter is still sealed. It opens at its time in Melbourne — come back then." });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as LoadedLetter;
      setState({ status: "ready", letter: data });
      setOpenedLocal((prev) => (prev.includes(m.id) ? prev : [...prev, m.id]));
      if (auth.member === "Bhavishya") getSupabase()?.from("letter_opens").upsert({ letter_id: m.id }, { onConflict: "letter_id,member", ignoreDuplicates: true });
    } catch {
      setState({ status: "error", id: m.id, message: "I couldn't reach the letter box just now. Check your connection and try again in a moment." });
    }
  };

  return (
    <div className="section-shell py-20 sm:py-28">
      <SectionHeading kicker="Every three hours" title={lettersIntro.heading} sub={lettersIntro.sub} />
      {preview && <p className="mx-auto mt-6 max-w-md rounded-full bg-champagne/15 px-4 py-2 text-center text-sm text-champagne">Preview mode — all letters unlocked for proofreading.</p>}

      <div className="mx-auto mt-8 max-w-xl text-center text-sm text-cream/70" aria-live="polite">
        {nextLeft && nextIndex >= 0 ? (
          <p>
            Letter {nextIndex + 1} arrives at <span className="font-semibold text-champagne">{formatDateTime(releases[nextIndex], site.herTimeZone)}</span> Melbourne time · in{" "}
            <span className="tabular-nums text-cream">
              {nextLeft.days > 0 ? `${nextLeft.days}d ` : ""}
              {pad2(nextLeft.hours)}:{pad2(nextLeft.minutes)}:{pad2(nextLeft.seconds)}
            </span>
          </p>
        ) : now !== null ? (
          <p>All eight letters have arrived. They&apos;re yours to reread whenever you like.</p>
        ) : null}
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {letterMeta.map((m, i) => (
          <li key={m.id}>
            <LetterCover meta={m} unlocked={isUnlocked(i)} read={opened.has(m.id)} release={releases[i]} onOpen={() => openLetter(i)} />
          </li>
        ))}
      </ul>

      {apiDown && <p className="mx-auto mt-6 max-w-lg text-center text-xs text-cream/50">The letter box needs the site&apos;s server to deliver letters, and it isn&apos;t reachable right now.</p>}

      <Modal open={state.status !== "idle"} onClose={() => setState({ status: "idle" })} label={state.status === "ready" ? state.letter.title : "Letter"} className="bg-transparent [perspective:1200px]">
        {state.status === "loading" && <div className="letter-paper rounded-3xl py-20 text-center font-hand text-2xl text-[#3b2f4a]">Breaking the seal…</div>}
        {state.status === "error" && <div className="letter-paper rounded-3xl px-8 py-16 text-center font-serif text-xl text-[#3b2f4a]">{state.message}</div>}
        {state.status === "ready" && meta && (
          <div ref={paper}>
            <LetterPaper meta={meta} letter={state.letter} />
          </div>
        )}
      </Modal>
    </div>
  );
}

function LetterCover({ meta, unlocked, read, release, onOpen }: { meta: LetterMeta; unlocked: boolean; read: boolean; release: number; onOpen: () => void }) {
  const Icon = MOTIF[meta.motif];
  return (
    <button
      type="button"
      disabled={!unlocked}
      onClick={onOpen}
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border text-left shadow-soft transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${unlocked ? "hover:-translate-y-1" : "cursor-not-allowed"}`}
      style={{ background: unlocked ? meta.paper : "#151d45", borderColor: unlocked ? `${meta.accent}66` : "rgba(251,243,228,0.08)" }}
      aria-label={unlocked ? `Open letter ${meta.id}: ${meta.title}` : `Letter ${meta.id} is sealed until ${formatDateTime(release, site.herTimeZone)} Melbourne time`}
    >
      <div className="relative aspect-[5/3] overflow-hidden">
        <svg viewBox="0 0 200 120" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width={200} height={120} fill={unlocked ? meta.paper : "#1a2350"} />
          <path d="M0,0 L100,72 L200,0" fill="none" stroke={unlocked ? meta.accent : "#2c3870"} strokeWidth={2} opacity={0.6} />
          <path d="M0,120 L78,58 M200,120 L122,58" stroke={unlocked ? meta.accent : "#2c3870"} strokeWidth={1.5} opacity={0.4} />
          {meta.style === "airmail" && <rect x={4} y={4} width={192} height={112} fill="none" stroke={unlocked ? meta.accent : "#2c3870"} strokeWidth={5} strokeDasharray="12 8" opacity={0.6} />}
          {meta.style === "night" && unlocked && Array.from({ length: 14 }, (_, k) => <circle key={k} cx={(k * 37) % 200} cy={(k * 23) % 110} r={1} fill="#fff4d6" />)}
        </svg>
        <span className="absolute left-1/2 top-[56%] grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-md transition group-hover:scale-110" style={{ background: unlocked ? meta.accent : "#2c3870", color: unlocked ? (meta.style === "night" ? "#141a3d" : "#fffaf0") : "#7f88b8" }}>
          {unlocked ? <Icon className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
        </span>
        <span className="absolute left-3 top-2 font-serif text-2xl" style={{ color: unlocked ? meta.accent : "#3d4778" }}>
          {meta.id}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4" style={{ color: unlocked ? meta.ink : "rgba(251,243,228,0.7)" }}>
        <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] opacity-80">
          {unlocked ? read ? <Check className="h-3 w-3" /> : <Sparkles className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
          {unlocked ? (read ? "Opened · read again" : "Arrived · open me") : `Arrives ${formatTime(release, site.herTimeZone)}`}
        </p>
        <p className="mt-2 font-serif text-lg leading-tight">{meta.title}</p>
        <p className="mt-1 text-xs opacity-70">{unlocked ? `“${meta.preview}”` : meta.hint}</p>
      </div>
    </button>
  );
}

function LetterPaper({ meta, letter }: { meta: LetterMeta; letter: LoadedLetter }) {
  const [greeting, ...rest] = letter.body;
  const sign = rest[rest.length - 1]?.startsWith("—") ? rest.pop() : undefined;
  const base = "relative rounded-3xl px-7 pb-10 pt-12 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] sm:px-12";
  const body = (
    <>
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] opacity-70">Letter {letter.id} of 8</p>
      <h3 className="mt-1 font-serif text-3xl" style={{ color: meta.accent === "#e8c98f" ? "#e8c98f" : meta.ink }}>
        {letter.title}
      </h3>
      <p className="mt-6 font-hand text-3xl">{greeting}</p>
      <div className="mt-4 space-y-4 font-serif text-lg leading-[1.95rem]">
        {rest.map((p, k) => (
          <p key={k}>{p}</p>
        ))}
      </div>
      {sign && <p className="mt-6 text-right font-hand text-4xl">{sign}</p>}
    </>
  );

  switch (meta.style) {
    case "postcard":
      return (
        <div className={`${base} grid gap-6 sm:grid-cols-[1fr_140px]`} style={{ background: meta.paper, color: meta.ink }}>
          <div>{body}</div>
          <div className="hidden border-l border-dashed pl-5 sm:block" style={{ borderColor: `${meta.accent}88` }}>
            <div className="ml-auto grid h-24 w-20 place-items-center border-2 border-dashed" style={{ borderColor: meta.accent }}>
              <Sparkles className="h-8 w-8" style={{ color: meta.accent }} />
            </div>
            <div className="mt-8 space-y-6 font-hand text-xl">
              <p className="border-b pb-1" style={{ borderColor: `${meta.accent}55` }}>To: Bhavishya</p>
              <p className="border-b pb-1" style={{ borderColor: `${meta.accent}55` }}>Melbourne</p>
              <p className="border-b pb-1" style={{ borderColor: `${meta.accent}55` }}>Australia</p>
            </div>
          </div>
        </div>
      );
    case "diary":
      return (
        <div className={base} style={{ color: meta.ink, background: `linear-gradient(90deg, transparent 38px, #e9a0a0 38px, #e9a0a0 40px, transparent 40px), repeating-linear-gradient(to bottom, ${meta.paper} 0, ${meta.paper} 31px, #c9d6ee 32px)` }}>
          <p className="absolute right-6 top-5 font-hand text-xl opacity-70">7 Dec 2026</p>
          <div className="pl-6">{body}</div>
        </div>
      );
    case "note":
      return (
        <div className={`${base} rotate-[-1.5deg]`} style={{ background: meta.paper, color: meta.ink }}>
          <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-[#f3e4c8]/80" aria-hidden />
          <div className="font-hand [&_.font-serif]:font-hand [&_p]:text-xl">{body}</div>
        </div>
      );
    case "airmail":
      return (
        <div className={`${base} overflow-hidden`} style={{ background: meta.paper, color: meta.ink }}>
          <div className="pointer-events-none absolute inset-0 rounded-3xl" style={{ border: "10px solid transparent", borderImage: "repeating-linear-gradient(45deg,#c0392b 0 14px,#fff 14px 22px,#3a5ea8 22px 36px,#fff 36px 44px) 10" }} />
          <p className="absolute right-8 top-6 rotate-6 rounded border-2 px-2 text-xs font-bold uppercase tracking-widest" style={{ borderColor: meta.accent, color: meta.accent }}>
            Par avion · Melbourne
          </p>
          {body}
        </div>
      );
    case "parchment":
      return (
        <div className={base} style={{ background: `radial-gradient(ellipse at top, #fff3d6, ${meta.paper})`, color: meta.ink }}>
          <svg viewBox="0 0 200 40" className="mx-auto -mt-4 mb-2 w-40" aria-hidden>
            <circle cx={100} cy={40} r={22} fill="#f5c99f" />
            <path d="M0,40 L60,14 L90,30 L120,8 L200,40 Z" fill="#c9a27a" opacity={0.7} />
          </svg>
          {body}
        </div>
      );
    case "dream":
      return (
        <div className={base} style={{ background: `linear-gradient(160deg, ${meta.paper}, #f6e3f0)`, color: meta.ink }}>
          <Home className="absolute right-6 top-6 h-8 w-8 opacity-30" style={{ color: meta.accent }} />
          {body}
        </div>
      );
    case "night":
      return (
        <div className={`${base} overflow-hidden`} style={{ background: `radial-gradient(ellipse at top, #24306a, ${meta.paper})`, color: meta.ink }}>
          {Array.from({ length: 30 }, (_, k) => (
            <span key={k} className="absolute h-0.5 w-0.5 rounded-full bg-[#fff4d6] svg-twinkle" style={{ left: `${(k * 37) % 100}%`, top: `${(k * 53) % 100}%`, animationDelay: `${k * 0.2}s` }} aria-hidden />
          ))}
          <div className="relative">{body}</div>
        </div>
      );
    default:
      return (
        <div className={`${base} letter-paper`} style={{ color: meta.ink }}>
          <div className="pointer-events-none absolute inset-x-0 top-1/3 border-t border-dashed opacity-30" style={{ borderColor: meta.accent }} />
          <div className="pointer-events-none absolute inset-x-0 top-2/3 border-t border-dashed opacity-30" style={{ borderColor: meta.accent }} />
          {body}
        </div>
      );
  }
}
