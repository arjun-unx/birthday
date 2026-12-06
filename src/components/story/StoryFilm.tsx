"use client";

import { animate, stagger } from "animejs";
import { AnimatePresence, motion } from "framer-motion";
import { Captions, CaptionsOff, ChevronLeft, ChevronRight, Mic, MicOff, Music, Pause, Play, RotateCcw, SkipForward, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Scene } from "@/components/illustrations/Scene";
import { chapters, type Chapter, type StoryFrame } from "@/data/story";
import { getMusicBox } from "@/utils/musicBox";

type Beat = { kind: "title"; ch: Chapter; ci: number } | { kind: "shot"; ch: Chapter; ci: number; frame: StoryFrame };

const TITLE_MS = 4200;
const SHOT_MS = 6200;

function buildBeats(): Beat[] {
  return chapters.flatMap((ch, ci) => [{ kind: "title", ch, ci } as Beat, ...ch.frames.map((frame) => ({ kind: "shot", ch, ci, frame }) as Beat)]);
}

const duration = (b: Beat) => (b.kind === "title" ? TITLE_MS : b.frame.scene === "phone-message" ? 7600 : SHOT_MS);

/**
 * Film mode: the whole story as a sequence of title cards and camera shots.
 * Never autoplays with sound. Subtitles on by default; narration only if real recordings exist.
 */
