/** Shared painterly building blocks used across all scenes. */
import { makeStars } from "@/utils/random";

export const W = 1200;
export const H = 800;

export function SkyGradient({ id, stops }: { id: string; stops: [string, string][] }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      {stops.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </linearGradient>
  );
}

export function GlowFilter({ id, blur = 8 }: { id: string; blur?: number }) {
  return (
    <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation={blur} result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  );
}

export function SoftBlur({ id, blur = 20 }: { id: string; blur?: number }) {
  return (
    <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation={blur} />
    </filter>
  );
}

export function Stars({
  count = 90,
  seed = 7,
  height = 500,
  color = "#fff8e7",
  twinkle = true,
  maxR = 1.8,
}: {
  count?: number;
  seed?: number;
  height?: number;
  color?: string;
  twinkle?: boolean;
  maxR?: number;
}) {
  const stars = makeStars(count, seed, W, height, maxR);
  return (
    <g fill={color}>
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          className={twinkle && i % 3 === 0 ? "svg-twinkle" : undefined}
          style={twinkle && i % 3 === 0 ? { animationDelay: `${s.d}s` } : undefined}
          opacity={0.55 + (i % 5) * 0.09}
        />
      ))}
    </g>
  );
}

export function Moon({ x, y, r = 46, glowId }: { x: number; y: number; r?: number; glowId?: string }) {
  const id = `moon-${x}-${y}-${r}`;
  return (
    <g filter={glowId ? `url(#${glowId})` : undefined}>
      <mask id={id}>
        <rect x={x - r * 2} y={y - r * 2} width={r * 4} height={r * 4} fill="#fff" />
        <circle cx={x + r * 0.42} cy={y - r * 0.18} r={r * 0.92} fill="#000" />
      </mask>
      <circle cx={x} cy={y} r={r} fill="#fff4d6" mask={`url(#${id})`} />
    </g>
  );
}

export function FullMoon({ x, y, r = 46 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r * 2.2} fill="#fff4d6" opacity={0.08} />
      <circle cx={x} cy={y} r={r * 1.5} fill="#fff4d6" opacity={0.12} />
      <circle cx={x} cy={y} r={r} fill="#fff6df" />
      <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.16} fill="#efe2c2" />
      <circle cx={x + r * 0.25} cy={y + r * 0.3} r={r * 0.22} fill="#efe2c2" />
    </g>
  );
}

export function Cloud({ x, y, s = 1, color = "#ffffff", opacity = 0.7 }: { x: number; y: number; s?: number; color?: string; opacity?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} fill={color} opacity={opacity}>
      <ellipse cx={0} cy={0} rx={90} ry={26} />
      <ellipse cx={-40} cy={-14} rx={46} ry={30} />
      <ellipse cx={22} cy={-24} rx={54} ry={38} />
      <ellipse cx={70} cy={-6} rx={40} ry={24} />
    </g>
  );
}

export function Hills({ colors, y = 600 }: { colors: string[]; y?: number }) {
  return (
    <g>
      {colors.map((c, i) => {
        const off = i * 55;
        return (
          <path
            key={i}
            d={`M0,${y + off} C200,${y - 60 + off} 360,${y + 30 + off} 600,${y - 20 + off} C820,${y - 70 + off} 1000,${y + 20 + off} 1200,${y - 30 + off} L1200,800 L0,800 Z`}
            fill={c}
          />
        );
      })}
    </g>
  );
}

export function Fireflies({ seed = 3, count = 18, area = [0, 420, 1200, 360] as [number, number, number, number], color = "#ffe9a8" }) {
  const pts = makeStars(count, seed, area[2], area[3], 2.2);
  return (
    <g fill={color}>
      {pts.map((p, i) => (
        <g key={i} className="svg-floaty" style={{ animationDelay: `${p.d}s` }}>
          <circle cx={area[0] + p.x} cy={area[1] + p.y} r={p.r * 3} opacity={0.15} />
          <circle cx={area[0] + p.x} cy={area[1] + p.y} r={p.r} opacity={0.9} />
        </g>
      ))}
    </g>
  );
}

