"use client";

import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Wind } from "lucide-react";
import { useState } from "react";
import { cake } from "@/data/birthday";
import { Confetti } from "./ui/Confetti";

const CANDLES = [-56, -28, 0, 28, 56];

/** Tap candles to blow them out. Works with touch, mouse and keyboard. */
export function BirthdayCake() {
  const [lit, setLit] = useState<boolean[]>(CANDLES.map(() => true));
  const [burst, setBurst] = useState(0);
  const allOut = lit.every((l) => !l);

  const blow = (i: number) => {
    setLit((prev) => {
      if (!prev[i]) return prev;
      const next = prev.map((l, j) => (j === i ? false : l));
      if (next.every((l) => !l)) setBurst(Date.now());
      return next;
    });
  };
  const blowAll = () => {
    setLit(CANDLES.map(() => false));
    setBurst(Date.now());
  };
  const relight = () => setLit(CANDLES.map(() => true));

  return (
    <div className="relative mx-auto flex max-w-xl flex-col items-center text-center">
      <Confetti fire={burst} />
      <p className="font-hand text-3xl text-champagne sm:text-4xl">{cake.prompt}</p>
      <p className="mt-2 text-sm text-cream/60">{cake.instruction}</p>

      <svg viewBox="-160 -230 320 270" className="mt-4 w-full max-w-md select-none" role="group" aria-label="Birthday cake with five candles">
        <defs>
          <radialGradient id="cake-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffd98a" stopOpacity="0.45" />
            <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <motion.ellipse cx={0} cy={-150} rx={150} ry={90} fill="url(#cake-glow)" animate={{ opacity: allOut ? 0 : 1 }} transition={{ duration: 0.8 }} />
        <ellipse cx={0} cy={30} rx={130} ry={14} fill="#000" opacity={0.25} />
        <ellipse cx={0} cy={24} rx={124} ry={16} fill="#f3e4c8" />
        {/* bottom tier */}
        <rect x={-100} y={-50} width={200} height={72} rx={8} fill="#fbf3e4" />
        <path d="M-100,-26 Q-75,-10 -50,-26 Q-25,-10 0,-26 Q25,-10 50,-26 Q75,-10 100,-26 L100,-50 L-100,-50 Z" fill="#f6d3dc" />
        <ellipse cx={0} cy={-50} rx={100} ry={14} fill="#f9dfe6" />
        {[-70, -35, 0, 35, 70].map((x, i) => (
          <circle key={x} cx={x} cy={0} r={5} fill={i % 2 ? "#c98a9b" : "#e8c98f"} />
        ))}
        {/* top tier */}
        <rect x={-70} y={-118} width={140} height={68} rx={6} fill="#d9cff5" />
        <ellipse cx={0} cy={-118} rx={70} ry={11} fill="#e6dcfa" />
        <path d="M-70,-96 Q-52,-84 -35,-96 Q-17,-84 0,-96 Q17,-84 35,-96 Q52,-84 70,-96" stroke="#fbf3e4" strokeWidth={5} fill="none" />
        <text x={0} y={-62} textAnchor="middle" fontSize={20} fill="#5b4a8a" style={{ fontFamily: "var(--font-hand), cursive" }}>
          Bhavishya
        </text>
        {CANDLES.map((x, i) => (
          <g
            key={x}
            role="button"
            tabIndex={lit[i] ? 0 : -1}
            aria-label={lit[i] ? `Blow out candle ${i + 1}` : `Candle ${i + 1} is out`}
            aria-pressed={!lit[i]}
            onClick={() => blow(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                blow(i);
              }
            }}
            className="cursor-pointer outline-none [&:focus-visible>rect.hit]:stroke-champagne"
          >
            <rect className="hit" x={x - 14} y={-210} width={28} height={92} fill="transparent" stroke="transparent" strokeWidth={2} rx={8} />
            <rect x={x - 4} y={-158} width={8} height={40} rx={3} fill={i % 2 ? "#e8c98f" : "#f6d3dc"} />
            <path d={`M${x - 4},-150 l8,-6 M${x - 4},-138 l8,-6 M${x - 4},-126 l8,-6`} stroke="#fff" strokeWidth={1.5} opacity={0.6} />
            <AnimatePresence>
              {lit[i] ? (
                <motion.g key="flame" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.2, y: -6 }} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
                  <g className="svg-flicker" style={{ transformOrigin: `${x}px -160px` }}>
                    <ellipse cx={x} cy={-172} rx={14} ry={20} fill="#ffcf7a" opacity={0.25} />
                    <path d={`M${x},-188 C${x + 8},-176 ${x + 7},-164 ${x},-161 C${x - 7},-164 ${x - 8},-176 ${x},-188 Z`} fill="#ffc94d" />
                    <path d={`M${x},-178 C${x + 3},-172 ${x + 3},-166 ${x},-164 C${x - 3},-166 ${x - 3},-172 ${x},-178 Z`} fill="#fff6d8" />
                  </g>
                </motion.g>
              ) : (
                <motion.path
                  key="smoke"
                  d={`M${x},-162 q-6,-12 0,-24 q6,-12 0,-24`}
                  stroke="#d9cff5"
                  strokeWidth={2}
                  fill="none"
                  initial={{ opacity: 0.8, y: 0 }}
                  animate={{ opacity: 0, y: -20 }}
                  transition={{ duration: 1.6 }}
                />
              )}
            </AnimatePresence>
          </g>
        ))}
      </svg>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {!allOut ? (
          <button type="button" className="btn-ghost" onClick={blowAll}>
            <Wind className="h-4 w-4" /> Blow them all out
          </button>
        ) : (
          <button type="button" className="btn-ghost" onClick={relight}>
            <RotateCcw className="h-4 w-4" /> Light them again
          </button>
        )}
      </div>

      <div aria-live="polite" className="min-h-[5rem]">
        <AnimatePresence>
          {allOut && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 max-w-md font-serif text-xl italic leading-relaxed text-cream sm:text-2xl"
            >
              {cake.wish}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