export function StoryFilm({ open, startChapter = 0, onClose }: { open: boolean; startChapter?: number; onClose: (chapterId?: string) => void }) {
  const beats = useMemo(buildBeats, []);
  const firstOf = useCallback((ci: number) => beats.findIndex((b) => b.ci === ci), [beats]);
  const [idx, setIdx] = useState(0);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [subs, setSubs] = useState(true);
  const [music, setMusic] = useState(false);
  const [narrate, setNarrate] = useState(true);
  const [reduce, setReduce] = useState(false);
  const elapsed = useRef(0);
  const startedAt = useRef(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const beat = beats[idx];
  const hasNarration = chapters.some((c) => c.narration);

  useEffect(() => setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useEffect(() => {
    if (!open) return;
    setIdx(firstOf(startChapter));
    setStarted(false);
    setPlaying(false);
    elapsed.current = 0;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      audio.current?.pause();
    };
  }, [open, startChapter, firstOf]);

  // beat timer (pausable)
  useEffect(() => {
    if (!open || !playing) return;
    startedAt.current = performance.now();
    const remaining = Math.max(0, duration(beat) - elapsed.current);
    const t = setTimeout(() => {
      elapsed.current = 0;
      if (idx < beats.length - 1) setIdx(idx + 1);
      else setPlaying(false);
    }, remaining);
    return () => {
      clearTimeout(t);
      elapsed.current += performance.now() - startedAt.current;
    };
  }, [open, playing, idx, beat, beats.length]);

  // title card text animation
  useEffect(() => {
    if (!open || beat?.kind !== "title" || !titleRef.current || reduce) return;
    const a = animate(titleRef.current.querySelectorAll(".tc"), { opacity: [0, 1], translateY: [16, 0], filter: ["blur(6px)", "blur(0px)"], duration: 1100, delay: stagger(350, { start: 200 }), ease: "outCubic" });
    return () => {
      a.revert();
    };
  }, [open, idx, beat, reduce]);

  // narration per chapter (only real recordings)
  useEffect(() => {
    if (!open || beat?.kind !== "title") return;
    audio.current?.pause();
    if (narrate && beat.ch.narration && playing) {
      audio.current = new Audio(beat.ch.narration);
      audio.current.play().catch(() => {});
    }
  }, [open, idx, beat, narrate, playing]);

  useEffect(() => {
    if (!audio.current) return;
    if (playing && narrate) audio.current.play().catch(() => {});
    else audio.current.pause();
  }, [playing, narrate]);

  const go = (i: number) => {
    elapsed.current = 0;
    setIdx(Math.max(0, Math.min(beats.length - 1, i)));
  };
  const chapterJump = (d: number) => go(firstOf(Math.max(0, Math.min(chapters.length - 1, beat.ci + d))));
  const restartChapter = () => go(firstOf(beat.ci));
  const start = () => {
    setStarted(true);
    setPlaying(true);
  };
  useEffect(() => {
    const mb = getMusicBox();
    const sync = () => setMusic(mb.playing);
    sync();
    return mb.subscribe(sync);
  }, []);
  const toggleMusic = async () => {
    const mb = getMusicBox();
    if (mb.playing) mb.pause();
    else await mb.play();
  };
  const close = () => {
    setPlaying(false);
    onClose(beat?.ch.id);
  };

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === " " && started) {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === "ArrowRight") go(idx + 1);
      else if (e.key === "ArrowLeft") go(idx - 1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  if (!open) return null;
  const shotClass = beat.kind === "shot" && !reduce ? `kb-${beat.frame.shot ?? "push"}` : "";
  const subtitle = beat.kind === "shot" ? beat.frame.subtitle : undefined;
  const isQuote = beat.kind === "shot" && beat.frame.scene === "phone-message" && beat.ch.quote;

  return (
    <div className="fixed inset-0 z-[85] flex flex-col bg-black text-cream" role="dialog" aria-modal="true" aria-label="The Story of Us — film mode">
      {/* screen */}
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div key={idx} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 1.1 }}>
            {beat.kind === "shot" ? (
              <>
                {/* portrait screens: soft blurred fill behind the full, uncropped scene */}
                <div className="absolute inset-0 scale-110 opacity-60 blur-2xl portrait:block landscape:hidden" aria-hidden>
                  <Scene lazy={false} name={beat.frame.scene} className="h-full w-full" decorative />
                </div>
                <div className={`relative h-full w-full ${shotClass}`} style={{ animationDuration: `${duration(beat)}ms`, animationPlayState: playing ? "running" : "paused" }}>
                  <Scene lazy={false} name={beat.frame.scene} className="h-full w-full landscape:block portrait:hidden" />
                  <Scene lazy={false} name={beat.frame.scene} fit="meet" className="h-full w-full portrait:block landscape:hidden" />
                </div>
              </>
            ) : (
              <div ref={titleRef} className="flex h-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,#151d45,#000)] px-6 text-center">
                <p className="tc text-xs font-semibold uppercase tracking-[0.4em] text-champagne/80">Chapter {beat.ch.number}</p>
                <h2 className="tc mt-4 font-serif text-4xl text-cream sm:text-6xl">{beat.ch.title}</h2>
                <p className="tc mt-3 text-sm uppercase tracking-[0.25em] text-lavender">{beat.ch.when}</p>
                <p className="tc mx-auto mt-8 max-w-xl font-serif text-xl italic text-cream/80">{beat.ch.intro}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* letterbox */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[7%] bg-black" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[7%] bg-black" />

        {/* subtitles */}
        {subs && subtitle && started && (
          <div className="pointer-events-none absolute inset-x-0 bottom-[10%] flex justify-center px-4" aria-live="polite">
            <p key={idx} className={`max-w-3xl rounded-xl bg-black/65 px-4 py-2 text-center backdrop-blur-sm ${isQuote ? "font-serif text-2xl italic text-champagne sm:text-4xl" : "text-base text-cream sm:text-xl"}`} style={{ animation: reduce ? undefined : "gate-rise .9s .3s ease both" }}>
              {subtitle}
            </p>
          </div>
        )}

        {/* start screen */}
        {!started && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 px-6 text-center backdrop-blur-sm">
            <p className="kicker">An original animated story</p>
            <h2 className="mt-4 font-serif text-5xl text-cream sm:text-7xl">The Story of Us</h2>
            <p className="mt-4 max-w-md text-cream/70">Ten chapters, about five minutes. Subtitles are on; sound is off unless you turn on the music.</p>
            <button type="button" onClick={start} className="btn-primary mt-8 text-base">
              <Play className="h-5 w-5" /> Play story
            </button>
          </div>
        )}

        <button type="button" onClick={close} aria-label="Close film" className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/60 text-cream hover:text-champagne">
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* controls */}
      <div className="border-t border-cream/10 bg-black px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2">
        <div className="mx-auto flex max-w-5xl gap-1" aria-hidden>
          {chapters.map((c, ci) => (
            <button
              key={c.id}
              type="button"
              tabIndex={-1}
              onClick={() => go(firstOf(ci))}
              className={`h-1.5 flex-1 rounded-full transition-colors ${ci < beat.ci ? "bg-champagne/60" : ci === beat.ci ? "bg-champagne" : "bg-cream/15"}`}
              title={`Chapter ${c.number}: ${c.title}`}
            />
          ))}
        </div>
        <div className="mx-auto mt-2 flex max-w-5xl flex-wrap items-center justify-between gap-2">
          <p className="min-w-0 flex-1 truncate text-xs text-cream/60 sm:text-sm">
            <span className="text-champagne">Ch. {beat.ch.number}</span> · {beat.ch.title}
          </p>
          <div className="flex items-center gap-1">
            <Ctl label="Previous chapter" onClick={() => chapterJump(-1)}>
              <ChevronLeft className="h-5 w-5" />
            </Ctl>
            <Ctl label={playing ? "Pause" : started ? "Resume" : "Play story"} onClick={() => (started ? setPlaying((p) => !p) : start())} primary>
              {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </Ctl>
            <Ctl label="Next chapter" onClick={() => chapterJump(1)}>
              <ChevronRight className="h-5 w-5" />
            </Ctl>
            <Ctl label="Restart chapter" onClick={restartChapter}>
              <RotateCcw className="h-4 w-4" />
            </Ctl>
            <Ctl label={subs ? "Hide subtitles" : "Show subtitles"} onClick={() => setSubs((s) => !s)} pressed={subs}>
              {subs ? <Captions className="h-4 w-4" /> : <CaptionsOff className="h-4 w-4" />}
            </Ctl>
            <Ctl label={music ? "Turn music off" : "Turn music on"} onClick={toggleMusic} pressed={music}>
              <Music className="h-4 w-4" />
            </Ctl>
            <Ctl
              label={hasNarration ? (narrate ? "Turn narration off" : "Turn narration on") : "Narration: no recordings added yet"}
              onClick={() => setNarrate((n) => !n)}
              pressed={hasNarration && narrate}
              disabled={!hasNarration}
            >
              {narrate && hasNarration ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
            </Ctl>
            <Ctl label="Skip the film" onClick={close}>
              <SkipForward className="h-4 w-4" />
            </Ctl>
          </div>
        </div>
      </div>
    </div>
  );
}

function Ctl({ label, onClick, children, primary, pressed, disabled }: { label: string; onClick: () => void; children: React.ReactNode; primary?: boolean; pressed?: boolean; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      disabled={disabled}
      className={`grid h-11 w-11 place-items-center rounded-full transition disabled:opacity-30 ${primary ? "bg-champagne text-midnight-900 hover:bg-[#f0d6a4]" : pressed ? "bg-cream/15 text-champagne" : "text-cream/80 hover:bg-cream/10 hover:text-champagne"}`}
    >
      {children}
    </button>
  );
}
