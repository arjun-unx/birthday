"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { StoryFrame } from "@/data/story";
import { Scene } from "./illustrations/Scene";

/** One or more illustrations for a chapter, with captions. */
export function FrameCarousel({ frames }: { frames: StoryFrame[] }) {
  const [i, setI] = useState(0);
  const many = frames.length > 1;
  return (
    <figure>
      <div className="frame-art relative aspect-[4/3] sm:aspect-[3/2]">
        <AnimatePresence mode="sync">
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <Scene lazy={false} name={frames[i].scene} className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
        {many && (
          <>
            <button type="button" onClick={() => setI((i - 1 + frames.length) % frames.length)} aria-label="Previous picture" className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-midnight-950/60 text-cream backdrop-blur hover:text-champagne">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => setI((i + 1) % frames.length)} aria-label="Next picture" className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-midnight-950/60 text-cream backdrop-blur hover:text-champagne">
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
      <figcaption className="mt-3 flex items-start justify-between gap-3 text-sm italic text-cream/65">
        <span>{frames[i].caption}</span>
        {many && (
          <span className="flex shrink-0 gap-1.5 pt-1.5" aria-hidden>
            {frames.map((_, k) => (
              <span key={k} className={`h-1.5 w-1.5 rounded-full ${k === i ? "bg-champagne" : "bg-cream/25"}`} />
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
