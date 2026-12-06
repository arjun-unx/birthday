"use client";

import { animate, stagger } from "animejs";
import { Sparkles } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { birthdayWishes } from "@/data/birthday";

const FLOWERS = [
  { x: 70, y: 150, c: "#f6d3dc", s: 1 },
  { x: 175, y: 120, c: "#d9cff5", s: 1.15 },
  { x: 290, y: 140, c: "#e8c98f", s: 1.25 },
  { x: 405, y: 118, c: "#c98a9b", s: 1.1 },
  { x: 510, y: 150, c: "#b9a7e8", s: 0.95 },
];

/** Five flowers; each bloom reveals a birthday wish. Wishes don't repeat until all have been read. */
export function WishGarden() {
  const svg = useRef<SVGSVGElement>(null);
  const [bloomed, setBloomed] = useState<boolean[]>(FLOWERS.map(() => false));
  const [wish, setWish] = useState<string | null>(null);
  const order = useRef<number[]>([]);
  const [count, setCount] = useState(0);

  const nextWish = useCallback(() => {
    if (!order.current.length) order.current = [...birthdayWishes.keys()].sort(() => Math.random() - 0.5);
    const k = order.current.pop()!;
    setWish(birthdayWishes[k]);
    setCount((c) => c + 1);
  }, []);

  const bloom = (i: number) => {
    const g = svg.current?.querySelector(`[data-flower="${i}"]`);
    if (g && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animate(g.querySelectorAll(".petal"), { scale: [0.2, 1], rotate: [-40, 0], duration: 900, delay: stagger(60), ease: "outElastic(1, .6)" });
      animate(g.querySelectorAll(".sparkle"), { opacity: [0, 1, 0], translateY: [0, -30], duration: 1200, delay: stagger(80) });
    }
    setBloomed((b) => b.map((v, k) => (k === i ? true : v)));
    nextWish();
  };

  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="kicker">The wish garden</p>
      <h3 className="mt-3 font-serif text-3xl text-cream sm:text-4xl">Tap a flower to let a wish bloom</h3>
      <svg ref={svg} viewBox="0 0 580 260" className="mx-auto mt-6 w-full max-w-xl" role="group" aria-label="Five flowers that bloom into birthday wishes">
        <path d="M0,230 C120,210 220,240 300,225 C400,205 480,235 580,220 L580,260 L0,260 Z" fill="#1d1a40" />
        {FLOWERS.map((f, i) => (
          <g
            key={i}
            data-flower={i}
            role="button"
            tabIndex={0}
            aria-label={bloomed[i] ? `Flower ${i + 1}, bloomed. Tap for another wish` : `Bloom flower ${i + 1}`}
            onClick={() => bloom(i)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), bloom(i))}
            className="cursor-pointer outline-none [&:focus-visible_.halo]:opacity-60"
            transform={`translate(${f.x},${f.y}) scale(${f.s})`}
          >
            <path d={`M0,10 Q-6,60 2,${230 / f.s - f.y / f.s}`} stroke="#4f7d61" strokeWidth={3} fill="none" />
            <path d="M0,60 C-24,50 -30,70 -10,76 Z" fill="#5f8f6f" />
            <circle className="halo" r={34} fill={f.c} opacity={bloomed[i] ? 0.22 : 0.08} style={{ transition: "opacity .6s" }} />
            {bloomed[i] ? (
              [0, 60, 120, 180, 240, 300].map((a) => (
                <ellipse key={a} className="petal" cx={0} cy={-15} rx={10} ry={17} fill={f.c} transform={`rotate(${a})`} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }} />
              ))
            ) : (
              <path d="M0,-22 C12,-12 12,6 0,10 C-12,6 -12,-12 0,-22 Z" fill={f.c} opacity={0.9} />
            )}
            {bloomed[i] && <circle r={7} fill="#fff1c9" />}
            {[-18, 0, 18].map((dx) => (
              <path key={dx} className="sparkle" d={`M${dx},-40 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 l5,-2 z`} fill="#ffe9b0" opacity={0} />
            ))}
          </g>
        ))}
      </svg>
      <div className="mt-4 min-h-[6rem]" aria-live="polite">
        {wish ? (
          <>
            <p key={count} className="mx-auto max-w-xl font-hand text-3xl leading-snug text-champagne" style={{ animation: "gate-rise .8s ease both" }}>
              {wish}
            </p>
            <button type="button" className="btn-ghost mt-5" onClick={nextWish}>
              <Sparkles className="h-4 w-4" /> Another wish
            </button>
          </>
        ) : (
          <p className="text-sm text-cream/50">There are {birthdayWishes.length} wishes hidden in this garden.</p>
        )}
      </div>
    </div>
  );
}
