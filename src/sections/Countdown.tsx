"use client";

import { motion } from "framer-motion";
import { Clock, PartyPopper } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { countdownCopy } from "@/data/birthday";
import { BIRTHDAY_END_MS, BIRTHDAY_START_MS, site } from "@/data/site";
import { useServerClock } from "@/hooks/useServerClock";
import { formatInZone, formatTime, pad2, remainingUntil } from "@/utils/time";

type Phase = "before" | "during" | "after";

export function Countdown() {
  const now = useServerClock(1000);
  const phase: Phase | null = now === null ? null : now < BIRTHDAY_START_MS ? "before" : now < BIRTHDAY_END_MS ? "during" : "after";
  const left = now === null ? null : remainingUntil(BIRTHDAY_START_MS, now);
  const dayLeft = now === null ? null : remainingUntil(BIRTHDAY_END_MS, now);

  return (
    <div className="section-shell py-16 sm:py-20">
      <Reveal className="relative overflow-hidden rounded-[2rem] border border-champagne/20 bg-gradient-to-br from-midnight-800 via-midnight-900 to-[#2a2155] px-5 py-12 text-center shadow-soft sm:px-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lavender/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-champagne/10 blur-3xl" />
        <h2 className="kicker">{phase === "during" ? "It's your day" : phase === "after" ? "Your birthday" : countdownCopy.heading}</h2>

        <div aria-live="polite" className="mt-6">
          {phase === null && <div className="mx-auto h-28 max-w-md animate-pulse rounded-2xl bg-cream/5" />}

          {phase === "before" && left && (
            <>
              <p className="font-serif text-2xl text-cream sm:text-3xl">{countdownCopy.before}</p>
              <div className="mx-auto mt-8 grid max-w-xl grid-cols-4 gap-2 sm:gap-4" role="timer" aria-label={`${left.days} days, ${left.hours} hours, ${left.minutes} minutes and ${left.seconds} seconds to go`}>
                {(
                  [
                    ["Days", left.days],
                    ["Hours", left.hours],
                    ["Minutes", left.minutes],
                    ["Seconds", left.seconds],
                  ] as const
                ).map(([label, v]) => (
                  <div key={label} className="rounded-2xl border border-cream/10 bg-midnight-950/50 px-1 py-4 sm:py-6">
                    <div className="font-serif text-4xl tabular-nums text-champagne sm:text-6xl">{pad2(v)}</div>
                    <div className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream/60 sm:text-xs">{label}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {phase === "during" && dayLeft && (
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <PartyPopper className="mx-auto h-10 w-10 text-champagne" aria-hidden />
              <p className="mt-4 font-serif text-3xl text-cream sm:text-5xl">{countdownCopy.during}</p>
              <p className="mt-4 text-cream/70">
                {dayLeft.hours} hours and {dayLeft.minutes} minutes of your birthday left in {site.herCity} — and every one of them is yours.
              </p>
            </motion.div>
          )}

          {phase === "after" && (
            <div>
              <p className="font-serif text-3xl text-cream sm:text-4xl">Happy Birthday, Bhavishya.</p>
              <p className="mx-auto mt-4 max-w-xl text-cream/70">{countdownCopy.after}</p>
            </div>
          )}
        </div>

        {now !== null && (
          <div className="mx-auto mt-10 grid max-w-lg grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-cream/5 px-4 py-3">
              <p className="flex items-center justify-center gap-1.5 text-cream/60">
                <Clock className="h-3.5 w-3.5" /> {site.herCity}
              </p>
              <p className="mt-1 font-serif text-xl text-cream">{formatTime(now, site.herTimeZone)}</p>
              <p className="text-xs text-cream/50">{formatInZone(now, site.herTimeZone, { weekday: "short", day: "numeric", month: "short" })}</p>
            </div>
            <div className="rounded-2xl bg-cream/5 px-4 py-3">
              <p className="flex items-center justify-center gap-1.5 text-cream/60">
                <Clock className="h-3.5 w-3.5" /> {site.myCity} (Arjun)
              </p>
              <p className="mt-1 font-serif text-xl text-cream">{formatTime(now, site.myTimeZone)}</p>
              <p className="text-xs text-cream/50">{formatInZone(now, site.myTimeZone, { weekday: "short", day: "numeric", month: "short" })}</p>
            </div>
          </div>
        )}
        <p className="mt-6 text-xs text-cream/40">{countdownCopy.note}</p>
      </Reveal>
    </div>
  );
}
