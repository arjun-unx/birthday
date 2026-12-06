/**
 * The illustrated universe. Every scene is an original vector painting that
 * reuses the same <Character> so Arjun and Bhavishya stay consistent.
 *
 * To replace a scene with a painted illustration later, see `illustrationOverrides`
 * in src/data/illustrations.ts — the SVG here stays as the fallback.
 */
import type { ReactElement } from "react";
import { Character } from "./Character";
import {
  Bunting,
  Cake,
  Cloud,
  Desk,
  Fireflies,
  FullMoon,
  GiftBox,
  GlowFilter,
  GlowFlower,
  H,
  Hills,
  Lantern,
  Laptop,
  LightRays,
  Moon,
  PhoneScreen,
  Plant,
  Rain,
  SkyGradient,
  SoftBlur,
  Stars,
  StringLights,
  Tree,
  W,
  Window,
} from "./primitives";

type SceneFn = (p: { u: string }) => ReactElement;

const hand = { fontFamily: "var(--font-hand), cursive" } as const;
const serif = { fontFamily: "var(--font-serif), serif" } as const;

/* ─────────────────────────── BIRTHDAY ─────────────────────────── */

const BirthdayHero: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}sky`} stops={[["0", "#0b1030"], ["0.5", "#25235e"], ["0.82", "#6a4f8f"], ["1", "#c98a9b"]]} />
      <GlowFilter id={`${u}glow`} blur={10} />
      <SoftBlur id={`${u}blur`} blur={40} />
      <radialGradient id={`${u}halo`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.55" />
        <stop offset="1" stopColor="#ffe9b0" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${u}sky)`} />
    <Stars count={140} seed={21} height={480} />
    <Moon x={980} y={140} r={50} glowId={`${u}glow`} />
    <Cloud x={220} y={210} s={1.1} color="#8f7bd6" opacity={0.25} />
    <Cloud x={820} y={300} s={0.9} color="#b9a7e8" opacity={0.2} />
    <Hills colors={["#2a2550", "#1d1a40", "#15132f"]} y={560} />
    <StringLights x1={80} x2={1120} y={90} sag={50} count={16} />
    <circle cx={600} cy={470} r={300} fill={`url(#${u}halo)`} />
    {[150, 1050, 260, 940].map((x, i) => (
      <Lantern key={x} x={x} y={260 + i * 40} s={0.9 + (i % 2) * 0.3} />
    ))}
    {/* cake table */}
    <rect x={300} y={612} width={200} height={14} rx={4} fill="#f3e4c8" />
    <rect x={312} y={626} width={176} height={120} fill="#e6d3b3" opacity={0.25} />
    <Cake x={400} y={612} s={0.9} />
    <Character who="bhavishya" age="adult" outfit="birthday" expression="happy" look="center" x={620} y={770} scale={1.7} />
    <Character
      who="arjun"
      age="adult"
      outfit="shirt"
      expression="happy"
      pose="hold"
      look="left"
      x={890}
      y={775}
      scale={1.55}
      holding={<GiftBox s={1.3} />}
    />
    {[90, 200, 1000, 1110, 760, 470].map((x, i) => (
      <GlowFlower key={x} x={x} y={700 + (i % 3) * 22} s={1 + (i % 2) * 0.4} color={i % 2 ? "#f6d3dc" : "#d9cff5"} />
    ))}
    <Fireflies seed={5} count={26} area={[40, 360, 1120, 380]} />
  </>
);

const DayMorning: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}sky`} stops={[["0", "#ffd9b0"], ["0.55", "#fbe7d0"], ["1", "#f6d3dc"]]} />
      <SkyGradient id={`${u}wall`} stops={[["0", "#f4e6d4"], ["1", "#e9d3bd"]]} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}wall)`} />
    <Window x={330} y={90} w={540} h={420} sky={`url(#${u}sky)`} frame="#c9a27a">
      <circle cx={600} cy={380} r={70} fill="#ffcf7a" />
      <circle cx={600} cy={380} r={120} fill="#ffcf7a" opacity={0.25} />
      <Cloud x={450} y={250} s={0.7} opacity={0.9} />
      <Cloud x={760} y={200} s={0.5} opacity={0.8} />
      <Hills colors={["#e6b8a8", "#d9a59a"]} y={460} />
    </Window>
    <path d="M300,70 Q330,300 290,560 L250,560 L250,70 Z" fill="#f6d3dc" />
    <path d="M900,70 Q870,300 910,560 L950,560 L950,70 Z" fill="#f6d3dc" />
    <LightRays x={600} y={300} color="#fff1c9" opacity={0.22} />
    <Plant x={960} y={600} s={1.4} />
    <Character who="bhavishya" age="adult" outfit="home" expression="closed" pose="cheer" x={600} y={900} scale={1.75} />
    <rect x={0} y={700} width={W} height={100} fill="#e7cdb5" />
    <path d="M0,700 Q600,660 1200,700 L1200,800 L0,800 Z" fill="#f8efe4" />
  </>
);

const DayBreakfast: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}wall`} stops={[["0", "#fbefdc"], ["1", "#f2dcc3"]]} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}wall)`} />
    <Window x={760} y={80} w={320} h={300} sky="#cfe4f5" frame="#c9a27a">
      <Cloud x={880} y={180} s={0.5} opacity={0.9} />
      <Tree x={1000} y={380} s={0.9} color="#7fae8a" />
    </Window>
    <LightRays x={920} y={200} opacity={0.15} />
    <rect x={120} y={140} width={140} height={180} rx={10} fill="#e8c98f" opacity={0.4} />
    <text x={190} y={240} textAnchor="middle" fontSize={34} fill="#8a6248" style={hand}>
      7 Dec
    </text>
    <Character
      who="bhavishya"
      age="adult"
      outfit="casual"
      expression="happy"
      pose="hold"
      x={580}
      y={830}
      scale={1.85}
      holding={
        <g>
          <rect x={-14} y={-26} width={28} height={30} rx={5} fill="#fbf3e4" />
          <path d="M14,-18 q12,2 0,14" stroke="#fbf3e4" strokeWidth={4} fill="none" />
        </g>
      }
    />
    {/* table */}
    <path d="M0,600 L1200,560 L1200,800 L0,800 Z" fill="#c98a6b" />
    <path d="M0,600 L1200,560 L1200,580 L0,620 Z" fill="#e0a882" />
    {/* plate + pancakes */}
    <ellipse cx={330} cy={660} rx={120} ry={34} fill="#fbf8f2" />
    <ellipse cx={330} cy={640} rx={78} ry={20} fill="#e1a35f" />
    <ellipse cx={330} cy={626} rx={78} ry={20} fill="#eab274" />
    <ellipse cx={330} cy={612} rx={78} ry={20} fill="#f0bf84" />
    <circle cx={310} cy={604} r={8} fill="#d6455d" />
    <circle cx={340} cy={600} r={7} fill="#d6455d" />
    <path d="M300,600 q30,-10 60,0" stroke="#f8e3a3" strokeWidth={6} fill="none" opacity={0.8} />
    {/* tea */}
    <ellipse cx={860} cy={640} rx={60} ry={18} fill="#fbf8f2" />
    <rect x={820} y={570} width={80} height={70} rx={10} fill="#8f7bd6" />
    <path d="M900,590 q24,6 0,30" stroke="#8f7bd6" strokeWidth={8} fill="none" />
    {[840, 860, 880].map((x, i) => (
      <path key={x} d={`M${x},560 q-10,-20 0,-40 q10,-20 0,-40`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.6 - i * 0.12} className="svg-floaty" />
    ))}
    {/* small vase */}
    <rect x={1010} y={540} width={34} height={60} rx={10} fill="#d9cff5" />
    <GlowFlower x={1027} y={500} s={1} color="#f6d3dc" />
  </>
);

