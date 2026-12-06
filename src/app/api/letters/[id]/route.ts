import { NextResponse, type NextRequest } from "next/server";
import { letterBodies } from "@/data/letters.server";
import { letterMeta } from "@/data/letterMeta";
import { letterReleaseMs } from "@/data/site";

export const dynamic = "force-dynamic";

/** Returns a letter's body only once its Melbourne release time has passed (server clock). */
export async function GET(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id: raw } = await ctx.params;
  const id = Number(raw);
  const index = letterMeta.findIndex((m) => m.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Letter not found" }, { status: 404 });
  }
  const releaseAt = letterReleaseMs(index);
  const key = process.env.LETTERS_PREVIEW_KEY;
  const preview = Boolean(key) && req.nextUrl.searchParams.get("preview") === key;
  if (!preview && Date.now() < releaseAt) {
    return NextResponse.json(
      { error: "This letter is still sealed.", releaseAt },
      { status: 423, headers: { "Cache-Control": "no-store" } },
    );
  }
  return NextResponse.json(
    { ...letterMeta[index], releaseAt, body: letterBodies[id] },
    { headers: { "Cache-Control": "no-store" } },
  );
}
