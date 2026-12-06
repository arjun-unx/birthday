"use client";

import { animate, createTimeline, stagger } from "animejs";
import {
  BookOpen,
  Brain,
  Camera,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Hand,
  Heart,
  Home,
  List,
  Mountain,
  RotateCcw,
  Shuffle,
  Smile,
  Sparkles,
  Star,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Scene } from "@/components/illustrations/Scene";
import { Modal } from "@/components/ui/Modal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasonCategories, reasonsIntro, TOTAL_REASONS, type ReasonCategory, type ReasonIcon } from "@/data/reasons";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { mulberry32 } from "@/utils/random";

const ICONS: Record<ReasonIcon, LucideIcon> = {
  sparkles: Sparkles,
  smile: Smile,
  brain: Brain,
  heart: Heart,
  coffee: Coffee,
  mountain: Mountain,
  hand: Hand,
  book: BookOpen,
  camera: Camera,
  home: Home,
};

interface Reason {
  key: string;
  num: number;
  text: string;
  cat: ReasonCategory;
  index: number; // within category
}

interface LanternState {
  lit: string[];
  favs: string[];
}

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Deterministic, hand-feeling lantern layout for one theme (percent coordinates). */
function layoutFor(catIndex: number) {
  const rnd = mulberry32(1000 + catIndex * 17);
  return Array.from({ length: 10 }, (_, i) => {
    const col = i % 5;
    const row = Math.floor(i / 5);
    return {
      x: 10 + col * 20 + (rnd() - 0.5) * 8,
      y: 22 + row * 34 + (rnd() - 0.5) * 12,
      s: 0.85 + rnd() * 0.35,
      d: rnd() * 4,
    };
  });
}

function Lantern({ hue, glow, lit, num, size = 1 }: { hue: string; glow: string; lit: boolean; num: number; size?: number }) {
  return (
    <svg viewBox="0 0 60 90" style={{ width: 52 * size }} aria-hidden className="overflow-visible">
      {lit && <ellipse cx={30} cy={42} rx={40} ry={44} fill={glow} opacity={0.28} />}
      <path d="M30,4 L30,12" stroke="#5a4a3a" strokeWidth={1.5} />
      <rect x={18} y={10} width={24} height={5} rx={2} fill="#7a5a48" />
      <path d="M14,18 C6,30 6,56 14,68 L46,68 C54,56 54,30 46,18 Z" fill={lit ? hue : "#2a2f5c"} stroke={lit ? glow : "#3d4778"} strokeWidth={1.2} />
      <path d="M22,18 C18,32 18,54 22,68 M38,18 C42,32 42,54 38,68 M30,18 L30,68" stroke={lit ? glow : "#3d4778"} strokeWidth={0.8} opacity={0.7} fill="none" />
      {lit && <ellipse cx={30} cy={46} rx={9} ry={12} fill="#fff6d8" opacity={0.85} />}
      <rect x={20} y={68} width={20} height={5} rx={2} fill="#7a5a48" />
      <path d="M26,73 l-2,10 M30,73 l0,12 M34,73 l2,10" stroke={lit ? "#c9a25f" : "#4a4f78"} strokeWidth={1} />
      <text x={30} y={40} textAnchor="middle" fontSize={11} fill={lit ? "#5b4a3a" : "#7f88b8"} fontFamily="var(--font-serif), serif">
        {num}
      </text>
    </svg>
  );
}

