"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useState } from "react";
import { Scene } from "@/components/illustrations/Scene";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { chapters } from "@/data/story";

/** A gallery of the important moments, each opening into its full story. */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + chapters.length) % chapters.length)), []);
  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    },
    [step],
  );
  const c = open === null ? null : chapters[open];

  return (
    <div className="section-shell py-20 sm:py-24">
      <SectionHeading kicker="Memory gallery" title="Memory Gallery" sub="Tap any moment to step back into it." />
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
        {chapters.map((ch, i) => (
          <li key={ch.id}>
            <Reveal delay={(i % 5) * 0.06}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full overflow-hidden rounded-2xl border border-cream/10 bg-midnight-800 text-left shadow-soft transition hover:-translate-y-1 hover:border-champagne/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                aria-label={`Open memory: ${ch.gallery.title}`}
              >
                <div className="aspect-square overflow-hidden">
                  <Scene name={ch.gallery.scene} decorative className="h-full w-full transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-3">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-champagne/70">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-1 font-serif text-lg leading-tight text-cream">{ch.gallery.title}</p>
                </div>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Modal open={c !== null} onClose={close} label={c?.gallery.title ?? "Memory"} className="bg-midnight-900 sm:max-w-3xl" onKey={onKey}>
        {c && (
          <div>
            <div className="aspect-[3/2]">
              <Scene lazy={false} name={c.gallery.scene} className="h-full w-full" />
            </div>
            <div className="p-6 sm:p-8">
              <p className="kicker">{c.when}</p>
              <h3 className="mt-2 font-serif text-3xl text-cream">{c.gallery.title}</h3>
              <p className="mt-2 font-serif text-lg italic text-champagne">{c.gallery.caption}</p>
              <div className="mt-4 space-y-3 text-cream/75">
                {c.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {c.quote && <p className="font-serif text-2xl italic text-champagne">“{c.quote}”</p>}
              </div>
              <div className="mt-6 flex items-center justify-between">
                <button type="button" className="btn-ghost" onClick={() => step(-1)}>
                  <ChevronLeft className="h-4 w-4" /> Previous
                </button>
                <a href={`#${c.id}`} onClick={close} className="text-sm text-lavender underline-offset-4 hover:underline">
                  Read in the story
                </a>
                <button type="button" className="btn-ghost" onClick={() => step(1)}>
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
