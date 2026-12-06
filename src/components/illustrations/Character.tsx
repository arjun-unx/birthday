/**
 * One character component for every scene, so Arjun and Bhavishya keep the
 * same face, hair, skin tone and proportions at every age.
 *
 * Coordinate system: origin (0,0) is between the feet; an adult is ~300 units tall.
 * Place with <Character x y scale /> inside any SVG.
 */
import type { ReactNode } from "react";

export type Person = "bhavishya" | "arjun";
export type Age = "school" | "college" | "adult";
export type Expression = "neutral" | "happy" | "shy" | "laugh" | "thoughtful" | "emotional" | "closed";
export type Pose = "stand" | "hold" | "wave" | "cheer" | "phone" | "hide" | "reach" | "wrestle" | "rest";
export type Facing = "front" | "back";
export type Look = "center" | "left" | "right" | "down" | "up";

export type BhavishyaOutfit = "school" | "college" | "casual" | "white" | "birthday" | "coat" | "home";
export type ArjunOutfit = "school" | "college" | "casual" | "black-polo" | "maroon-polo" | "shirt" | "home";

export interface CharacterProps {
  who: Person;
  age?: Age;
  outfit?: BhavishyaOutfit | ArjunOutfit;
  expression?: Expression;
  pose?: Pose;
  facing?: Facing;
  look?: Look;
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  /** Render as a flat silhouette in this colour (for distant figures). */
  silhouette?: string;
  /** Optional thing held in the hands (drawn by the scene, positioned at the hands). */
  holding?: ReactNode;
  /** Sitting cross-legged on the floor. */
  seated?: "floor";
}

const SKIN = {
  // Both warm medium-brown; Arjun a touch lighter, per the character bible.
  bhavishya: { base: "#bf825c", shade: "#a26948", blush: "#e08a8a" },
  arjun: { base: "#c98f69", shade: "#ab7351", blush: "#d98272" },
};
const HAIR = { base: "#1b1626", shine: "#3b3354", line: "#0e0b16" };
const EYE = { iris: "#4a2b1c", pupil: "#1d100a", lash: "#1a1220" };

interface OutfitSpec {
  top: string;
  topShade: string;
  bottom: string;
  sleeve: "none" | "short" | "long";
  dress?: { color: string; length: number }; // length: y the skirt reaches (negative)
  collar?: string;
  buttons?: string;
  shoes: string;
  pinafore?: string;
}

const OUTFITS: Record<string, OutfitSpec> = {
  "bhavishya:school": { top: "#f4f1ea", topShade: "#dcd6cb", bottom: "#24305e", sleeve: "short", dress: { color: "#24305e", length: -62 }, pinafore: "#24305e", collar: "#f4f1ea", shoes: "#1c1c26" },
  "bhavishya:college": { top: "#b9a7e8", topShade: "#9d8ad1", bottom: "#f3e4c8", sleeve: "long", dress: { color: "#b9a7e8", length: -70 }, shoes: "#7d5a4a" },
  "bhavishya:casual": { top: "#c98a9b", topShade: "#ad6f80", bottom: "#3b4a7a", sleeve: "short", shoes: "#f4f1ea" },
  "bhavishya:white": { top: "#fbf8f2", topShade: "#e3dccf", bottom: "#e9dcc4", sleeve: "none", buttons: "#a8784a", shoes: "#c9a27a" },
  "bhavishya:birthday": { top: "#e6dcfa", topShade: "#c6b6ee", bottom: "#e6dcfa", sleeve: "short", dress: { color: "#e6dcfa", length: -40 }, shoes: "#e8c98f" },
  "bhavishya:coat": { top: "#c9a27a", topShade: "#a8835d", bottom: "#2f3b66", sleeve: "long", buttons: "#5a3f2a", shoes: "#3a2a22" },
  "bhavishya:home": { top: "#f6d3dc", topShade: "#e0b5c1", bottom: "#8f7bd6", sleeve: "long", shoes: "#f6d3dc" },
  "arjun:school": { top: "#f4f1ea", topShade: "#d9d3c7", bottom: "#24305e", sleeve: "short", collar: "#f4f1ea", buttons: "#cfc8bb", shoes: "#1c1c26" },
  "arjun:college": { top: "#4a6fa5", topShade: "#3a5786", bottom: "#2a3352", sleeve: "long", collar: "#4a6fa5", buttons: "#dfe6f2", shoes: "#5b4636" },
  "arjun:casual": { top: "#2b3a6b", topShade: "#1f2b52", bottom: "#cdb894", sleeve: "short", shoes: "#f4f1ea" },
  "arjun:black-polo": { top: "#1f1f27", topShade: "#121218", bottom: "#4a4d5c", sleeve: "short", collar: "#1f1f27", buttons: "#3a3a46", shoes: "#2a2a30" },
  "arjun:maroon-polo": { top: "#7a2335", topShade: "#5c1928", bottom: "#2f3445", sleeve: "short", collar: "#7a2335", buttons: "#a0485a", shoes: "#2a2a30" },
  "arjun:shirt": { top: "#a9c3e3", topShade: "#87a6cc", bottom: "#353a4d", sleeve: "long", collar: "#a9c3e3", buttons: "#f2f5fa", shoes: "#3a2a22" },
  "arjun:home": { top: "#6d7fb0", topShade: "#56679a", bottom: "#3a3f55", sleeve: "long", shoes: "#3a3f55" },
};

