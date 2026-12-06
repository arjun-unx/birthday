"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { starMap } from "@/data/birthday";
import { makeStars } from "@/utils/random";

const BG = makeStars(260, 2019, 1000, 640, 1.6);
// The constellation from "A" (Arjun) to "B" (Bhavishya), through seven memory stars.
const PATH: [number, number][] = [
  [150, 430],
  [250, 340],
  [360, 380],
  [450, 260],
  [560, 300],
  [650, 210],
  [760, 280],
  [850, 200],
];
const A = { x: 110, y: 470 };
const B = { x: 890, y: 160 };

/** An artistic sky (not an astronomical chart): two stars and the memories that connect them. */
export function StarMap() {
  const [note, setNote] = useState<number | null>(null);
  const points = [A, ...PATH.map(([x, y]) => ({ x, y })), B];
  const d = points.map((p, i) => `${i ? "L" : "M"}${p.x},${p.y}`).join(" ");

  return (
    <div className="section-shell py-20 sm:py-28">
      <SectionHeading kicker="Our sky" title={starMap.heading} sub={starMap.message} />
      <Reveal className="relative mx-auto mt-10 max-w-5xl overflow-hidden rounded-[2rem] border border-cream/10 bg-[#050817] shadow-soft">
        <svg viewBox="0 0 1000 640" className="block w-full" role="group" aria-label="An artistic star map. Tap the glowing stars to read a note.">
          <defs>
            <radialGradient id="neb1" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#8f7bd6" stopOpacity="0.35" />
              <stop offset="1" stopColor="#8f7bd6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="neb2" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#c98a9b" stopOpacity="0.3" />
              <stop offset="1" stopColor="#c98a9b" stopOpacity="0" />
            </radialGradient>
            <filter id="sm-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <ellipse cx={380} cy={300} rx={360} ry={160} fill="url(#neb1)" transform="rotate(-20 380 300)" />
          <ellipse cx={720} cy={260} rx={260} ry={120} fill="url(#neb2)" transform="rotate(-25 720 260)" />
          {BG.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r * 0.8} fill="#fff8e7" opacity={0.3 + (i % 6) * 0.1} className={i % 4 === 0 ? "svg-twinkle" : undefined} style={{ animationDelay: `${s.d}s` }} />
          ))}
          <path d="M120,70 a34,34 0 1,0 30,52 a28,28 0 1,1 -30,-52 z" fill="#fff4d6" opacity={0.9} />
          <motion.path
            d={d}
            stroke="#e8c98f"
            strokeWidth={1.6}
            fill="none"
            strokeDasharray="4 6"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 3, ease: "easeInOut" }}
            opacity={0.85}
          />
          {PATH.slice(0, starMap.starNotes.length).map(([x, y], i) => (
            <g
              key={i}
              role="button"
              tabIndex={0}
              aria-label={`Memory star ${i + 1}`}
              aria-pressed={note === i}
              onClick={() => setNote(note === i ? null : i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setNote(note === i ? null : i);
                }
              }}
              className="cursor-pointer outline-none [&:focus-visible>circle.ring]:stroke-champagne"
            >
              <circle cx={x} cy={y} r={22} fill="transparent" className="ring" stroke="transparent" strokeWidth={2} />
              <circle cx={x} cy={y} r={note === i ? 8 : 5} fill="#fff4d6" filter="url(#sm-glow)" className="transition-all" />
            </g>
          ))}
          {/* the two hearts */}
          {[
            { ...A, label: "Arjun", color: "#b9a7e8", anchor: "start" as const, dx: 18 },
            { ...B, label: "Bhavishya", color: "#f6d3dc", anchor: "end" as const, dx: -18 },
          ].map((s) => (
            <g key={s.label}>
              <circle cx={s.x} cy={s.y} r={26} fill={s.color} opacity={0.15} />
              <circle cx={s.x} cy={s.y} r={10} fill={s.color} filter="url(#sm-glow)" />
              <text x={s.x + s.dx} y={s.y + 44} textAnchor={s.anchor} fill={s.color} fontSize={26} style={{ fontFamily: "var(--font-hand), cursive" }}>
                {s.label}
              </text>
            </g>
          ))}
          <text x={500} y={600} textAnchor="middle" fill="#e8c98f" fontSize={20} letterSpacing={6} style={{ fontFamily: "var(--font-serif), serif" }}>
            {starMap.date.toUpperCase()}
          </text>
        </svg>
        <div className="min-h-[6rem] border-t border-cream/10 bg-midnight-950/70 px-6 py-5 text-center" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.p key={note ?? "hint"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={note === null ? "text-sm text-cream/60" : "font-serif text-xl italic text-cream"}>
              {note === null ? "Tap the little stars between us — each one holds a note." : starMap.starNotes[note]}
            </motion.p>
          </AnimatePresence>
        </div>
      </Reveal>
      <p className="mt-4 text-center text-xs text-cream/40">{starMap.disclaimer}</p>
    </div>
  );
}