export function GlowFlower({ x, y, s = 1, color = "#f6d3dc" }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M0,0 Q-4,30 2,60" stroke="#3f6b5a" strokeWidth={3} fill="none" />
      <circle cx={0} cy={0} r={18} fill={color} opacity={0.18} />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={0} cy={-8} rx={6} ry={10} fill={color} transform={`rotate(${a})`} />
      ))}
      <circle cx={0} cy={0} r={4} fill="#ffe9a8" />
    </g>
  );
}

export function Lantern({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={0} cy={0} r={28} fill="#ffcf7a" opacity={0.18} />
      <circle cx={0} cy={0} r={11} fill="#ffe2a3" />
    </g>
  );
}

export function StringLights({ x1, x2, y, sag = 40, count = 12 }: { x1: number; x2: number; y: number; sag?: number; count?: number }) {
  const pts = Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    return { x: x1 + (x2 - x1) * t, y: y + Math.sin(Math.PI * t) * sag };
  });
  return (
    <g>
      <path d={`M${x1},${y} Q${(x1 + x2) / 2},${y + sag * 2} ${x2},${y}`} stroke="#2a2f4a" strokeWidth={1.5} fill="none" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y + 6} r={10} fill="#ffd98a" opacity={0.2} />
          <circle cx={p.x} cy={p.y + 6} r={3.5} fill={i % 3 === 0 ? "#f6d3dc" : i % 3 === 1 ? "#ffe2a3" : "#d9cff5"} />
        </g>
      ))}
    </g>
  );
}

export function Cake({ x, y, s = 1, lit = true }: { x: number; y: number; s?: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={86} ry={14} fill="#000" opacity={0.18} />
      <ellipse cx={0} cy={0} rx={80} ry={12} fill="#f3e4c8" />
      <rect x={-64} y={-60} width={128} height={60} fill="#fbf3e4" />
      <ellipse cx={0} cy={0} rx={64} ry={10} fill="#efe0c4" />
      <path d="M-64,-40 Q-48,-28 -32,-40 Q-16,-28 0,-40 Q16,-28 32,-40 Q48,-28 64,-40 L64,-60 L-64,-60 Z" fill="#f6d3dc" />
      <ellipse cx={0} cy={-60} rx={64} ry={10} fill="#f9dfe6" />
      <rect x={-42} y={-110} width={84} height={50} fill="#d9cff5" />
      <ellipse cx={0} cy={-110} rx={42} ry={7} fill="#e6dcfa" />
      <path d="M-42,-92 Q-28,-82 -14,-92 Q0,-82 14,-92 Q28,-82 42,-92" stroke="#fbf3e4" strokeWidth={4} fill="none" />
      {[-24, -8, 8, 24].map((cx) => (
        <g key={cx}>
          <rect x={cx - 2.5} y={-136} width={5} height={24} rx={2} fill="#e8c98f" />
          {lit && (
            <g className="svg-flicker" style={{ transformOrigin: `${cx}px -140px` }}>
              <ellipse cx={cx} cy={-142} rx={9} ry={12} fill="#ffcf7a" opacity={0.25} />
              <ellipse cx={cx} cy={-142} rx={3.5} ry={6.5} fill="#ffd36b" />
              <ellipse cx={cx} cy={-140} rx={1.6} ry={3} fill="#fff6d8" />
            </g>
          )}
        </g>
      ))}
      {[-50, -20, 10, 40].map((cx, i) => (
        <circle key={cx} cx={cx} cy={-20} r={4} fill={i % 2 ? "#c98a9b" : "#e8c98f"} />
      ))}
    </g>
  );
}

export function GiftBox({ s = 1, color = "#8f7bd6" }: { s?: number; color?: string }) {
  return (
    <g transform={`scale(${s})`}>
      <rect x={-18} y={-10} width={36} height={26} rx={3} fill={color} />
      <rect x={-20} y={-16} width={40} height={9} rx={2} fill={color} />
      <rect x={-3} y={-16} width={6} height={32} fill="#e8c98f" />
      <path d="M0,-16 C-14,-30 -20,-14 0,-16 C20,-14 14,-30 0,-16 Z" fill="#e8c98f" />
    </g>
  );
}

export function Window({ x, y, w, h, sky, frame = "#3b2f4a", children }: { x: number; y: number; w: number; h: number; sky: string; frame?: string; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={sky} />
      {children}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={frame} strokeWidth={12} />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={frame} strokeWidth={8} />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={frame} strokeWidth={8} />
    </g>
  );
}

