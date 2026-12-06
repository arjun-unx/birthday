/**
 * The keepsake frame artwork (4:5). Pure SVG so it can be shown, printed and
 * exported to PNG. Uses the shared <Character> so both of you stay on-model.
 */
import { forwardRef } from "react";
import type { Expression } from "@/components/illustrations/Character";
import { Character } from "@/components/illustrations/Character";
import { Bunting, Cloud, FullMoon, GiftBox, GlowFlower, Moon, Stars, StringLights } from "@/components/illustrations/primitives";
import { frameBackgrounds, type FrameBg, type FrameTheme } from "@/data/frames";

function wrap(text: string, max: number) {
  const lines: string[] = [];
  let cur = "";
  for (const w of text.split(" ")) {
    if ((cur + " " + w).trim().length > max) {
      lines.push(cur.trim());
      cur = w;
    } else cur += " " + w;
  }
  if (cur.trim()) lines.push(cur.trim());
  return lines;
}

const FW = 1000;
const FH = 1250;
const HAND = "Caveat, 'Segoe Script', 'Bradley Hand', cursive";
const SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";

interface Props {
  theme: FrameTheme;
  bg: FrameBg;
  expression: Expression;
  showHidden: boolean;
  uid: string;
}

function Border({ kind, u }: { kind: FrameTheme["border"]; u: string }) {
  const gold = `url(#${u}gold)`;
  switch (kind) {
    case "constellation":
      return (
        <g>
          <rect x={24} y={24} width={FW - 48} height={FH - 48} rx={20} fill="none" stroke={gold} strokeWidth={4} />
          {Array.from({ length: 36 }, (_, i) => {
            const t = i / 36;
            const per = 2 * (FW - 48 + FH - 48);
            let d = t * per;
            let x = 24, y = 24;
            if (d < FW - 48) x += d;
            else if ((d -= FW - 48) < FH - 48) { x = FW - 24; y += d; }
            else if ((d -= FH - 48) < FW - 48) { x = FW - 24 - d; y = FH - 24; }
            else { d -= FW - 48; y = FH - 24 - d; }
            return <circle key={i} cx={x} cy={y} r={i % 3 ? 3.5 : 7} fill="#fff4d6" />;
          })}
        </g>
      );
    case "floral":
      return (
        <g>
          <rect x={30} y={30} width={FW - 60} height={FH - 60} rx={30} fill="none" stroke="#c98a9b" strokeWidth={6} />
          {[[60, 60], [FW - 60, 60], [60, FH - 60], [FW - 60, FH - 60], [FW / 2, 40], [FW / 2, FH - 40]].map(([x, y], i) => (
            <GlowFlower key={i} x={x} y={y} s={2.2} color={i % 2 ? "#f6d3dc" : "#d9cff5"} />
          ))}
        </g>
      );
    case "storybook":
      return (
        <g>
          <rect x={20} y={20} width={FW - 40} height={FH - 40} rx={14} fill="none" stroke="#8a6248" strokeWidth={14} />
          <rect x={44} y={44} width={FW - 88} height={FH - 88} rx={8} fill="none" stroke={gold} strokeWidth={3} strokeDasharray="2 10" />
        </g>
      );
    case "postal":
      return <rect x={26} y={26} width={FW - 52} height={FH - 52} rx={16} fill="none" stroke="#c98a9b" strokeWidth={14} strokeDasharray="44 28" />;
    case "film":
      return (
        <g>
          <rect x={14} y={14} width={FW - 28} height={FH - 28} rx={10} fill="none" stroke="#1d1a40" strokeWidth={28} />
          {Array.from({ length: 22 }, (_, i) => (
            <g key={i} fill="#fbf3e4" opacity={0.85}>
              <rect x={8} y={40 + i * 54} width={12} height={22} rx={3} />
              <rect x={FW - 20} y={40 + i * 54} width={12} height={22} rx={3} />
            </g>
          ))}
        </g>
      );
    default:
      return (
        <g>
          <rect x={22} y={22} width={FW - 44} height={FH - 44} rx={24} fill="none" stroke={gold} strokeWidth={10} />
          <rect x={46} y={46} width={FW - 92} height={FH - 92} rx={14} fill="none" stroke={gold} strokeWidth={2} />
        </g>
      );
  }
}

