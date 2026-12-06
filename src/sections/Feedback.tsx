"use client";

import { Check, Copy, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FEEDBACK_LIMITS, feedbackCopy as C } from "@/data/feedback";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; text: string; notConfigured?: boolean };

/** A small, private space for her to tell Arjun what this meant. Not a survey. */
export function Feedback() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [reactions, setReactions] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);
  const clientId = useRef<string>(typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : "");

  const toggle = (r: string) => setReactions((p) => (p.includes(r) ? p.filter((x) => x !== r) : [...p, r]));
  const empty = !message.trim() && !Object.values(answers).some((v) => v.trim()) && !reactions.length;

  const asText = () =>
    [
      ...C.questions.filter((q) => answers[q.id]?.trim()).map((q) => `${q.label}\n${answers[q.id].trim()}`),
      reactions.length ? `Reactions: ${reactions.join(", ")}` : "",
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n\n");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status.kind === "sending" || status.kind === "sent" || empty) return;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, reactions, message, website, clientId: clientId.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; code?: string };
      if (res.ok && data.ok) setStatus({ kind: "sent" });
      else setStatus({ kind: "error", text: data.error ?? "Your note couldn't be delivered. Please try again.", notConfigured: data.code === "not_configured" });
    } catch {
      setStatus({ kind: "error", text: "You seem to be offline. Your words are still here — try again when you're connected." });
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asText());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="note" className="section-shell scroll-mt-20 py-20 sm:py-28">
      <SectionHeading kicker="For you to write" title={C.heading} sub={C.sub} />
      <div className="relative mx-auto mt-12 max-w-3xl">
        {/* the warm lamp */}
        <div className="pointer-events-none absolute -top-16 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#ffd98a]/15 blur-3xl" aria-hidden />
        {status.kind === "sent" ? (
          <div className="letter-paper relative rounded-3xl px-8 py-16 text-center text-[#3b2f4a] shadow-soft" style={{ animation: "gate-rise .9s ease both" }}>
            <svg viewBox="0 0 120 80" className="mx-auto w-28" aria-hidden>
              <rect x={6} y={10} width={108} height={64} rx={6} fill="#fbf3e4" stroke="#e0c89c" strokeWidth={2} />
              <path d="M6,14 L60,50 L114,14" fill="none" stroke="#e0c89c" strokeWidth={2} />
              <circle cx={60} cy={48} r={10} fill="#a33a4a" />
              <path d="M55,48 l4,4 l7,-8" stroke="#f6d3dc" strokeWidth={2.5} fill="none" strokeLinecap="round" />
            </svg>
            <p className="mt-6 font-hand text-4xl text-[#7a2335]">{C.sent[0]}</p>
            <p className="mt-3 font-serif text-xl">{C.sent[1]}</p>
          </div>
        ) : (
          <form onSubmit={submit} className="letter-paper relative rounded-3xl px-6 py-10 text-[#3b2f4a] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] sm:px-12">
            <span className="absolute -right-3 top-10 hidden h-28 w-3 rotate-12 rounded-full bg-[#2b3a6b] sm:block" aria-hidden />
            <p className="text-center text-sm italic text-[#7a5a48]">{C.optional}</p>
            <div className="mt-6 space-y-5">
              {C.questions.map((q) => (
                <div key={q.id}>
                  <label htmlFor={`fb-${q.id}`} className="font-serif text-lg">
                    {q.label}
                  </label>
                  <textarea
                    id={`fb-${q.id}`}
                    rows={2}
                    maxLength={FEEDBACK_LIMITS.answer}
                    value={answers[q.id] ?? ""}
                    onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                    className="mt-1 w-full resize-y rounded-xl border border-[#d9c49d] bg-white/60 px-4 py-2 font-hand text-xl leading-snug focus:border-[#c98a9b] focus:outline-none"
                  />
                </div>
              ))}
            </div>
            <fieldset className="mt-8">
              <legend className="font-serif text-lg">How did it feel?</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {C.reactions.map((r) => (
                  <button key={r} type="button" onClick={() => toggle(r)} aria-pressed={reactions.includes(r)} className={`min-h-[40px] rounded-full border px-4 text-sm transition ${reactions.includes(r) ? "border-[#7a2335] bg-[#7a2335] text-cream" : "border-[#d9c49d] bg-white/50 hover:border-[#c98a9b]"}`}>
                    {reactions.includes(r) && <Check className="mr-1 inline h-3.5 w-3.5" />}
                    {r}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mt-8">
              <label htmlFor="fb-message" className="font-serif text-lg">
                Your little note
              </label>
              <textarea
                id="fb-message"
                rows={7}
                maxLength={FEEDBACK_LIMITS.message}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={C.placeholder}
                className="mt-1 w-full resize-y rounded-2xl border border-[#d9c49d] bg-white/60 px-4 py-3 font-hand text-2xl leading-snug placeholder:text-[#a08670] focus:border-[#c98a9b] focus:outline-none"
              />
              <p className="mt-1 text-right text-xs text-[#a08670]">
                {message.length} / {FEEDBACK_LIMITS.message}
              </p>
            </div>
            {/* honeypot for bots — hidden from people and screen readers */}
            <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px] h-0 w-0 opacity-0" />
            <div className="mt-6 flex flex-col items-center gap-3">
              <button type="submit" disabled={empty || status.kind === "sending"} aria-busy={status.kind === "sending"} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#7a2335] px-7 font-semibold text-cream shadow-md transition hover:bg-[#8e2b40] disabled:opacity-50">
                <Send className="h-4 w-4" /> {status.kind === "sending" ? "Sending…" : C.button}
              </button>
              <div role="status" className="min-h-[1.5rem] text-center text-sm">
                {status.kind === "error" && (
                  <div>
                    <p className="text-[#a33a4a]">{status.text}</p>
                    {status.notConfigured && (
                      <button type="button" onClick={copy} className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#d9c49d] px-4 py-2 text-[#3b2f4a]">
                        <Copy className="h-4 w-4" /> {copied ? "Copied — paste it to Arjun" : "Copy my note"}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
