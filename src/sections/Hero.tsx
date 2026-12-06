"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { BirthdayCake } from "@/components/BirthdayCake";
import { Scene } from "@/components/illustrations/Scene";
import { StarField } from "@/components/ui/StarField";
import { Reveal } from "@/components/ui/Reveal";
import { MessageSequence } from "@/components/birthday/MessageSequence";
import { SecretEnvelope } from "@/components/birthday/SecretEnvelope";
import { WishGarden } from "@/components/birthday/WishGarden";
import { birthdayMessage, hero } from "@/data/birthday";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-24 sm:pt-28" aria-labelledby="hero-title">
      <StarField count={110} seed={3} />
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p className="kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            {hero.kicker}
          </motion.p>
          <motion.h1
            id="hero-title"
            className="heading-xl mt-4 text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            Happy 24th Birthday, <span className="bg-gradient-to-r from-champagne via-[#f6d3dc] to-lavender bg-clip-text italic text-transparent">Bhavishya!</span>
          </motion.h1>
          <motion.p className="mt-4 font-hand text-2xl text-lavender sm:text-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            {hero.petNames}
          </motion.p>
          <motion.p className="body-copy mt-5 text-pretty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
            {hero.sub}
          </motion.p>
          <motion.p className="mt-5 font-serif text-xl italic text-champagne sm:text-2xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            {hero.lead}
          </motion.p>
          <motion.div className="mt-5 space-y-2 text-cream/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
            {hero.small.map((s) => (
              <p key={s}>{s}</p>
            ))}
          </motion.div>
        </div>
        <motion.div
          className="order-1 lg:order-2"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="frame-art relative aspect-square sm:aspect-[4/3]">
            <Scene name="birthday-hero" priority className="h-full w-full" />
            <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-champagne/20" />
          </div>
        </motion.div>
      </div>

      <Reveal className="section-shell mt-20">
        <MessageSequence lines={birthdayMessage} />
      </Reveal>

      <Reveal className="section-shell mt-20">
        <div className="relative mx-auto max-w-3xl rounded-[2rem] border border-cream/10 bg-gradient-to-b from-midnight-800/80 to-midnight-900/60 px-5 py-10 shadow-soft sm:px-10">
          <BirthdayCake />
          <SecretEnvelope />
        </div>
      </Reveal>

      <Reveal className="section-shell mt-20">
        <WishGarden />
      </Reveal>

      <a href="#birthday" className="mx-auto mt-12 flex w-fit flex-col items-center gap-1 text-xs uppercase tracking-[0.3em] text-cream/50 hover:text-champagne">
        Your day
        <ChevronDown className="h-5 w-5 animate-floaty" />
      </a>
    </section>
  );
}
