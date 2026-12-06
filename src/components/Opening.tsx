"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Music, SkipForward } from "lucide-react";
import { useEffect, useState } from "react";
import { opening } from "@/data/birthday";
import { Moon, Stars } from "./illustrations/primitives";

interface OpeningProps {
  onEnter: (withMusic: boolean) => void;
}

/** The first thing she sees: a night sky that slowly spells out her birthday. */
export function Opening({ onEnter }: OpeningProps) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [withMusic, setWithMusic] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => setReady(true), reduce ? 0 : 6200);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  const enter = (music: boolean) => {
    setVisible(false);
    document.body.style.overflow = "";
    onEnter(music);
  };

  const d = (s: number) => (reduce ? 0 : s);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-midnight-950 px-6 text-center"
          exit={{ opacity: 0, scale: 1.08, filter: "blur(6px)" }}
          transition={{ duration: reduce ? 0.2 : 1.3, ease: [0.65, 0, 0.35, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Birthday welcome"
        >
          {/* painted night sky */}
          <motion.svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: d(14), ease: "easeOut" }}
          >
            <defs>
              <linearGradient id="op-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#050817" />
                <stop offset="0.6" stopColor="#0f1640" />
                <stop offset="1" stopColor="#3a2f6e" />
              </linearGradient>
            </defs>
            <rect width="1200" height="800" fill="url(#op-sky)" />
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: d(3) }}>
              <Stars count={240} seed={5} height={720} maxR={1.6} />
            </motion.g>
            <Moon x={960} y={150} r={40} />
            <path d="M0,700 C300,660 800,690 1200,650 L1200,800 L0,800 Z" fill="#0b0a24" />
            {[180, 320, 880, 1020, 600].map((x, i) => (
              <circle key={x} cx={x} cy={710 + (i % 2) * 20} r={3} fill="#ffe9a8" className="svg-twinkle" style={{ animationDelay: `${i * 0.6}s` }} />
            ))}
            {/* the travelling star */}
            {!reduce && (
              <motion.g
                initial={{ x: -100, y: 120, opacity: 0 }}
                animate={{ x: 1300, y: 380, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 4.5, delay: 0.8, ease: "easeInOut" }}
              >
                <line x1={0} y1={0} x2={-140} y2={-26} stroke="#fff4d6" strokeWidth={2} strokeLinecap="round" opacity={0.5} />
                <circle r={5} fill="#fff8e7" />
                <circle r={14} fill="#fff4d6" opacity={0.25} />
              </motion.g>
            )}
          </motion.svg>

          <button
            type="button"
            onClick={() => enter(false)}
            className="absolute right-4 top-4 z-10 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cream/20 bg-midnight-900/50 px-4 text-sm text-cream/80 backdrop-blur transition hover:text-champagne"
          >
            Skip intro <SkipForward className="h-4 w-4" />
          </button>

          <div className="relative z-10 flex max-w-2xl flex-col items-center">
            {opening.lines.map((line, i) => (
              <motion.p
                key={line}
                className="font-serif text-xl italic text-cream/80 sm:text-2xl"
                initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: d(1.2), delay: d(0.6 + i * 1.3 + (i === 2 ? 0.5 : 0)) }}
              >
                {line}
              </motion.p>
            ))}

            <motion.h1
              className="mt-8 bg-gradient-to-b from-cream via-[#f6e4c0] to-champagne bg-clip-text font-serif text-5xl font-semibold tracking-[0.18em] text-transparent sm:text-7xl"
              initial={{ opacity: 0, scale: 0.92, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, scale: 1, letterSpacing: "0.18em" }}
              transition={{ duration: d(1.6), delay: d(4.2) }}
            >
              {opening.name}
            </motion.h1>
            <motion.p
              className="mt-3 text-xs font-semibold tracking-[0.5em] text-lavender sm:text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: d(1), delay: d(5) }}
            >
              {opening.date}
            </motion.p>
            <motion.p
              className="mt-6 font-serif text-3xl text-champagne sm:text-4xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: d(1), delay: d(5.5) }}
            >
              {opening.greeting}
            </motion.p>
            <motion.p
              className="mt-3 font-hand text-2xl text-cream/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: d(1), delay: d(6) }}
            >
              {opening.tagline}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col items-center gap-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 10 }}
              transition={{ duration: 0.8 }}
            >
              <button type="button" className="btn-primary text-base" onClick={() => enter(withMusic)} disabled={!ready} aria-disabled={!ready}>
                {opening.enter} ✦
              </button>
              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm text-cream/70">
                <input
                  type="checkbox"
                  checked={withMusic}
                  onChange={(e) => setWithMusic(e.target.checked)}
                  className="h-4 w-4 accent-[#e8c98f]"
                />
                <Music className="h-4 w-4" /> Play a soft music-box tune
              </label>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
