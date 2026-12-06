"use client";

import { MotionConfig } from "framer-motion";
import { useState } from "react";
import { BirthdayDay } from "@/sections/BirthdayDay";
import { BirthdayLetter } from "@/sections/BirthdayLetter";
import { BucketList } from "@/sections/BucketList";
import { Countdown } from "@/sections/Countdown";
import { Feedback } from "@/sections/Feedback";
import { Finale } from "@/sections/Finale";
import { FrameOfUs } from "@/sections/FrameOfUs";
import { Gallery } from "@/sections/Gallery";
import { Growth } from "@/sections/Growth";
import { Hero } from "@/sections/Hero";
import { Keepsakes } from "@/sections/Keepsakes";
import { Letters } from "@/sections/Letters";
import { OurStory } from "@/sections/OurStory";
import { Reasons } from "@/sections/Reasons";
import { StarMap } from "@/sections/StarMap";
import { Nav } from "./Nav";
import { Opening } from "./Opening";
import { PrintProvider } from "./print/PrintProvider";

export function Experience({ skipIntro = false, initialMusic = false }: { skipIntro?: boolean; initialMusic?: boolean }) {
  const [entered, setEntered] = useState(skipIntro);
  const [music, setMusic] = useState(skipIntro && initialMusic);

  return (
    <MotionConfig reducedMotion="user">
      <PrintProvider>
        {!entered && (
          <Opening
            onEnter={(withMusic) => {
              setMusic(withMusic);
              setEntered(true);
            }}
          />
        )}
        <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-champagne focus:px-4 focus:py-2 focus:text-midnight-900">
          Skip to content
        </a>
        <Nav musicOn={music} />
        <main>
          {/* 1 · The birthday comes first */}
          <Hero />
          <section id="birthday" aria-label="Your birthday">
            <BirthdayDay />
            <Growth />
            <Countdown />
            <BirthdayLetter />
          </section>
          {/* 2 · The story, as a film, plus the keepsake frame */}
          <section id="story" aria-label="The Story of Us">
            <OurStory />
            <Gallery />
            <FrameOfUs />
          </section>
          {/* 3 · The most personal surprises */}
          <section id="reasons" aria-label="100 reasons">
            <Reasons />
          </section>
          <section id="letters" aria-label="Eight letters">
            <Letters />
          </section>
          {/* 4 · Our future and our sky */}
          <section id="future" aria-label="Our future">
            <BucketList />
            <StarMap />
          </section>
          {/* 5 · The ending, keepsakes, and her note */}
          <section id="surprise" aria-label="The final chapter">
            <Finale />
          </section>
          <section aria-label="Keepsakes">
            <Keepsakes />
          </section>
          <section aria-label="A note for Arjun">
            <Feedback />
          </section>
        </main>
        <footer className="border-t border-cream/10 py-10 text-center text-sm text-cream/50">
          <p className="font-hand text-2xl text-champagne/80">Made with love by Arjun, for Bhavishya</p>
          <p className="mt-1">7 December 2026 · Her 24th birthday · A little universe, made entirely for you.</p>
        </footer>
      </PrintProvider>
    </MotionConfig>
  );
}
