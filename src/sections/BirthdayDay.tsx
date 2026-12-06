import { Scene } from "@/components/illustrations/Scene";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dayIntro, dayMoments } from "@/data/birthday";

/** Six illustrated chapters of her birthday, morning to night. */
export function BirthdayDay() {
  return (
    <div className="section-shell py-20 sm:py-28">
      <SectionHeading kicker="December 7" title={dayIntro.heading} sub={dayIntro.sub} />
      <ol className="mt-16 space-y-16 sm:space-y-24">
        {dayMoments.map((m, i) => (
          <li key={m.scene}>
            <Reveal className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="frame-art aspect-[4/3]">
                <Scene name={m.scene} className="h-full w-full" />
              </div>
              <div>
                <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-lavender">
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-lavender/40 font-serif text-base normal-case tracking-normal">
                    {i + 1}
                  </span>
                  {m.time}
                </p>
                <h3 className="mt-4 font-serif text-3xl text-cream sm:text-4xl">{m.title}</h3>
                <p className="mt-4 font-serif text-xl italic leading-relaxed text-cream/85 sm:text-2xl">“{m.text}”</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
