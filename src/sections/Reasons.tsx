"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  Compass,
  Hand,
  Heart,
  LayoutGrid,
  List,
  MessageCircle,
  Moon,
  Mountain,
  Shuffle,
  Smile,
  Sparkles,
  Star,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarField } from "@/components/ui/StarField";
import { reasonCategories, reasonsIntro, TOTAL_REASONS, type ReasonCategory } from "@/data/reasons";
import { useLocalStorage } from "@/hooks/useLocalStorage";

const ICONS: Record<ReasonCategory["icon"], LucideIcon> = {
  smile: Smile,
  brain: Brain,
  mountain: Mountain,
  heart: Heart,
  compass: Compass,
  sparkles: Sparkles,
  message: MessageCircle,
  hand: Hand,
  moon: Moon,
  star: Star,
};

const NOTE_COLORS = ["bg-cream", "bg-blush", "bg-lavender-soft", "bg-[#f3e4c8]", "bg-[#e6f0ea]"];

interface Flat {
  key: string; // "catId:index"
  num: number; // 1-100
  text: string;
  cat: ReasonCategory;
}

/** 100 folded notes in ten little envelopes of reasons. */
export function Reasons() {
  const flat = useMemo<Flat[]>(() => {
    let n = 0;
    return reasonCategories.flatMap((cat) => cat.reasons.map((text, i) => ({ key: `${cat.id}:${i}`, num: ++n, text, cat })));
  }, []);
  const [revealed, setRevealed] = useLocalStorage<string[]>("bhavishya-reasons-revealed", []);
  const [catId, setCatId] = useState(reasonCategories[0].id);
  const [view, setView] = useState<"notes" | "all">("notes");
  const [spotlight, setSpotlight] = useState<Flat | null>(null);
  const seen = new Set(revealed);

  const reveal = (key: string) => setRevealed((prev) => (prev.includes(key) ? prev : [...prev, key]));

  const surprise = () => {
    const hidden = flat.filter((f) => !seen.has(f.key));
    const pool = hidden.length ? hidden : flat;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    reveal(pick.key);
    setSpotlight(pick);
  };

  const cat = reasonCategories.find((c) => c.id === catId)!;
  const catItems = flat.filter((f) => f.cat.id === catId);
  const pct = Math.round((revealed.length / TOTAL_REASONS) * 100);

  return (
    <div className="relative overflow-hidden py-20 sm:py-28">
      <StarField count={80} seed={44} />
      <div className="section-shell">
        <SectionHeading kicker="100 reasons" title={reasonsIntro.heading} sub={reasonsIntro.sub} />

        {/* progress + actions */}
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-cream/70" aria-live="polite">
              <span className="font-serif text-2xl text-champagne">{revealed.length}</span> / {TOTAL_REASONS} discovered
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn-primary !min-h-[44px] !px-5" onClick={surprise}>
                <Shuffle className="h-4 w-4" /> Surprise Me
              </button>
              <button type="button" className="btn-ghost" onClick={() => setView(view === "notes" ? "all" : "notes")} aria-pressed={view === "all"}>
                {view === "notes" ? (
                  <>
                    <List className="h-4 w-4" /> Read all 100
                  </>
                ) : (
                  <>
                    <LayoutGrid className="h-4 w-4" /> Back to the notes
                  </>
                )}
              </button>
            </div>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream/10" role="progressbar" aria-valuenow={revealed.length} aria-valuemin={0} aria-valuemax={TOTAL_REASONS} aria-label="Reasons discovered">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-rose-muted via-champagne to-lavender" animate={{ width: `${pct}%` }} transition={{ duration: 0.6 }} />
          </div>
        </div>

        {view === "notes" ? (
          <>
            {/* categories */}
            <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="tablist" aria-label="Reason categories">
              {reasonCategories.map((c) => {
                const Icon = ICONS[c.icon];
                const count = c.reasons.filter((_, i) => seen.has(`${c.id}:${i}`)).length;
                const sel = c.id === catId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={sel}
                    aria-controls="reason-panel"
                    onClick={() => setCatId(c.id)}
                    className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-sm transition ${sel ? "border-champagne bg-champagne/15 text-champagne" : "border-cream/15 text-cream/70 hover:border-cream/40"}`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="whitespace-nowrap">{c.title}</span>
                    <span className={`rounded-full px-1.5 text-[0.65rem] ${count === 10 ? "bg-champagne text-midnight-900" : "bg-cream/10"}`}>{count}/10</span>
                  </button>
                );
              })}
            </div>

            <div id="reason-panel" role="tabpanel" aria-label={cat.title} className="mt-8">
              <AnimatePresence mode="wait">
                <motion.ul
                  key={catId}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
                >
                  {catItems.map((f, i) => {
                    const isOpen = seen.has(f.key);
                    return (
                      <li key={f.key} style={{ rotate: `${((i * 37) % 7) - 3}deg` }}>
                        <button
                          type="button"
                          onClick={() => reveal(f.key)}
                          aria-expanded={isOpen}
                          aria-label={isOpen ? `Reason ${f.num}: ${f.text}` : `Unfold reason number ${f.num}`}
                          className={`relative flex min-h-[9.5rem] w-full flex-col justify-between rounded-xl p-4 text-left shadow-soft transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                            isOpen ? `${NOTE_COLORS[i % NOTE_COLORS.length]} text-midnight-900` : "bg-midnight-800 text-cream hover:-translate-y-1 hover:bg-midnight-700"
                          }`}
                        >
                          <span className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rounded-sm bg-champagne/40" aria-hidden />
                          <span className={`font-serif text-sm ${isOpen ? "text-rose-muted" : "text-champagne/80"}`}>No. {f.num}</span>
                          {isOpen ? (
                            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 font-hand text-xl leading-snug">
                              {f.text}
                            </motion.span>
                          ) : (
                            <span className="mt-2 flex flex-1 flex-col items-center justify-center gap-2 text-cream/50">
                              <Heart className="h-6 w-6 text-rose-muted" aria-hidden />
                              <span className="text-xs uppercase tracking-[0.2em]">tap to unfold</span>
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              </AnimatePresence>
            </div>
          </>
        ) : (
          <div className="mx-auto mt-10 max-w-3xl space-y-10">
            {reasonCategories.map((c) => {
              const Icon = ICONS[c.icon];
              return (
                <section key={c.id} aria-label={c.title}>
                  <h3 className="flex items-center gap-2 font-serif text-2xl text-champagne">
                    <Icon className="h-5 w-5" /> {c.title}
                  </h3>
                  <ol className="mt-4 space-y-3">
                    {flat
                      .filter((f) => f.cat.id === c.id)
                      .map((f) => (
                        <li key={f.key} className="flex gap-4 rounded-2xl bg-cream/5 px-4 py-3" onMouseEnter={() => reveal(f.key)} onFocus={() => reveal(f.key)} tabIndex={0}>
                          <span className="w-8 shrink-0 font-serif text-lg text-lavender">{f.num}</span>
                          <span className="text-cream/85">{f.text}</span>
                        </li>
                      ))}
                  </ol>
                </section>
              );
            })}
            <div className="text-center">
              <button type="button" className="btn-ghost" onClick={() => setView("notes")}>
                <LayoutGrid className="h-4 w-4" /> Back to the notes
              </button>
            </div>
          </div>
        )}

        {revealed.length === TOTAL_REASONS && (
          <p className="mx-auto mt-12 max-w-xl text-center font-serif text-2xl italic text-champagne">
            You found all one hundred. There are more — I just ran out of room on the page.
          </p>
        )}
      </div>

      <Modal open={spotlight !== null} onClose={() => setSpotlight(null)} label="A reason I love you" className="bg-cream text-midnight-900">
        {spotlight && (
          <div className="px-7 pb-8 pt-12 text-center sm:px-12">
            <p className="font-serif text-sm uppercase tracking-[0.3em] text-rose-muted">Reason No. {spotlight.num}</p>
            <p className="mt-1 text-xs text-midnight-700/70">{spotlight.cat.title}</p>
            <p className="mt-6 font-hand text-3xl leading-snug sm:text-4xl">{spotlight.text}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={surprise} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-midnight-900 px-5 text-sm font-semibold text-cream">
                <Shuffle className="h-4 w-4" /> Another one
              </button>
              <button
                type="button"
                onClick={() => {
                  setCatId(spotlight.cat.id);
                  setView("notes");
                  setSpotlight(null);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-midnight-900/20 px-5 text-sm font-semibold"
              >
                <LayoutGrid className="h-4 w-4" /> Back to the collection
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
