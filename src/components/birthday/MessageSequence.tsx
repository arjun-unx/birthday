"use client";

import { animate } from "animejs";
import { ChevronRight, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Reveals a message one line at a time, at her pace. */
export function MessageSequence({ lines }: { lines: string[] }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLParagraphElement>(null);
  const done = i >= lines.length - 1;

  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = animate(ref.current, { opacity: [0, 1], translateY: [14, 0], filter: ["blur(6px)", "blur(0px)"], duration: 900, ease: "outCubic" });
    return () => {
      a.revert();
    };
  }, [i]);

  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="flex min-h-[11rem] items-center justify-center sm:min-h-[9rem]">
        <p ref={ref} key={i} className="text-balance font-serif text-2xl leading-relaxed text-cream sm:text-3xl" aria-live="polite">
          {lines[i]}
        </p>
      </div>
      <div className="mt-6 flex items-center justify-center gap-4">
        <div className="flex gap-1.5" aria-hidden>
          {lines.map((_, k) => (
            <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-champagne" : k < i ? "w-1.5 bg-champagne/50" : "w-1.5 bg-cream/20"}`} />
          ))}
        </div>
        {!done ? (
          <button type="button" className="btn-ghost" onClick={() => setI((n) => n + 1)}>
            Continue <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button type="button" className="btn-ghost" onClick={() => setI(0)}>
            <RotateCcw className="h-4 w-4" /> Read again
          </button>
        )}
      </div>
    </div>
  );
}
