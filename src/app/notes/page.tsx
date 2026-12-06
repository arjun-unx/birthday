"use client";

import { LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { SignInCard } from "@/components/SignInCard";
import { feedbackCopy } from "@/data/feedback";
import { getSupabase } from "@/lib/supabase/client";
import { useMember } from "@/lib/supabase/useMember";

interface Note {
  id: string;
  answers: Record<string, string>;
  reactions: string[];
  message: string;
  created_at: string;
}

/** Arjun's private archive of her notes. Not linked from the site; protected by sign-in + row-level security. */
export default function NotesPage() {
  const auth = useMember();
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb || auth.role !== "owner") return;
    sb.from("feedback")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) setErr("Couldn't load the notes.");
        else setNotes(data as Note[]);
      });
  }, [auth.role]);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-16">
      <h1 className="font-serif text-4xl text-cream">Her little notes</h1>
      <p className="mt-2 text-cream/60">Private to you. This page isn&apos;t linked anywhere on the site.</p>
      <div className="mt-10">
        {!auth.configured && <p className="rounded-2xl bg-cream/5 p-6 text-cream/70">Supabase isn&apos;t configured, so there&apos;s nothing to show. See the README.</p>}
        {auth.configured && auth.loading && <div className="h-32 animate-pulse rounded-2xl bg-cream/5" />}
        {auth.configured && !auth.loading && auth.role !== "owner" && (
          <SignInCard auth={auth} title="Sign in to read" text="Only Arjun can open this archive." />
        )}
        {auth.role === "owner" && (
          <>
            <button type="button" onClick={auth.signOut} className="btn-ghost mb-6">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
            {err && <p className="text-[#f2a7b4]">{err}</p>}
            {notes && notes.length === 0 && <p className="text-cream/60">No notes yet.</p>}
            <ul className="space-y-6">
              {notes?.map((n) => (
                <li key={n.id} className="letter-paper rounded-3xl px-6 py-8 text-[#3b2f4a]">
                  <p className="text-sm text-[#7a5a48]">{new Date(n.created_at).toLocaleString("en-IN", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Kolkata" })} IST</p>
                  {n.reactions.length > 0 && (
                    <p className="mt-3 flex flex-wrap gap-2">
                      {n.reactions.map((r) => (
                        <span key={r} className="rounded-full bg-[#7a2335] px-3 py-1 text-xs text-cream">
                          {r}
                        </span>
                      ))}
                    </p>
                  )}
                  {feedbackCopy.questions
                    .filter((q) => n.answers[q.id])
                    .map((q) => (
                      <div key={q.id} className="mt-4">
                        <p className="font-serif text-sm italic text-[#7a5a48]">{q.label}</p>
                        <p className="font-hand text-2xl">{n.answers[q.id]}</p>
                      </div>
                    ))}
                  {n.message && <p className="mt-6 whitespace-pre-wrap font-hand text-2xl leading-snug">{n.message}</p>}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </main>
  );
}
