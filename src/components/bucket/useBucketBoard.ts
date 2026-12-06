"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { defaultBucketItems, type BucketCategoryId, type BucketItem, type BucketStatus } from "@/data/bucketList";
import { getSupabase } from "@/lib/supabase/client";
import type { MemberState } from "@/lib/supabase/useMember";

export type BoardMode = "loading" | "live" | "local" | "signin" | "outsider";

export interface NewDream {
  title: string;
  description: string;
  category: BucketCategoryId;
  target_date: string | null;
  sticker: string;
}

const LOCAL_KEY = "bhavishya-bucket-v2";

function readLocal(): BucketItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) return JSON.parse(raw) as BucketItem[];
  } catch {
    /* ignore */
  }
  return defaultBucketItems;
}
function writeLocal(items: BucketItem[]) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  } catch {
    /* ignore */
  }
}

/** The dream board's data: Supabase + realtime when set up and signed in, otherwise this device only. */
export function useBucketBoard(auth: MemberState) {
  const [items, setItems] = useState<BucketItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const seeded = useRef(false);

  const mode: BoardMode = !auth.configured ? "local" : auth.loading ? "loading" : !auth.session ? "signin" : !auth.member ? "outsider" : "live";

  // local mode
  useEffect(() => {
    if (mode === "local") setItems(readLocal());
  }, [mode]);

  // live mode: load + realtime
  useEffect(() => {
    if (mode !== "live") return;
    const sb = getSupabase()!;
    let alive = true;
    (async () => {
      const { data, error: e } = await sb.from("bucket_items").select("*").order("created_at", { ascending: true });
      if (!alive) return;
      if (e) return setError("Couldn't load the board. Check your connection and try again.");
      if (data.length === 0 && auth.role === "owner" && !seeded.current) {
        seeded.current = true;
        const rows = defaultBucketItems.map(({ title, description, category, sticker }) => ({ title, description, category, sticker }));
        const { data: inserted } = await sb.from("bucket_items").insert(rows).select("*");
        if (alive && inserted) setItems(inserted as BucketItem[]);
        return;
      }
      setItems(data as BucketItem[]);
    })();
    const ch = sb
      .channel("bucket_items_live")
      .on("postgres_changes", { event: "*", schema: "public", table: "bucket_items" }, (p) => {
        setItems((prev) => {
          if (p.eventType === "DELETE") return prev.filter((i) => i.id !== (p.old as { id: string }).id);
          const row = p.new as BucketItem;
          const exists = prev.some((i) => i.id === row.id);
          return exists ? prev.map((i) => (i.id === row.id ? row : i)) : [...prev, row];
        });
      })
      .subscribe();
    return () => {
      alive = false;
      sb.removeChannel(ch);
    };
  }, [mode, auth.role]);

  const add = useCallback(
    async (d: NewDream): Promise<boolean> => {
      setError(null);
      const title = d.title.trim().slice(0, 120);
      if (!title) {
        setError("Give the dream a little title first.");
        return false;
      }
      const clean = { ...d, title, description: d.description.trim().slice(0, 600) };
      if (mode === "live") {
        const { data, error: e } = await getSupabase()!.from("bucket_items").insert(clean).select("*").single();
        if (e || !data) {
          setError("That dream couldn't be pinned. Please try again.");
          return false;
        }
        setItems((prev) => (prev.some((i) => i.id === data.id) ? prev : [...prev, data as BucketItem]));
        return true;
      }
      const now = new Date().toISOString();
      const item: BucketItem = { id: `l${Date.now()}`, ...clean, status: "planned", favourite: false, created_by: "This device", completed_by: null, completed_at: null, created_at: now, updated_at: now };
      setItems((prev) => {
        const next = [...prev, item];
        writeLocal(next);
        return next;
      });
      return true;
    },
    [mode],
  );

  const patch = useCallback(
    async (id: string, changes: Partial<Pick<BucketItem, "status" | "favourite">>): Promise<boolean> => {
      setError(null);
      const before = items;
      const now = new Date().toISOString();
      const optimistic = (i: BucketItem): BucketItem => {
        if (i.id !== id) return i;
        const n = { ...i, ...changes, updated_at: now };
        if (changes.status === "completed" && i.status !== "completed") {
          n.completed_at = now;
          n.completed_by = mode === "live" ? (auth.member ?? null) : "This device";
        }
        if (changes.status && changes.status !== "completed") {
          n.completed_at = null;
          n.completed_by = null;
        }
        return n;
      };
      setItems((prev) => {
        const next = prev.map(optimistic);
        if (mode === "local") writeLocal(next);
        return next;
      });
      if (mode !== "live") return true;
      const { error: e } = await getSupabase()!.from("bucket_items").update(changes).eq("id", id);
      if (e) {
        setItems(before);
        setError("That change didn't save. Please try again.");
        return false;
      }
      return true;
    },
    [items, mode, auth.member],
  );

  const remove = useCallback(
    async (id: string) => {
      const before = items;
      setItems((prev) => {
        const next = prev.filter((i) => i.id !== id);
        if (mode === "local") writeLocal(next);
        return next;
      });
      if (mode !== "live") return;
      const { error: e } = await getSupabase()!.from("bucket_items").delete().eq("id", id);
      if (e) {
        setItems(before);
        setError("That dream couldn't be removed. Please try again.");
      }
    },
    [items, mode],
  );

  const edit = useCallback(
    async (id: string, d: NewDream): Promise<boolean> => {
      setError(null);
      const title = d.title.trim().slice(0, 120);
      if (!title) {
        setError("A dream needs a little title.");
        return false;
      }
      const changes = { title, description: d.description.trim().slice(0, 600), category: d.category, target_date: d.target_date, sticker: d.sticker };
      const before = items;
      setItems((prev) => {
        const next = prev.map((i) => (i.id === id ? { ...i, ...changes, updated_at: new Date().toISOString() } : i));
        if (mode === "local") writeLocal(next);
        return next;
      });
      if (mode !== "live") return true;
      const { error: e } = await getSupabase()!.from("bucket_items").update(changes).eq("id", id);
      if (e) {
        setItems(before);
        setError("Your changes didn't save. Please try again.");
        return false;
      }
      return true;
    },
    [items, mode],
  );

  return { items, mode, error, add, edit, patch, remove, setStatus: (id: string, status: BucketStatus) => patch(id, { status }) };
}
