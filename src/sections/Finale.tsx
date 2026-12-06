"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUp, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { Scene } from "@/components/illustrations/Scene";
import { StarField } from "@/components/ui/StarField";
import { finale } from "@/data/birthday";

/** The emotional climax: a starlit sky and a slow, unhurried final message. */
export function Finale() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const step = reduce ? 0 : 1.6;
  const base = reduce ? 0 : 1.2;
  const last = base + finale.lines.length * step;

  return (
    <div ref={ref} className="relative overflow-hidden bg-gradient-to-b from-midnight-950 via-[#0c1236] to-[#121a42]">
      <StarField count={160} seed={77} />
      <div key={run} className="relative mx-auto flex max-w-3xl flex-col items-center justify-center px-6 pb-10 pt-28 text-center">
        <motion.h2
          className="font-serif text-5xl font-medium text-cream sm:text-7xl"
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: reduce ? 0 : 1.6 }}
        >
          {finale.heading}
        </motion.h2>
        <div className="mt-10 space-y-5">
          {finale.lines.map((l, i) => (
            <motion.p
              key={l}
              className={`text-pretty font-serif leading-relaxed ${i === finale.lines.length - 1 ? "pt-2 text-2xl italic text-champagne sm:text-3xl" : "text-lg text-cream/85 sm:text-xl"}`}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: reduce ? 0 : 1.2, delay: base + i * step }}
            >
              {l}
            </motion.p>
          ))}
        </div>
        <motion.div className="mt-14 space-y-3" initial={{ opacity: 0, scale: 0.96 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: reduce ? 0 : 1.6, delay: last }}>
          <p className="font-serif text-2xl text-lavender sm:text-3xl">{finale.closing[0]}</p>
          <p className="bg-gradient-to-r from-champagne via-[#f6d3dc] to-lavender bg-clip-text font-serif text-4xl font-semibold italic text-transparent sm:text-6xl">{finale.closing[1]}</p>
          <p className="pt-4 font-hand text-4xl text-champagne">{finale.signature}</p>
        </motion.div>
        <motion.div className="mt-14 flex flex-wrap justify-center gap-3" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: last + (reduce ? 0 : 1.5) }}>
          <button type="button" className="btn-ghost" onClick={() => setRun((r) => r + 1)}>
            <RotateCcw className="h-4 w-4" /> Play the ending again
          </button>
          <a href="#home" className="btn-ghost">
            <ArrowUp className="h-4 w-4" /> Back to the beginning
          </a>
        </motion.div>
      </div>
      <motion.div
        className="relative mx-auto -mt-4 max-w-6xl [mask-image:linear-gradient(to_bottom,transparent,black_30%)]"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: reduce ? 0 : 2.4, delay: reduce ? 0 : 0.4 }}
      >
        <Scene name="finale" className="aspect-[3/2] w-full sm:aspect-[2/1]" />
      </motion.div>
    </div>
  );
}
