import { makeStars } from "@/utils/random";

/** Full-bleed decorative star field (pure SVG, no JS). */
export function StarField({ count = 120, seed = 1, className = "" }: { count?: number; seed?: number; className?: string }) {
  const stars = makeStars(count, seed, 100, 100, 0.22);
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r * 0.35}
          fill="#fff8e7"
          className={i % 3 === 0 ? "svg-twinkle" : undefined}
          style={{ animationDelay: `${s.d}s`, opacity: 0.4 + (i % 5) * 0.12 }}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