const DayFlowers: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}bg`} stops={[["0", "#f6e3e8"], ["1", "#ead9f2"]]} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}bg)`} />
    <path d="M0,560 L1200,540 L1200,800 L0,800 Z" fill="#f3e4c8" />
    {/* bouquet */}
    <g transform="translate(420,520)">
      <path d="M-70,-40 L0,220 L70,-40 Z" fill="#fbf3e4" stroke="#e8c98f" strokeWidth={3} />
      {[
        [-50, -90, "#c98a9b"],
        [0, -130, "#f6d3dc"],
        [50, -92, "#d9cff5"],
        [-24, -60, "#e8c98f"],
        [28, -58, "#f6d3dc"],
        [-80, -40, "#b9a7e8"],
        [80, -44, "#c98a9b"],
      ].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x},${y})`}>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cx={0} cy={-14} rx={11} ry={18} fill={c as string} transform={`rotate(${a})`} />
          ))}
          <circle r={9} fill="#fff1c9" />
        </g>
      ))}
      <path d="M-30,60 q30,20 60,0" stroke="#c98a9b" strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
    {/* card */}
    <g transform="translate(780,470) rotate(-6)">
      <rect x={-170} y={-120} width={340} height={240} rx={10} fill="#fffaf0" stroke="#e8c98f" strokeWidth={3} />
      <text x={0} y={-30} textAnchor="middle" fontSize={44} fill="#5b4a7a" style={hand}>
        Happy Birthday,
      </text>
      <text x={0} y={30} textAnchor="middle" fontSize={50} fill="#c98a9b" style={hand}>
        Bhavishya
      </text>
      <path d="M-40,70 q40,-12 80,0" stroke="#e8c98f" strokeWidth={3} fill="none" />
      <path d="M0,92 c-8,-10 -22,-4 -14,8 l14,12 l14,-12 c8,-12 -6,-18 -14,-8 z" fill="#c98a9b" />
    </g>
    {Array.from({ length: 14 }, (_, i) => (
      <ellipse key={i} cx={80 + i * 80} cy={120 + ((i * 37) % 200)} rx={6} ry={10} fill={i % 2 ? "#f6d3dc" : "#d9cff5"} opacity={0.7} transform={`rotate(${i * 30} ${80 + i * 80} ${120 + ((i * 37) % 200)})`} className="svg-floaty" />
    ))}
  </>
);

const DayCake: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}bg`} stops={[["0", "#2a2560"], ["1", "#6a4f8f"]]} />
      <radialGradient id={`${u}halo`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffe9b0" stopOpacity="0.5" />
        <stop offset="1" stopColor="#ffe9b0" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${u}bg)`} />
    <Stars count={60} seed={41} height={800} />
    <circle cx={600} cy={430} r={320} fill={`url(#${u}halo)`} />
    <rect x={340} y={600} width={520} height={20} rx={8} fill="#f3e4c8" />
    <Cake x={600} y={600} s={2.1} />
    {[
      [230, 240, "#c98a9b"],
      [300, 180, "#e8c98f"],
      [930, 220, "#b9a7e8"],
      [990, 300, "#f6d3dc"],
    ].map(([x, y, c], i) => (
      <g key={i} className="svg-floaty" style={{ animationDelay: `${i * 0.7}s` }}>
        <path d={`M${x},${(y as number) + 50} q-10,60 6,120`} stroke="#fbf3e4" strokeWidth={1.5} fill="none" />
        <ellipse cx={x as number} cy={y as number} rx={36} ry={44} fill={c as string} />
        <ellipse cx={(x as number) - 12} cy={(y as number) - 14} rx={8} ry={12} fill="#fff" opacity={0.35} />
      </g>
    ))}
    {Array.from({ length: 40 }, (_, i) => (
      <rect key={i} x={(i * 97) % 1200} y={(i * 53) % 560} width={8} height={14} rx={2} fill={["#e8c98f", "#f6d3dc", "#b9a7e8", "#fbf3e4"][i % 4]} transform={`rotate(${i * 23} ${(i * 97) % 1200} ${(i * 53) % 560})`} opacity={0.8} />
    ))}
  </>
);

const DayEvening: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}sky`} stops={[["0", "#3d3a7a"], ["0.45", "#8f7bd6"], ["0.75", "#e3a6b8"], ["1", "#f5c99f"]]} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}sky)`} />
    <Stars count={30} seed={8} height={260} />
    <circle cx={260} cy={520} r={60} fill="#ffd8a8" opacity={0.85} />
    <Cloud x={300} y={300} s={1.2} color="#f6d3dc" opacity={0.5} />
    <Cloud x={900} y={220} s={1} color="#d9cff5" opacity={0.5} />
    {/* fictional skyline */}
    <g fill="#3a3466">
      {[0, 70, 130, 210, 260, 340, 420, 480, 560, 640, 700, 790, 860, 930, 1010, 1080, 1140].map((x, i) => (
        <rect key={x} x={x} y={500 - ((i * 47) % 180)} width={60} height={400} />
      ))}
    </g>
    <g fill="#ffe2a3" opacity={0.7}>
      {Array.from({ length: 60 }, (_, i) => (
        <rect key={i} x={10 + ((i * 71) % 1180)} y={440 + ((i * 29) % 160)} width={6} height={8} />
      ))}
    </g>
    {/* balcony */}
    <rect x={0} y={640} width={W} height={160} fill="#2a2550" />
    <rect x={0} y={630} width={W} height={12} fill="#4a4380" />
    {Array.from({ length: 25 }, (_, i) => (
      <rect key={i} x={i * 50} y={642} width={6} height={160} fill="#4a4380" />
    ))}
    <Character who="bhavishya" age="adult" outfit="coat" expression="happy" look="up" x={640} y={900} scale={1.8} />
    <rect x={0} y={760} width={W} height={40} fill="#1d1a40" />
    <rect x={0} y={752} width={W} height={10} fill="#4a4380" />
  </>
);

const DayNight: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}sky`} stops={[["0", "#070a1c"], ["0.6", "#151d45"], ["1", "#2a2560"]]} />
      <GlowFilter id={`${u}glow`} blur={6} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}sky)`} />
    <Stars count={220} seed={77} height={620} maxR={1.6} />
    {/* heart constellation */}
    <g filter={`url(#${u}glow)`} stroke="#e8c98f" strokeWidth={1.6} fill="none" opacity={0.9}>
      <path d="M600,380 L520,300 L540,230 L600,250 L660,230 L680,300 Z" />
    </g>
    {[
      [600, 380],
      [520, 300],
      [540, 230],
      [600, 250],
      [660, 230],
      [680, 300],
    ].map(([x, y]) => (
      <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#fff4d6" filter={`url(#${u}glow)`} />
    ))}
    <text x={600} y={170} textAnchor="middle" fill="#e8c98f" fontSize={26} letterSpacing={8} style={serif}>
      07 · 12
    </text>
    <path d="M0,640 C300,600 700,660 1200,610 L1200,800 L0,800 Z" fill="#141233" />
    <path d="M560,800 Q590,700 600,640 Q610,700 640,800 Z" fill="#e8c98f" opacity={0.25} />
    <Character who="bhavishya" age="adult" outfit="birthday" facing="back" x={600} y={720} scale={0.95} />
    <Fireflies seed={13} count={20} area={[80, 560, 1040, 200]} />
  </>
);

