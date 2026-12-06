"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { birthdayLetter } from "@/data/birthday";

/** The main birthday letter: a sealed envelope that opens into a handwritten page. */
export function BirthdayLetter() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <div className="section-shell py-20 sm:py-28">
      <SectionHeading kicker="Just for you" title={birthdayLetter.heading} />
      <div className="relative mx-auto mt-12 max-w-2xl">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.div key="env" exit={{ opacity: 0, y: -30, transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.5 } }} className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="group relative w-full max-w-md focus-visible:outline-none"
                aria-label={birthdayLetter.button}
              >
                <svg viewBox="0 0 400 270" className="w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-1 group-focus-visible:-translate-y-1" aria-hidden>
                  <rect x={10} y={20} width={380} height={240} rx={14} fill="#f3e4c8" />
                  <path d="M10,250 L200,140 L390,250 Z" fill="#ead6b2" />
                  <path d="M10,30 L200,160 L390,30" fill="none" stroke="#dcc39a" strokeWidth={2} />
                  <motion.path
                    d="M10,34 L200,165 L390,34 L390,26 Q390,20 384,20 L16,20 Q10,20 10,26 Z"
                    fill="#fbf3e4"
                    stroke="#e0c89c"
                    strokeWidth={1.5}
                  />
                  {/* wax seal */}
                  <circle cx={200} cy={160} r={30} fill="#a33a4a" />
                  <circle cx={200} cy={160} r={22} fill="none" stroke="#c2566a" strokeWidth={2} />
                  <text x={200} y={170} textAnchor="middle" fontSize={26} fill="#f6d3dc" style={{ fontFamily: "var(--font-hand), cursive" }}>
                    B
                  </text>
                  {/* pressed flowers */}
                  <g transform="translate(70,215)">
                    {[0, 72, 144, 216, 288].map((a) => (
                      <ellipse key={a} cx={0} cy={-7} rx={5} ry={8} fill="#c98a9b" transform={`rotate(${a})`} opacity={0.85} />
                    ))}
                    <circle r={3.5} fill="#e8c98f" />
                  </g>
                  <g transform="translate(330,220) scale(0.8)">
                    {[0, 72, 144, 216, 288].map((a) => (
                      <ellipse key={a} cx={0} cy={-7} rx={5} ry={8} fill="#b9a7e8" transform={`rotate(${a})`} opacity={0.85} />
                    ))}
                    <circle r={3.5} fill="#e8c98f" />
                  </g>
                  <text x={200} y={238} textAnchor="middle" fontSize={22} fill="#7a5a48" style={{ fontFamily: "var(--font-hand), cursive" }}>
                    For Bhavishya
                  </text>
                </svg>
              </button>
              <button type="button" className="btn-primary mt-8" onClick={() => setOpen(true)}>
                <Mail className="h-4 w-4" /> {birthdayLetter.button}
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="letter"
              initial={{ opacity: 0, y: 60, rotateX: reduce ? 0 : 25 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: reduce ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
              className="letter-paper relative rounded-2xl px-6 py-10 text-[#3b2f4a] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] sm:px-14 sm:py-14"
              style={{ transformPerspective: 1200 }}
              aria-label="Birthday letter from Arjun"
            >
              <div className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-[#a33a4a] font-hand text-xl text-blush shadow-md" aria-hidden>
                B
              </div>
              <p className="font-hand text-3xl text-[#7a2335] sm:text-4xl">{birthdayLetter.salutation}</p>
              <div className="mt-6 space-y-5 font-serif text-lg leading-[2rem] sm:text-xl">
                {birthdayLetter.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.6 + i * 0.12, duration: 0.6 }}
                    className={p.length < 40 ? "italic text-[#5b4a7a]" : ""}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>
              <div className="mt-10 text-right">
                <p className="font-serif text-lg italic">{birthdayLetter.signoff}</p>
                <p className="mt-1 font-hand text-4xl text-[#7a2335]">{birthdayLetter.name}</p>
              </div>
              <div className="mt-8 flex justify-center">
                <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-[#c9a25f]/50 px-5 py-2 text-sm font-semibold text-[#7a5a48] transition hover:bg-[#c9a25f]/10">
                  Fold the letter
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
