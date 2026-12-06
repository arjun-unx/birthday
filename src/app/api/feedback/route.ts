import { createClient } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { feedbackCopy } from "@/data/feedback";
import { validateFeedback } from "@/lib/feedbackValidation";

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
  const v = validateFeedback(body);
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 422 });
  // honeypot: bots fill the hidden field; pretend success, store nothing
  if (v.spam) return NextResponse.json({ ok: true });
  const { answers, reactions, message, clientId } = v.value;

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
