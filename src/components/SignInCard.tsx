"use client";

import { LogOut, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { MemberState } from "@/lib/supabase/useMember";

/** Magic-link sign-in for the two invited members. No passwords, no dropdown identities. */
export function SignInCard({ auth, title, text }: { auth: MemberState; title: string; text: string }) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    const r = await auth.signIn(email);
    setMsg({ ok: r.ok, text: r.message });
    setBusy(false);
  };

  if (auth.outsider) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-cream/10 bg-midnight-800/60 p-6 text-center">
        <p className="font-serif text-2xl text-cream">This space is private</p>
        <p className="mt-2 text-sm text-cream/65">It&apos;s only open to Arjun and Bhavishya. You&apos;re signed in with a different email.</p>
        <button type="button" className="btn-ghost mt-5" onClick={auth.signOut}>
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-md rounded-3xl border border-champagne/25 bg-midnight-800/60 p-6 text-center shadow-soft">
      <p className="font-serif text-2xl text-cream">{title}</p>
      <p className="mt-2 text-sm text-cream/65">{text}</p>
      <label htmlFor="signin-email" className="sr-only">
        Your email
      </label>
      <input
        id="signin-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        className="mt-5 min-h-[48px] w-full rounded-full border border-cream/15 bg-midnight-950/60 px-5 text-cream placeholder:text-cream/40 focus:border-champagne focus:outline-none"
      />
      <button type="submit" className="btn-primary mt-3 w-full" disabled={busy} aria-busy={busy}>
        <Mail className="h-4 w-4" /> {busy ? "Sending…" : "Email me a sign-in link"}
      </button>
      <p className="mt-3 min-h-[1.25rem] text-sm" role="status">
        {msg && <span className={msg.ok ? "text-[#9fd3b0]" : "text-[#f2a7b4]"}>{msg.text}</span>}
      </p>
    </form>
  );
}
