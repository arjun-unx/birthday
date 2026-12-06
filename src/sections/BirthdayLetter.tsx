"use client";

import { animate, createTimeline, stagger } from "animejs";
import { ArrowUp, Check, Copy, Download, FastForward, Gift, Printer, RotateCcw, Share2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { LetterPrint } from "@/components/letter/LetterPrint";
import { usePrint } from "@/components/print/PrintProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Confetti } from "@/components/ui/Confetti";
import { birthdayLetter as L } from "@/data/birthday";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { downloadLetterPdf } from "@/utils/letterPdf";

type Stage = "front" | "back" | "opening" | "reading" | "received";

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function letterAsText() {
  return [L.date, `To ${L.recipient}`, "", L.salutation, "", ...L.paragraphs.flatMap((p) => [p, ""]), L.signoff, L.name].join("\n");
}

/** The main birthday letter: a multi-stage envelope, a readable letter, and ways to keep it. */
export function BirthdayLetter() {
  const [stage, setStage] = useState<Stage>("front");
  const [received, setReceived] = useLocalStorage<boolean>("bhavishya-letter-received", false);
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState<"pdf" | null>(null);
  const [burst, setBurst] = useState(0);
  const scene = useRef<HTMLDivElement>(null);
  const article = useRef<HTMLElement>(null);
  const { print } = usePrint();

  // 1–2. The envelope arrives and settles when it scrolls into view.
  useEffect(() => {
    const el = scene.current;
    if (!el || reduceMotion()) return;
    const card = el.querySelector(".env-card");
    let anim: ReturnType<typeof animate> | null = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && card) {
          anim = animate(card, { translateY: [-120, 0], rotate: [-14, -3, 1, 0], opacity: [0, 1], duration: 1600, ease: "outElastic(1, .7)" });
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      anim?.revert();
    };
  }, []);

  const flip = () => {
    const card = scene.current?.querySelector(".env-card");
    if (!card || reduceMotion()) return setStage("back");
    animate(card, { rotateY: [0, 180], duration: 900, ease: "inOutCubic", onComplete: () => setStage("back") });
  };

  // 3–7. Break the seal, open the flap, slide the letter out, unfold it.
  const breakSeal = useCallback(() => {
    if (stage !== "back") return;
    setStage("opening");
    const el = scene.current;
    if (!el || reduceMotion()) return setStage("reading");
    const q = (s: string) => el.querySelectorAll(s);
    const tl = createTimeline({ onComplete: () => setStage("reading") });
    tl.add(q(".seal"), { scale: [1, 1.18, 1], duration: 360, ease: "inOutSine" })
      .add(q(".seal-left"), { translateX: -26, translateY: 60, rotate: -40, opacity: 0, duration: 700, ease: "inQuad" })
      .add(q(".seal-right"), { translateX: 26, translateY: 60, rotate: 40, opacity: 0, duration: 700, ease: "inQuad" }, "<<")
      .add(q(".env-flap"), { rotateX: [0, 180], duration: 800, ease: "inOutCubic" }, "-=300")
      .add(q(".env-paper"), { translateY: ["0%", "-62%"], duration: 900, ease: "outCubic" }, "-=150")
      .add(q(".env-body"), { translateY: [0, 140], opacity: [1, 0], duration: 700, ease: "inQuad" }, "+=100")
      .add(q(".env-paper"), { translateY: "-20%", scaleY: [0.42, 1], scaleX: [0.9, 1], duration: 900, ease: "outBack(1.2)" }, "<<");
  }, [stage]);

  // 8–9. First line, then the whole letter, then the signature draws itself.
  useEffect(() => {
    if (stage !== "reading" || !article.current) return;
    const a = article.current;
    a.scrollIntoView({ block: "start", behavior: reduceMotion() ? "auto" : "smooth" });
    if (reduceMotion()) return;
    const tl = createTimeline();
    tl.add(a.querySelectorAll(".lt-first"), { opacity: [0, 1], translateY: [10, 0], duration: 900, ease: "outCubic" })
      .add(a.querySelectorAll(".lt-p"), { opacity: [0, 1], translateY: [10, 0], duration: 700, delay: stagger(110), ease: "outCubic" }, "+=200")
      .add(a.querySelectorAll(".lt-sign-path"), { strokeDashoffset: [600, 0], duration: 1600, ease: "inOutSine" }, "-=200");
    return () => {
      tl.revert();
    };
  }, [stage]);

  const skip = () => setStage("reading");

  const receive = () => {
    const a = article.current;
    const finish = () => {
      setReceived(true);
      setStage("received");
      setBurst(Date.now());
    };
    if (!a || reduceMotion()) return finish();
    animate(a, { scale: [1, 0.96, 1], duration: 700, ease: "inOutSine", onComplete: finish });
  };

  const onPdf = async () => {
    setBusy("pdf");
    setStatus(null);
    try {
      const ok = await downloadLetterPdf();
      setStatus(ok ? { kind: "ok", text: "Your letter has been saved as a PDF." } : { kind: "err", text: "The PDF couldn't be created. Try Print → Save as PDF instead." });
    } catch {
      setStatus({ kind: "err", text: "The PDF couldn't be created on this device. Try Print → Save as PDF instead." });
    } finally {
      setBusy(null);
    }
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(letterAsText());
      setStatus({ kind: "ok", text: "The letter has been copied." });
    } catch {
      setStatus({ kind: "err", text: "Copying isn't allowed here. You can select the text and copy it instead." });
    }
  };

  const onShare = async () => {
    const url = window.location.origin;
    try {
      if (navigator.share) {
        await navigator.share({ title: "For Bhavishya, On December 7", url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus({ kind: "ok", text: "Link copied." });
    } catch (e) {
      if ((e as Error)?.name !== "AbortError") setStatus({ kind: "err", text: "Sharing isn't available here." });
    }
  };

  const readAgain = () => setStage("reading");
  const restart = () => setStage("front");

  const showEnvelope = stage === "front" || stage === "back" || stage === "opening";

  return (
    <div id="letter" className="section-shell scroll-mt-20 py-20 sm:py-28">
      <Confetti fire={burst} />
      <SectionHeading kicker="Just for you" title={L.heading} sub={received && stage === "front" ? "It's yours to keep. Open it again anytime." : undefined} />

      {showEnvelope && (
        <div className="mx-auto mt-12 flex max-w-xl flex-col items-center">
          <div ref={scene} className="relative w-full max-w-md [perspective:1400px]" style={{ aspectRatio: "3 / 2" }}>
            <div className="env-card absolute inset-0 [transform-style:preserve-3d]" style={{ transform: stage === "front" ? undefined : "rotateY(180deg)" }}>
              {/* FRONT: address, stamp, sender */}
              <button
                type="button"
                onClick={flip}
                disabled={stage !== "front"}
                aria-label="Turn the envelope over"
                className="absolute inset-0 [backface-visibility:hidden] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-2xl"
              >
                <svg viewBox="0 0 420 280" className="h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]" aria-hidden>
                  <rect x={4} y={4} width={412} height={272} rx={16} fill="#f6ead3" />
                  <rect x={4} y={4} width={412} height={272} rx={16} fill="none" stroke="#e2cda6" strokeWidth={2} />
                  {/* airmail border */}
                  <rect x={14} y={14} width={392} height={252} rx={10} fill="none" stroke="#c98a9b" strokeWidth={5} strokeDasharray="14 10" opacity={0.55} />
                  {/* stamp */}
                  <g transform="translate(320,34)">
                    <rect width={66} height={78} fill="#fffaf0" stroke="#d9c49d" strokeWidth={2} strokeDasharray="3 3" />
                    <rect x={7} y={7} width={52} height={64} fill="#1f2a5c" />
                    <path d="M33,22 l4,9 l10,1 l-7,7 l2,10 l-9,-5 l-9,5 l2,-10 l-7,-7 l10,-1 z" fill="#e8c98f" />
                    <text x={33} y={64} textAnchor="middle" fontSize={8} fill="#e8c98f" fontFamily="serif">07·12·26</text>
                    <circle cx={8} cy={70} r={22} fill="none" stroke="#7a5a48" strokeWidth={1.2} opacity={0.45} />
                  </g>
                  <text x={40} y={60} fontSize={15} fill="#8a6a58" style={{ fontFamily: "var(--font-hand), cursive" }}>
                    From: {L.sender}
                  </text>
                  <text x={210} y={150} textAnchor="middle" fontSize={40} fill="#7a2335" style={{ fontFamily: "var(--font-hand), cursive" }}>
                    {L.recipient}
                  </text>
                  {L.address.map((line, i) => (
                    <text key={i} x={210} y={186 + i * 24} textAnchor="middle" fontSize={19} fill="#7a5a48" style={{ fontFamily: "var(--font-hand), cursive" }}>
                      {line}
                    </text>
                  ))}
                  <path d="M120,160 q90,10 180,0" stroke="#d6ba80" strokeWidth={1.2} fill="none" />
                  {/* tiny illustrations */}
                  <g transform="translate(46,226)">
                    {[0, 72, 144, 216, 288].map((a) => (
                      <ellipse key={a} cx={0} cy={-7} rx={5} ry={8} fill="#c98a9b" transform={`rotate(${a})`} opacity={0.85} />
                    ))}
                    <circle r={3.5} fill="#e8c98f" />
                  </g>
                  <path d="M80,236 c-4,-6 -14,-2 -9,5 l9,8 l9,-8 c5,-7 -5,-11 -9,-5 z" fill="#c98a9b" opacity={0.7} />
                </svg>
                <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs uppercase tracking-[0.25em] text-cream/60">Tap to turn it over</span>
              </button>

              {/* BACK: flap, ribbon, wax seal */}
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div className="env-paper absolute inset-x-[8%] top-[8%] h-[84%] rounded-md bg-[#fffaf0] shadow-md" style={{ transformOrigin: "50% 100%" }}>
                  <div className="h-full w-full rounded-md bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_15px,rgba(201,162,95,0.25)_16px)] opacity-70" />
                  <p className="absolute inset-x-0 top-6 text-center font-hand text-2xl text-[#7a2335]">{L.salutation}</p>
                </div>
                <svg viewBox="0 0 420 280" className="env-body absolute inset-0 h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]" aria-hidden>
                  <path d="M4,20 Q4,4 20,4 L400,4 Q416,4 416,20 L416,260 Q416,276 400,276 L20,276 Q4,276 4,260 Z M4,20 L210,170 L416,20" fill="#efdfc0" />
                  <path d="M4,276 L190,150 M416,276 L230,150" stroke="#dcc39a" strokeWidth={2} />
                  <rect x={0} y={130} width={420} height={18} fill="#c98a9b" opacity={0.85} />
                </svg>
                <svg viewBox="0 0 420 280" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
                  <g className="env-flap" style={{ transformOrigin: "50% 1.6%", transformBox: "view-box" }}>
                    <path d="M4,20 Q4,4 20,4 L400,4 Q416,4 416,20 L210,172 Z" fill="#f6ead3" stroke="#e0c89c" strokeWidth={1.5} />
                  </g>
                </svg>
                <button
                  type="button"
                  onClick={breakSeal}
                  disabled={stage !== "back"}
                  aria-label="Break the wax seal"
                  className="seal absolute left-1/2 top-[61%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                >
                  {stage === "back" && <span className="absolute inset-0 animate-ping rounded-full bg-champagne/30" />}
                  <svg viewBox="0 0 80 80" className="relative h-full w-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]" aria-hidden>
                    <g className="seal-left" style={{ transformBox: "fill-box", transformOrigin: "100% 50%" }}>
                      <path d="M40,6 C20,4 6,20 6,40 C6,60 20,76 40,74 L36,52 L42,40 L36,26 Z" fill="#a33a4a" />
                    </g>
                    <g className="seal-right" style={{ transformBox: "fill-box", transformOrigin: "0% 50%" }}>
                      <path d="M40,6 C60,4 74,20 74,40 C74,60 60,76 40,74 L36,52 L42,40 L36,26 Z" fill="#b2475a" />
                    </g>
                    <circle cx={40} cy={40} r={22} fill="none" stroke="#d76b80" strokeWidth={2} opacity={0.7} />
                    <text x={40} y={50} textAnchor="middle" fontSize={28} fill="#f6d3dc" style={{ fontFamily: "var(--font-hand), cursive" }}>
                      B
                    </text>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
            {stage === "front" && (
              <button type="button" className="btn-primary" onClick={flip}>
                Turn it over
              </button>
            )}
            {stage === "back" && (
              <button type="button" className="btn-primary" onClick={breakSeal}>
                Break the seal
              </button>
            )}
            <button type="button" className="btn-ghost" onClick={skip}>
              <FastForward className="h-4 w-4" /> Skip to the letter
            </button>
          </div>
        </div>
      )}

      {(stage === "reading" || stage === "received") && (
        <div className="mx-auto mt-12 max-w-2xl">
          <article
            ref={article}
            className="letter-paper relative scroll-mt-24 rounded-2xl px-6 py-10 text-[#3b2f4a] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] sm:px-14 sm:py-14"
            aria-label="Birthday letter from Arjun"
          >
            <div className="flex items-start justify-between gap-4 text-sm text-[#7a5a48]">
              <p className="font-hand text-xl">To {L.recipient}</p>
              <p className="font-serif italic">{L.date}</p>
            </div>
            <p className="lt-first mt-8 font-hand text-3xl text-[#7a2335] sm:text-4xl">{L.salutation}</p>
            <div className="mt-6 space-y-5 font-serif text-lg leading-[2rem] sm:text-xl">
              {L.paragraphs.map((p, i) => (
                <p key={i} className={`lt-p ${p.length < 60 ? "italic text-[#5b4a7a]" : ""}`}>
                  {p}
                </p>
              ))}
            </div>
            <div className="lt-p mt-10 text-right">
              <p className="font-serif text-lg italic">{L.signoff}</p>
              <div className="relative ml-auto mt-1 w-48">
                <p className="font-hand text-5xl text-[#7a2335]">{L.name}</p>
                <svg viewBox="0 0 200 30" className="-mt-2 w-full" aria-hidden>
                  <path className="lt-sign-path" d="M10,18 C50,30 90,4 130,14 C150,19 170,22 192,8" stroke="#7a2335" strokeWidth={2} fill="none" strokeLinecap="round" strokeDasharray="600" strokeDashoffset="0" />
                </svg>
              </div>
            </div>
          </article>

          {stage === "reading" && (
            <div className="mt-8 flex flex-col items-center gap-3">
              <button type="button" className="btn-primary text-base" onClick={receive}>
                <Gift className="h-4 w-4" /> Receive Your Letter
              </button>
              <button type="button" onClick={restart} className="text-xs text-cream/50 hover:text-champagne">
                Watch the envelope open again
              </button>
            </div>
          )}

          {stage === "received" && (
            <div className="mt-8 rounded-3xl border border-champagne/25 bg-midnight-800/60 p-6 text-center" style={{ animation: "gate-rise .8s ease both" }}>
              <p className="flex items-center justify-center gap-2 font-serif text-2xl text-champagne">
                <Check className="h-5 w-5" /> Letter received — it&apos;s yours to keep.
              </p>
              <p className="mt-2 text-sm text-cream/60">It stays here whenever you come back, and in your keepsakes.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <button type="button" className="btn-ghost" onClick={onPdf} disabled={busy === "pdf"} aria-busy={busy === "pdf"}>
                  <Download className="h-4 w-4" /> {busy === "pdf" ? "Preparing PDF…" : "Download PDF"}
                </button>
                <button type="button" className="btn-ghost" onClick={() => print(<LetterPrint />, "A Letter for Bhavishya")}>
                  <Printer className="h-4 w-4" /> Print
                </button>
                <button type="button" className="btn-ghost" onClick={onCopy}>
                  <Copy className="h-4 w-4" /> Copy text
                </button>
                <button type="button" className="btn-ghost" onClick={onShare}>
                  <Share2 className="h-4 w-4" /> Share link
                </button>
                <button type="button" className="btn-ghost" onClick={readAgain}>
                  <RotateCcw className="h-4 w-4" /> Read again
                </button>
                <a href="#home" className="btn-ghost">
                  <ArrowUp className="h-4 w-4" /> Back to your birthday
                </a>
              </div>
              <p className="mt-4 min-h-[1.25rem] text-sm" role="status">
                {status && <span className={status.kind === "ok" ? "text-[#9fd3b0]" : "text-[#f2a7b4]"}>{status.text}</span>}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
