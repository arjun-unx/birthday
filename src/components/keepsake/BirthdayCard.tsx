import { forwardRef } from "react";
import { Character } from "@/components/illustrations/Character";
import { Cake, GlowFlower, Moon, Stars } from "@/components/illustrations/primitives";

const HAND = "Caveat, 'Segoe Script', 'Bradley Hand', cursive";
const SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";

/** A 5×7 birthday card, as SVG so it can be shown, printed and saved as an image. */
export const BirthdayCard = forwardRef<SVGSVGElement, { message: string; uid: string }>(function BirthdayCard({ message, uid }, ref) {
  const words = message.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 30) {
      lines.push(cur.trim());
      cur = w;
    } else cur += " " + w;
  }
  if (cur.trim()) lines.push(cur.trim());
  return (
    <svg ref={ref} viewBox="0 0 1000 1400" xmlns="http://www.w3.org/2000/svg" className="block h-auto w-full" role="img" aria-label={`A birthday card for Bhavishya: ${message}`}>
      <defs>
        <linearGradient id={`${uid}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1330" />
          <stop offset="0.7" stopColor="#3a2f6e" />
          <stop offset="1" stopColor="#6a4f8f" />
        </linearGradient>
      </defs>
      <rect width={1000} height={1400} fill="#fbf3e4" />
      <rect x={50} y={50} width={900} height={760} rx={24} fill={`url(#${uid}s)`} />
      <g transform="translate(50,50) scale(0.75 0.95)">
        <Stars count={80} seed={7} height={500} />
      </g>
      <Moon x={820} y={160} r={46} />
      <Cake x={280} y={700} s={1.1} />
      <Character who="bhavishya" age="adult" outfit="birthday" expression="happy" x={560} y={800} scale={1.55} />
      <Character who="arjun" age="adult" outfit="shirt" expression="happy" x={760} y={805} scale={1.4} />
      {[120, 900, 430].map((x, i) => (
        <GlowFlower key={x} x={x} y={740 + (i % 2) * 20} s={1.4} color={i % 2 ? "#f6d3dc" : "#d9cff5"} />
      ))}
      <rect x={50} y={50} width={900} height={760} rx={24} fill="none" stroke="#c9a25f" strokeWidth={4} />
      <text x={500} y={930} textAnchor="middle" fontSize={64} fill="#7a2335" fontFamily={SERIF}>
        Happy 24th Birthday,
      </text>
      <text x={500} y={1010} textAnchor="middle" fontSize={84} fill="#c98a9b" fontFamily={HAND}>
        Bhavishya
      </text>
      {lines.slice(0, 4).map((l, i) => (
        <text key={i} x={500} y={1090 + i * 48} textAnchor="middle" fontSize={38} fill="#3b2f4a" fontFamily={HAND}>
          {l}
        </text>
      ))}
      <text x={500} y={1330} textAnchor="middle" fontSize={26} letterSpacing={6} fill="#a08670" fontFamily={SERIF}>
        7 DECEMBER 2026 · LOVE, ARJUN
      </text>
    </svg>
  );
});
