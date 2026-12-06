"use client";

import { animate, createTimeline, stagger } from "animejs";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Scene } from "@/components/illustrations/Scene";
import type { SceneKey } from "@/components/illustrations/scenes";
import { StarField } from "@/components/ui/StarField";
import { finale as F } from "@/data/birthday";

/**
 * The final chapter, staged like the last scenes of a film:
 * 1 Looking back · 2 Celebrating her · 3 Our present · 4 Our future · 5 The final letter · 6 The final reveal
 */
type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6;
const AUTO: Partial<Record<Step, number>> = {
  1: F.lookingBack.length * 2200 + 600,
  2: F.celebrating.length * 2600 + 1200,
  3: 7000,
  4: F.future.length * 1700 + 1500,
};

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Finale() {
  const [step, setStep] = useState<Step>(0);
  const [playing, setPlaying] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const started = useRef(0);

  // auto-advance through the timed movements (pausable)
  useEffect(() => {
    const ms = AUTO[step];
    if (!ms || !playing) return;
    started.current = performance.now();
    const t = setTimeout(() => {
      elapsed.current = 0;
      setStep((s) => (s + 1) as Step);
    }, Math.max(0, ms - elapsed.current));
    return () => {
      clearTimeout(t);
      elapsed.current += performance.now() - started.current;
    };
  }, [step, playing]);

  const go = useCallback((s: Step) => {
    elapsed.current = 0;
    setPlaying(true);
    setStep(s);
    stage.current?.scrollIntoView({ block: "start", behavior: reduceMotion() ? "auto" : "smooth" });
  }, []);

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-midnight-950 via-[#0c1236] to-[#121a42]">
      <StarField count={140} seed={77} />
      <div ref={stage} className="relative mx-auto flex min-h-[100svh] max-w-5xl scroll-mt-16 flex-col px-4 py-20 sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div key={step} className="flex flex-1 flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion() ? 0 : 0.9 }}>
            {step === 0 && <Start onBegin={() => go(1)} />}
            {step === 1 && <LookingBack playing={playing} />}
            {step === 2 && <Celebrating playing={playing} />}
            {step === 3 && <Present />}
            {step === 4 && <Future playing={playing} />}
            {step === 5 && <FinalLetter onContinue={() => go(6)} />}
            {step === 6 && <Reveal onReplay={() => go(1)} />}
          </motion.div>
        </AnimatePresence>

        {step >= 1 && step <= 4 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <div className="mr-2 flex gap-1.5" aria-hidden>
              {[1, 2, 3, 4, 5, 6].map((s) => (
                <span key={s} className={`h-1.5 w-6 rounded-full ${s === step ? "bg-champagne" : s < step ? "bg-champagne/40" : "bg-cream/15"}`} />
              ))}
            </div>
            <button type="button" onClick={() => setPlaying((p) => !p)} className="btn-ghost !min-h-[40px]" aria-label={playing ? "Pause" : "Resume"}>
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />} {playing ? "Pause" : "Resume"}
            </button>
            <button type="button" onClick={() => go((step + 1) as Step)} className="btn-ghost !min-h-[40px]">
              Next <SkipForward className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => go(5)} className="text-xs text-cream/50 hover:text-champagne">
              Skip to the letter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Start({ onBegin }: { onBegin: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <div className="frame-art mb-10 aspect-[2/1] w-full max-w-2xl opacity-80">
        <Scene lazy={false} name="finale" className="h-full w-full" />
      </div>
      <p className="kicker">The last scene</p>
      <h2 className="mt-4 font-serif text-5xl text-cream sm:text-7xl">{F.heading}</h2>
      <p className="mt-4 max-w-md text-cream/70">A few quiet minutes to end the day. Find somewhere comfortable.</p>
      <button type="button" onClick={onBegin} className="btn-primary mt-8 text-base">
        <Play className="h-5 w-5" /> {F.begin}
      </button>
    </div>
  );
}

