"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { secretNote } from "@/data/birthday";

/** A tiny envelope hidden near the cake. */
export function SecretEnvelope() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={secretNote.label}
        className="group absolute -right-1 bottom-24 grid h-12 w-12 place-items-center sm:right-6"
      >
        <svg viewBox="0 0 40 30" className="w-9 rotate-[-12deg] drop-shadow-[0_0_10px_rgba(232,201,143,0.5)] transition group-hover:rotate-0 group-hover:scale-110" aria-hidden>
          <rect x={1} y={1} width={38} height={28} rx={3} fill="#fbf3e4" />
          <path d="M1,3 L20,17 L39,3" stroke="#e0c89c" strokeWidth={1.5} fill="none" />
          <circle cx={20} cy={16} r={4} fill="#a33a4a" />
        </svg>
        <span className="absolute -top-1 right-1 h-2 w-2 animate-ping rounded-full bg-champagne" />
      </button>
      <Modal open={open} onClose={() => setOpen(false)} label="A tiny secret note" className="letter-paper text-[#3b2f4a] sm:max-w-md">
        <div className="px-8 pb-10 pt-12 text-center">
          <p className="font-hand text-4xl text-[#7a2335]">{secretNote.heading}</p>
          <p className="mt-5 font-serif text-xl leading-relaxed">{secretNote.text}</p>
          <p className="mt-6 font-hand text-3xl text-[#7a2335]">{secretNote.sign}</p>
        </div>
      </Modal>
    </>
  );
}
