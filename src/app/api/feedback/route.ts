import { createClient } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { FEEDBACK_LIMITS, feedbackCopy } from "@/data/feedback";

export const dynamic = "force-dynamic";

// Small in-memory rate limit (per server instance): 6 notes per IP per hour.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "Too many notes in a short time. Please try again a little later." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "That note couldn't be read." }, { status: 400 });
  }
  const b = body as { answers?: Record<string, unknown>; reactions?: unknown; message?: unknown; website?: unknown; clientId?: unknown };

  // honeypot: real people never fill this hidden field
  if (typeof b.website === "string" && b.website.trim()) return NextResponse.json({ ok: true });

  const allowedQ = new Set(feedbackCopy.questions.map((q) => q.id));
  const answers: Record<string, string> = {};
  for (const [k, v] of Object.entries(b.answers ?? {})) {
    if (allowedQ.has(k) && typeof v === "string" && v.trim()) answers[k] = v.trim().slice(0, FEEDBACK_LIMITS.answer);
  }
  const allowedR = new Set(feedbackCopy.reactions);
  const reactions = Array.isArray(b.reactions) ? [...new Set(b.reactions.filter((r): r is string => typeof r === "string" && allowedR.has(r)))] : [];
  const message = typeof b.message === "string" ? b.message.trim().slice(0, FEEDBACK_LIMITS.message) : "";
  const clientId = typeof b.clientId === "string" && UUID.test(b.clientId) ? b.clientId : null;

  if (!message && !Object.keys(answers).length && !reactions.length) {
    return NextResponse.json({ error: "Write a little something (or pick a reaction) before sending." }, { status: 422 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return NextResponse.json({ error: "The note box isn't connected yet, so your note couldn't be saved. Please copy it and send it to Arjun directly.", code: "not_configured" }, { status: 503 });
  }

  const sb = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await sb.from("feedback").insert({ answers, reactions, message, client_id: clientId });
  if (error) {
    // duplicate client_id = this note was already delivered (e.g. a double tap)
    if (error.code === "23505") return NextResponse.json({ ok: true, duplicate: true });
    return NextResponse.json({ error: "Your note couldn't be saved just now. Please try again in a moment." }, { status: 500 });
  }

  // Optional email notification to Arjun (only if a provider is configured).
  let emailed = false;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.FEEDBACK_NOTIFY_TO;
  const from = process.env.FEEDBACK_NOTIFY_FROM;
  if (resendKey && to && from) {
    const lines = [
      ...feedbackCopy.questions.filter((q) => answers[q.id]).map((q) => `<p><strong>${esc(q.label)}</strong><br/>${esc(answers[q.id])}</p>`),
      reactions.length ? `<p><strong>Reactions:</strong> ${esc(reactions.join(", "))}</p>` : "",
      message ? `<p><strong>Her note:</strong><br/>${esc(message).replace(/\n/g, "<br/>")}</p>` : "",
    ].join("");
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, subject: "💌 Bhavishya left you a little note", html: `<div style="font-family:Georgia,serif;font-size:16px;line-height:1.6">${lines}</div>` }),
      });
      emailed = r.ok;
    } catch {
      emailed = false;
    }
  }

  return NextResponse.json({ ok: true, emailed });
}