/** 100 lanterns over a lake. Light one to read the reason it carries. */
export function Reasons() {
  const all = useMemo<Reason[]>(() => {
    let n = 0;
    return reasonCategories.flatMap((cat) => cat.reasons.map((text, index) => ({ key: `${cat.id}:${index}`, num: ++n, text, cat, index })));
  }, []);
  const [state, setState, loaded] = useLocalStorage<LanternState>("bhavishya-lanterns", { lit: [], favs: [] });
  const [catIdx, setCatIdx] = useState(0);
  const [open, setOpen] = useState<Reason | null>(null);
  const [mode, setMode] = useState<"lake" | "all" | "favs">("lake");
  const [celebrate, setCelebrate] = useState(false);
  const lake = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLDivElement>(null);
  const lit = useMemo(() => new Set(state.lit), [state.lit]);
  const favs = useMemo(() => new Set(state.favs), [state.favs]);
  const cat = reasonCategories[catIdx];
  const items = all.filter((r) => r.cat.id === cat.id);
  const layout = useMemo(() => layoutFor(catIdx), [catIdx]);
  const Icon = ICONS[cat.icon];

  const light = useCallback(
    (r: Reason) => {
      const wasComplete = state.lit.length === TOTAL_REASONS;
      const next = state.lit.includes(r.key) ? state.lit : [...state.lit, r.key];
      setState((s) => ({ ...s, lit: s.lit.includes(r.key) ? s.lit : [...s.lit, r.key] }));
      if (!wasComplete && next.length === TOTAL_REASONS) setTimeout(() => setCelebrate(true), 600);
    },
    [state.lit, setState],
  );

  const reveal = useCallback(
    (r: Reason, fromLake = true) => {
      const el = lake.current?.querySelector<HTMLElement>(`[data-key="${r.key}"]`);
      light(r);
      if (fromLake && el && !reduceMotion()) {
        animate(el, { translateY: [0, -26, 0], scale: [1, 1.25, 1], duration: 700, ease: "outBack(1.6)", onComplete: () => setOpen(r) });
      } else setOpen(r);
    },
    [light],
  );

  // the paper note unfolds each time a reason opens
  useEffect(() => {
    if (!open || !note.current || reduceMotion()) return;
    const tl = createTimeline();
    tl.add(note.current, { scaleY: [0.08, 1], opacity: [0, 1], duration: 650, ease: "outBack(1.1)" }).add(note.current.querySelectorAll(".note-reveal"), { opacity: [0, 1], translateY: [8, 0], duration: 500, delay: stagger(90) }, "-=200");
    return () => {
      tl.revert();
    };
  }, [open]);

  const surprise = () => {
    const pool = all.filter((r) => !lit.has(r.key));
    const pick = (pool.length ? pool : all)[Math.floor(Math.random() * (pool.length || all.length))];
    const ci = reasonCategories.findIndex((c) => c.id === pick.cat.id);
    setMode("lake");
    setCatIdx(ci);
    setTimeout(() => reveal(pick), 120);
  };

  const step = (d: number) => {
    if (!open) return;
    const i = all.findIndex((r) => r.key === open.key);
    const n = all[(i + d + all.length) % all.length];
    light(n);
    setCatIdx(reasonCategories.findIndex((c) => c.id === n.cat.id));
    setOpen(n);
  };

  const toggleFav = (r: Reason) => setState((s) => ({ ...s, favs: s.favs.includes(r.key) ? s.favs.filter((k) => k !== r.key) : [...s.favs, r.key] }));

  const restart = () => {
    if (window.confirm("Blow out all the lanterns and start discovering again? Your favourites will be kept.")) {
      setState((s) => ({ ...s, lit: [] }));
      setCelebrate(false);
    }
  };

  const remaining = TOTAL_REASONS - state.lit.length;
  const OpenIcon = open ? ICONS[open.cat.icon] : Star;

  return (
    <div className="relative overflow-hidden py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading kicker="100 reasons" title={reasonsIntro.heading} sub={reasonsIntro.sub} />

        {/* progress */}
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 text-center">
          {[
            ["Lit", state.lit.length],
            ["Still waiting", remaining],
            ["Favourites", state.favs.length],
          ].map(([label, v]) => (
            <div key={label} className="rounded-2xl border border-cream/10 bg-midnight-800/50 px-2 py-3">
              <p className="font-serif text-3xl text-champagne" aria-live="polite">
                {v}
              </p>
              <p className="text-[0.65rem] uppercase tracking-[0.2em] text-cream/55">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button type="button" className="btn-primary !min-h-[44px] !px-5" onClick={surprise}>
            <Shuffle className="h-4 w-4" /> Surprise Me
          </button>
          <button type="button" className="btn-ghost" onClick={() => setMode(mode === "all" ? "lake" : "all")} aria-pressed={mode === "all"}>
            <List className="h-4 w-4" /> {mode === "all" ? "Back to the lake" : "Revisit all reasons"}
          </button>
          <button type="button" className="btn-ghost" onClick={() => setMode(mode === "favs" ? "lake" : "favs")} aria-pressed={mode === "favs"}>
            <Heart className="h-4 w-4" /> Favourites
          </button>
          {state.lit.length > 0 && (
            <button type="button" className="btn-ghost" onClick={restart}>
              <RotateCcw className="h-4 w-4" /> Start again
            </button>
          )}
        </div>

        {/* theme selector — a little constellation of themes with per-theme progress */}
        <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:px-0" role="tablist" aria-label="Themes">
          {reasonCategories.map((c, i) => {
            const CIcon = ICONS[c.icon];
            const n = c.reasons.filter((_, k) => lit.has(`${c.id}:${k}`)).length;
            const sel = i === catIdx && mode === "lake";
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={sel}
                aria-controls="lantern-lake"
                onClick={() => {
                  setCatIdx(i);
                  setMode("lake");
                }}
                className={`flex min-h-[56px] shrink-0 items-center gap-3 rounded-2xl border px-3 py-2 text-left transition ${sel ? "border-champagne/70 bg-champagne/10" : "border-cream/10 bg-midnight-800/40 hover:border-cream/30"}`}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full" style={{ background: `${c.glow}33`, color: c.glow }}>
                  <CIcon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-sm text-cream lg:whitespace-normal">{c.title}</span>
                  <span className="mt-1 flex gap-[3px]" aria-label={`${n} of 10 lit`}>
                    {c.reasons.map((_, k) => (
                      <span key={k} className="h-1.5 w-1.5 rounded-full" style={{ background: lit.has(`${c.id}:${k}`) ? c.glow : "#3d4778" }} />
                    ))}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {mode === "lake" && (
        <div className="section-shell mt-8">
          <div
            id="lantern-lake"
            ref={lake}
            role="tabpanel"
            aria-label={`${cat.title} — 10 lanterns`}
            className={`relative overflow-hidden rounded-[2rem] border border-cream/10 shadow-soft transition-opacity ${loaded ? "opacity-100" : "opacity-0"}`}
            style={{ height: "min(78vh, 620px)", background: "linear-gradient(180deg,#050817 0%,#121a42 52%,#1d2152 62%,#0d1330 100%)" }}
          >
            {/* sky, moon and lake */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              {Array.from({ length: 60 }, (_, i) => {
                const r = mulberry32(i * 7 + catIdx);
                return <circle key={i} cx={r() * 100} cy={r() * 55} r={0.18 + r() * 0.2} fill="#fff8e7" opacity={0.3 + r() * 0.5} />;
              })}
              <rect x={0} y={62} width={100} height={38} fill="#0b1236" opacity={0.85} />
              {Array.from({ length: 8 }, (_, i) => (
                <line key={i} x1={8 + i * 12} y1={68 + (i % 3) * 9} x2={14 + i * 12} y2={68 + (i % 3) * 9} stroke="#8f7bd6" strokeWidth={0.25} opacity={0.4} />
              ))}
            </svg>
            <div className="pointer-events-none absolute right-[8%] top-[7%] h-12 w-12 rounded-full bg-[#fff4d6] shadow-[0_0_60px_20px_rgba(255,244,214,0.25)]" />
            <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full bg-midnight-950/60 px-3 py-1.5 text-sm text-cream/85 backdrop-blur">
              <Icon className="h-4 w-4" style={{ color: cat.glow }} /> {cat.title}
            </div>

            {items.map((r, i) => {
              const p = layout[i];
              const isLit = lit.has(r.key);
              return (
                <button
                  key={r.key}
                  data-key={r.key}
                  type="button"
                  onClick={() => reveal(r)}
                  aria-label={isLit ? `Reason ${r.num}, lit. Read it again` : `Light lantern ${r.num}`}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                  style={{ left: `${p.x}%`, top: `${isLit ? p.y - 6 : p.y}%`, transition: "top 1.2s cubic-bezier(.22,1,.36,1)" }}
                >
                  <span className="block animate-floaty" style={{ animationDelay: `${p.d}s`, animationDuration: `${5 + p.d}s` }}>
                    <span className="block transition group-hover:scale-110">
                      <Lantern hue={cat.hue} glow={cat.glow} lit={isLit} num={r.num} size={p.s} />
                    </span>
                  </span>
                  {favs.has(r.key) && <Heart className="absolute -right-1 top-0 h-4 w-4 fill-rose-muted text-rose-muted" aria-hidden />}
                </button>
              );
            })}

            {/* reflections of lit lanterns */}
            {items.map((r, i) =>
              lit.has(r.key) ? (
                <span
                  key={`ref-${r.key}`}
                  className="pointer-events-none absolute h-10 w-3 -translate-x-1/2 rounded-full blur-md"
                  style={{ left: `${layout[i].x}%`, top: `${Math.min(92, 70 + (layout[i].y % 20))}%`, background: cat.glow, opacity: 0.35 }}
                  aria-hidden
                />
              ) : null,
            )}

            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
              <button type="button" onClick={() => setCatIdx((catIdx + 9) % 10)} className="grid h-11 w-11 place-items-center rounded-full bg-midnight-950/60 text-cream backdrop-blur hover:text-champagne" aria-label="Previous theme">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <p className="text-center text-xs text-cream/60">{items.filter((r) => lit.has(r.key)).length} of 10 lanterns lit · tap one to light it</p>
              <button type="button" onClick={() => setCatIdx((catIdx + 1) % 10)} className="grid h-11 w-11 place-items-center rounded-full bg-midnight-950/60 text-cream backdrop-blur hover:text-champagne" aria-label="Next theme">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {(mode === "all" || mode === "favs") && (
        <div className="section-shell mt-8">
          <div className="mx-auto max-w-3xl space-y-10">
            {mode === "favs" && state.favs.length === 0 && (
              <p className="rounded-2xl bg-cream/5 p-8 text-center text-cream/70">No favourites yet. Tap the heart on any reason to keep it here.</p>
            )}
            {reasonCategories.map((c) => {
              const list = all.filter((r) => r.cat.id === c.id && (mode === "all" || favs.has(r.key)));
              if (!list.length) return null;
              const CIcon = ICONS[c.icon];
              return (
                <section key={c.id} aria-label={c.title}>
                  <h3 className="flex items-center gap-2 font-serif text-2xl" style={{ color: c.glow }}>
                    <CIcon className="h-5 w-5" /> {c.title}
                  </h3>
                  <ol className="mt-4 space-y-2">
                    {list.map((r) => (
                      <li key={r.key}>
                        <button type="button" onClick={() => reveal(r, false)} className="flex w-full gap-4 rounded-2xl bg-cream/5 px-4 py-3 text-left transition hover:bg-cream/10">
                          <span className="w-8 shrink-0 font-serif text-lg" style={{ color: c.glow }}>
                            {r.num}
                          </span>
                          <span className={lit.has(r.key) ? "text-cream/90" : "text-cream/60"}>{r.text}</span>
                          {favs.has(r.key) && <Heart className="ml-auto h-4 w-4 shrink-0 fill-rose-muted text-rose-muted" aria-label="Favourite" />}
                        </button>
                      </li>
                    ))}
                  </ol>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {state.lit.length === TOTAL_REASONS && !celebrate && (
        <div className="section-shell mt-8 text-center">
          <button type="button" className="btn-ghost" onClick={() => setCelebrate(true)}>
            <Sparkles className="h-4 w-4" /> See the hundred lanterns again
          </button>
        </div>
      )}

      {/* the reveal: a paper note unfolds */}
      <Modal open={open !== null} onClose={() => setOpen(null)} label={open ? `Reason ${open.num}` : "Reason"} className="bg-transparent sm:max-w-lg" onKey={(e) => (e.key === "ArrowRight" ? step(1) : e.key === "ArrowLeft" ? step(-1) : undefined)}>
        {open && (
          <div ref={note} className="letter-paper origin-top rounded-3xl px-7 pb-8 pt-12 text-center text-midnight-900 sm:px-10">
            <div className="note-reveal mx-auto grid h-20 w-20 place-items-center rounded-full" style={{ background: `${open.cat.glow}40`, color: "#5b4a3a" }}>
              <OpenIcon className="h-9 w-9" />
            </div>
            <p className="note-reveal mt-4 font-serif text-sm uppercase tracking-[0.3em] text-rose-muted">Reason No. {open.num}</p>
            <p className="note-reveal text-xs text-midnight-700/70">{open.cat.title}</p>
            <p className="note-reveal mt-6 font-hand text-[1.9rem] leading-snug sm:text-4xl">{open.text}</p>
            <div className="note-reveal mt-8 flex items-center justify-center gap-2">
              <button type="button" onClick={() => step(-1)} aria-label="Previous reason" className="grid h-11 w-11 place-items-center rounded-full border border-midnight-900/15 hover:bg-midnight-900/5">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => toggleFav(open)}
                aria-pressed={favs.has(open.key)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-midnight-900/15 px-5 text-sm font-semibold hover:bg-midnight-900/5"
              >
                <Heart className={`h-4 w-4 ${favs.has(open.key) ? "fill-rose-muted text-rose-muted" : ""}`} /> {favs.has(open.key) ? "Favourite" : "Add to favourites"}
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next reason" className="grid h-11 w-11 place-items-center rounded-full border border-midnight-900/15 hover:bg-midnight-900/5">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="note-reveal mt-3 flex justify-center gap-4 text-sm">
              <button type="button" onClick={surprise} className="inline-flex min-h-[40px] items-center gap-1.5 text-midnight-700 hover:text-rose-muted">
                <Shuffle className="h-4 w-4" /> Surprise me again
              </button>
              <button type="button" onClick={() => setOpen(null)} className="min-h-[40px] text-midnight-700 hover:text-rose-muted">
                Back to the lake
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Completion open={celebrate} onClose={() => setCelebrate(false)} onRevisit={() => { setCelebrate(false); setMode("all"); }} />
    </div>
  );
}

/** When all 100 are lit: the lanterns rise and gather into a heart. */
function Completion({ open, onClose, onRevisit }: { open: boolean; onClose: () => void; onRevisit: () => void }) {
  const sky = useRef<HTMLDivElement>(null);
  const dots = useMemo(() => {
    const rnd = mulberry32(2026);
    return Array.from({ length: 100 }, (_, i) => {
      const t = (i / 100) * Math.PI * 2;
      // heart curve
      const hx = 16 * Math.sin(t) ** 3;
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      return { sx: rnd() * 100, sy: 85 + rnd() * 15, hx: 50 + hx * 2.2, hy: 40 + hy * 2.2, c: reasonCategories[Math.floor(i / 10)].glow };
    });
  }, []);

  useEffect(() => {
    if (!open || !sky.current || reduceMotion()) return;
    const box = sky.current.getBoundingClientRect();
    const els = Array.from(sky.current.querySelectorAll<HTMLElement>(".heart-dot"));
    const anims = els.map((el, i) =>
      animate(el, {
        translateX: [((dots[i].sx - dots[i].hx) / 100) * box.width, 0],
        translateY: [((dots[i].sy - dots[i].hy) / 100) * box.height, 0],
        opacity: [0, 1],
        duration: 2600,
        delay: i * 18,
        ease: "outCubic",
      }),
    );
    return () => anims.forEach((a) => a.revert());
  }, [open, dots]);

  return (
    <Modal open={open} onClose={onClose} label="All one hundred lanterns are lit" className="bg-midnight-950 sm:max-w-3xl">
      <div ref={sky} className="relative h-72 overflow-hidden bg-gradient-to-b from-[#050817] to-[#1d2152] sm:h-96">
        {dots.map((d, i) => (
          <span key={i} className="heart-dot absolute -ml-1 -mt-1 h-2 w-2 rounded-full" style={{ left: `${d.hx}%`, top: `${d.hy}%`, background: d.c, boxShadow: `0 0 10px 2px ${d.c}` }} />
        ))}
      </div>
      <div className="px-6 pb-8 pt-6 text-center sm:px-10">
        <h3 className="font-serif text-3xl text-champagne sm:text-4xl">{reasonsIntro.completion.heading}</h3>
        <div className="mt-4 space-y-3 font-serif text-lg text-cream/85">
          {reasonsIntro.completion.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        <p className="mt-4 font-hand text-3xl text-champagne">{reasonsIntro.completion.sign}</p>
        <div className="mx-auto mt-6 aspect-[2/1] max-w-md overflow-hidden rounded-2xl">
          <Scene lazy={false} name="finale" className="h-full w-full" />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button type="button" className="btn-primary" onClick={onRevisit}>
            <List className="h-4 w-4" /> Revisit all 100
          </button>
          <button type="button" className="btn-ghost" onClick={onClose}>
            Back to the lake
          </button>
        </div>
      </div>
    </Modal>
  );
}
