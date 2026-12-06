"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { StoryFrame } from "@/data/story";
import { Scene } from "./illustrations/Scene";

/**
 * The Republic Day sequence: plays frame by frame when scrolled into view,
 * with manual controls. The confession quote is revealed letter by letter.
 */
export function CinematicSequence({ frames, quote }: { frames: StoryFrame[]; quote?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const quoteFrame = frames.findIndex((f) => f.scene === "phone-message");
  const isQuote = i === quoteFrame;

  useEffect(() => {
    if (!inView || !playing || reduce) return;
    const ms = isQuote ? 6000 : 3800;
    const t = setTimeout(() => setI((n) => (n + 1) % frames.length), ms);
    return () => clearTimeout(t);
  }, [i, inView, playing, reduce, frames.length, isQuote]);

  const go = (n: number) => {
    setPlaying(false);
    setI((n + frames.length) % frames.length);
  };

  return (
    <div ref={ref} className="relative">
      <div className="frame-art relative aspect-[4/3] ring-1 ring-champagne/30 sm:aspect-[3/2]">
        <AnimatePresence mode="sync">
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 1.2, ease: "easeOut" }}
          >
            <Scene lazy={false} name={frames[i].scene} className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
        {/* letterbox bars for a film feel */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[6%] bg-black/60" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[6%] bg-black/60" />
        {isQuote && quote && (
          <div className="pointer-events-none absolute inset-x-0 bottom-[9%] flex justify-center px-4">
            <p className="rounded-full bg-midnight-950/70 px-5 py-2 font-serif text-lg italic text-champagne backdrop-blur sm:text-2xl" aria-hidden>
              {quote.split("").map((ch, k) => (
                <motion.span key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : 0.8 + k * 0.07 }}>
                  {ch}
                </motion.span>
              ))}
            </p>
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="min-h-[3rem] flex-1 text-sm italic text-cream/70 sm:text-base" aria-live="polite">
          <span className="mr-2 font-sans text-xs not-italic text-champagne/80">
            {i + 1}/{frames.length}
          </span>
          {frames[i].caption || "That evening, a message arrives…"}
        </p>
        <div className="flex shrink-0 items-center gap-1">
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous frame" className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 hover:text-champagne">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause sequence" : "Play sequence"} className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 hover:text-champagne">
            {playing && !reduce ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next frame" className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 hover:text-champagne">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="mt-3 flex gap-1.5" aria-hidden>
        {frames.map((_, k) => (
          <span key={k} className={`h-1 flex-1 rounded-full transition-colors ${k === i ? "bg-champagne" : k < i ? "bg-champagne/40" : "bg-cream/15"}`} />
        ))}
      </div>
    </div>
  );
}