const DEFAULT_OUTFIT: Record<Person, Record<Age, string>> = {
  bhavishya: { school: "school", college: "college", adult: "white" },
  arjun: { school: "school", college: "college", adult: "shirt" },
};

const AGE_SCALE: Record<Age, { body: number; head: number }> = {
  school: { body: 0.8, head: 0.97 },
  college: { body: 0.95, head: 1 },
  adult: { body: 1, head: 1 },
};

/* ───────────────────────── arms ───────────────────────── */

type Pt = [number, number];
interface ArmSet {
  l: [Pt, Pt, Pt]; // shoulder, elbow, hand (screen-left arm)
  r: [Pt, Pt, Pt];
}

function arms(pose: Pose): ArmSet {
  const sl: Pt = [-36, -200];
  const sr: Pt = [36, -200];
  switch (pose) {
    case "hold":
      return { l: [sl, [-44, -156], [-12, -136]], r: [sr, [44, -156], [12, -136]] };
    case "wave":
      return { l: [sl, [-46, -155], [-48, -112]], r: [sr, [60, -214], [66, -262]] };
    case "cheer":
      return { l: [sl, [-58, -226], [-64, -274]], r: [sr, [58, -226], [64, -274]] };
    case "phone":
      return { l: [sl, [-46, -155], [-48, -112]], r: [sr, [44, -158], [14, -182]] };
    case "hide":
      return { l: [sl, [-46, -168], [-12, -226]], r: [sr, [46, -168], [12, -226]] };
    case "reach":
      return { l: [sl, [-46, -155], [-48, -112]], r: [sr, [60, -206], [84, -238]] };
    case "wrestle":
      return { l: [sl, [-46, -155], [-40, -118]], r: [sr, [52, -130], [62, -180]] };
    case "rest":
      return { l: [sl, [-44, -150], [-14, -128]], r: [sr, [44, -150], [14, -128]] };
    default:
      return { l: [sl, [-45, -156], [-47, -112]], r: [sr, [45, -156], [47, -112]] };
  }
}

function armPath(a: [Pt, Pt, Pt]) {
  return `M${a[0][0]},${a[0][1]} L${a[1][0]},${a[1][1]} L${a[2][0]},${a[2][1]}`;
}
function upperPath(a: [Pt, Pt, Pt]) {
  return `M${a[0][0]},${a[0][1]} L${a[1][0]},${a[1][1]}`;
}

/* ───────────────────────── face ───────────────────────── */