/* ─────────────────────────── SCHOOL ─────────────────────────── */

const daySky = (u: string) => <SkyGradient id={`${u}sky`} stops={[["0", "#8ec5ea"], ["0.7", "#cfe7f5"], ["1", "#fbefdc"]]} />;

const SchoolCampus: SceneFn = ({ u }) => (
  <>
    <defs>{daySky(u)}</defs>
    <rect width={W} height={H} fill={`url(#${u}sky)`} />
    <Cloud x={260} y={130} s={1} opacity={0.9} />
    <Cloud x={900} y={100} s={0.8} opacity={0.85} />
    {[
      { x: 60, label: "SECTION A" },
      { x: 720, label: "SECTION C" },
    ].map((b) => (
      <g key={b.label}>
        <rect x={b.x} y={260} width={420} height={330} fill="#f0d9b5" />
        <rect x={b.x - 14} y={244} width={448} height={26} fill="#c98a6b" />
        {[0, 1, 2, 3].map((c) =>
          [0, 1].map((r) => <rect key={`${c}${r}`} x={b.x + 30 + c * 100} y={300 + r * 130} width={60} height={80} fill="#9cc4de" stroke="#8a6248" strokeWidth={4} />),
        )}
        <rect x={b.x + 150} y={208} width={120} height={36} rx={6} fill="#24305e" />
        <text x={b.x + 210} y={233} textAnchor="middle" fill="#fbf3e4" fontSize={18} fontWeight={700} letterSpacing={2}>
          {b.label}
        </text>
      </g>
    ))}
    <rect x={0} y={590} width={W} height={210} fill="#d8c29a" />
    <path d="M480,590 L720,590 L900,800 L300,800 Z" fill="#e6d3b3" />
    <Tree x={600} y={600} s={1.3} color="#5f8f6f" />
    <Character who="bhavishya" age="school" expression="neutral" look="right" x={330} y={720} scale={1.1} />
    <Character who="arjun" age="school" expression="neutral" look="left" x={900} y={720} scale={1.1} />
    <path d="M380,640 Q600,560 850,640" stroke="#e8c98f" strokeWidth={3} strokeDasharray="6 10" fill="none" opacity={0.9} />
  </>
);

const Classroom: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}wall`} stops={[["0", "#f3e6cf"], ["1", "#e8d6b8"]]} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}wall)`} />
    <rect x={380} y={80} width={520} height={240} rx={6} fill="#2f4a3f" stroke="#8a6248" strokeWidth={12} />
    <path d="M430,150 q60,-20 120,0 M430,200 h180 M430,250 h120" stroke="#f4f1ea" strokeWidth={3} opacity={0.6} fill="none" />
    <Window x={960} y={110} w={200} h={260} sky="#bfe0f2" frame="#8a6248">
      <Cloud x={1060} y={200} s={0.4} opacity={0.9} />
    </Window>
    <LightRays x={1060} y={240} opacity={0.14} />
    <rect x={0} y={560} width={W} height={240} fill="#c9a27a" />
    {/* back benches */}
    <rect x={150} y={470} width={260} height={18} fill="#8a6248" />
    <rect x={150} y={488} width={260} height={70} fill="#7a5640" />
    {/* first bench — Bhavishya */}
    <Character who="bhavishya" age="school" expression="shy" look="left" x={760} y={760} scale={1.45} />
    <rect x={600} y={560} width={330} height={20} fill="#9a6e50" />
    <rect x={610} y={580} width={310} height={220} fill="#8a6248" />
    <text x={765} y={660} textAnchor="middle" fill="#fbf3e4" fontSize={22} style={hand} opacity={0.8}>
      first bench
    </text>
    {/* Arjun on the floor */}
    <Character who="arjun" age="school" expression="happy" look="right" seated="floor" x={290} y={700} scale={1.45} />
    <path d="M360,420 Q520,330 690,380" stroke="#e8c98f" strokeWidth={2.5} strokeDasharray="4 9" fill="none" />
    <path d="M684,372 l10,8 l-12,4" stroke="#e8c98f" strokeWidth={2.5} fill="none" />
  </>
);

const PtGround: SceneFn = ({ u }) => (
  <>
    <defs>{daySky(u)}</defs>
    <rect width={W} height={H} fill={`url(#${u}sky)`} />
    <circle cx={1020} cy={120} r={60} fill="#fff1c9" />
    <Cloud x={300} y={140} opacity={0.9} />
    <rect x={0} y={480} width={W} height={320} fill="#9cc48a" />
    <path d="M0,480 C300,470 900,490 1200,476 L1200,520 L0,520 Z" fill="#8ab478" />
    <g stroke="#fbf3e4" strokeWidth={8} fill="none">
      <path d="M90,560 L90,380 L330,380 L330,560" />
    </g>
    <path d="M100,390 L320,390 L320,550 L100,550 Z" fill="none" stroke="#fbf3e4" strokeWidth={1.5} opacity={0.5} />
    <circle cx={250} cy={500} r={16} fill="#fbf3e4" stroke="#24305e" strokeWidth={3} />
    <Character who="arjun" age="school" expression="laugh" pose="cheer" x={520} y={740} scale={1.55} />
    <Tree x={920} y={560} s={1.2} color="#5f8f6f" />
    {[790, 1080, 1150].map((x) => (
      <Character key={x} who="arjun" age="school" silhouette="#000" x={x} y={640} scale={0.7} />
    ))}
    <Character who="bhavishya" age="school" expression="shy" look="left" x={930} y={700} scale={0.95} />
    <g fill="#e8c98f">
      <path d="M640,300 l6,14 l14,2 l-10,10 l2,14 l-12,-7 l-12,7 l2,-14 l-10,-10 l14,-2 z" />
      <path d="M420,260 l4,9 l9,1 l-6,6 l1,9 l-8,-4 l-8,4 l1,-9 l-6,-6 l9,-1 z" />
    </g>
  </>
);

