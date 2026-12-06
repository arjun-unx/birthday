import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { growth } from "@/data/birthday";

/** Her growth and achievements — celebrating her as an individual. */
export function Growth() {
  return (
    <div className="section-shell py-20 sm:py-24">
      <SectionHeading kicker="Twenty-four" title={growth.heading} sub={growth.sub} />
      <ol className="relative mx-auto mt-14 max-w-3xl">
        <span className="absolute bottom-2 left-[1.15rem] top-2 w-px bg-gradient-to-b from-champagne/0 via-champagne/50 to-champagne/0 sm:left-1/2" aria-hidden />
        {growth.items.map((g, i) => (
          <li key={g.title} className={`relative mb-10 pl-12 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:ml-auto sm:pl-10" : "sm:pr-10 sm:text-right"}`}>
            <span className={`absolute left-2 top-1 grid h-5 w-5 place-items-center rounded-full border border-champagne bg-midnight-950 text-[0.6rem] text-champagne sm:left-auto ${i % 2 ? "sm:-left-2.5" : "sm:-right-2.5"}`} aria-hidden>
              ✦
            </span>
            <Reveal delay={0.05 * i}>
              <h3 className="font-serif text-2xl text-cream">{g.title}</h3>
              <p className="mt-2 text-cream/70">{g.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal>
        <p className="mx-auto max-w-xl text-center font-hand text-3xl text-champagne">{growth.closing}</p>
      </Reveal>
    </div>
  );
}