function Eye({ cx, expression, look, who }: { cx: number; expression: Expression; look: Look; who: Person }) {
  const cy = -251;
  const side = cx < 0 ? -1 : 1;
  const dx = look === "left" ? -2.2 : look === "right" ? 2.2 : 0;
  const dy = look === "down" || expression === "shy" ? 2 : look === "up" ? -2 : 0;

  if (expression === "laugh" || expression === "closed") {
    // happy closed eyes ^ ^
    return (
      <path
        d={`M${cx - 8},${cy + 2} Q${cx},${cy - 7} ${cx + 8},${cy + 2}`}
        stroke={EYE.lash}
        strokeWidth={2.6}
        fill="none"
        strokeLinecap="round"
      />
    );
  }

  const lidDrop = expression === "thoughtful" ? 3 : expression === "shy" ? 2 : 0;
  const lashW = who === "bhavishya" ? 3.2 : 2.4;
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={7.6} ry={8.8} fill="#fbf7f2" />
      <ellipse cx={cx + dx} cy={cy + 1 + dy} rx={5.6} ry={7.2} fill={EYE.iris} />
      <ellipse cx={cx + dx} cy={cy + 2 + dy} rx={3.2} ry={4.2} fill={EYE.pupil} />
      <ellipse cx={cx + dx} cy={cy + 5 + dy} rx={3.6} ry={1.6} fill="#8a5a3a" opacity={0.7} />
      <circle cx={cx + dx - 2} cy={cy - 2 + dy} r={1.9} fill="#fff" />
      <circle cx={cx + dx + 2.2} cy={cy + 3 + dy} r={0.9} fill="#fff" opacity={0.85} />
      {expression === "emotional" && (
        <ellipse cx={cx + dx} cy={cy + 6} rx={4.5} ry={1.4} fill="#cfe6ff" opacity={0.8} />
      )}
      {/* upper lid / lash line */}
      <path
        d={`M${cx - 9},${cy - 4 + lidDrop} Q${cx},${cy - 12 + lidDrop} ${cx + 9},${cy - 5 + lidDrop}`}
        stroke={EYE.lash}
        strokeWidth={lashW}
        fill="none"
        strokeLinecap="round"
      />
      {who === "bhavishya" && (
        <path
          d={`M${cx + side * 8.5},${cy - 5 + lidDrop} l${side * 3},-2.2`}
          stroke={EYE.lash}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      )}
      {lidDrop > 0 && (
        <path
          d={`M${cx - 8.5},${cy - 4} Q${cx},${cy - 12} ${cx + 8.5},${cy - 5} L${cx + 8.5},${cy - 5 + lidDrop} Q${cx},${cy - 12 + lidDrop} ${cx - 8.5},${cy - 4 + lidDrop} Z`}
          fill={SKIN[who].base}
        />
      )}
    </g>
  );
}

