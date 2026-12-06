"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bucketCategories, bucketIntro, defaultBucketItems, type BucketCategoryId, type BucketItem } from "@/data/bucketList";
import { useLocalStorage } from "@/hooks/useLocalStorage";

const PIN = ["#c98a9b", "#e8c98f", "#8f7bd6", "#7fae8a"];

/** Our dream board. Saved on this device (see README for the limits of that). */
export function BucketList() {
  const [items, setItems, loaded] = useLocalStorage<BucketItem[]>("bhavishya-bucket-list", defaultBucketItems);
  const [filter, setFilter] = useState<BucketCategoryId | "all">("all");
  const [text, setText] = useState("");
  const [cat, setCat] = useState<BucketCategoryId>("experiences");

  const done = items.filter((i) => i.done).length;
  const shown = filter === "all" ? items : items.filter((i) => i.category === filter);

  const add = (e: FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setItems((prev) => [...prev, { id: `c${Date.now()}`, text: t.slice(0, 120), category: cat, done: false, custom: true }]);
    setText("");
  };
  const toggle = (id: string) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));
  const reset = () => {
    if (window.confirm("Reset the dream board to the original list? Anything you added will be removed.")) setItems(defaultBucketItems);
  };

  return (
    <div className="section-shell py-20 sm:py-28">
      <SectionHeading kicker="Our future" title={bucketIntro.heading} sub={bucketIntro.sub} />

      <div className="mx-auto mt-10 max-w-4xl rounded-[2rem] border border-[#c9a27a]/30 bg-[#2a2245] p-4 shadow-soft sm:p-8" style={{ backgroundImage: "radial-gradient(rgba(232,201,143,0.07) 1px, transparent 1px)", backgroundSize: "18px 18px" }}>
        {/* progress */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-cream/75" aria-live="polite">
            <span className="font-serif text-2xl text-champagne">{done}</span> of {items.length} dreams lived so far
          </p>
          <button type="button" onClick={reset} className="inline-flex min-h-[40px] items-center gap-1.5 text-xs text-cream/50 hover:text-cream">
            <RotateCcw className="h-3.5 w-3.5" /> Reset board
          </button>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-cream/10" role="progressbar" aria-valuenow={done} aria-valuemin={0} aria-valuemax={items.length} aria-label="Dreams completed">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-champagne to-rose-muted" animate={{ width: items.length ? `${(done / items.length) * 100}%` : "0%" }} />
        </div>

        {/* add */}
        <form onSubmit={add} className="mt-6 grid gap-2 sm:grid-cols-[1fr_auto_auto]">
          <label className="sr-only" htmlFor="bucket-text">
            New dream
          </label>
          <input
            id="bucket-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add something we'll do together…"
            maxLength={120}
            className="min-h-[48px] rounded-full border border-cream/15 bg-midnight-950/60 px-5 text-cream placeholder:text-cream/40 focus:border-champagne focus:outline-none"
          />
          <label className="sr-only" htmlFor="bucket-cat">
            Category
          </label>
          <select id="bucket-cat" value={cat} onChange={(e) => setCat(e.target.value as BucketCategoryId)} className="min-h-[48px] rounded-full border border-cream/15 bg-midnight-950/60 px-4 text-sm text-cream focus:border-champagne focus:outline-none">
            {bucketCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          <button type="submit" className="btn-primary" disabled={!text.trim()}>
            <Plus className="h-4 w-4" /> Add
          </button>
        </form>

        {/* filters */}
        <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {[{ id: "all" as const, label: "Everything" }, ...bucketCategories].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setFilter(c.id)}
              aria-pressed={filter === c.id}
              className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-3 text-xs transition ${filter === c.id ? "bg-champagne text-midnight-900" : "bg-cream/5 text-cream/70 hover:bg-cream/10"}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* board */}
        <ul className={`mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${loaded ? "" : "opacity-0"}`}>
          <AnimatePresence initial={false}>
            {shown.map((item, i) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                style={{ rotate: `${((i * 53) % 5) - 2}deg` }}
                className={`relative rounded-lg p-4 pt-6 shadow-soft ${item.done ? "bg-[#e6f0ea]" : "bg-cream"} text-midnight-900`}
              >
                <span className="absolute left-1/2 top-1.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full shadow" style={{ background: PIN[i % PIN.length] }} aria-hidden />
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-pressed={item.done}
                    aria-label={item.done ? `Mark "${item.text}" as not done yet` : `Mark "${item.text}" as done`}
                    className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition ${item.done ? "border-[#5f8f6f] bg-[#5f8f6f] text-cream" : "border-midnight-900/30 hover:border-rose-muted"}`}
                  >
                    {item.done && <Check className="h-4 w-4" />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className={`font-hand text-xl leading-snug ${item.done ? "text-midnight-900/60 line-through decoration-rose-muted/60" : ""}`}>{item.text}</p>
                    <p className="mt-1 text-[0.65rem] uppercase tracking-[0.15em] text-midnight-700/60">{bucketCategories.find((c) => c.id === item.category)?.label}</p>
                  </div>
                  {item.custom && (
                    <button type="button" onClick={() => remove(item.id)} aria-label={`Remove "${item.text}"`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-midnight-700/50 hover:bg-midnight-900/5 hover:text-[#a33a4a]">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {shown.length === 0 && <p className="mt-8 text-center text-sm text-cream/60">Nothing here yet — add the first one above.</p>}
        <p className="mt-6 text-center text-xs text-cream/40">Saved on this device and browser. Changes don&apos;t sync between phones.</p>
      </div>
    </div>
  );
}
