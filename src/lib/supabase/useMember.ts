"use client";

import type { Session } from "@supabase/supabase-js";
import { useCallback, useEffect, useState } from "react";
import { getSupabase, supabaseConfigured } from "./client";

export type MemberName = "Arjun" | "Bhavishya";

export interface MemberState {
  configured: boolean;
  loading: boolean;
  session: Session | null;
  /** The signed-in person's name, if they're one of the two members. */
  member: MemberName | null;
  role: "owner" | "member" | null;
  /** Signed in, but not one of the two invited members. */
  outsider: boolean;
  signIn: (email: string) => Promise<{ ok: boolean; message: string }>;
  signOut: () => Promise<void>;
}

/** Email magic-link sign-in. Identity comes from the verified email, never from a dropdown. */
export function useMember(): MemberState {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(supabaseConfigured);
  const [member, setMember] = useState<MemberName | null>(null);
  const [role, setRole] = useState<"owner" | "member" | null>(null);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (!data.session) setLoading(false);
    });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb || !session) {
      setMember(null);
      setRole(null);
      return;
    }
    setLoading(true);
    sb.from("members")
      .select("name, role")
      .maybeSingle()
      .then(({ data }) => {
        setMember((data?.name as MemberName) ?? null);
        setRole((data?.role as "owner" | "member") ?? null);
        setLoading(false);
      });
  }, [session]);

  const signIn = useCallback(async (email: string) => {
    const sb = getSupabase();
    if (!sb) return { ok: false, message: "Sign-in isn't set up on this site yet." };
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return { ok: false, message: "That doesn't look like an email address." };
    const { error } = await sb.auth.signInWithOtp({ email: clean, options: { emailRedirectTo: window.location.href.split("#")[0], shouldCreateUser: true } });
    if (error) return { ok: false, message: error.message };
    return { ok: true, message: "Check your email for a sign-in link. Open it on this device." };
  }, []);

  const signOut = useCallback(async () => {
    await getSupabase()?.auth.signOut();
  }, []);

  return { configured: supabaseConfigured, loading, session, member, role, outsider: Boolean(session && !loading && !member), signIn, signOut };
}