function Face({ who, expression, look, age }: { who: Person; expression: Expression; look: Look; age: Age }) {
  const skin = SKIN[who];
  const browY = expression === "emotional" || expression === "shy" ? -265 : -267;
  const browTilt = expression === "emotional" ? 2 : expression === "thoughtful" ? -1 : 0;
  const browW = who === "arjun" ? 3.6 : 2.1;
  const blush = expression === "shy" || expression === "laugh" || expression === "happy";

  let mouth: ReactNode;
  switch (expression) {
    case "laugh":
      mouth = (
        <g>
          <path d="M-8,-229 Q0,-229 8,-229 Q6,-219 0,-218 Q-6,-219 -8,-229 Z" fill="#7a2f35" />
          <path d="M-5,-222 Q0,-219 5,-222 Q3,-219.5 0,-219 Q-3,-219.5 -5,-222 Z" fill="#e58f95" />
        </g>
      );
      break;
    case "happy":
      mouth = <path d="M-8,-229 Q0,-221 8,-229" stroke="#6b2d2d" strokeWidth={2.2} fill="none" strokeLinecap="round" />;
      break;
    case "shy":
      mouth = <path d="M-4,-227.5 Q0,-224 4,-227.5" stroke="#6b2d2d" strokeWidth={2} fill="none" strokeLinecap="round" />;
      break;
    case "thoughtful":
      mouth = <path d="M-4,-226 L4,-227" stroke="#6b2d2d" strokeWidth={2} strokeLinecap="round" />;
      break;
    case "emotional":
      mouth = <path d="M-5,-226 Q0,-223 5,-226" stroke="#6b2d2d" strokeWidth={2} fill="none" strokeLinecap="round" />;
      break;
    case "closed":
      mouth = <path d="M-6,-228 Q0,-222 6,-228" stroke="#6b2d2d" strokeWidth={2.2} fill="none" strokeLinecap="round" />;
      break;
    default:
      mouth = <path d="M-5,-227 Q0,-225 5,-227" stroke="#6b2d2d" strokeWidth={2} fill="none" strokeLinecap="round" />;
  }

  return (
    <g>
      {/* brows */}
      {who === "arjun" ? (
        <>
          <path d={`M-21,${browY + 1 + browTilt} Q-13,${browY - 4} -5,${browY - 1}`} stroke={HAIR.base} strokeWidth={browW} fill="none" strokeLinecap="round" />
          <path d={`M5,${browY - 1} Q13,${browY - 4} 21,${browY + 1 + browTilt}`} stroke={HAIR.base} strokeWidth={browW} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d={`M-20,${browY + 2 + browTilt} Q-13,${browY - 4} -6,${browY - 1}`} stroke={HAIR.base} strokeWidth={browW} fill="none" strokeLinecap="round" />
          <path d={`M6,${browY - 1} Q13,${browY - 4} 20,${browY + 2 + browTilt}`} stroke={HAIR.base} strokeWidth={browW} fill="none" strokeLinecap="round" />
        </>
      )}
      <Eye cx={-13} expression={expression} look={look} who={who} />
      <Eye cx={13} expression={expression} look={look} who={who} />
      {/* nose */}
      <path d="M1,-244 Q2.5,-238 -1,-237" stroke={skin.shade} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      {mouth}
      {blush && (
        <>
          <ellipse cx={-20} cy={-236} rx={6} ry={3} fill={skin.blush} opacity={expression === "shy" ? 0.55 : 0.32} />
          <ellipse cx={20} cy={-236} rx={6} ry={3} fill={skin.blush} opacity={expression === "shy" ? 0.55 : 0.32} />
        </>
      )}
      {/* Arjun: light moustache + soft stubble (adult / college only) */}
      {who === "arjun" && age !== "school" && (
        <g opacity={age === "adult" ? 1 : 0.55}>
          <path d="M-9,-232.5 Q0,-235.5 9,-232.5" stroke={HAIR.base} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.75} />
          <path d="M-27,-246 C-26,-228 -14,-216 0,-214 C14,-216 26,-228 27,-246 C22,-232 12,-222 0,-221 C-12,-222 -22,-232 -27,-246 Z" fill={HAIR.base} opacity={0.16} />
        </g>
      )}
    </g>
  );
}

/* ───────────────────────── hair ───────────────────────── */

function HairBack({ who, age, facing }: { who: Person; age: Age; facing: Facing }) {
  if (who === "bhavishya") {
    if (age === "school") {
      return (
        <g>
          <path d="M-34,-262 C-36,-300 36,-300 34,-262 L30,-236 L-30,-236 Z" fill={HAIR.base} />
          {facing === "back" && (
            <>
              <Braid x={-14} />
              <Braid x={14} />
            </>
          )}
        </g>
      );
    }
    // long, straight, past the shoulders
    return (
      <path
        d="M-35,-262 C-38,-306 38,-306 35,-262 C40,-226 46,-196 44,-150 C36,-140 24,-142 16,-150 L-16,-150 C-24,-142 -36,-140 -44,-150 C-46,-196 -40,-226 -35,-262 Z"
        fill={HAIR.base}
      />
    );
  }
  // Arjun — short at the back
  return <path d="M-33,-258 C-35,-298 35,-298 33,-258 L30,-236 L-30,-236 Z" fill={HAIR.base} />;
}

function Braid({ x }: { x: number }) {
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={x} cy={-226 + i * 13} rx={6.5} ry={8} fill={HAIR.base} stroke={HAIR.line} strokeWidth={0.8} />
      ))}
      <path d={`M${x - 6},-162 l6,-6 l6,6 l-6,6 Z`} fill="#f4f1ea" />
      <path d={`M${x - 3},-160 l-4,10 M${x + 3},-160 l4,10`} stroke={HAIR.base} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

