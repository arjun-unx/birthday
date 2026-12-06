import { Reveal } from "./Reveal";

export function SectionHeading({ kicker, title, sub, align = "center" }: { kicker?: string; title: string; sub?: string; align?: "center" | "left" }) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {kicker && <p className="kicker mb-4">{kicker}</p>}
      <h2 className="heading-lg text-balance">{title}</h2>
      {sub && <p className="body-copy mt-5 text-pretty">{sub}</p>}
      <div className={`mt-6 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`} aria-hidden>
        <span className="h-px w-10 bg-champagne/50" />
        <span className="text-champagne">✦</span>
        <span className="h-px w-10 bg-champagne/50" />
      </div>
    </Reveal>
  );
}