function Props({ theme, u }: { theme: FrameTheme; u: string }) {
  switch (theme.id) {
    case "school":
      return (
        <g opacity={0.95}>
          {[150, 560].map((x, i) => (
            <g key={x}>
              <rect x={x} y={300} width={290} height={300} fill="#f0d9b5" />
              <rect x={x - 10} y={288} width={310} height={20} fill="#c98a6b" />
              {[0, 1, 2].map((c) => <rect key={c} x={x + 30 + c * 90} y={340} width={50} height={70} fill="#9cc4de" stroke="#8a6248" strokeWidth={4} />)}
              <rect x={x + 100} y={252} width={90} height={30} rx={6} fill="#24305e" />
              <text x={x + 145} y={274} textAnchor="middle" fontSize={18} fill="#fbf3e4" fontWeight={700} fontFamily="sans-serif">{i ? "SEC C" : "SEC A"}</text>
            </g>
          ))}
        </g>
      );
    case "confession":
      return (
        <g>
          <rect x={140} y={250} width={720} height={330} fill="#f3e4c8" opacity={0.9} />
          <path d="M140,250 Q240,320 240,580 L140,580 Z M860,250 Q760,320 760,580 L860,580 Z" fill="#a33a4a" />
          <Bunting x1={150} x2={850} y={270} />
          <g transform="translate(780,700) rotate(8)">
            <rect x={-70} y={-120} width={140} height={240} rx={18} fill="#141a33" />
            <rect x={-62} y={-110} width={124} height={220} rx={12} fill="#f5f2fb" />
            <rect x={-56} y={-20} width={112} height={50} rx={12} fill="#fff" stroke="#e8c98f" strokeWidth={2} />
            <text x={0} y={2} textAnchor="middle" fontSize={11.5} fill="#2a2550" fontFamily="sans-serif" fontWeight={600}>I think we are</text>
            <text x={0} y={18} textAnchor="middle" fontSize={11.5} fill="#2a2550" fontFamily="sans-serif" fontWeight={600}>in love.</text>
          </g>
        </g>
      );
    case "farewell":
      return (
        <g>
          <StringLights x1={60} x2={940} y={120} sag={50} count={14} />
          <rect x={330} y={230} width={340} height={70} rx={10} fill="#fbf3e4" />
          <text x={500} y={278} textAnchor="middle" fontSize={44} fill="#7a2335" fontFamily={HAND}>Farewell</text>
          {[[170, 380, "#c98a9b"], [230, 330, "#e8c98f"], [790, 360, "#b9a7e8"], [850, 410, "#f6d3dc"]].map(([x, y, c], i) => (
            <ellipse key={i} cx={x as number} cy={y as number} rx={38} ry={48} fill={c as string} />
          ))}
        </g>
      );
    case "distance":
      return (
        <g>
          <path d="M160,560 C340,300 660,300 840,560" stroke="#fbf3e4" strokeWidth={4} strokeDasharray="4 16" strokeLinecap="round" fill="none" />
          <g transform="translate(500,355) rotate(-6) scale(1.6)">
            <path d="M-40,0 L30,-4 Q44,0 30,4 Z" fill="#fbf3e4" />
            <path d="M-4,-2 L-20,-26 L-10,-26 L10,-2 Z M-4,2 L-20,26 L-10,26 L10,2 Z" fill="#e1e6f2" />
          </g>
          <text x={170} y={600} textAnchor="middle" fontSize={34} fill="#fbf3e4" fontFamily={HAND}>India</text>
          <text x={830} y={600} textAnchor="middle" fontSize={34} fill="#fbf3e4" fontFamily={HAND}>Melbourne</text>
        </g>
      );
    case "sky":
      return (
        <g>
          <FullMoon x={500} y={300} r={90} />
          <path d="M260,250 L330,200 L410,230 M590,230 L670,200 L740,250" stroke="#e8c98f" strokeWidth={2} opacity={0.7} fill="none" />
          {[[260, 250], [330, 200], [410, 230], [590, 230], [670, 200], [740, 250]].map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r={6} fill="#fff4d6" />)}
        </g>
      );
    default:
      return (
        <g>
          <g transform="translate(760,520)">
            <rect x={-80} y={-60} width={160} height={110} fill="#fbf3e4" />
            <path d="M-100,-56 L0,-130 L100,-56 Z" fill="#c98a6b" />
            <rect x={-56} y={-30} width={36} height={34} fill="#ffd98a" />
            <rect x={20} y={-30} width={36} height={34} fill="#ffd98a" />
          </g>
          <g transform="translate(220,560)"><GiftBox s={2.4} color="#8f7bd6" /></g>
        </g>
      );
  }
}