const RepublicStage: SceneFn = ({ u }) => (
  <>
    <defs>
      {daySky(u)}
      <GlowFilter id={`${u}glow`} blur={8} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}sky)`} />
    <Cloud x={200} y={110} opacity={0.9} />
    {/* flag */}
    <rect x={1010} y={60} width={6} height={340} fill="#8a8a96" />
    <rect x={1016} y={70} width={120} height={26} fill="#ff9933" />
    <rect x={1016} y={96} width={120} height={26} fill="#ffffff" />
    <rect x={1016} y={122} width={120} height={26} fill="#138808" />
    <circle cx={1076} cy={109} r={9} fill="none" stroke="#000080" strokeWidth={2} />
    {/* stage */}
    <rect x={180} y={150} width={800} height={350} fill="#f3e4c8" />
    <path d="M180,150 Q300,220 300,500 L180,500 Z" fill="#a33a4a" />
    <path d="M980,150 Q860,220 860,500 L980,500 Z" fill="#a33a4a" />
    <rect x={160} y={130} width={840} height={30} fill="#7a2335" />
    <Bunting x1={190} x2={970} y={168} />
    <rect x={150} y={500} width={860} height={50} fill="#8a6248" />
    <rect x={150} y={500} width={860} height={10} fill="#a37a5b" />
    <Character who="arjun" age="school" expression="happy" pose="hold" look="center" x={580} y={505} scale={1.15}
      holding={
        <g filter={`url(#${u}glow)`}>
          <path d="M-14,-28 L14,-28 L10,-8 L-10,-8 Z" fill="#e8c98f" />
          <rect x={-3} y={-8} width={6} height={10} fill="#c9a25f" />
          <rect x={-10} y={2} width={20} height={6} fill="#c9a25f" />
        </g>
      }
    />
    <Character who="arjun" age="adult" silhouette="#000" pose="hold" x={760} y={505} scale={1.0} />
    {/* crowd */}
    {Array.from({ length: 22 }, (_, i) => (
      <g key={i} fill={i % 2 ? "#24305e" : "#1d264f"}>
        <circle cx={30 + i * 55} cy={640 + (i % 3) * 18} r={26} />
        <rect x={6 + i * 55} y={660 + (i % 3) * 18} width={48} height={200} rx={20} />
      </g>
    ))}
    {[120, 380, 720, 1050].map((x) => (
      <g key={x} stroke="#24305e" strokeWidth={10} strokeLinecap="round">
        <path d={`M${x},640 l-14,-36 M${x + 30},640 l14,-36`} />
      </g>
    ))}
  </>
);

const CrowdSearch: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}bg`} stops={[["0", "#f3e4c8"], ["1", "#e8c98f"]]} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}bg)`} />
    <Bunting x1={0} x2={1200} y={40} />
    <path d="M0,0 L380,0 L260,800 L0,800 Z" fill="#a33a4a" opacity={0.85} />
    <Character who="arjun" age="school" expression="thoughtful" look="right" pose="hold" x={290} y={830} scale={1.9}
      holding={
        <g>
          <path d="M-14,-28 L14,-28 L10,-8 L-10,-8 Z" fill="#e8c98f" />
          <rect x={-10} y={-8} width={20} height={14} fill="#c9a25f" />
        </g>
      }
    />
    {Array.from({ length: 36 }, (_, i) => {
      const row = Math.floor(i / 12);
      return (
        <g key={i} fill={["#3a4a7a", "#2c3a66", "#24305e"][row]} opacity={0.9}>
          <circle cx={560 + (i % 12) * 56 + row * 20} cy={360 + row * 130} r={24} />
          <rect x={536 + (i % 12) * 56 + row * 20} y={380 + row * 130} width={48} height={120} rx={20} />
        </g>
      );
    })}
    <ellipse cx={860} cy={480} rx={160} ry={70} fill="#fff1c9" opacity={0.25} />
    <path d="M520,250 Q700,200 860,420" stroke="#fbf3e4" strokeWidth={3} strokeDasharray="5 10" fill="none" opacity={0.9} />
    {[
      [700, 260],
      [960, 300],
      [1100, 420],
    ].map(([x, y]) => (
      <text key={x} x={x} y={y} fontSize={40} fill="#c98a9b" style={hand}>
        ♪
      </text>
    ))}
  </>
);

const CrowdSmile: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}bg`} stops={[["0", "#f6e3c8"], ["1", "#e9cfa8"]]} />
      <radialGradient id={`${u}spot`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff6d8" stopOpacity="0.95" />
        <stop offset="1" stopColor="#fff6d8" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${u}bg)`} />
    {Array.from({ length: 30 }, (_, i) => {
      const row = Math.floor(i / 10);
      return (
        <g key={i} fill="#5b6a96" opacity={0.55 - row * 0.1}>
          <circle cx={40 + (i % 10) * 125 + row * 40} cy={250 + row * 70} r={34} />
          <rect x={6 + (i % 10) * 125 + row * 40} y={278 + row * 70} width={68} height={300} rx={26} />
        </g>
      );
    })}
    <circle cx={600} cy={430} r={330} fill={`url(#${u}spot)`} />
    <Character who="bhavishya" age="school" expression="shy" pose="hide" look="down" x={600} y={960} scale={2.4} />
    {Array.from({ length: 10 }, (_, i) => (
      <g key={i} className="svg-twinkle" style={{ animationDelay: `${i * 0.3}s` }}>
        <path
          d={`M${360 + ((i * 113) % 480)},${180 + ((i * 71) % 240)} l3,8 l8,3 l-8,3 l-3,8 l-3,-8 l-8,-3 l8,-3 z`}
          fill="#e8c98f"
        />
      </g>
    ))}
    {Array.from({ length: 8 }, (_, i) => (
      <g key={i} fill="#3d4c7c">
        <circle cx={60 + i * 160} cy={760} r={46} />
        <rect x={14 + i * 160} y={790} width={92} height={60} rx={30} />
      </g>
    ))}
  </>
);

const EveningPhone: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}dusk`} stops={[["0", "#3d3a7a"], ["0.6", "#c98a9b"], ["1", "#f5c99f"]]} />
      <SkyGradient id={`${u}wall`} stops={[["0", "#3a3560"], ["1", "#2a2550"]]} />
      <radialGradient id={`${u}lamp`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffd98a" stopOpacity="0.5" />
        <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${u}wall)`} />
    <Window x={160} y={100} w={360} h={320} sky={`url(#${u}dusk)`} frame="#1d1a40">
      <Stars count={14} seed={4} height={120} />
      <Moon x={430} y={170} r={22} />
    </Window>
    <circle cx={1000} cy={300} r={260} fill={`url(#${u}lamp)`} />
    <rect x={980} y={300} width={10} height={220} fill="#8a6248" />
    <path d="M940,300 L1030,300 L1010,240 L960,240 Z" fill="#f3e4c8" />
    <Character who="arjun" age="school" outfit="home" expression="happy" pose="phone" look="down" x={660} y={740} scale={1.6} />
    {/* bed */}
    <rect x={240} y={580} width={860} height={70} rx={20} fill="#8f7bd6" />
    <rect x={240} y={640} width={860} height={160} fill="#6a5aa8" />
    <rect x={260} y={540} width={180} height={60} rx={24} fill="#d9cff5" />
    <circle cx={690} cy={490} r={60} fill="#cfe1ff" opacity={0.22} />
  </>
);

const PhoneMessage: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}bg`} stops={[["0", "#151d45"], ["1", "#2a2560"]]} />
      <radialGradient id={`${u}glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#cfe1ff" stopOpacity="0.4" />
        <stop offset="1" stopColor="#cfe1ff" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${u}bg)`} />
    <Stars count={60} seed={33} height={800} />
    <circle cx={600} cy={400} r={380} fill={`url(#${u}glow)`} />
    <PhoneScreen x={600} y={410} s={1.75}>
      <rect x={-100} y={-170} width={200} height={40} fill="#e9e3f7" />
      <circle cx={-76} cy={-150} r={12} fill="#c98a9b" />
      <text x={-56} y={-145} fontSize={13} fill="#2a2550" fontWeight={700}>
        Bhavishya
      </text>
      <rect x={-86} y={-100} width={110} height={30} rx={14} fill="#e2ddf0" />
      <rect x={-20} y={-56} width={104} height={30} rx={14} fill="#b9a7e8" />
      <rect x={-86} y={0} width={172} height={62} rx={16} fill="#ffffff" stroke="#e8c98f" strokeWidth={2} />
      <text x={0} y={37} textAnchor="middle" fontSize={15.5} fill="#2a2550" fontWeight={600}>
        I think we are in love.
      </text>
      <path d="M-86,48 l-8,14 l18,-6 z" fill="#ffffff" />
      <text x={78} y={78} textAnchor="end" fontSize={9} fill="#8f8aa8">
        26 Jan 2019
      </text>
    </PhoneScreen>
  </>
);

