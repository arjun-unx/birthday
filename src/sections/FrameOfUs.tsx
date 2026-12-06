"use client";

import { animate } from "animejs";
import { Bookmark, BookmarkCheck, Download, Expand, Heart, Printer } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { FrameArt } from "@/components/frame/FrameArt";
import { usePrint } from "@/components/print/PrintProvider";
import { Modal } from "@/components/ui/Modal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Expression } from "@/components/illustrations/Character";
import { frameBackgrounds, frameExpressions, frameIntro, frameThemes, type FrameBg, type FrameThemeId } from "@/data/frames";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { svgToPng } from "@/utils/svgExport";

interface Fav {
  theme: FrameThemeId;
  bg: FrameBg;
  expression: Expression;
}

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function FrameOfUs() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [themeId, setThemeId] = useState<FrameThemeId>("confession");
  const [bg, setBg] = useState<FrameBg>("sunset");
  const [expression, setExpression] = useState<Expression>("happy");
  const [hidden, setHidden] = useState(false);
  const [full, setFull] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [fav, setFav] = useLocalStorage<Fav | null>("bhavishya-frame-favourite", null);
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLButtonElement>(null);
  const { print } = usePrint();
  const theme = frameThemes.find((t) => t.id === themeId)!;
  const isFav = fav?.theme === themeId && fav.bg === bg && fav.expression === expression;

  const pickTheme = (id: FrameThemeId) => {
    const t = frameThemes.find((x) => x.id === id)!;
    setThemeId(id);
    setBg(t.defaultBg);
    setHidden(false);
  };

  // a little zoom + date reveal whenever the composition changes
  useEffect(() => {
    if (!bookOpen || !wrap.current || reduceMotion()) return;
    const a = animate(wrap.current, { scale: [0.97, 1], opacity: [0.6, 1], duration: 600, ease: "outCubic" });
    const d = wrap.current.querySelector(".frame-date");
    const b = d ? animate(d, { opacity: [0, 1], duration: 1200, delay: 300 }) : null;
    return () => {
      a.revert();
      b?.revert();
    };
  }, [themeId, bg, expression, bookOpen]);

  useEffect(() => {
    if (!hidden || !wrap.current || reduceMotion()) return;
    const h = wrap.current.querySelector(".frame-hidden");
    if (!h) return;
    const a = animate(h, { opacity: [0, 1], scale: [0.9, 1], duration: 700, ease: "outBack(1.4)" });
    return () => {
      a.revert();
    };
  }, [hidden]);

  const openBook = () => {
    if (!cover.current || reduceMotion()) return setBookOpen(true);
    animate(cover.current, { rotateY: [0, -165], opacity: [1, 0], duration: 1300, ease: "inOutCubic", onComplete: () => setBookOpen(true) });
  };

  const download = useCallback(async () => {
    if (!svgRef.current) return;
    setBusy(true);
    setStatus(null);
    try {
      const ok = await svgToPng(svgRef.current, `Frame-of-Us-${themeId}.png`);
      setStatus(ok ? { kind: "ok", text: "Saved as an image." } : { kind: "err", text: "This browser couldn't create the image. Try Print instead." });
    } catch {
      setStatus({ kind: "err", text: "This browser couldn't create the image. Try Print instead." });
    } finally {
      setBusy(false);
    }
  }, [themeId]);

  const doPrint = () =>
    print(
      <div className="print-frame">
        <FrameArt theme={theme} bg={bg} expression={expression} showHidden={hidden} uid={`${uid}p`} />
      </div>,
      "Frame of Us",
    );

  const saveFav = () => {
    setFav({ theme: themeId, bg, expression });
    setStatus({ kind: "ok", text: "Saved as your favourite frame." });
  };
  const loadFav = () => {
    if (!fav) return;
    setThemeId(fav.theme);
    setBg(fav.bg);
    setExpression(fav.expression);
  };

  return (
    <div id="frame" className="section-shell scroll-mt-20 py-20 sm:py-28">
      <SectionHeading kicker="A keepsake" title={frameIntro.heading} sub={frameIntro.sub} />
      <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-12">
        {/* the frame, which opens like a little storybook */}
        <div className="relative mx-auto w-full max-w-md [perspective:1600px]">
          <div ref={wrap} className="relative overflow-hidden rounded-xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
            <FrameArt ref={svgRef} theme={theme} bg={bg} expression={expression} showHidden={hidden} uid={uid} />
            {bookOpen && (
              <button
                type="button"
                onClick={() => setHidden((h) => !h)}
                aria-pressed={hidden}
                aria-label={hidden ? "Hide the secret message" : "Reveal a hidden message"}
                className="absolute bottom-[16%] right-[9%] grid h-11 w-11 place-items-center rounded-full bg-[#fffaf0]/90 text-rose-muted shadow-md transition hover:scale-110"
              >
                <Heart className={`h-5 w-5 ${hidden ? "fill-rose-muted" : "animate-pulse"}`} />
              </button>
            )}
          </div>
          {!bookOpen && (
            <button
              ref={cover}
              type="button"
              onClick={openBook}
              className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border-4 border-[#c9a25f] bg-gradient-to-br from-[#5b2a3a] via-[#7a2335] to-[#4a1a2a] text-center shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] [transform-origin:left_center]"
              aria-label="Open the Frame of Us storybook"
            >
              <span className="text-champagne">✦ ✦ ✦</span>
              <span className="mt-4 font-serif text-4xl text-cream">Frame of Us</span>
              <span className="mt-2 font-hand text-2xl text-champagne">a little storybook</span>
              <span className="mt-10 rounded-full border border-champagne/60 px-5 py-2 text-sm text-champagne">Tap to open</span>
            </button>
          )}
        </div>

        {/* controls */}
        <div className={`min-w-0 ${bookOpen ? "" : "pointer-events-none opacity-40"}`} aria-hidden={!bookOpen}>
          <fieldset>
            <legend className="kicker">Theme</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {frameThemes.map((t) => (
                <button key={t.id} type="button" onClick={() => pickTheme(t.id)} aria-pressed={t.id === themeId} className={`min-h-[48px] rounded-2xl border px-3 text-sm transition ${t.id === themeId ? "border-champagne bg-champagne/15 text-champagne" : "border-cream/15 text-cream/75 hover:border-cream/40"}`}>
                  {t.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="kicker">Background</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {frameBackgrounds.map((b) => (
                <button key={b.id} type="button" onClick={() => setBg(b.id)} aria-pressed={b.id === bg} className={`flex min-h-[44px] items-center gap-2 rounded-full border px-3 text-sm ${b.id === bg ? "border-champagne text-champagne" : "border-cream/15 text-cream/75"}`}>
                  <span className="h-5 w-5 rounded-full" style={{ background: `linear-gradient(${b.sky.join(",")})` }} aria-hidden />
                  {b.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="kicker">Expressions</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {frameExpressions.map((e) => (
                <button key={e.id} type="button" onClick={() => setExpression(e.id)} aria-pressed={e.id === expression} className={`min-h-[44px] rounded-full border px-4 text-sm ${e.id === expression ? "border-champagne text-champagne" : "border-cream/15 text-cream/75"}`}>
                  {e.label}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="mt-8 flex flex-wrap gap-2">
            <button type="button" className="btn-ghost" onClick={() => setHidden((h) => !h)} aria-pressed={hidden}>
              <Heart className="h-4 w-4" /> {hidden ? "Hide message" : "Reveal hidden message"}
            </button>
            <button type="button" className="btn-ghost" onClick={() => setFull(true)}>
              <Expand className="h-4 w-4" /> Full screen
            </button>
            <button type="button" className="btn-ghost" onClick={download} disabled={busy} aria-busy={busy}>
              <Download className="h-4 w-4" /> {busy ? "Preparing…" : "Download image"}
            </button>
            <button type="button" className="btn-ghost" onClick={doPrint}>
              <Printer className="h-4 w-4" /> Print
            </button>
            <button type="button" className="btn-ghost" onClick={saveFav} aria-pressed={isFav}>
              {isFav ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />} {isFav ? "Your favourite" : "Save as favourite"}
            </button>
            {fav && !isFav && (
              <button type="button" className="btn-ghost" onClick={loadFav}>
                <BookmarkCheck className="h-4 w-4" /> Show my favourite
              </button>
            )}
          </div>
          <p className="mt-3 min-h-[1.25rem] text-sm" role="status">
            {status && <span className={status.kind === "ok" ? "text-[#9fd3b0]" : "text-[#f2a7b4]"}>{status.text}</span>}
          </p>
        </div>
      </div>

      <Modal open={full} onClose={() => setFull(false)} label="Frame of Us, full screen" className="bg-transparent sm:max-w-xl">
        <div className="p-2 sm:p-0">
          <FrameArt theme={theme} bg={bg} expression={expression} showHidden={hidden} uid={`${uid}f`} />
        </div>
      </Modal>
    </div>
  );
}