function LookingBack({ playing }: { playing: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!playing || i >= F.lookingBack.length - 1) return;
    const t = setTimeout(() => setI((n) => n + 1), 2200);
    return () => clearTimeout(t);
  }, [i, playing]);
  const item = F.lookingBack[i];
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <p className="kicker">Looking back</p>
      <div className="relative mt-6 aspect-[16/10] w-full max-w-3xl overflow-hidden rounded-[1.5rem] border border-cream/10 shadow-soft">
        <AnimatePresence mode="sync">
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4, ease: "easeOut" }}>
            <Scene lazy={false} name={item.scene as SceneKey} className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        <p key={item.label} className="absolute bottom-5 left-6 font-hand text-3xl text-cream" style={{ animation: "gate-rise .9s .2s ease both" }}>
          {item.label}
        </p>
      </div>
      <div className="mt-4 flex gap-1" aria-hidden>
        {F.lookingBack.map((_, k) => (
          <span key={k} className={`h-1 w-5 rounded-full ${k <= i ? "bg-lavender" : "bg-cream/15"}`} />
        ))}
      </div>
    </div>
  );
}

function Celebrating({ playing }: { playing: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || reduceMotion()) return;
    const a = animate(ref.current.querySelectorAll(".cel"), { opacity: [0, 1], translateY: [16, 0], filter: ["blur(6px)", "blur(0px)"], duration: 1400, delay: stagger(2600, { start: 300 }), ease: "outCubic", autoplay: true });
    if (!playing) a.pause();
    return () => {
      a.revert();
    };
  }, [playing]);
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center text-center">
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem] opacity-30 blur-[2px]">
        <Scene lazy={false} name="day-night" className="h-full w-full" decorative />
      </div>
      <div ref={ref} className="relative space-y-6 px-2">
        {F.celebrating.map((l, k) => (
          <p key={l} className={`cel font-serif ${k === F.celebrating.length - 1 ? "pt-4 text-4xl italic text-champagne sm:text-6xl" : k === 0 ? "text-3xl text-cream sm:text-5xl" : "text-xl text-cream/85 sm:text-2xl"}`}>
            {l}
          </p>
        ))}
      </div>
    </div>
  );
}

function Present() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <p className="kicker">Our present</p>
      <div className="relative mt-6 aspect-[16/10] w-full max-w-3xl overflow-hidden rounded-[1.5rem] border border-cream/10 shadow-soft">
        <div className={`h-full w-full ${reduceMotion() ? "" : "kb-pull"}`} style={{ animationDuration: "7000ms" }}>
          <Scene lazy={false} name="same-moon" className="h-full w-full" />
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-xl font-serif text-2xl italic text-cream/90" style={{ animation: "gate-rise 1.2s .8s ease both" }}>
        {F.present}
      </p>
    </div>
  );
}

function Future({ playing }: { playing: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!playing || i >= F.future.length - 1) return;
    const t = setTimeout(() => setI((n) => n + 1), 1700);
    return () => clearTimeout(t);
  }, [i, playing]);
  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <p className="kicker">Our future</p>
      <div className="relative mt-6 aspect-[16/10] w-full max-w-3xl overflow-hidden rounded-[1.5rem] border border-cream/10 shadow-soft">
        <div className={`h-full w-full ${reduceMotion() ? "" : "kb-rise"}`} style={{ animationDuration: "14000ms" }}>
          <Scene lazy={false} name="future-dream" className="h-full w-full" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(255,244,214,0.35))]" />
        <p key={i} className="absolute inset-x-0 top-6 font-hand text-4xl text-midnight-900 [text-shadow:0_0_20px_rgba(255,250,240,0.9)]" style={{ animation: "gate-rise .8s ease both" }}>
          {F.future[i]}
        </p>
      </div>
      <p className="mt-6 text-sm uppercase tracking-[0.3em] text-lavender">{F.futureNote}</p>
    </div>
  );
}

