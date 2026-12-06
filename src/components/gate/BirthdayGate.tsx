"use client";

import { createTimeline } from "animejs";
import { Music } from "lucide-react";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { countdownGate, giftGate } from "@/data/gate";
import { serverNow, useServerClock } from "@/hooks/useServerClock";
import { getMusicBox } from "@/utils/musicBox";
import { remainingUntil } from "@/utils/time";
import { CelestialCountdown } from "./CelestialCountdown";
import { GateSky } from "./GateSky";
import { GiftBox, type GiftHandle } from "./GiftBox";

// The birthday universe is a separate chunk: it isn't part of the countdown page at all.
const Experience = dynamic(() => import("@/components/Experience").then((m) => m.Experience), {
  ssr: false,
  loading: () => (
    <div className="grid min-h-screen place-items-center bg-midnight-950">
      <p className="font-hand text-3xl text-champagne">Opening your little universe…</p>
    </div>
  ),
});

type Phase = "countdown" | "midnight" | "gift" | "opening" | "open";

interface Props {
  targetMs: number;
  serverNowAtRender: number;
  /** Dev-only: true when the target was overridden for testing. */
  simulated?: boolean;
}

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(m.matches);
    const on = () => setReduce(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduce;
}

/**
 * Before midnight in Melbourne: only the countdown exists.
 * At midnight: a celestial transition reveals the gift.
 * After midnight (or on any later visit): the gift waits, then opens into the full site.
 *
 * This is an experience gate, not a security boundary.
 */
export function BirthdayGate({ targetMs, serverNowAtRender, simulated }: Props) {
  const reduce = usePrefersReducedMotion();
  const now = useServerClock(1000, serverNowAtRender);
  const [phase, setPhase] = useState<Phase>(serverNowAtRender >= targetMs ? "gift" : "countdown");
  const [music, setMusic] = useState(true);
  const [openedBefore, setOpenedBefore] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const gift = useRef<GiftHandle>(null);

  useEffect(() => {
    try {
      setOpenedBefore(window.localStorage.getItem("bhavishya-gift-opened") === "1");
    } catch {
      /* storage unavailable */
    }
  }, []);

  // Countdown reached zero → the midnight transition.
  useEffect(() => {
    if (phase !== "countdown" || now === null) return;
    if (serverNow() >= targetMs) setPhase(reduce ? "gift" : "midnight");
  }, [now, phase, targetMs, reduce]);

  useEffect(() => {
    if (phase !== "midnight" || !stage.current) return;
    const el = stage.current;
    const q = (s: string) => el.querySelectorAll(s);
    const tl = createTimeline({ onComplete: () => setPhase("gift") });
    tl.add(q(".cc-hour circle, .cc-min"), { r: 4, fill: "#fff4d6", duration: 900, ease: "outExpo" })
      .add(q(".gate-countdown"), { scale: [1, 1.06], opacity: [1, 0], duration: 1100, ease: "inQuad" }, "-=300")
      .add(q(".gate-illuminate"), { opacity: [0, 1, 0], duration: 2200, ease: "inOutSine" }, "-=700");
    const safety = setTimeout(() => setPhase("gift"), 4500); // never get stuck if an animation is interrupted
    return () => {
      tl.pause();
      clearTimeout(safety);
    };
  }, [phase]);

  // Pre-load the universe while she looks at the gift.
  useEffect(() => {
    if (phase === "gift") import("@/components/Experience");
  }, [phase]);

  const openGift = useCallback(async () => {
    if (phase !== "gift") return;
    // start audio inside the tap itself (required by iOS Safari)
    if (music) getMusicBox().play();
    setPhase("opening");
    await gift.current?.open();
    try {
      window.localStorage.setItem("bhavishya-gift-opened", "1");
    } catch {
      /* ignore */
    }
    setPhase("open");
    window.scrollTo(0, 0);
  }, [phase, music]);

  if (phase === "open") return <Experience skipIntro initialMusic={music} />;

  const left = remainingUntil(targetMs, now ?? serverNowAtRender);
  const showGift = phase === "gift" || phase === "opening";

  return (
    <main ref={stage} className="relative min-h-[100svh] overflow-hidden bg-midnight-950 text-cream">
      <GateSky bright={showGift} />
      <div className="gate-illuminate pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_50%_45%,rgba(255,246,220,0.95),rgba(232,201,143,0.55)_40%,rgba(143,123,214,0)_75%)] opacity-0" />

      {simulated && (
        <p className="absolute left-1/2 top-3 z-30 -translate-x-1/2 rounded-full bg-[#a33a4a] px-3 py-1 text-xs font-semibold text-white">DEV SIMULATION — not available in production</p>
      )}

      {!showGift ? (
        <div key="countdown" className="gate-countdown relative z-10 mx-auto flex min-h-[100svh] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center">
          <p className="kicker">{countdownGate.kicker}</p>
          <p className="mt-3 font-serif text-lg italic text-cream/75 sm:text-xl">{countdownGate.line}</p>
          <div className="mt-6">
            <CelestialCountdown left={left} reduce={reduce} />
          </div>
          <div className="mt-10 space-y-1.5">
            {countdownGate.personal.map((l, i) => (
              <p key={l} className={i === 0 ? "font-hand text-2xl text-champagne sm:text-3xl" : "font-serif text-lg text-cream/80 sm:text-xl"}>
                {l}
              </p>
            ))}
          </div>
          <p className="mt-8 text-xs text-cream/40">{countdownGate.note}</p>
        </div>
      ) : (
        <div key="gift" className="relative z-10 mx-auto flex min-h-[100svh] max-w-2xl flex-col items-center justify-center px-5 py-14 text-center">
          <h1 className="font-serif text-4xl font-medium text-cream sm:text-6xl" style={{ animation: reduce ? undefined : "gate-rise 1.2s ease both" }}>
            {giftGate.heading}
          </h1>
          <p className="mt-3 bg-gradient-to-r from-champagne via-[#f6d3dc] to-lavender bg-clip-text font-serif text-3xl italic text-transparent sm:text-5xl" style={{ animation: reduce ? undefined : "gate-rise 1.2s 0.3s ease both" }}>
            {giftGate.sub}
          </p>
          <div className="mt-10" style={{ animation: reduce ? undefined : "gate-rise 1.4s 0.6s ease both" }}>
            <GiftBox ref={gift} reduce={reduce} />
          </div>
          <p className="mt-8 font-hand text-2xl text-cream/85" style={{ animation: reduce ? undefined : "gate-rise 1.2s 0.9s ease both" }}>
            {giftGate.invite}
          </p>
          <div className="mt-6 flex flex-col items-center gap-3" style={{ animation: reduce ? undefined : "gate-rise 1.2s 1.1s ease both" }}>
            <button type="button" className="btn-primary text-base" onClick={openGift} disabled={phase !== "gift"} aria-busy={phase === "opening"}>
              {phase === "opening" ? "Opening…" : `${giftGate.button} ✦`}
            </button>
            <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-cream/70">
              <input type="checkbox" checked={music} onChange={(e) => setMusic(e.target.checked)} className="h-4 w-4 accent-[#e8c98f]" />
              <Music className="h-4 w-4" /> Play a soft music-box tune
            </label>
            {openedBefore && phase === "gift" && (
              <button type="button" onClick={() => { if (music) getMusicBox().play(); setPhase("open"); }} className="text-xs text-cream/50 underline-offset-4 hover:text-champagne hover:underline">
                {giftGate.again}
              </button>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
