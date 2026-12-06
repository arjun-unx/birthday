"use client";

import { useEffect, useRef, useState } from "react";
import { CinematicSequence } from "@/components/CinematicSequence";
import { FrameCarousel } from "@/components/FrameCarousel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { chapters, storyIntro } from "@/data/story";

/** The interactive timeline: a sticky chapter rail and ten illustrated chapters. */
export function OurStory() {
  const [active, setActive] = useState(chapters[0].id);
  const railRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // Keep the active chapter chip centred in the rail — horizontally only, never moving the page.
  useEffect(() => {
    const rail = railRef.current;
    const chip = document.getElementById(`rail-${active}`);
    if (!rail || !chip) return;
    rail.scrollTo({ left: chip.offsetLeft - rail.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading kicker="Our story" title={storyIntro.heading} sub={storyIntro.sub} />
      </div>

      {/* chapter rail */}
      <nav aria-label="Story chapters" className="sticky top-16 z-30 mt-12 border-y border-cream/10 bg-midnight-950/85 backdrop-blur-md">
        <ol ref={railRef} className="no-scrollbar relative mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 sm:px-8">
          {chapters.map((c) => (
            <li key={c.id} className="shrink-0">
              <a
                id={`rail-${c.id}`}
                href={`#${c.id}`}
                aria-current={active === c.id ? "step" : undefined}
                className={`flex min-h-[40px] items-center gap-2 rounded-full px-3 text-sm transition ${active === c.id ? "bg-champagne text-midnight-900" : "text-cream/65 hover:text-cream"}`}
              >
                <span className="font-serif font-semibold">{String(c.number).padStart(2, "0")}</span>
                <span className="hidden whitespace-nowrap sm:inline">{c.title.split(":")[0].split("—")[0]}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="section-shell relative mt-12">
        {/* the timeline line */}
        <div className="absolute bottom-0 left-[1.6rem] top-0 hidden w-px bg-gradient-to-b from-champagne/0 via-champagne/40 to-champagne/0 md:block" aria-hidden />
        <ol className="space-y-24 sm:space-y-32">
          {chapters.map((c) => (
            <li key={c.id} id={c.id} className="relative scroll-mt-32 md:pl-16">
              <span className="absolute left-[1.05rem] top-1 hidden h-5 w-5 rounded-full border-2 border-champagne bg-midnight-950 md:block" aria-hidden />
              <Reveal className={c.cinematic ? "" : "grid items-start gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12"}>
                <div className={c.cinematic ? "mx-auto max-w-3xl text-center" : "order-2 lg:order-1"}>
                  <p className="kicker">
                    Chapter {c.number} · {c.when}
                  </p>
                  <h3 className={`mt-3 font-serif text-cream ${c.cinematic ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl"}`}>{c.title}</h3>
                  <div className={`mt-5 space-y-4 body-copy ${c.cinematic ? "mx-auto max-w-2xl" : ""}`}>
                    {c.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {c.quote && !c.cinematic && (
                    <blockquote className="mt-8">
                      <p className="font-serif text-4xl italic text-champagne sm:text-6xl">“{c.quote}”</p>
                      <footer className="mt-3 text-sm text-cream/60">— Bhavishya, 26 January 2019</footer>
                    </blockquote>
                  )}
                </div>
                <div className={c.cinematic ? "mx-auto mt-12 max-w-4xl" : "order-1 lg:order-2"}>
                  {c.cinematic ? <CinematicSequence frames={c.frames} quote={c.quote} /> : <FrameCarousel frames={c.frames} />}
                </div>
                {c.cinematic && c.quote && (
                  <div className="mt-12 text-center">
                    <p className="text-sm uppercase tracking-[0.3em] text-cream/50">That evening, you wrote</p>
                    <blockquote className="mt-4">
                      <p className="font-serif text-4xl italic text-champagne sm:text-6xl">“{c.quote}”</p>
                      <footer className="mt-3 text-sm text-cream/60">— Bhavishya, 26 January 2019</footer>
                    </blockquote>
                    <p className="mx-auto mt-8 max-w-xl font-serif text-xl italic text-cream/80">That was the moment our feelings became mutual — and our story began.</p>
                  </div>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
