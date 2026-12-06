"use client";

import { animate, createTimeline, stagger } from "animejs";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { giftGate } from "@/data/gate";

export interface GiftHandle {
  open: () => Promise<void>;
}

const PARTICLES = 22;

/** A layered 2D gift box. `open()` plays the unwrapping sequence and resolves when it ends. */
export const GiftBox = forwardRef<GiftHandle, { reduce: boolean }>(function GiftBox({ reduce }, ref) {
  const root = useRef<HTMLDivElement>(null);
  const idle = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    if (reduce || !root.current) return;
    const tag = root.current.querySelector(".gift-tag");
    idle.current = animate(tag!, { rotate: [-6, 6], duration: 1800, alternate: true, loop: true, ease: "inOutSine" });
    return () => {
      idle.current?.revert();
    };
  }, [reduce]);

  useImperativeHandle(ref, () => ({
    open: () =>
      new Promise<void>((resolve) => {
        const el = root.current;
        if (!el || reduce) return resolve();
        idle.current?.pause();
        const q = (s: string) => el.querySelectorAll(s);
        const tl = createTimeline({ onComplete: () => resolve() });
        tl.add(q(".gift-wrap"), { scale: [1, 1.04, 0.98, 1], duration: 500, ease: "inOutSine" })
          .add(q(".ribbon-v"), { scaleY: [1, 0], duration: 500, ease: "inQuad" }, "-=100")
          .add(q(".ribbon-h"), { scaleX: [1, 0], duration: 500, ease: "inQuad" }, "<<")
          .add(q(".gift-bow"), { rotate: [0, -12, 10, -6, 0], duration: 520, ease: "inOutSine" }, "<<")
          .add(q(".gift-bow"), { translateY: -90, rotate: 25, opacity: 0, duration: 600, ease: "outQuad" })
          .add(q(".gift-tag"), { translateY: 30, rotate: 30, opacity: 0, duration: 500, ease: "inQuad" }, "<<")
          .add(q(".gift-lid"), { translateY: -170, translateX: 40, rotate: -28, opacity: 0, duration: 900, ease: "outCubic" }, "-=250")
          .add(q(".gift-light"), { scale: [0.2, 5], opacity: [0, 1, 0.9], duration: 1100, ease: "outExpo" }, "-=700")
          .add(
            q(".gift-particle"),
            {
              translateY: () => -180 - Math.random() * 260,
              translateX: () => (Math.random() - 0.5) * 320,
              scale: [0.3, 1.2],
              opacity: [0, 1, 0],
              duration: 1600,
              delay: stagger(30),
              ease: "outCubic",
            },
            "-=1000",
          )
          .add(q(".gift-flash"), { opacity: [0, 1], duration: 700, ease: "inQuad" }, "-=500");
      }),
  }));

  return (
    <div ref={root} className="relative mx-auto w-[min(70vw,300px)]">
      <div className="gift-light pointer-events-none absolute left-1/2 top-[38%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0" style={{ background: "radial-gradient(circle, rgba(255,233,176,1) 0%, rgba(255,214,140,0.55) 35%, rgba(255,214,140,0) 70%)" }} />
      {Array.from({ length: PARTICLES }, (_, i) => (
        <span key={i} className="gift-particle pointer-events-none absolute left-1/2 top-[42%] text-champagne opacity-0" style={{ fontSize: 10 + (i % 4) * 5 }} aria-hidden>
          ✦
        </span>
      ))}
      <div className={reduce ? "" : "animate-floaty"}>
        <svg viewBox="0 0 300 300" className="gift-wrap relative w-full overflow-visible drop-shadow-[0_0_40px_rgba(232,201,143,0.35)]" role="img" aria-label="A wrapped birthday gift with a name tag that says For Bhavishya">
          <ellipse cx={150} cy={282} rx={110} ry={12} fill="#000" opacity={0.35} />
          {/* box */}
          <g>
            <rect x={50} y={130} width={200} height={150} rx={10} fill="#6a4fb0" />
            <rect x={50} y={130} width={200} height={150} rx={10} fill="url(#gift-dots)" />
            <rect x={50} y={130} width={70} height={150} rx={10} fill="#ffffff" opacity={0.06} />
            <rect className="ribbon-v" x={137} y={130} width={26} height={150} fill="#e8c98f" style={{ transformBox: "fill-box", transformOrigin: "center top" }} />
          </g>
          {/* lid */}
          <g className="gift-lid" style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}>
            <rect x={38} y={100} width={224} height={40} rx={8} fill="#7d61c4" />
            <rect x={38} y={100} width={224} height={12} rx={6} fill="#ffffff" opacity={0.1} />
            <rect className="ribbon-v" x={137} y={100} width={26} height={40} fill="#e8c98f" style={{ transformBox: "fill-box", transformOrigin: "center bottom" }} />
            <rect className="ribbon-h" x={38} y={112} width={224} height={14} fill="#f0d6a4" opacity={0.95} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          </g>
          {/* bow */}
          <g className="gift-bow" style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}>
            <path d="M150,100 C110,60 82,86 104,102 C116,110 136,104 150,100 Z" fill="#e8c98f" />
            <path d="M150,100 C190,60 218,86 196,102 C184,110 164,104 150,100 Z" fill="#e8c98f" />
            <path d="M150,100 C140,88 120,82 112,92" stroke="#c9a25f" strokeWidth={2} fill="none" />
            <path d="M150,100 C160,88 180,82 188,92" stroke="#c9a25f" strokeWidth={2} fill="none" />
            <circle cx={150} cy={100} r={11} fill="#f0d6a4" />
          </g>
          {/* name tag */}
          <g className="gift-tag" style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}>
            <path d="M226,128 L240,168" stroke="#e8c98f" strokeWidth={1.5} />
            <g transform="translate(240,168) rotate(14)">
              <path d="M-34,-4 L30,-4 L40,14 L30,32 L-34,32 Z" fill="#fbf3e4" stroke="#e8c98f" strokeWidth={1.5} />
              <circle cx={30} cy={14} r={3} fill="#e8c98f" />
              <text x={-2} y={19} textAnchor="middle" fontSize={13} fill="#7a2335" style={{ fontFamily: "var(--font-hand), cursive" }}>
                {giftGate.tag}
              </text>
            </g>
          </g>
          {/* tiny stars around */}
          {[
            [30, 90],
            [270, 70],
            [20, 210],
            [285, 230],
          ].map(([x, y], i) => (
            <path key={i} d={`M${x},${y - 7} l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 l5,-2 z`} fill="#ffe9b0" className="svg-twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
          ))}
          <defs>
            <pattern id="gift-dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx={6} cy={6} r={2} fill="#ffffff" opacity={0.12} />
              <path d="M16,14 l1.2,2.6 l2.6,1.2 l-2.6,1.2 l-1.2,2.6 l-1.2,-2.6 l-2.6,-1.2 l2.6,-1.2 z" fill="#ffe9b0" opacity={0.25} />
            </pattern>
          </defs>
        </svg>
      </div>
      <div className="gift-flash pointer-events-none fixed inset-0 z-50 bg-[radial-gradient(circle_at_50%_45%,#fff6dc,#f3d9a8_45%,#e8c98f)] opacity-0" />
    </div>
  );
});
