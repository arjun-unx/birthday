"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/data/site";
import { AudioControls } from "./AudioControls";

export function Nav({ musicOn }: { musicOn: boolean }) {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-midnight-950/75 backdrop-blur-md" : "bg-transparent"}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8" aria-label="Main">
        <a href="#home" className="font-hand text-2xl text-champagne">
          For Bhavishya
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className={`relative rounded-full px-3 py-2 text-sm font-medium transition ${active === n.id ? "text-champagne" : "text-cream/70 hover:text-cream"}`}
              >
                {n.label}
                {active === n.id && <motion.span layoutId="nav-dot" className="absolute inset-x-3 -bottom-0.5 h-px bg-champagne" />}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <AudioControls autoStart={musicOn} />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-cream lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-3 mb-3 rounded-3xl border border-cream/10 bg-midnight-900/95 p-3 shadow-soft backdrop-blur lg:hidden"
          >
            <ul className="grid gap-1">
              {navItems.map((n, i) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[48px] items-center gap-3 rounded-2xl px-4 font-serif text-xl transition ${active === n.id ? "bg-cream/10 text-champagne" : "text-cream/85 hover:bg-cream/5"}`}
                  >
                    <span className="font-sans text-xs text-champagne/60">{String(i + 1).padStart(2, "0")}</span>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