const TwoRooms: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}l`} stops={[["0", "#1f2a5c"], ["1", "#2f3a6e"]]} />
      <SkyGradient id={`${u}r`} stops={[["0", "#4a3566"], ["1", "#6a4f8f"]]} />
      <GlowFilter id={`${u}glow`} blur={10} />
    </defs>
    <rect width={600} height={H} fill={`url(#${u}l)`} />
    <rect x={600} width={600} height={H} fill={`url(#${u}r)`} />
    <Window x={70} y={90} w={200} h={200} sky="#0d1330" frame="#151d45">
      <Stars count={10} seed={2} height={60} />
    </Window>
    <Window x={930} y={90} w={200} h={200} sky="#0d1330" frame="#3a2a50">
      <Moon x={1040} y={170} r={24} />
    </Window>
    <Character who="arjun" age="school" outfit="home" expression="laugh" pose="phone" x={330} y={860} scale={1.6} />
    <Character who="bhavishya" age="school" outfit="home" expression="shy" pose="phone" x={870} y={860} scale={1.6} />
    <rect x={0} y={640} width={W} height={160} fill="#151233" opacity={0.6} />
    <line x1={600} y1={0} x2={600} y2={H} stroke="#e8c98f" strokeWidth={2} opacity={0.6} />
    <path d="M600,330 c-20,-26 -60,-10 -40,22 l40,36 l40,-36 c20,-32 -20,-48 -40,-22 z" fill="#c98a9b" filter={`url(#${u}glow)`} />
  </>
);

const CorridorCheeks: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}wall`} stops={[["0", "#f3e2c4"], ["1", "#e6cfa8"]]} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}wall)`} />
    {/* corridor perspective */}
    <path d="M0,0 L460,250 L740,250 L1200,0 Z" fill="#f8ecd6" />
    <path d="M0,800 L460,520 L740,520 L1200,800 Z" fill="#c9a27a" />
    <rect x={460} y={250} width={280} height={270} fill="#bfe0f2" />
    <Cloud x={600} y={330} s={0.5} opacity={0.9} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={60 + i * 100} y={50 + i * 50} width={30 - i * 4} height={700 - i * 110} fill="#c98a6b" opacity={0.8} />
        <rect x={1110 - i * 100} y={50 + i * 50} width={30 - i * 4} height={700 - i * 110} fill="#c98a6b" opacity={0.8} />
      </g>
    ))}
    <LightRays x={600} y={260} opacity={0.14} />
    <Character who="bhavishya" age="school" expression="laugh" pose="reach" look="right" x={520} y={760} scale={1.6} />
    <Character who="arjun" age="school" expression="shy" look="left" x={660} y={760} scale={1.6} />
    <text x={720} y={300} fontSize={34} fill="#c98a9b" style={hand}>
      *pinch*
    </text>
  </>
);

const StudyApart: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}l`} stops={[["0", "#f3e6cf"], ["1", "#e6d3b3"]]} />
      <SkyGradient id={`${u}r`} stops={[["0", "#efe3f3"], ["1", "#ded0ea"]]} />
    </defs>
    <rect width={600} height={H} fill={`url(#${u}l)`} />
    <rect x={600} width={600} height={H} fill={`url(#${u}r)`} />
    {[
      { x: 300, who: "arjun" as const },
      { x: 900, who: "bhavishya" as const },
    ].map(({ x, who }) => (
      <g key={who}>
        <Window x={x - 110} y={70} w={220} h={180} sky="#cfe4f5" frame="#8a6248" />
        <Character who={who} age="school" outfit="home" expression="thoughtful" pose="rest" look="down" x={x} y={735} scale={1.6} />
        <Desk x={x - 200} y={560} w={400} />
        <rect x={x - 120} y={530} width={110} height={30} fill="#fbf3e4" transform={`rotate(-4 ${x - 60} 545)`} />
        <rect x={x + 10} y={526} width={30} height={34} fill="#c98a9b" />
        <rect x={x + 44} y={520} width={24} height={40} fill="#8f7bd6" />
        <path d={`M${x + 120},560 L${x + 120},470 L${x + 160},450`} stroke="#3a3560" strokeWidth={6} fill="none" />
        <path d={`M${x + 140},440 L${x + 190},440 L${x + 175},470 L${x + 150},470 Z`} fill="#e8c98f" />
      </g>
    ))}
    <line x1={600} y1={0} x2={600} y2={H} stroke="#c9a27a" strokeWidth={3} />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${560 + (i % 2) * 20},${300 + i * 70})`}>
        <rect x={-30} y={-18} width={60 + (i % 2) * 20} height={34} rx={14} fill={i % 2 ? "#d9cff5" : "#fbf3e4"} stroke="#c9a27a" />
        <circle cx={-10} cy={-1} r={3} fill="#8f7bd6" />
        <circle cx={0} cy={-1} r={3} fill="#8f7bd6" />
        <circle cx={10} cy={-1} r={3} fill="#8f7bd6" />
      </g>
    ))}
  </>
);

const Farewell: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}bg`} stops={[["0", "#3a3466"], ["1", "#5b4a8a"]]} />
      <GlowFilter id={`${u}glow`} blur={12} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}bg)`} />
    <StringLights x1={0} x2={1200} y={60} sag={40} count={18} />
    <rect x={360} y={120} width={480} height={80} rx={10} fill="#fbf3e4" />
    <text x={600} y={175} textAnchor="middle" fontSize={46} fill="#7a2335" style={hand}>
      Farewell
    </text>
    {[
      [140, 260, "#c98a9b"],
      [200, 220, "#e8c98f"],
      [1000, 240, "#b9a7e8"],
      [1070, 280, "#f6d3dc"],
    ].map(([x, y, c], i) => (
      <ellipse key={i} cx={x as number} cy={y as number} rx={30} ry={38} fill={c as string} opacity={0.9} />
    ))}
    {/* friends in the background */}
    {[160, 290, 910, 1040].map((x, i) => (
      <Character key={x} who={i % 2 ? "bhavishya" : "arjun"} age="school" silhouette="#000" pose={i % 2 ? "cheer" : "stand"} x={x} y={640} scale={0.95} />
    ))}
    <Character who="bhavishya" age="school" expression="shy" pose="wrestle" look="right" x={520} y={720} scale={1.6} />
    <Character who="arjun" age="school" expression="happy" pose="wrestle" look="right" x={680} y={720} scale={1.6} flip />
    {/* table */}
    <rect x={380} y={556} width={440} height={18} rx={6} fill="#a37a5b" />
    <rect x={400} y={574} width={400} height={226} fill="#8a6248" />
    <circle cx={600} cy={490} r={22} fill="#ffe9b0" opacity={0.6} filter={`url(#${u}glow)`} />
    {/* the spinning bottle */}
    <g transform="translate(720,548) rotate(-70)">
      <rect x={-8} y={-30} width={16} height={40} rx={6} fill="#5f8f6f" opacity={0.85} />
      <rect x={-4} y={-44} width={8} height={16} rx={3} fill="#5f8f6f" opacity={0.85} />
    </g>
    <path d="M690,530 a30,12 0 1,0 60,0" stroke="#fbf3e4" strokeWidth={2} fill="none" strokeDasharray="4 6" />
  </>
);

