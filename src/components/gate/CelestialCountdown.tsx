"use client";

import { animate } from "animejs";
import { useEffect, useMemo, useRef } from "react";
import { countdownGate } from "@/data/gate";
import { pad2, type Remaining } from "@/utils/time";

const MINUTE_STARS = 60;
const HOUR_STARS = 24;

function ringPoints(n: number, r: number, cx = 200, cy = 200) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: +(cx + Math.cos(a) * r).toFixed(2), y: +(cy + Math.sin(a) * r).toFixed(2) };
  });
}

/** One rolling digit group (e.g. the "47" of minutes), animated with Anime.js when it changes. */
function Unit({ value, label, reduce }: { value: number; label: string; reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  useEffect(() => {
    if (prev.current === value || !ref.current || reduce) {
      prev.current = value;
      return;
    }
    prev.current = value;
    const anim = animate(ref.current, {
      translateY: ["-38%", "0%"],
      opacity: [0, 1],
      filter: ["blur(6px)", "blur(0px)"],
      duration: 650,
      ease: "outExpo",
    });
    return () => {
      anim.revert();
    };
  }, [value, reduce]);
  return (
    <div className="flex min-w-[4.2rem] flex-col items-center sm:min-w-[6rem]">
      <span className="block overflow-hidden">
        <span ref={ref} className="block font-serif text-5xl tabular-nums leading-none text-cream [text-shadow:0_0_24px_rgba(232,201,143,0.45)] sm:text-7xl">
          {pad2(value)}
        </span>
      </span>
      <span className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-champagne/70 sm:text-xs">{label}</span>
    </div>
  );
}

interface Props {
  left: Remaining;
  reduce: boolean;
}

/**
 * The celestial clock: an outer ring of 24 hour-stars and an inner ring of
 * 60 minute-stars that light up as time passes, with a comet orbiting once
 * a minute. When everything is lit, it's her birthday.
 */
export function CelestialCountdown({ left, reduce }: Props) {
  const hourPts = useMemo(() => ringPoints(HOUR_STARS, 178), []);
  const minPts = useMemo(() => ringPoints(MINUTE_STARS, 150), []);
  const totalSec = Math.floor(left.totalMs / 1000);
  // Final-day hours: lit = elapsed hours of the last 24h. Further out, the outer ring stays dim.
  const hoursLit = left.days > 0 ? 0 : HOUR_STARS - left.hours - (left.minutes > 0 || left.seconds > 0 ? 1 : 0);
  const minutesLit = MINUTE_STARS - left.minutes - (left.seconds > 0 ? 1 : 0);
  const cometAngle = -totalSec * 6; // continuous: never jumps at the top of the minute

  return (
    <div className="relative flex flex-col items-center" role="timer" aria-live="off" aria-label={`${left.days} days, ${left.hours} hours, ${left.minutes} minutes, ${left.seconds} seconds until Bhavishya's birthday in Melbourne`}>
      <div className="relative aspect-square w-[min(84vw,440px)]">
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <defs>
            <radialGradient id="cc-core" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#2a2a6e" stopOpacity="0.85" />
              <stop offset="0.7" stopColor="#151d45" stopOpacity="0.5" />
              <stop offset="1" stopColor="#151d45" stopOpacity="0" />
            </radialGradient>
            <filter id="cc-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="2.4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="cc-tail" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff4d6" stopOpacity="0" />
              <stop offset="1" stopColor="#fff4d6" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <circle cx={200} cy={200} r={196} fill="url(#cc-core)" />
          <circle cx={200} cy={200} r={178} fill="none" stroke="#e8c98f" strokeOpacity={0.12} strokeWidth={1} />
          <circle cx={200} cy={200} r={150} fill="none" stroke="#b9a7e8" strokeOpacity={0.14} strokeWidth={1} strokeDasharray="1 5" />
          {/* hour stars */}
          {hourPts.map((p, i) => {
            const lit = i < hoursLit;
            return (
              <g key={`h${i}`} className="cc-hour" data-lit={lit}>
                <circle cx={p.x} cy={p.y} r={lit ? 4.2 : 2.6} fill={lit ? "#ffe9b0" : "#56608f"} filter={lit ? "url(#cc-glow)" : undefined} style={{ transition: "all 1.2s ease" }} />
              </g>
            );
          })}
          {/* lines between lit hour stars form a constellation arc */}
          {hoursLit > 1 && (
            <polyline
              points={hourPts
                .slice(0, hoursLit)
                .map((p) => `${p.x},${p.y}`)
                .join(" ")}
              fill="none"
              stroke="#e8c98f"
              strokeOpacity={0.35}
              strokeWidth={1}
            />
          )}
          {/* minute stars */}
          {minPts.map((p, i) => {
            const lit = i < minutesLit;
            return <circle key={`m${i}`} className="cc-min" cx={p.x} cy={p.y} r={lit ? 1.9 : 1.1} fill={lit ? "#fff8e7" : "#3d4778"} style={{ transition: "all 0.8s ease" }} />;
          })}
          {/* the comet (one orbit per minute) */}
          <g style={{ transform: `rotate(${cometAngle}deg)`, transformOrigin: "200px 200px", transition: reduce ? "none" : "transform 1s linear" }}>
            <path d="M148.7,59 A150,150 0 0,1 200,50" stroke="url(#cc-tail)" strokeWidth={2.4} fill="none" strokeLinecap="round" />
            <circle cx={200} cy={50} r={4.5} fill="#fff8e7" filter="url(#cc-glow)" />
          </g>
        </svg>
        {/* centre text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-10 text-center">
          <p className="font-hand text-lg text-lavender sm:text-xl">{countdownGate.forLine}</p>
          <h1 className="mt-1 bg-gradient-to-b from-cream via-[#f6e4c0] to-champagne bg-clip-text font-serif text-[2.1rem] font-semibold tracking-[0.16em] text-transparent sm:text-5xl">BHAVISHYA</h1>
          <p className="mt-2 text-[0.62rem] font-semibold tracking-[0.42em] text-champagne/80 sm:text-xs">DECEMBER 7, 2026</p>
        </div>
      </div>

      <div className="mt-6 flex items-start justify-center gap-1 sm:gap-4">
        <Unit value={left.days} label="Days" reduce={reduce} />
        <span className="pt-2 font-serif text-4xl text-champagne/40 sm:text-6xl">·</span>
        <Unit value={left.hours} label="Hours" reduce={reduce} />
        <span className="pt-2 font-serif text-4xl text-champagne/40 sm:text-6xl">·</span>
        <Unit value={left.minutes} label="Minutes" reduce={reduce} />
        <span className="pt-2 font-serif text-4xl text-champagne/40 sm:text-6xl">·</span>
        <Unit value={left.seconds} label="Seconds" reduce={reduce} />
      </div>
    </div>
  );
}
