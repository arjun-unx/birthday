import { NextResponse, type NextRequest } from "next/server";
import { letterMeta } from "@/data/letterMeta";
import { letterReleaseMs } from "@/data/site";

export const dynamic = "force-dynamic";

function isPreview(req: NextRequest) {
  const key = process.env.LETTERS_PREVIEW_KEY;
  return Boolean(key) && req.nextUrl.searchParams.get("preview") === key;
}

/** Lists the eight letters with their release time and status. Never returns letter bodies. */
export function GET(req: NextRequest) {
  const now = Date.now();
  const preview = isPreview(req);
  const letters = letterMeta.map((m, i) => {
    const releaseAt = letterReleaseMs(i);
    return { ...m, releaseAt, unlocked: preview || now >= releaseAt };
  });
  return NextResponse.json({ now, preview, letters }, { headers: { "Cache-Control": "no-store" } });
}
