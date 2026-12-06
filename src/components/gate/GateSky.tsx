import { Cloud, Fireflies, Moon, Stars } from "../illustrations/primitives";

/** Painted night sky used behind the countdown and the gift. Pure SVG + CSS motion. */
export function GateSky({ bright = false }: { bright?: boolean }) {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="gate-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#040616" />
          <stop offset="0.55" stopColor="#0f1640" />
          <stop offset="0.85" stopColor="#2c2560" />
          <stop offset="1" stopColor="#4a3a7a" />
        </linearGradient>
        <linearGradient id="gate-dawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1d55" />
          <stop offset="0.6" stopColor="#6a4f8f" />
          <stop offset="1" stopColor="#e3a6b8" />
        </linearGradient>
        <radialGradient id="gate-milky" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8f7bd6" stopOpacity="0.22" />
          <stop offset="1" stopColor="#8f7bd6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#gate-sky)" />
      <rect width="1200" height="800" fill="url(#gate-dawn)" style={{ opacity: bright ? 0.75 : 0, transition: "opacity 2.5s ease" }} />
      <ellipse cx="600" cy="330" rx="620" ry="120" fill="url(#gate-milky)" transform="rotate(-14 600 330)" />
      <Stars count={230} seed={12} height={700} maxR={1.5} />
      <Moon x={1010} y={130} r={44} />
      <g className="gate-drift">
        <Cloud x={180} y={190} s={1.2} color="#8f7bd6" opacity={0.18} />
        <Cloud x={760} y={250} s={0.9} color="#b9a7e8" opacity={0.14} />
      </g>
      <path d="M0,690 C220,640 420,700 640,660 C860,620 1020,670 1200,640 L1200,800 L0,800 Z" fill="#141233" />
      <path d="M0,730 C300,700 700,750 1200,710 L1200,800 L0,800 Z" fill="#0b0a24" />
      <Fireflies seed={9} count={16} area={[60, 560, 1080, 200]} />
    </svg>
  );
}
