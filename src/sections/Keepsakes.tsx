"use client";

import { BookHeart, Clapperboard, Download, Frame, Heart, Mail, Printer, ScrollText, Sparkles } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { BirthdayCard } from "@/components/keepsake/BirthdayCard";
import { usePrint } from "@/components/print/PrintProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasonCategories } from "@/data/reasons";
import { svgToPng } from "@/utils/svgExport";

const CARD_MESSAGES = [
  "May this year be as kind to you as you are to everyone else.",
  "Twenty-four looks beautiful on you. I can't wait to see what you do with it.",
  "Wherever you are today, you are so loved.",
];

function favouriteReason(): string | null {
  try {
    const s = JSON.parse(localStorage.getItem("bhavishya-lanterns") || "{}") as { favs?: string[] };
    const key = s.favs?.[0];
    if (!key) return null;
    const [cat, idx] = key.split(":");
    return reasonCategories.find((c) => c.id === cat)?.reasons[Number(idx)] ?? null;
  } catch {
    return null;
  }
}

/** Everything worth keeping, in one place — plus a personalised birthday card. */
export function Keepsakes() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [fav, setFav] = useState<string | null>(null);
  const [msg, setMsg] = useState(0);
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const card = useRef<SVGSVGElement>(null);
  const { print } = usePrint();

  useEffect(() => {
    const update = () => setFav(favouriteReason());
    update();
    window.addEventListener("focus", update);
    const t = setInterval(update, 4000);
    return () => {
      window.removeEventListener("focus", update);
      clearInterval(t);
    };
  }, []);

  const items = [
    { href: "#letter", icon: Mail, title: "Your birthday letter", text: "Read it again, download it as a PDF, or print it." },
    { href: "#surprise", icon: ScrollText, title: "The final message", text: "The last letter, and the ending you can replay." },
    { href: "#reasons", icon: Heart, title: "Your favourite reason", text: fav ? `“${fav}”` : "Tap the heart on any reason to keep it here." },
    { href: "#frame", icon: Frame, title: "Your favourite frame", text: "Your saved Frame of Us, ready to print or download." },
    { href: "#sky", icon: Sparkles, title: "Our star map", text: "The real sky over Chennai on 26 January 2019." },
    { href: "#story", icon: Clapperboard, title: "The Story of Us", text: "Watch any chapter again, like a little film." },
  ];

  const download = async () => {
    if (!card.current) return;
    setBusy(true);
    setStatus(null);
    try {
      const ok = await svgToPng(card.current, "Birthday-card-for-Bhavishya.png", 1500, 2100);
      setStatus(ok ? "Your card has been saved as an image." : "This browser couldn't create the image — try Print instead.");
    } catch {
      setStatus("This browser couldn't create the image — try Print instead.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div id="keepsakes" className="section-shell scroll-mt-20 py-20 sm:py-24">
      <SectionHeading kicker="Yours to keep" title="Your Keepsakes" sub="Everything you might want to come back to — months and years from now." />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.title}>
            <a href={it.href} className="group flex h-full gap-4 rounded-3xl border border-cream/10 bg-midnight-800/50 p-5 transition hover:-translate-y-0.5 hover:border-champagne/40">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-champagne/15 text-champagne">
                <it.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-serif text-xl text-cream group-hover:text-champagne">{it.title}</span>
                <span className="mt-1 block text-sm text-cream/65">{it.text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-16 grid items-center gap-8 lg:grid-cols-[minmax(0,360px)_1fr]">
        <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]">
          <BirthdayCard ref={card} message={CARD_MESSAGES[msg]} uid={uid} />
        </div>
        <div>
          <p className="kicker flex items-center gap-2">
            <BookHeart className="h-4 w-4" /> A birthday card, just for you
          </p>
          <h3 className="mt-3 font-serif text-3xl text-cream">Choose a message, then keep it</h3>
          <div className="mt-5 space-y-2">
            {CARD_MESSAGES.map((m, i) => (
              <button key={m} type="button" onClick={() => setMsg(i)} aria-pressed={msg === i} className={`block w-full rounded-2xl border px-4 py-3 text-left font-hand text-xl transition ${msg === i ? "border-champagne bg-champagne/10 text-champagne" : "border-cream/10 text-cream/75 hover:border-cream/30"}`}>
                {m}
              </button>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" className="btn-ghost" onClick={download} disabled={busy} aria-busy={busy}>
              <Download className="h-4 w-4" /> {busy ? "Preparing…" : "Download card"}
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() =>
                print(
                  <div className="print-frame">
                    <BirthdayCard message={CARD_MESSAGES[msg]} uid={`${uid}p`} />
                  </div>,
                  "Birthday card for Bhavishya",
                )
              }
            >
              <Printer className="h-4 w-4" /> Print card
            </button>
          </div>
          <p className="mt-3 min-h-[1.25rem] text-sm text-[#9fd3b0]" role="status">
            {status}
          </p>
        </div>
      </div>
    </div>
  );
}