/* ─────────────────────────── DISTANCE ─────────────────────────── */

const TwoCities: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}sky`} stops={[["0", "#f5c99f"], ["0.6", "#f6d3dc"], ["1", "#d9cff5"]]} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}sky)`} />
    <circle cx={600} cy={300} r={90} fill="#ffe2a3" opacity={0.7} />
    {/* Chennai-inspired: coast */}
    <path d="M0,520 L360,520 L360,800 L0,800 Z" fill="#7fb2d6" />
    <path d="M0,540 q40,-10 80,0 t80,0 t80,0 t80,0 t80,0" stroke="#e6f2fb" strokeWidth={3} fill="none" opacity={0.7} />
    <g fill="#5b4a8a">
      {[60, 110, 170, 220, 280, 330].map((x, i) => (
        <rect key={x} x={x} y={400 - (i % 3) * 50} width={44} height={140 + (i % 3) * 50} />
      ))}
    </g>
    <rect x={20} y={340} width={22} height={180} fill="#fbf3e4" />
    <path d="M14,340 L48,340 L31,310 Z" fill="#c98a9b" />
    {/* Coimbatore-inspired: hills */}
    <path d="M800,540 C880,380 960,420 1010,470 C1060,380 1140,360 1200,440 L1200,800 L800,800 Z" fill="#6ea07c" />
    <path d="M760,600 C860,500 980,520 1200,520 L1200,800 L760,800 Z" fill="#5f8f6f" />
    <g fill="#8f7bd6">
      {[860, 920, 980, 1040].map((x, i) => (
        <rect key={x} x={x} y={560 - (i % 2) * 30} width={40} height={120} />
      ))}
    </g>
    <path d="M360,620 L800,600 L800,800 L360,800 Z" fill="#ead8b8" />
    {/* the road */}
    <path d="M360,700 C520,640 640,760 820,660" stroke="#4a4380" strokeWidth={40} fill="none" strokeLinecap="round" />
    <path d="M360,700 C520,640 640,760 820,660" stroke="#fbf3e4" strokeWidth={3} strokeDasharray="14 14" fill="none" />
    <g transform="translate(560,690)">
      <rect x={-50} y={-30} width={100} height={36} rx={10} fill="#c98a9b" />
      <rect x={-40} y={-24} width={22} height={14} rx={3} fill="#e6f2fb" />
      <rect x={-12} y={-24} width={22} height={14} rx={3} fill="#e6f2fb" />
      <rect x={16} y={-24} width={22} height={14} rx={3} fill="#e6f2fb" />
      <circle cx={-28} cy={8} r={8} fill="#2a2550" />
      <circle cx={28} cy={8} r={8} fill="#2a2550" />
    </g>
    <Character who="arjun" age="college" pose="phone" expression="happy" x={430} y={720} scale={0.8} />
    <Character who="bhavishya" age="college" pose="phone" expression="happy" x={770} y={700} scale={0.8} />
    <text x={180} y={300} textAnchor="middle" fontSize={40} fill="#3a3466" style={hand}>
      Chennai
    </text>
    <text x={1010} y={330} textAnchor="middle" fontSize={40} fill="#3a3466" style={hand}>
      Coimbatore
    </text>
  </>
);

const CovidCall: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}l`} stops={[["0", "#1f2a5c"], ["1", "#2a3570"]]} />
      <SkyGradient id={`${u}r`} stops={[["0", "#3d2f5e"], ["1", "#5a4580"]]} />
      <radialGradient id={`${u}warm`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffd98a" stopOpacity="0.35" />
        <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width={600} height={H} fill={`url(#${u}l)`} />
    <rect x={600} width={600} height={H} fill={`url(#${u}r)`} />
    <Window x={60} y={80} w={220} h={240} sky="#151d45" frame="#0d1330">
      <Rain x={60} y={80} w={220} h={240} />
    </Window>
    <circle cx={300} cy={480} r={260} fill={`url(#${u}warm)`} />
    <circle cx={900} cy={480} r={260} fill={`url(#${u}warm)`} />
    <Character who="arjun" age="college" outfit="home" expression="laugh" pose="rest" x={330} y={860} scale={1.6} />
    <Character who="bhavishya" age="college" outfit="home" expression="happy" pose="rest" x={870} y={860} scale={1.6} />
    <Desk x={140} y={620} w={360} color="#5a4a6e" />
    <Desk x={700} y={620} w={360} color="#5a4a6e" />
    <Laptop x={330} y={620} s={1.3} />
    <Laptop x={870} y={620} s={1.3} />
    {/* tiny faces on each other's screens */}
    <g transform="translate(330,586) scale(0.16)">
      <Character who="bhavishya" age="college" outfit="home" expression="happy" x={0} y={260} />
    </g>
    <g transform="translate(870,586) scale(0.16)">
      <Character who="arjun" age="college" outfit="home" expression="happy" x={0} y={260} />
    </g>
    {/* the clock */}
    <rect x={530} y={70} width={140} height={60} rx={10} fill="#0d1330" stroke="#e8c98f" strokeWidth={2} />
    <text x={600} y={112} textAnchor="middle" fontSize={32} fill="#e8c98f" fontFamily="monospace">
      02:47
    </text>
    <line x1={600} y1={140} x2={600} y2={H} stroke="#e8c98f" strokeWidth={1.5} opacity={0.4} />
  </>
);

const SecretVisit: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}sky`} stops={[["0", "#9cc4e6"], ["0.7", "#f5d5b8"], ["1", "#f6d3dc"]]} />
    </defs>
    <rect width={W} height={H} fill="#3a3466" />
    {/* train window */}
    <rect x={120} y={110} width={760} height={460} rx={60} fill={`url(#${u}sky)`} />
    <g>
      <Hills colors={["#a6c79a", "#8ab478"]} y={440} />
    </g>
    <g fill="#8f7bd6" opacity={0.85}>
      {[520, 560, 610, 650, 700, 740].map((x, i) => (
        <rect key={x} x={x} y={360 - (i % 3) * 40} width={34} height={160} />
      ))}
    </g>
    {/* the platform where they meet */}
    <rect x={180} y={480} width={360} height={14} fill="#d8c29a" />
    <Character who="arjun" age="college" outfit="casual" expression="happy" look="right" x={330} y={482} scale={0.48} />
    <Character who="bhavishya" age="college" outfit="casual" expression="happy" look="left" x={385} y={482} scale={0.48} />
    <path d="M357,330 c-5,-7 -15,-3 -10,5 l10,9 l10,-9 c5,-8 -5,-12 -10,-5 z" fill="#c98a9b" />
    {/* frame overlay to clip the outside */}
    <path d={`M0,0 H${W} V${H} H0 Z M180,110 h640 a60,60 0 0 1 60,60 v340 a60,60 0 0 1 -60,60 h-640 a60,60 0 0 1 -60,-60 v-340 a60,60 0 0 1 60,-60 z`} fill="#3a3466" fillRule="evenodd" />
    <rect x={120} y={110} width={760} height={460} rx={60} fill="none" stroke="#2a2550" strokeWidth={14} />
    {/* seat + bag */}
    <rect x={0} y={600} width={W} height={200} fill="#5a4a6e" />
    <rect x={900} y={300} width={300} height={320} rx={30} fill="#6a5aa8" />
    <g transform="translate(1030,560)">
      <rect x={-90} y={-90} width={180} height={120} rx={20} fill="#c98a6b" />
      <rect x={-40} y={-112} width={80} height={30} rx={14} fill="none" stroke="#8a6248" strokeWidth={10} />
      <rect x={-90} y={-40} width={180} height={10} fill="#8a6248" />
      <circle cx={50} cy={-10} r={10} fill="#e8c98f" />
    </g>
    <text x={500} y={680} textAnchor="middle" fontSize={34} fill="#d9cff5" style={hand}>
      almost there…
    </text>
  </>
);

