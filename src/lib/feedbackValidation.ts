import { FEEDBACK_LIMITS, feedbackCopy } from "@/data/feedback";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type FeedbackInput = { answers: Record<string, string>; reactions: string[]; message: string; clientId: string | null };
export type FeedbackResult = { ok: true; value: FeedbackInput; spam: boolean } | { ok: false; error: string };

/** Server-side validation for her note: whitelists questions and reactions, trims and caps lengths. */
export function validateFeedback(body: unknown): FeedbackResult {
  if (!body || typeof body !== "object") return { ok: false, error: "That note couldn't be read." };
  const b = body as { answers?: unknown; reactions?: unknown; message?: unknown; website?: unknown; clientId?: unknown };
  const spam = typeof b.website === "string" && b.website.trim().length > 0;

  const allowedQ = new Set(feedbackCopy.questions.map((q) => q.id));
  const answers: Record<string, string> = {};
  if (b.answers && typeof b.answers === "object" && !Array.isArray(b.answers)) {
    for (const [k, v] of Object.entries(b.answers as Record<string, unknown>)) {
      if (allowedQ.has(k) && typeof v === "string" && v.trim()) answers[k] = v.trim().slice(0, FEEDBACK_LIMITS.answer);
    }
  }
  const allowedR = new Set<string>(feedbackCopy.reactions);
  const reactions = Array.isArray(b.reactions) ? [...new Set(b.reactions.filter((r): r is string => typeof r === "string" && allowedR.has(r)))] : [];
  const message = typeof b.message === "string" ? b.message.trim().slice(0, FEEDBACK_LIMITS.message) : "";
  const clientId = typeof b.clientId === "string" && UUID.test(b.clientId) ? b.clientId : null;

  if (!spam && !message && !Object.keys(answers).length && !reactions.length) {
    return { ok: false, error: "Write a little something (or pick a reaction) before sending." };
  }
  return { ok: true, value: { answers, reactions, message, clientId }, spam };
}