export function Rain({ x, y, w, h, seed = 11 }: { x: number; y: number; w: number; h: number; seed?: number }) {
  const drops = makeStars(40, seed, w, h, 1);
  return (
    <g stroke="#c8d6f5" strokeWidth={1.4} opacity={0.5} strokeLinecap="round" className="svg-rain">
      {drops.map((d, i) => (
        <line key={i} x1={x + d.x} y1={y + d.y} x2={x + d.x - 4} y2={y + d.y + 16} />
      ))}
    </g>
  );
}

export function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-18,0 L18,0 L14,32 L-14,32 Z" fill="#c98a6b" />
      <path d="M0,0 C-30,-20 -26,-50 -6,-56 C-8,-34 -2,-18 0,0 Z" fill="#5f8f6f" />
      <path d="M0,0 C26,-16 30,-44 12,-54 C12,-32 6,-16 0,0 Z" fill="#4f7d61" />
      <path d="M0,0 C-4,-30 4,-60 0,-70 C10,-50 8,-24 0,0 Z" fill="#6ea07c" />
    </g>
  );
}

export function Desk({ x, y, w = 260, color = "#8a6248" }: { x: number; y: number; w?: number; color?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={16} rx={3} fill={color} />
      <rect x={x + 10} y={y + 16} width={12} height={110} fill={color} opacity={0.85} />
      <rect x={x + w - 22} y={y + 16} width={12} height={110} fill={color} opacity={0.85} />
    </g>
  );
}

export function Laptop({ x, y, s = 1, glow = "#cfe1ff" }: { x: number; y: number; s?: number; glow?: string }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={-30} rx={70} ry={40} fill={glow} opacity={0.15} />
      <path d="M-46,-62 L46,-62 L46,0 L-46,0 Z" fill="#2a2f4a" />
      <rect x={-40} y={-57} width={80} height={52} rx={2} fill={glow} />
      <path d="M-58,0 L58,0 L52,8 L-52,8 Z" fill="#8b90a8" />
    </g>
  );
}

export function PhoneScreen({ x, y, s = 1, children }: { x: number; y: number; s?: number; children?: React.ReactNode }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-110} y={-200} width={220} height={400} rx={30} fill="#141a33" />
      <rect x={-100} y={-188} width={200} height={376} rx={22} fill="#f5f2fb" />
      <rect x={-30} y={-182} width={60} height={10} rx={5} fill="#141a33" />
      {children}
    </g>
  );
}

export function Bunting({ x1, x2, y, colors = ["#ff9933", "#ffffff", "#138808"] }: { x1: number; x2: number; y: number; colors?: string[] }) {
  const n = 14;
  return (
    <g>
      <path d={`M${x1},${y} Q${(x1 + x2) / 2},${y + 40} ${x2},${y}`} stroke="#5a4a3a" strokeWidth={1.5} fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n;
        const px = x1 + (x2 - x1) * t;
        const py = y + Math.sin(Math.PI * t) * 20;
        return <path key={i} d={`M${px - 12},${py} L${px + 12},${py} L${px},${py + 24} Z`} fill={colors[i % colors.length]} />;
      })}
    </g>
  );
}

export function Tree({ x, y, s = 1, color = "#3f6b5a" }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-8} y={-60} width={16} height={60} fill="#6b4a3a" />
      <circle cx={0} cy={-90} r={48} fill={color} />
      <circle cx={-34} cy={-70} r={32} fill={color} />
      <circle cx={34} cy={-72} r={34} fill={color} />
      <circle cx={-12} cy={-112} r={22} fill="#ffffff" opacity={0.08} />
    </g>
  );
}

export function LightRays({ x, y, color = "#fff1c9", opacity = 0.18 }: { x: number; y: number; color?: string; opacity?: number }) {
  return (
    <g fill={color} opacity={opacity}>
      <path d={`M${x},${y} L${x - 260},800 L${x - 160},800 Z`} />
      <path d={`M${x},${y} L${x - 60},800 L${x + 40},800 Z`} />
      <path d={`M${x},${y} L${x + 160},800 L${x + 260},800 Z`} />
    </g>
  );
}
