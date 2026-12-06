import { Character } from "./illustrations/Character";

/** A tiny head-and-shoulders portrait of either of you, drawn from the shared character model. */
export function MemberAvatar({ who, size = 32 }: { who: "Arjun" | "Bhavishya" | "This device"; size?: number }) {
  if (who === "This device") {
    return <span className="grid shrink-0 place-items-center rounded-full bg-cream/15 text-[0.6rem] text-cream/70" style={{ width: size, height: size }} aria-hidden>✦</span>;
  }
  return (
    <svg viewBox="-48 -322 96 96" width={size} height={size} className="shrink-0 rounded-full" style={{ background: who === "Arjun" ? "#2b3a6b" : "#6a4f8f" }} aria-hidden>
      <Character who={who === "Arjun" ? "arjun" : "bhavishya"} age="adult" outfit={who === "Arjun" ? "shirt" : "white"} expression="happy" />
    </svg>
  );
}
