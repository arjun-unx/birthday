import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/** Trusted clock: the client syncs to this so a wrong device clock can't skew release times. */
export function GET() {
  return NextResponse.json({ now: Date.now() }, { headers: { "Cache-Control": "no-store" } });
}