function HairFront({ who, age }: { who: Person; age: Age }) {
  if (who === "bhavishya") {
    if (age === "school") {
      return (
        <g>
          {/* centre part, neatly pulled back */}
          <path d="M-34,-258 C-36,-296 -6,-302 0,-292 C6,-302 36,-296 34,-258 C30,-276 18,-286 0,-286 C-18,-286 -30,-276 -34,-258 Z" fill={HAIR.base} />
          <path d="M-2,-292 Q-10,-292 -22,-284" stroke={HAIR.shine} strokeWidth={2} fill="none" opacity={0.7} />
          <Braid x={-33} />
          <Braid x={33} />
        </g>
      );
    }
    return (
      <g>
        {/* soft side part, sweep to the right, strands framing the face */}
        <path
          d="M-36,-256 C-40,-300 -2,-306 6,-296 C28,-302 42,-284 36,-252 C32,-270 20,-282 4,-286 C10,-276 2,-266 -16,-262 C-26,-260 -32,-254 -36,-240 Z"
          fill={HAIR.base}
        />
        <path d="M-36,-250 C-40,-230 -38,-212 -34,-196 C-30,-214 -30,-232 -30,-252 Z" fill={HAIR.base} />
        <path d="M36,-252 C40,-230 38,-210 34,-194 C31,-214 31,-232 31,-254 Z" fill={HAIR.base} />
        <path d="M4,-292 Q-12,-286 -24,-270" stroke={HAIR.shine} strokeWidth={2.4} fill="none" opacity={0.75} strokeLinecap="round" />
        <path d="M14,-292 Q28,-286 33,-270" stroke={HAIR.shine} strokeWidth={1.6} fill="none" opacity={0.5} strokeLinecap="round" />
      </g>
    );
  }
  // Arjun — thick, black, voluminous, swept up and slightly to the side
  if (age === "school") {
    return (
      <g>
        <path d="M-34,-258 C-38,-292 -16,-304 4,-300 C26,-302 40,-288 34,-256 C30,-272 20,-280 10,-280 C2,-274 -14,-274 -24,-270 C-28,-268 -32,-264 -34,-258 Z" fill={HAIR.base} />
        <path d="M-12,-296 Q2,-300 18,-294" stroke={HAIR.shine} strokeWidth={2} fill="none" opacity={0.6} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      <path
        d="M-35,-256 C-42,-288 -28,-316 -4,-318 C10,-326 34,-318 40,-300 C46,-286 40,-268 34,-254 C32,-268 26,-278 18,-282 C12,-286 2,-288 -8,-284 C-18,-282 -26,-276 -30,-268 C-32,-264 -34,-260 -35,-256 Z"
        fill={HAIR.base}
      />
      {/* lifted quiff texture */}
      <path d="M-20,-296 C-10,-312 8,-316 24,-306" stroke={HAIR.shine} strokeWidth={2.6} fill="none" opacity={0.7} strokeLinecap="round" />
      <path d="M-10,-288 C0,-300 14,-302 28,-292" stroke={HAIR.shine} strokeWidth={1.8} fill="none" opacity={0.5} strokeLinecap="round" />
      <path d="M-28,-280 C-24,-296 -14,-304 -4,-306" stroke={HAIR.line} strokeWidth={1.4} fill="none" opacity={0.6} strokeLinecap="round" />
    </g>
  );
}

/* ───────────────────────── body ───────────────────────── */

function Body({ who, outfit, pose, facing, holding, seated }: { who: Person; outfit: OutfitSpec; pose: Pose; facing: Facing; holding?: ReactNode; seated?: "floor" }) {
  const skin = SKIN[who];
  const a = arms(pose);
  const female = who === "bhavishya";
  const shoulder = female ? 34 : 40;
  const waist = female ? 24 : 30;
  const sleeveW = 15;
  const armW = female ? 10 : 12;

  const torso = female
    ? `M${-shoulder},-202 Q0,-208 ${shoulder},-202 L${waist + 4},-150 Q${waist},-128 ${waist + 8},-110 L${-waist - 8},-110 Q${-waist},-128 ${-waist - 4},-150 Z`
    : `M${-shoulder},-202 Q0,-208 ${shoulder},-202 L${waist + 4},-140 L${waist + 2},-108 L${-waist - 2},-108 L${-waist - 4},-140 Z`;

  const drawArm = (arm: [Pt, Pt, Pt], key: string) => (
    <g key={key}>
      <path d={armPath(arm)} stroke={skin.base} strokeWidth={armW} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {outfit.sleeve === "short" && (
        <path d={upperPath(arm)} stroke={outfit.top} strokeWidth={sleeveW} fill="none" strokeLinecap="round" strokeDasharray="22 200" />
      )}
      {outfit.sleeve === "long" && (
        <path d={armPath(arm)} stroke={outfit.top} strokeWidth={sleeveW} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="78 200" />
      )}
      <circle cx={arm[2][0]} cy={arm[2][1]} r={female ? 5.6 : 6.4} fill={skin.base} />
    </g>
  );

  const armsBehind = facing === "back" || pose === "stand";

  return (
    <g>
      {armsBehind && [drawArm(a.l, "l"), drawArm(a.r, "r")]}
      {seated === "floor" ? (
        <g>
          <path d="M-62,-104 Q-60,-124 -24,-118 L24,-118 Q60,-124 62,-104 Q58,-90 30,-92 L-30,-92 Q-58,-90 -62,-104 Z" fill={outfit.bottom} />
          <ellipse cx={-44} cy={-98} rx={10} ry={6} fill={outfit.shoes} />
          <ellipse cx={44} cy={-98} rx={10} ry={6} fill={outfit.shoes} />
        </g>
      ) : (
        <g>
          {/* legs */}
          <rect x={-22} y={-112} width={17} height={110} rx={8} fill={skin.base} />
          <rect x={5} y={-112} width={17} height={110} rx={8} fill={skin.base} />
          {!outfit.dress || outfit.dress.length < -60 ? (
            <path d="M-27,-112 L27,-112 L24,-6 L5,-6 L1,-80 L-1,-80 L-5,-6 L-24,-6 Z" fill={outfit.bottom} />
          ) : null}
          <ellipse cx={-14} cy={-3} rx={12} ry={5} fill={outfit.shoes} />
          <ellipse cx={14} cy={-3} rx={12} ry={5} fill={outfit.shoes} />
        </g>
      )}
      {/* neck */}
      <rect x={-7.5} y={-222} width={15} height={24} rx={5} fill={skin.shade} />
      {/* torso */}
      <path d={torso} fill={outfit.top} />
      <path d={`M${-shoulder},-202 Q${-shoulder + 8},-160 ${-waist - 4},-150 L${-waist - 8},-110 L${-waist + 2},-110 Q${-shoulder + 16},-170 ${-shoulder + 6},-202 Z`} fill={outfit.topShade} opacity={0.6} />
      {outfit.sleeve === "none" && (
        <path d={`M${-shoulder},-202 Q0,-208 ${shoulder},-202`} stroke={outfit.topShade} strokeWidth={1.5} fill="none" />
      )}
      {outfit.pinafore && (
        <path d="M-16,-196 L16,-196 L22,-110 L-22,-110 Z" fill={outfit.pinafore} />
      )}
      {outfit.dress && seated !== "floor" && (
        <path
          d={`M${-waist - 6},-128 L${waist + 6},-128 Q${waist + 22},${(outfit.dress.length - 128) / 2} ${waist + 30},${outfit.dress.length} Q0,${outfit.dress.length + 8} ${-waist - 30},${outfit.dress.length} Q${-waist - 22},${(outfit.dress.length - 128) / 2} ${-waist - 6},-128 Z`}
          fill={outfit.dress.color}
        />
      )}
      {/* collar */}
      {facing === "front" && outfit.collar && (
        <path d="M-12,-204 L0,-188 L12,-204 L6,-207 L0,-198 L-6,-207 Z" fill={outfit.collar} stroke={outfit.topShade} strokeWidth={1.2} />
      )}
      {facing === "front" && !outfit.collar && !outfit.pinafore && (
        <path d="M-11,-204 Q0,-190 11,-204" fill={skin.shade} />
      )}
      {facing === "front" && outfit.buttons && (
        <g fill={outfit.buttons}>
          {[-184, -168, -152, -136].map((y) => (
            <circle key={y} cx={0} cy={y} r={2.2} />
          ))}
        </g>
      )}
      {!armsBehind && [drawArm(a.l, "l"), drawArm(a.r, "r")]}
      {pose === "phone" && (
        <g transform={`translate(${a.r[2][0] - 6},${a.r[2][1] - 18})`}>
          <rect width={12} height={20} rx={2.5} fill="#22283f" />
          <rect x={1.5} y={2} width={9} height={15} rx={1.5} fill="#cfe1ff" />
        </g>
      )}
      {holding && <g transform={`translate(0,${a.l[2][1]})`}>{holding}</g>}
    </g>
  );
}

function Accessories({ who, age }: { who: Person; age: Age }) {
  if (who !== "bhavishya" || age === "school") return null;
  return (
    <g>
      <path d="M-11,-206 Q0,-192 11,-206" stroke="#e8c98f" strokeWidth={1.2} fill="none" />
      <circle cx={0} cy={-196} r={3.2} fill="#e8c98f" stroke="#c9a25f" strokeWidth={0.8} />
    </g>
  );
}

/* ───────────────────────── main ───────────────────────── */

export function Character({
  who,
  age = "adult",
  outfit,
  expression = "happy",
  pose = "stand",
  facing = "front",
  look = "center",
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  silhouette,
  holding,
  seated,
}: CharacterProps) {
  const key = `${who}:${outfit ?? DEFAULT_OUTFIT[who][age]}`;
  const spec = OUTFITS[key] ?? OUTFITS[`${who}:${DEFAULT_OUTFIT[who][age]}`];
  const s = AGE_SCALE[age];
  const neckY = -222 * s.body;
  const skin = SKIN[who];

  const content = (
    <>
      <g transform={`translate(0,${neckY}) scale(${s.head}) translate(0,222)`}>
        <HairBack who={who} age={age} facing={facing} />
      </g>
      <g transform={`scale(${s.body})`}>
        <Body who={who} outfit={spec} pose={pose} facing={facing} holding={holding} seated={seated} />
        {facing === "front" && <Accessories who={who} age={age} />}
      </g>
      <g transform={`translate(0,${neckY}) scale(${s.head}) translate(0,222)`}>
        {/* ears */}
        <ellipse cx={-32} cy={-252} rx={5} ry={8} fill={skin.shade} />
        <ellipse cx={32} cy={-252} rx={5} ry={8} fill={skin.shade} />
        {who === "bhavishya" && age !== "school" && facing === "front" && (
          <>
            <circle cx={-32} cy={-243} r={2.4} fill="#e8c98f" />
            <circle cx={32} cy={-243} r={2.4} fill="#e8c98f" />
          </>
        )}
        {/* face */}
        <path
          d="M-32,-262 C-32,-294 32,-294 32,-262 C32,-238 18,-217 0,-213 C-18,-217 -32,-238 -32,-262 Z"
          fill={skin.base}
        />
        <path d="M-32,-262 C-32,-240 -20,-220 0,-213 C-14,-222 -24,-238 -26,-262 Z" fill={skin.shade} opacity={0.25} />
        {facing === "front" ? (
          <>
            <Face who={who} expression={expression} look={look} age={age} />
            <HairFront who={who} age={age} />
          </>
        ) : (
          // back of head: hair covers everything
          <path d="M-35,-258 C-38,-304 38,-304 35,-258 C34,-238 24,-220 0,-216 C-24,-220 -34,-238 -35,-258 Z" fill={HAIR.base} />
        )}
        {facing === "back" && who === "bhavishya" && age !== "school" && (
          <path d="M-36,-258 C-42,-226 -46,-190 -42,-152 L42,-152 C46,-190 42,-226 36,-258 Z" fill={HAIR.base} />
        )}
      </g>
    </>
  );

  const sy = seated === "floor" ? 104 * s.body : 0;
  return (
    <g transform={`translate(${x},${y + sy * scale}) scale(${flip ? -scale : scale},${scale})`}>
      {silhouette ? (
        <g style={{ filter: "brightness(0)" }} opacity={0.9}>
          <g fill={silhouette}>{content}</g>
        </g>
      ) : (
        content
      )}
    </g>
  );
}