export const FrameArt = forwardRef<SVGSVGElement, Props>(function FrameArt({ theme, bg, expression, showHidden, uid: u }, ref) {
  const sky = frameBackgrounds.find((b) => b.id === bg)!.sky;
  const dark = bg === "night" || bg === "dawn";
  const twoApart = theme.id === "distance";
  return (
    <svg ref={ref} viewBox={`0 0 ${FW} ${FH}`} xmlns="http://www.w3.org/2000/svg" className="block h-auto w-full" role="img" aria-label={`Frame of Us: ${theme.label}. ${theme.caption}`}>
      <defs>
        <linearGradient id={`${u}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="0.6" stopColor={sky[1]} />
          <stop offset="1" stopColor={sky[2]} />
        </linearGradient>
        <linearGradient id={`${u}gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0d6a4" />
          <stop offset="0.5" stopColor="#c9a25f" />
          <stop offset="1" stopColor="#f0d6a4" />
        </linearGradient>
        <clipPath id={`${u}art`}>
          <rect x={70} y={70} width={FW - 140} height={900} rx={18} />
        </clipPath>
      </defs>
      {/* mat */}
      <rect width={FW} height={FH} fill="#fbf3e4" />
      <g clipPath={`url(#${u}art)`}>
        <rect x={70} y={70} width={FW - 140} height={900} fill={`url(#${u}sky)`} />
        {dark && <Stars count={90} seed={31} height={560} />}
        {bg === "night" && theme.id !== "sky" && <Moon x={830} y={170} r={44} />}
        {!dark && <Cloud x={260} y={200} s={1.1} opacity={0.75} />}
        {!dark && <Cloud x={760} y={150} s={0.8} opacity={0.6} />}
        <Props theme={theme} u={u} />
        <path d="M70,800 C300,760 700,820 930,780 L930,970 L70,970 Z" fill={dark ? "#1d1a40" : "#9cc48a"} opacity={0.95} />
        {twoApart && <line x1={500} y1={560} x2={500} y2={970} stroke="#fbf3e4" strokeWidth={3} strokeDasharray="10 12" opacity={0.6} />}
        <Character who="arjun" age={theme.age} outfit={theme.him} expression={expression} look={twoApart ? "up" : "right"} x={twoApart ? 300 : 410} y={940} scale={twoApart ? 1.85 : 1.95} pose={twoApart ? "phone" : "stand"} />
        <Character who="bhavishya" age={theme.age} outfit={theme.her} expression={expression} look={twoApart ? "up" : "left"} x={twoApart ? 700 : 600} y={945} scale={twoApart ? 1.9 : 2.05} pose={twoApart ? "phone" : "stand"} />
      </g>
      <Border kind={theme.border} u={u} />
      {/* caption on the mat */}
      <text x={FW / 2} y={1050} textAnchor="middle" fontSize={52} fill="#7a2335" fontFamily={HAND}>
        {theme.caption}
      </text>
      <text className="frame-date" x={FW / 2} y={1102} textAnchor="middle" fontSize={26} letterSpacing={4} fill="#7a5a48" fontFamily={SERIF}>
        {theme.date.toUpperCase()}
      </text>
      <text x={FW / 2} y={1150} textAnchor="middle" fontSize={24} fill="#a08670" fontFamily={SERIF} fontStyle="italic">
        Bhavishya & Arjun
      </text>
      {showHidden && (
        <g className="frame-hidden">
          <rect x={150} y={420} width={700} height={180} rx={20} fill="#fffaf0" opacity={0.94} stroke="#e8c98f" strokeWidth={2} />
          {wrap(theme.hidden, 34).map((line, i, arr) => (
            <text key={i} x={FW / 2} y={510 - ((arr.length - 1) * 44) / 2 + i * 44 + 12} textAnchor="middle" fontSize={38} fill="#7a2335" fontFamily={HAND}>
              {line}
            </text>
          ))}
        </g>
      )}
    </svg>
  );
});
