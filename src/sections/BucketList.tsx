"use client";

import { animate } from "animejs";
import {
  Award,
  Camera,
  Check,
  Coffee,
  Dices,
  Flower2,
  Gift,
  Heart,
  Home,
  LogOut,
  MapPin,
  Moon,
  Pencil,
  Mountain,
  PartyPopper,
  Plane,
  Plus,
  Shuffle,
  Sparkles,
  Star,
  Sun,
  Trash2,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { MemberAvatar } from "@/components/MemberAvatar";
import { SignInCard } from "@/components/SignInCard";
import { useBucketBoard } from "@/components/bucket/useBucketBoard";
import { Confetti } from "@/components/ui/Confetti";
import { Modal } from "@/components/ui/Modal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bucketCategories, bucketIntro, bucketStickers, type BucketCategoryId, type BucketItem, type BucketStatus } from "@/data/bucketList";
import { useMember } from "@/lib/supabase/useMember";

const CAT_ICON: Record<string, LucideIcon> = { "map-pin": MapPin, utensils: Utensils, mountain: Mountain, coffee: Coffee, party: PartyPopper, home: Home, plane: Plane, award: Award, sparkles: Sparkles, dice: Dices };
const STICKER: Record<string, LucideIcon> = { star: Star, heart: Heart, moon: Moon, sun: Sun, plane: Plane, home: Home, coffee: Coffee, camera: Camera, gift: Gift, flower: Flower2 };
const STATUS: { id: BucketStatus; label: string }[] = [
  { id: "planned", label: "Planned" },
  { id: "in_progress", label: "In progress" },
  { id: "completed", label: "Completed" },
];

const cat = (id: string) => bucketCategories.find((c) => c.id === id) ?? bucketCategories[0];

function ago(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
}

/** Our shared dream world. Live and private between the two of us when Supabase is set up. */
export function BucketList() {
  const auth = useMember();
  const board = useBucketBoard(auth);
  const [view, setView] = useState<"all" | "favs" | "done">("all");
  const [filter, setFilter] = useState<BucketCategoryId | "all">("all");
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<BucketItem | null>(null);
  const [burst, setBurst] = useState(0);
  const [pick, setPick] = useState<BucketItem | null>(null);
  const pickRef = useRef<HTMLDivElement>(null);

  const items = board.items;
  const done = items.filter((i) => i.status === "completed").length;
  const pct = items.length ? Math.round((done / items.length) * 100) : 0;
  const byPerson = (p: string) => items.filter((i) => i.created_by === p).length;
  const shown = items
    .filter((i) => (view === "favs" ? i.favourite : view === "done" ? i.status === "completed" : true))
    .filter((i) => filter === "all" || i.category === filter);

  const activity = useMemo(() => {
    const ev = items.flatMap((i) => {
      const a = [{ t: i.created_at, who: i.created_by, what: `pinned “${i.title}”` }];
      if (i.completed_at) a.push({ t: i.completed_at, who: i.completed_by ?? i.created_by, what: `lived “${i.title}”` });
      return a;
    });
    return ev.sort((a, b) => b.t.localeCompare(a.t)).slice(0, 6);
  }, [items]);

  const setStatus = async (i: BucketItem, s: BucketStatus) => {
    const ok = await board.setStatus(i.id, s);
    if (ok && s === "completed" && i.status !== "completed") setBurst(Date.now());
  };

  const whatNext = () => {
    const pool = items.filter((i) => i.status !== "completed");
    if (!pool.length) return;
    let n = 0;
    const spin = () => {
      setPick(pool[Math.floor(Math.random() * pool.length)]);
      if (++n < 9) setTimeout(spin, 70 + n * 25);
      else if (pickRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) animate(pickRef.current, { scale: [0.9, 1], duration: 500, ease: "outBack(1.6)" });
    };
    spin();
  };

  return (
    <div id="dreams" className="section-shell scroll-mt-20 py-20 sm:py-28">
      <Confetti fire={burst} />
      <SectionHeading kicker="Our future" title={bucketIntro.heading} sub={bucketIntro.sub} />

      {board.mode === "local" && (
        <p className="mx-auto mt-6 max-w-xl rounded-2xl border border-champagne/20 bg-champagne/5 px-4 py-3 text-center text-sm text-cream/70">
          Shared sync isn&apos;t switched on yet, so dreams are saved on <strong>this device only</strong>. Once Supabase is connected, this board is shared live between Arjun and Bhavishya.
        </p>
      )}

      {(board.mode === "signin" || board.mode === "outsider") && (
        <div className="mt-10">
          <SignInCard auth={auth} title="Our shared dream board" text="This board is private to Arjun and Bhavishya. Sign in with your email and it stays in sync on both your phones." />
        </div>
      )}

      {board.mode === "loading" && <div className="mx-auto mt-10 h-40 max-w-3xl animate-pulse rounded-3xl bg-cream/5" aria-label="Loading the dream board" />}

      {(board.mode === "live" || board.mode === "local") && (
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          {/* the board */}
          <div className="min-w-0 rounded-[2rem] border border-cream/10 p-4 shadow-soft sm:p-6" style={{ background: "radial-gradient(1200px 500px at 20% 0%, rgba(143,123,214,0.18), transparent), radial-gradient(rgba(232,201,143,0.06) 1px, transparent 1px) 0 0/22px 22px, #1b1838" }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-1 rounded-full bg-midnight-950/60 p-1" role="tablist" aria-label="Board view">
                {(
                  [
                    ["all", "All dreams"],
                    ["favs", "Favourites"],
                    ["done", "Lived"],
                  ] as const
                ).map(([id, label]) => (
                  <button key={id} type="button" role="tab" aria-selected={view === id} onClick={() => setView(id)} className={`min-h-[40px] rounded-full px-4 text-sm transition ${view === id ? "bg-champagne text-midnight-900" : "text-cream/70 hover:text-cream"}`}>
                    {label}
                  </button>
                ))}
              </div>
              <button type="button" className="btn-primary !min-h-[44px]" onClick={() => setAdding(true)}>
                <Plus className="h-4 w-4" /> Pin a new dream
              </button>
            </div>

            <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
              <button type="button" onClick={() => setFilter("all")} aria-pressed={filter === "all"} className={`min-h-[36px] shrink-0 rounded-full px-3 text-xs ${filter === "all" ? "bg-cream text-midnight-900" : "bg-cream/5 text-cream/70"}`}>
                Everywhere
              </button>
              {bucketCategories.map((c) => {
                const I = CAT_ICON[c.icon];
                return (
                  <button key={c.id} type="button" onClick={() => setFilter(c.id)} aria-pressed={filter === c.id} className={`flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs ${filter === c.id ? "bg-cream text-midnight-900" : "bg-cream/5 text-cream/70"}`}>
                    <I className="h-3.5 w-3.5" style={{ color: filter === c.id ? undefined : c.color }} /> {c.label}
                  </button>
                );
              })}
            </div>

            {board.error && (
              <p className="mt-4 rounded-xl bg-[#a33a4a]/20 px-4 py-2 text-sm text-[#f6c4cd]" role="alert">
                {board.error}
              </p>
            )}

            {shown.length === 0 ? (
              <div className="mt-10 flex flex-col items-center py-10 text-center">
                <Sparkles className="h-10 w-10 text-champagne/70" />
                <p className="mt-4 font-serif text-2xl text-cream">{view === "done" ? "No dreams lived yet — but they're coming." : view === "favs" ? "No favourites yet." : "This corner of our world is still empty."}</p>
                <p className="mt-2 text-sm text-cream/60">{view === "all" ? "Pin the first dream here." : "Tap the star on any dream to keep it close."}</p>
              </div>
            ) : (
              <ul className={`mt-6 grid gap-4 ${view === "done" ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                {shown.map((i, k) => (
                  <DreamCard key={i.id} item={i} tilt={((k * 53) % 5) - 2} compact={view === "done"} onStatus={(s) => setStatus(i, s)} onFav={() => board.patch(i.id, { favourite: !i.favourite })} onEdit={() => setEditing(i)} onRemove={() => window.confirm(`Remove “${i.title}” from our board?`) && board.remove(i.id)} />
                ))}
              </ul>
            )}
          </div>

          {/* side panel */}
          <aside className="space-y-4">
            <div className="rounded-3xl border border-cream/10 bg-midnight-800/60 p-5 text-center">
              <div className="relative mx-auto h-32 w-32">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
                  <circle cx={60} cy={60} r={52} fill="none" stroke="#2a2f5c" strokeWidth={10} />
                  <circle cx={60} cy={60} r={52} fill="none" stroke="url(#bl-g)" strokeWidth={10} strokeLinecap="round" strokeDasharray={`${(pct / 100) * 326.7} 326.7`} style={{ transition: "stroke-dasharray 1s ease" }} />
                  <defs>
                    <linearGradient id="bl-g">
                      <stop offset="0" stopColor="#e8c98f" />
                      <stop offset="1" stopColor="#c98a9b" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 grid place-items-center">
                  <p>
                    <span className="block font-serif text-3xl text-champagne">{done}</span>
                    <span className="text-[0.65rem] uppercase tracking-[0.2em] text-cream/60">of {items.length} lived</span>
                  </p>
                </div>
              </div>
              {board.mode === "live" ? (
                <div className="mt-4 flex justify-center gap-4 text-sm">
                  {(["Arjun", "Bhavishya"] as const).map((p) => (
                    <span key={p} className="flex items-center gap-2 text-cream/80">
                      <MemberAvatar who={p} size={28} /> {byPerson(p)} pinned
                    </span>
                  ))}
                </div>
              ) : null}
              {board.mode === "live" && auth.member && (
                <p className="mt-3 flex items-center justify-center gap-2 text-xs text-cream/50">
                  Signed in as {auth.member} ·{" "}
                  <button type="button" onClick={auth.signOut} className="inline-flex items-center gap-1 hover:text-champagne">
                    <LogOut className="h-3 w-3" /> sign out
                  </button>
                </p>
              )}
            </div>

            <div className="rounded-3xl border border-cream/10 bg-midnight-800/60 p-5 text-center">
              <p className="kicker">What should we do next?</p>
              <div ref={pickRef} className="mt-3 min-h-[3.5rem]" aria-live="polite">
                {pick ? <p className="font-hand text-2xl text-champagne">{pick.title}</p> : <p className="text-sm text-cream/55">Let the stars choose our next dream.</p>}
              </div>
              <button type="button" className="btn-ghost mt-3" onClick={whatNext} disabled={!items.some((i) => i.status !== "completed")}>
                <Shuffle className="h-4 w-4" /> Pick one for us
              </button>
            </div>

            <div className="rounded-3xl border border-cream/10 bg-midnight-800/60 p-5">
              <p className="kicker">Recent activity</p>
              <ul className="mt-3 space-y-3 text-sm">
                {activity.length === 0 && <li className="text-cream/50">Nothing yet.</li>}
                {activity.map((a, k) => (
                  <li key={k} className="flex items-start gap-2">
                    <MemberAvatar who={a.who as "Arjun"} size={24} />
                    <span className="text-cream/75">
                      <strong className="font-semibold text-cream">{a.who === "This device" ? "Someone" : a.who}</strong> {a.what}
                      <span className="block text-xs text-cream/40">{ago(a.t)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}

      <AddDream open={adding} onClose={() => setAdding(false)} onAdd={board.add} />
      <AddDream key={editing?.id ?? "none"} open={editing !== null} initial={editing} onClose={() => setEditing(null)} onAdd={(d) => board.edit(editing!.id, d)} />
    </div>
  );
}

function DreamCard({ item, tilt, compact, onStatus, onFav, onEdit, onRemove }: { item: BucketItem; tilt: number; compact: boolean; onStatus: (s: BucketStatus) => void; onFav: () => void; onEdit: () => void; onRemove: () => void }) {
  const c = cat(item.category);
  const CI = CAT_ICON[c.icon];
  const SI = STICKER[item.sticker] ?? Star;
  const lived = item.status === "completed";
  return (
    <li className="relative rounded-2xl bg-cream text-midnight-900 shadow-soft transition hover:-translate-y-0.5" style={{ rotate: `${tilt * 0.6}deg` }}>
      <div className="relative h-20 overflow-hidden rounded-t-2xl" style={{ background: `linear-gradient(135deg, ${c.color}, #fbf3e4)` }}>
        <svg viewBox="0 0 200 80" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
          <path d="M0,62 C40,48 80,70 120,56 C150,46 180,58 200,50 L200,80 L0,80 Z" fill="#fff" opacity={0.45} />
          <circle cx={170} cy={22} r={10} fill="#fff" opacity={0.6} />
        </svg>
        <span className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/80 text-midnight-900 shadow">
          <CI className="h-5 w-5" />
        </span>
        <span className="absolute bottom-2 right-3 grid h-8 w-8 place-items-center rounded-full bg-midnight-900/80 text-champagne">
          <SI className="h-4 w-4" />
        </span>
        {lived && (
          <span className="absolute right-3 top-3 rotate-[-8deg] rounded-md border-2 border-[#5f8f6f] bg-white/80 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-widest text-[#4f7d61]">
            Lived ✓
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start gap-2">
          <h3 className={`flex-1 font-hand text-2xl leading-tight ${lived ? "text-midnight-900/70" : ""}`}>{item.title}</h3>
          <button type="button" onClick={onFav} aria-pressed={item.favourite} aria-label={item.favourite ? "Remove from favourites" : "Add to favourites"} className="grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-midnight-900/5">
            <Star className={`h-5 w-5 ${item.favourite ? "fill-champagne-deep text-champagne-deep" : "text-midnight-700/40"}`} />
          </button>
        </div>
        {!compact && item.description && <p className="mt-1 text-sm text-midnight-700/80">{item.description}</p>}
        <p className="mt-1 text-[0.65rem] uppercase tracking-[0.15em] text-midnight-700/60">
          {c.label}
          {item.target_date ? ` · by ${new Date(item.target_date + "T00:00:00").toLocaleDateString("en-AU", { month: "short", year: "numeric" })}` : ""}
        </p>
        {!compact && (
          <div className="mt-3 flex gap-1 rounded-full bg-midnight-900/5 p-1" role="group" aria-label="Status">
            {STATUS.map((s) => (
              <button key={s.id} type="button" onClick={() => onStatus(s.id)} aria-pressed={item.status === s.id} className={`min-h-[32px] flex-1 rounded-full text-[0.7rem] font-semibold transition ${item.status === s.id ? (s.id === "completed" ? "bg-[#5f8f6f] text-white" : "bg-midnight-900 text-cream") : "text-midnight-700/70 hover:bg-midnight-900/5"}`}>
                {s.id === "completed" && item.status === s.id ? <Check className="mx-auto h-3.5 w-3.5" /> : s.label}
              </button>
            ))}
          </div>
        )}
        <div className="mt-3 flex items-center gap-2 text-xs text-midnight-700/70">
          <MemberAvatar who={item.created_by} size={22} />
          <span className="flex-1">
            {item.created_by === "This device" ? "Added on this device" : `Added by ${item.created_by}`}
            {lived && item.completed_by && item.completed_by !== "This device" ? ` · lived, ticked by ${item.completed_by}` : ""}
          </span>
          {!compact && (
            <button type="button" onClick={onEdit} aria-label={`Edit “${item.title}”`} className="grid h-8 w-8 place-items-center rounded-full text-midnight-700/40 hover:bg-midnight-900/5 hover:text-midnight-900">
              <Pencil className="h-4 w-4" />
            </button>
          )}
          {!compact && (
            <button type="button" onClick={onRemove} aria-label={`Remove “${item.title}”`} className="grid h-8 w-8 place-items-center rounded-full text-midnight-700/40 hover:bg-midnight-900/5 hover:text-[#a33a4a]">
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

function AddDream({ open, onClose, onAdd, initial = null }: { open: boolean; onClose: () => void; initial?: BucketItem | null; onAdd: (d: { title: string; description: string; category: BucketCategoryId; target_date: string | null; sticker: string }) => Promise<boolean> }) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [category, setCategory] = useState<BucketCategoryId>(initial?.category ?? "experiences");
  const [date, setDate] = useState(initial?.target_date ?? "");
  const [sticker, setSticker] = useState<string>(initial?.sticker ?? "star");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || !title.trim()) return;
    setBusy(true);
    const ok = await onAdd({ title, description, category, target_date: date || null, sticker });
    setBusy(false);
    if (ok) {
      if (!initial) {
        setTitle("");
        setDescription("");
        setDate("");
      }
      onClose();
    }
  };

  return (
    <Modal open={open} onClose={onClose} label={initial ? "Edit this dream" : "Pin a new dream"} className="bg-cream text-midnight-900">
      <form onSubmit={submit} className="space-y-4 px-6 pb-8 pt-12 sm:px-8">
        <p className="font-hand text-4xl text-[#7a2335]">{initial ? "Edit this dream" : "Pin a new dream"}</p>
        <div>
          <label htmlFor="d-title" className="text-sm font-semibold">
            What do we want to do?
          </label>
          <input id="d-title" required maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Watch the sunrise at the beach" className="mt-1 min-h-[48px] w-full rounded-xl border border-midnight-900/15 bg-white px-4 focus:border-rose-muted focus:outline-none" />
        </div>
        <div>
          <label htmlFor="d-desc" className="text-sm font-semibold">
            A little more about it <span className="font-normal text-midnight-700/60">(optional)</span>
          </label>
          <textarea id="d-desc" maxLength={600} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 w-full rounded-xl border border-midnight-900/15 bg-white px-4 py-3 focus:border-rose-muted focus:outline-none" />
        </div>
        <fieldset>
          <legend className="text-sm font-semibold">Where does it belong?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {bucketCategories.map((c) => {
              const I = CAT_ICON[c.icon];
              return (
                <button key={c.id} type="button" onClick={() => setCategory(c.id)} aria-pressed={category === c.id} className={`flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 text-xs ${category === c.id ? "border-midnight-900 bg-midnight-900 text-cream" : "border-midnight-900/15"}`}>
                  <I className="h-3.5 w-3.5" /> {c.label}
                </button>
              );
            })}
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="d-date" className="text-sm font-semibold">
              Someday by <span className="font-normal text-midnight-700/60">(optional)</span>
            </label>
            <input id="d-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 min-h-[48px] w-full rounded-xl border border-midnight-900/15 bg-white px-4 focus:border-rose-muted focus:outline-none" />
          </div>
          <fieldset>
            <legend className="text-sm font-semibold">A little sticker</legend>
            <div className="mt-1 flex flex-wrap gap-1">
              {bucketStickers.map((s) => {
                const I = STICKER[s];
                return (
                  <button key={s} type="button" onClick={() => setSticker(s)} aria-pressed={sticker === s} aria-label={`Sticker: ${s}`} className={`grid h-10 w-10 place-items-center rounded-full ${sticker === s ? "bg-midnight-900 text-champagne" : "bg-midnight-900/5"}`}>
                    <I className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
        <button type="submit" className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-midnight-900 px-6 font-semibold text-cream disabled:opacity-50" disabled={busy || !title.trim()} aria-busy={busy}>
          <Plus className="h-4 w-4" /> {busy ? "Saving…" : initial ? "Save changes" : "Pin it to our world"}
        </button>
      </form>
    </Modal>
  );
}