const Australia: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}sky`} stops={[["0", "#5b8ec9"], ["0.6", "#b9d3ee"], ["1", "#f6e3c8"]]} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}sky)`} />
    <Cloud x={220} y={170} opacity={0.9} />
    <Cloud x={760} y={120} s={0.7} opacity={0.85} />
    <path d="M60,420 C300,200 700,160 1020,150" stroke="#fbf3e4" strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round" fill="none" />
    <g transform="translate(1040,145) rotate(-8) scale(1.4)">
      <path d="M-40,0 L30,-4 Q44,0 30,4 Z" fill="#fbf3e4" />
      <path d="M-4,-2 L-20,-26 L-10,-26 L10,-2 Z M-4,2 L-20,26 L-10,26 L10,2 Z" fill="#e1e6f2" />
      <path d="M-36,-1 L-44,-14 L-38,-14 L-28,-1 Z" fill="#e1e6f2" />
    </g>
    {/* a fictional university, inspired by sandstone campuses */}
    <rect x={600} y={330} width={560} height={300} fill="#e6c79a" />
    <path d="M580,330 L880,230 L1180,330 Z" fill="#c9a27a" />
    <rect x={850} y={190} width={60} height={140} fill="#e6c79a" />
    <path d="M840,190 L880,140 L920,190 Z" fill="#c9a27a" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M${630 + i * 105},630 L${630 + i * 105},450 a36,36 0 0 1 72,0 L${702 + i * 105},630 Z`} fill="#8a6248" opacity={0.75} />
    ))}
    <rect x={0} y={620} width={W} height={180} fill="#9cc48a" />
    <Tree x={140} y={640} s={1.4} color="#5f8f6f" />
    <Character who="bhavishya" age="adult" outfit="coat" expression="happy" look="center" x={480} y={770} scale={1.55} />
    <g transform="translate(560,640) rotate(4)">
      <rect x={-6} y={-30} width={46} height={58} rx={6} fill="#5b4a8a" />
      <text x={17} y={6} textAnchor="middle" fontSize={11} fill="#fbf3e4" fontWeight={700}>
        DATA
      </text>
    </g>
  </>
);

const SameMoon: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}l`} stops={[["0", "#0b1030"], ["1", "#2c2f6a"]]} />
      <SkyGradient id={`${u}r`} stops={[["0", "#151d45"], ["1", "#4a3a78"]]} />
      <clipPath id={`${u}cl`}>
        <path d="M0,0 L640,0 L560,800 L0,800 Z" />
      </clipPath>
      <clipPath id={`${u}cr`}>
        <path d="M640,0 L1200,0 L1200,800 L560,800 Z" />
      </clipPath>
    </defs>
    <g clipPath={`url(#${u}cl)`}>
      <rect width={W} height={H} fill={`url(#${u}l)`} />
      <Stars count={80} seed={14} height={500} />
      <g fill="#1a1840">
        {[0, 80, 150, 230, 300, 380, 450, 520].map((x, i) => (
          <rect key={x} x={x} y={520 - (i % 3) * 40} width={70} height={300} />
        ))}
      </g>
      <rect x={0} y={640} width={W} height={160} fill="#24224d" />
      <Character who="arjun" age="adult" outfit="shirt" expression="emotional" look="up" x={300} y={790} scale={1.25} />
      <text x={110} y={110} fontSize={34} fill="#d9cff5" style={hand}>
        India
      </text>
    </g>
    <g clipPath={`url(#${u}cr)`}>
      <rect width={W} height={H} fill={`url(#${u}r)`} />
      <Stars count={80} seed={15} height={500} />
      <g fill="#2a2458">
        {[620, 700, 760, 840, 910, 990, 1060, 1130].map((x, i) => (
          <rect key={x} x={x} y={480 - (i % 4) * 40} width={66} height={340} />
        ))}
      </g>
      <rect x={0} y={640} width={W} height={160} fill="#332b62" />
      <Character who="bhavishya" age="adult" outfit="coat" expression="emotional" look="up" x={900} y={790} scale={1.25} />
      <text x={1090} y={110} textAnchor="end" fontSize={34} fill="#d9cff5" style={hand}>
        Melbourne
      </text>
    </g>
    <line x1={640} y1={0} x2={560} y2={800} stroke="#e8c98f" strokeWidth={2} opacity={0.7} />
    <FullMoon x={600} y={190} r={58} />
  </>
);

const Families: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}sky`} stops={[["0", "#2a2560"], ["0.45", "#8f7bd6"], ["0.75", "#e3a6b8"], ["1", "#ffd9a8"]]} />
      <radialGradient id={`${u}sun`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff1c9" stopOpacity="1" />
        <stop offset="0.3" stopColor="#ffd98a" stopOpacity="0.6" />
        <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${u}sky)`} />
    <Stars count={40} seed={19} height={260} />
    <circle cx={600} cy={560} r={260} fill={`url(#${u}sun)`} />
    <circle cx={600} cy={570} r={70} fill="#fff1c9" />
    <Hills colors={["#6a4f8f", "#4a3a78", "#2f2858"]} y={560} />
    {[
      { x: 180, roof: "#7a2335" },
      { x: 1020, roof: "#24305e" },
    ].map((h) => (
      <g key={h.x}>
        <rect x={h.x - 90} y={520} width={180} height={140} fill="#e6d3b3" />
        <path d={`M${h.x - 110},525 L${h.x},440 L${h.x + 110},525 Z`} fill={h.roof} />
        <rect x={h.x - 60} y={560} width={40} height={40} fill="#ffd98a" />
        <rect x={h.x + 20} y={560} width={40} height={40} fill="#ffd98a" />
        <rect x={h.x - 18} y={610} width={36} height={50} fill="#8a6248" />
      </g>
    ))}
    {/* the path joining both sides */}
    <path d="M270,680 C420,640 480,720 600,690 C720,660 780,720 930,680" stroke="#e8c98f" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.85} />
    <Character who="arjun" age="adult" outfit="maroon-polo" facing="back" x={570} y={700} scale={0.62} />
    <Character who="bhavishya" age="adult" outfit="casual" facing="back" x={630} y={700} scale={0.6} />
  </>
);