function FinalLetter({ onContinue }: { onContinue: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || reduceMotion()) return;
    const tl = createTimeline();
    tl.add(ref.current, { opacity: [0, 1], translateY: [40, 0], duration: 1000, ease: "outCubic" }).add(ref.current.querySelectorAll(".fl-p"), { opacity: [0, 1], translateY: [8, 0], duration: 800, delay: stagger(450) }, "-=300");
    return () => {
      tl.revert();
    };
  }, []);
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <article ref={ref} className="letter-paper w-full max-w-2xl rounded-2xl px-6 py-10 text-[#3b2f4a] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] sm:px-14 sm:py-14" aria-label="Arjun's final letter">
        <p className="fl-p font-hand text-4xl text-[#7a2335]">{F.letter.salutation}</p>
        <div className="mt-6 space-y-5 font-serif text-lg leading-[2rem] sm:text-xl">
          {F.letter.paragraphs.map((p, k) => (
            <p key={k} className={`fl-p ${p.length < 70 ? "italic text-[#5b4a7a]" : ""}`}>
              {p}
            </p>
          ))}
        </div>
        <div className="fl-p mt-10 text-right">
          <p className="font-serif text-lg italic">{F.letter.signoff}</p>
          <p className="font-hand text-5xl text-[#7a2335]">{F.letter.name}</p>
        </div>
      </article>
      <button type="button" onClick={onContinue} className="btn-primary mt-10">
        One last thing <SkipForward className="h-4 w-4" />
      </button>
    </div>
  );
}

function Reveal({ onReplay }: { onReplay: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || reduceMotion()) return;
    const tl = createTimeline();
    tl.add(ref.current.querySelectorAll(".heart-line"), { strokeDashoffset: [900, 0], duration: 3200, ease: "inOutSine" }, 1200)
      .add(ref.current.querySelectorAll(".heart-star"), { opacity: [0, 1], scale: [0, 1], duration: 600, delay: stagger(140) }, 1400)
      .add(ref.current.querySelectorAll(".rv"), { opacity: [0, 1], translateY: [14, 0], filter: ["blur(6px)", "blur(0px)"], duration: 1600, delay: stagger(1300) }, 2600);
    return () => {
      tl.revert();
    };
  }, []);
  const heart = [
    [500, 250],
    [440, 190],
    [380, 200],
    [360, 250],
    [400, 310],
    [500, 380],
    [600, 310],
    [640, 250],
    [620, 200],
    [560, 190],
  ];
  return (
    <div ref={ref} className="relative flex flex-1 flex-col items-center justify-center text-center">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-[2rem]">
        <div className={`aspect-[16/10] w-full ${reduceMotion() ? "" : "kb-rise"}`} style={{ animationDuration: "12000ms" }}>
          <Scene lazy={false} name="finale" className="h-full w-full" />
        </div>
        <svg viewBox="0 0 1000 625" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          <polyline className="heart-line" points={[...heart, heart[0]].map((p) => p.join(",")).join(" ")} fill="none" stroke="#e8c98f" strokeWidth={1.6} strokeDasharray="900" strokeDashoffset="0" opacity={0.8} />
          {heart.map(([x, y], k) => (
            <circle key={k} className="heart-star" cx={x} cy={y} r={5} fill="#fff4d6" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          ))}
        </svg>
      </div>
      <div className="mt-10 space-y-3">
        <p className="rv bg-gradient-to-r from-champagne via-[#f6d3dc] to-lavender bg-clip-text font-serif text-4xl font-semibold italic text-transparent sm:text-6xl">{F.closing[0]}</p>
        <p className="rv font-serif text-2xl text-cream sm:text-3xl">{F.closing[1]}</p>
        <p className="rv font-serif text-xl italic text-cream/80 sm:text-2xl">{F.closing[2]}</p>
        <p className="rv pt-4 font-hand text-4xl text-champagne">Love, Arjun.</p>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <button type="button" className="btn-ghost" onClick={onReplay}>
          <RotateCcw className="h-4 w-4" /> Replay the ending
        </button>
        <a href="#note" className="btn-ghost">
          One little thing before you go
        </a>
      </div>
    </div>
  );
}