const FutureDream: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}sky`} stops={[["0", "#5b4a8a"], ["0.5", "#e3a6b8"], ["1", "#ffe2b8"]]} />
      <radialGradient id={`${u}sun`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff6d8" stopOpacity="1" />
        <stop offset="1" stopColor="#fff6d8" stopOpacity="0" />
      </radialGradient>
      <SoftBlur id={`${u}blur`} blur={3} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}sky)`} />
    <circle cx={600} cy={500} r={300} fill={`url(#${u}sun)`} />
    <Hills colors={["#c98a9b", "#a87090", "#7d5a86"]} y={540} />
    {/* winding path to the horizon */}
    <path d="M520,800 C560,700 640,660 600,560 C590,540 610,520 605,505 L615,505 C625,525 610,545 620,565 C670,670 620,720 700,800 Z" fill="#f6dfc4" opacity={0.85} />
    {/* little home on the hill — a dream */}
    <g opacity={0.9} filter={`url(#${u}blur)`}>
      <rect x={880} y={470} width={120} height={80} fill="#fbf3e4" />
      <path d="M866,474 L940,420 L1014,474 Z" fill="#c98a6b" />
      <rect x={900} y={490} width={28} height={26} fill="#ffd98a" />
      <rect x={952} y={490} width={28} height={26} fill="#ffd98a" />
    </g>
    {/* dream bubbles: plane, pin, calendar */}
    {[
      { x: 220, y: 230, label: "✈" },
      { x: 360, y: 150, label: "★" },
      { x: 860, y: 190, label: "⌂" },
      { x: 1000, y: 280, label: "♡" },
    ].map((b) => (
      <g key={b.x} className="svg-floaty">
        <circle cx={b.x} cy={b.y} r={44} fill="#fffaf0" opacity={0.35} stroke="#fffaf0" strokeDasharray="4 6" />
        <text x={b.x} y={b.y + 12} textAnchor="middle" fontSize={34} fill="#5b4a8a">
          {b.label}
        </text>
      </g>
    ))}
    <Character who="arjun" age="adult" outfit="shirt" facing="back" x={575} y={760} scale={0.95} />
    <Character who="bhavishya" age="adult" outfit="white" facing="back" x={640} y={760} scale={0.92} />
    {/* two cups on the ledge, waiting */}
    <rect x={0} y={760} width={W} height={40} fill="#5a4a6e" opacity={0.8} />
    <g transform="translate(140,760)">
      <rect x={-24} y={-40} width={36} height={40} rx={6} fill="#fbf3e4" />
      <rect x={20} y={-40} width={36} height={40} rx={6} fill="#d9cff5" />
    </g>
  </>
);

const Finale: SceneFn = ({ u }) => (
  <>
    <defs>
      <SkyGradient id={`${u}sky`} stops={[["0", "#050817"], ["0.55", "#121a42"], ["0.85", "#3a2f6e"], ["1", "#6a4f8f"]]} />
      <linearGradient id={`${u}path`} x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#e8c98f" stopOpacity="0.7" />
        <stop offset="1" stopColor="#e8c98f" stopOpacity="0" />
      </linearGradient>
      <SoftBlur id={`${u}blur`} blur={30} />
    </defs>
    <rect width={W} height={H} fill={`url(#${u}sky)`} />
    <ellipse cx={600} cy={300} rx={500} ry={90} fill="#8f7bd6" opacity={0.18} filter={`url(#${u}blur)`} transform="rotate(-12 600 300)" />
    <Stars count={320} seed={99} height={640} maxR={1.5} />
    <Moon x={950} y={120} r={36} />
    <path d="M0,640 C300,610 900,620 1200,600 L1200,800 L0,800 Z" fill="#0f0d28" />
    <path d="M520,800 L590,600 L610,600 L680,800 Z" fill={`url(#${u}path)`} />
    <Character who="arjun" age="adult" outfit="shirt" facing="back" x={555} y={790} scale={1.15} />
    <Character who="bhavishya" age="adult" outfit="birthday" facing="back" x={640} y={790} scale={1.1} />
    <Fireflies seed={31} count={24} area={[0, 520, 1200, 260]} />
  </>
);

/* ─────────────────────────── registry ─────────────────────────── */

export const sceneRegistry = {
  "birthday-hero": { label: "Bhavishya in a glowing night garden with her birthday cake, Arjun holding a gift beside her", C: BirthdayHero },
  "day-morning": { label: "Bhavishya stretching happily in warm morning sunlight by her window", C: DayMorning },
  "day-breakfast": { label: "Bhavishya at a cosy birthday breakfast with pancakes and tea", C: DayBreakfast },
  "day-flowers": { label: "A bouquet of flowers and a handwritten birthday card for Bhavishya", C: DayFlowers },
  "day-cake": { label: "A glowing birthday cake with balloons and confetti", C: DayCake },
  "day-evening": { label: "Bhavishya on a balcony under a lavender evening sky", C: DayEvening },
  "day-night": { label: "Bhavishya looking up at a heart-shaped constellation on her birthday night", C: DayNight },
  "school-campus": { label: "A school campus with Section A and Section C buildings, two students on either side", C: SchoolCampus },
  classroom: { label: "Bhavishya on the first bench, Arjun sitting on the classroom floor looking at her", C: Classroom },
  "pt-ground": { label: "Arjun celebrating a goal during PT while Bhavishya watches and smiles", C: PtGround },
  "republic-stage": { label: "Republic Day: young Arjun on a decorated stage receiving the House Captain award", C: RepublicStage },
  "crowd-search": { label: "Arjun on stage searching the applauding crowd", C: CrowdSearch },
  "crowd-smile": { label: "Bhavishya in the crowd, shyly hiding her smile", C: CrowdSmile },
  "evening-phone": { label: "That evening, Arjun in his room as his phone lights up", C: EveningPhone },
  "phone-message": { label: "A phone screen showing Bhavishya's message: I think we are in love.", C: PhoneMessage },
  "two-rooms": { label: "Arjun and Bhavishya smiling at their phones in separate rooms", C: TwoRooms },
  "corridor-cheeks": { label: "Bhavishya playfully pinching Arjun's cheek in the school corridor", C: CorridorCheeks },
  "study-apart": { label: "Both studying at their own desks and chatting after school", C: StudyApart },
  farewell: { label: "At the farewell, Arjun and Bhavishya arm-wrestling across a table while friends cheer", C: Farewell },
  "two-cities": { label: "A road between a Chennai-inspired coast and Coimbatore-inspired hills", C: TwoCities },
  "covid-call": { label: "A late-night video call between two rooms, rain on one window", C: CovidCall },
  "secret-visit": { label: "A train window with a travel bag, and two figures meeting on a distant platform", C: SecretVisit },
  australia: { label: "Bhavishya at a sandstone university in Australia with a plane crossing the sky", C: Australia },
  "same-moon": { label: "Arjun in India and Bhavishya in Melbourne looking up at the same moon", C: SameMoon },
  families: { label: "Two family homes joined by a path under a slow sunrise", C: Families },
  "future-dream": { label: "Two figures walking towards a sunrise, a little dream home on the hill", C: FutureDream },
  finale: { label: "Bhavishya and Arjun standing together under a sky full of stars", C: Finale },
} satisfies Record<string, { label: string; C: SceneFn }>;

export type SceneKey = keyof typeof sceneRegistry;
